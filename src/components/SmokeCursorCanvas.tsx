import React, { useEffect, useRef } from 'react';

interface PointerState {
  id: number;
  texcoordX: number;
  texcoordY: number;
  prevTexcoordX: number;
  prevTexcoordY: number;
  deltaX: number;
  deltaY: number;
  moved: boolean;
  colorPhase: number;
}

const RAINBOW_PALETTE: ReadonlyArray<[number, number, number]> = [
  [0.62, 0.22, 0.98], // Purple
  [0.96, 0.24, 0.64], // Pink
  [0.04, 0.78, 0.94], // Cyan
  [0.24, 0.50, 0.99], // Electric Blue
  [1.00, 0.44, 0.08], // Vibrant Orange
  [0.90, 0.20, 0.92]  // Magenta
];

function sampleRainbowColor(phase: number): [number, number, number] {
  const len = RAINBOW_PALETTE.length;
  const wrapped = ((phase % len) + len) % len;
  const idx = Math.floor(wrapped);
  const nextIdx = (idx + 1) % len;
  const t = wrapped - idx;
  const smoothT = t * t * (3 - 2 * t);
  const a = RAINBOW_PALETTE[idx];
  const b = RAINBOW_PALETTE[nextIdx];
  return [
    a[0] + (b[0] - a[0]) * smoothT,
    a[1] + (b[1] - a[1]) * smoothT,
    a[2] + (b[2] - a[2]) * smoothT
  ];
}

/**
 * Returns true whenever the user has non-empty text highlighted in the page
 * or inside a form input/textarea.
 */
function hasActiveTextSelection(): boolean {
  if (typeof window === 'undefined') return false;

  const selection = window.getSelection();
  if (selection && !selection.isCollapsed && selection.toString().length > 0) {
    return true;
  }

  const activeEl = document.activeElement;
  if (
    activeEl &&
    (activeEl instanceof HTMLInputElement || activeEl instanceof HTMLTextAreaElement)
  ) {
    try {
      const start = activeEl.selectionStart;
      const end = activeEl.selectionEnd;
      if (typeof start === 'number' && typeof end === 'number' && end > start) {
        return true;
      }
    } catch {
      // Ignore selectionStart access errors on non-text input types.
    }
  }

  return false;
}

interface FBO {
  texture: WebGLTexture;
  fbo: WebGLFramebuffer;
  width: number;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  attach: (id: number) => number;
}

interface DoubleFBO {
  width: number;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  read: FBO;
  write: FBO;
  swap: () => void;
}

interface SmokeCursorCanvasProps {
  /** Overall visibility strength (0..1). Defaults to 0.78 for light backgrounds. */
  intensity?: number;
}

/**
 * Full-viewport interactive fluid smoke cursor trail powered by a WebGL Navier-Stokes
 * fluid solver with an automatic Canvas 2D fluid-ribbon fallback.
 */
export const SmokeCursorCanvas: React.FC<SmokeCursorCanvasProps> = ({ intensity = 0.78 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery.matches) return;

    let cleanupActive: (() => void) | null = null;

    const initWebGLFluid = (): (() => void) | null => {
      const params: WebGLContextAttributes = {
        alpha: true,
        depth: false,
        stencil: false,
        antialias: false,
        preserveDrawingBuffer: false,
        premultipliedAlpha: true
      };

      let gl: WebGL2RenderingContext | WebGLRenderingContext | null = canvas.getContext(
        'webgl2',
        params
      ) as WebGL2RenderingContext | null;
      const isWebGL2 = Boolean(gl);
      if (!gl) {
        gl =
          (canvas.getContext('webgl', params) as WebGLRenderingContext | null) ||
          (canvas.getContext('experimental-webgl', params) as WebGLRenderingContext | null);
      }
      if (!gl) return null;

      let halfFloatTexType: number;
      let supportLinearFiltering: boolean;

      if (isWebGL2) {
        const gl2 = gl as WebGL2RenderingContext;
        gl2.getExtension('EXT_color_buffer_float');
        supportLinearFiltering = Boolean(gl2.getExtension('OES_texture_float_linear'));
        halfFloatTexType = gl2.HALF_FLOAT;
      } else {
        const halfFloat = gl.getExtension('OES_texture_half_float');
        if (!halfFloat) return null;
        halfFloatTexType = halfFloat.HALF_FLOAT_OES;
        supportLinearFiltering = Boolean(gl.getExtension('OES_texture_half_float_linear'));
      }

      const rgbaFormat = isWebGL2 ? (gl as WebGL2RenderingContext).RGBA16F : gl.RGBA;
      const rgFormat = isWebGL2 ? (gl as WebGL2RenderingContext).RG16F : gl.RGBA;
      const rgBaseFormat = isWebGL2 ? (gl as WebGL2RenderingContext).RG : gl.RGBA;
      const rFormat = isWebGL2 ? (gl as WebGL2RenderingContext).R16F : gl.RGBA;
      const rBaseFormat = isWebGL2 ? (gl as WebGL2RenderingContext).RED : gl.RGBA;

      const supportRenderTextureFormat = (internalFormat: number, format: number, type: number) => {
        const texture = gl!.createTexture();
        if (!texture) return false;
        gl!.bindTexture(gl!.TEXTURE_2D, texture);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.NEAREST);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.NEAREST);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
        gl!.texImage2D(gl!.TEXTURE_2D, 0, internalFormat, 4, 4, 0, format, type, null);

        const fbo = gl!.createFramebuffer();
        if (!fbo) {
          gl!.deleteTexture(texture);
          return false;
        }
        gl!.bindFramebuffer(gl!.FRAMEBUFFER, fbo);
        gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, texture, 0);
        const status = gl!.checkFramebufferStatus(gl!.FRAMEBUFFER);
        gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
        gl!.deleteFramebuffer(fbo);
        gl!.deleteTexture(texture);
        return status === gl!.FRAMEBUFFER_COMPLETE;
      };

      const getSupportedFormat = (
        internalFormat: number,
        format: number,
        type: number
      ): { internalFormat: number; format: number } | null => {
        if (supportRenderTextureFormat(internalFormat, format, type)) {
          return { internalFormat, format };
        }
        if (isWebGL2) {
          const gl2 = gl as WebGL2RenderingContext;
          if (internalFormat === gl2.R16F) {
            return getSupportedFormat(gl2.RG16F, gl2.RG, type);
          }
          if (internalFormat === gl2.RG16F) {
            return getSupportedFormat(gl2.RGBA16F, gl2.RGBA, type);
          }
        }
        return null;
      };

      const formatRGBA = getSupportedFormat(rgbaFormat, gl.RGBA, halfFloatTexType);
      const formatRG = getSupportedFormat(rgFormat, rgBaseFormat, halfFloatTexType);
      const formatR = getSupportedFormat(rFormat, rBaseFormat, halfFloatTexType);
      if (!formatRGBA || !formatRG || !formatR) return null;

      const compileShader = (type: number, source: string): WebGLShader | null => {
        const shader = gl!.createShader(type);
        if (!shader) return null;
        gl!.shaderSource(shader, source);
        gl!.compileShader(shader);
        if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
          gl!.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const createProgram = (vertexSource: string, fragmentSource: string) => {
        const vs = compileShader(gl!.VERTEX_SHADER, vertexSource);
        const fs = compileShader(gl!.FRAGMENT_SHADER, fragmentSource);
        if (!vs || !fs) return null;
        const program = gl!.createProgram();
        if (!program) return null;
        gl!.attachShader(program, vs);
        gl!.attachShader(program, fs);
        gl!.bindAttribLocation(program, 0, 'aPosition');
        gl!.linkProgram(program);
        gl!.deleteShader(vs);
        gl!.deleteShader(fs);
        if (!gl!.getProgramParameter(program, gl!.LINK_STATUS)) {
          gl!.deleteProgram(program);
          return null;
        }

        const uniforms: Record<string, WebGLUniformLocation> = {};
        const count = gl!.getProgramParameter(program, gl!.ACTIVE_UNIFORMS);
        for (let i = 0; i < count; i++) {
          const info = gl!.getActiveUniform(program, i);
          if (!info) continue;
          const loc = gl!.getUniformLocation(program, info.name);
          if (loc) uniforms[info.name] = loc;
        }

        return {
          program,
          uniforms,
          bind: () => gl!.useProgram(program)
        };
      };

      const baseVertexShader = `
        precision highp float;
        attribute vec2 aPosition;
        varying vec2 vUv;
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform vec2 texelSize;
        void main () {
          vUv = aPosition * 0.5 + 0.5;
          vL = vUv - vec2(texelSize.x, 0.0);
          vR = vUv + vec2(texelSize.x, 0.0);
          vT = vUv + vec2(0.0, texelSize.y);
          vB = vUv - vec2(0.0, texelSize.y);
          gl_Position = vec4(aPosition, 0.0, 1.0);
        }
      `;

      const clearShader = `
        precision mediump float;
        precision mediump sampler2D;
        varying highp vec2 vUv;
        uniform sampler2D uTexture;
        uniform float value;
        void main () {
          gl_FragColor = value * texture2D(uTexture, vUv);
        }
      `;

      const displayShader = `
        precision highp float;
        precision highp sampler2D;
        varying vec2 vUv;
        uniform sampler2D uTexture;
        uniform float uIntensity;
        uniform float uFade;
        void main () {
          vec3 c = texture2D(uTexture, vUv).rgb;
          float maxCh = max(c.r, max(c.g, c.b));
          if (maxCh < 0.004 || uFade <= 0.001) {
            gl_FragColor = vec4(0.0);
            return;
          }
          // Preserve vivid rainbow hues even when multiple plumes mix
          vec3 vivid = c / max(1.0, maxCh);
          vivid = mix(vivid, sqrt(vivid), 0.25);
          float alpha = clamp(pow(maxCh, 0.78) * 0.54 * uIntensity * uFade, 0.0, 0.54);
          gl_FragColor = vec4(vivid * alpha, alpha);
        }
      `;

      const splatShader = `
        precision highp float;
        precision highp sampler2D;
        varying vec2 vUv;
        uniform sampler2D uTarget;
        uniform float aspectRatio;
        uniform vec3 color;
        uniform vec2 point;
        uniform float radius;
        void main () {
          vec2 p = vUv - point.xy;
          p.x *= aspectRatio;
          vec3 splat = exp(-dot(p, p) / radius) * color;
          vec3 base = texture2D(uTarget, vUv).xyz;
          gl_FragColor = vec4(base + splat, 1.0);
        }
      `;

      const advectionShader = `
        precision highp float;
        precision highp sampler2D;
        varying vec2 vUv;
        uniform sampler2D uVelocity;
        uniform sampler2D uSource;
        uniform vec2 texelSize;
        uniform vec2 dyeTexelSize;
        uniform float dt;
        uniform float dissipation;

        vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
          vec2 st = uv / tsize - 0.5;
          vec2 iuv = floor(st);
          vec2 fuv = fract(st);
          vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
          vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
          vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
          vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
          return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
        }

        void main () {
          ${
            supportLinearFiltering
              ? `vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
                 vec4 result = texture2D(uSource, coord);`
              : `vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
                 vec4 result = bilerp(uSource, coord, dyeTexelSize);`
          }
          float decay = 1.0 + dissipation * dt;
          gl_FragColor = result / decay;
        }
      `;

      const divergenceShader = `
        precision mediump float;
        precision mediump sampler2D;
        varying highp vec2 vUv;
        varying highp vec2 vL;
        varying highp vec2 vR;
        varying highp vec2 vT;
        varying highp vec2 vB;
        uniform sampler2D uVelocity;
        void main () {
          float L = texture2D(uVelocity, vL).x;
          float R = texture2D(uVelocity, vR).x;
          float T = texture2D(uVelocity, vT).y;
          float B = texture2D(uVelocity, vB).y;
          vec2 C = texture2D(uVelocity, vUv).xy;
          if (vL.x < 0.0) { L = -C.x; }
          if (vR.x > 1.0) { R = -C.x; }
          if (vT.y > 1.0) { T = -C.y; }
          if (vB.y < 0.0) { B = -C.y; }
          float div = 0.5 * (R - L + T - B);
          gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
        }
      `;

      const curlShader = `
        precision mediump float;
        precision mediump sampler2D;
        varying highp vec2 vUv;
        varying highp vec2 vL;
        varying highp vec2 vR;
        varying highp vec2 vT;
        varying highp vec2 vB;
        uniform sampler2D uVelocity;
        void main () {
          float L = texture2D(uVelocity, vL).y;
          float R = texture2D(uVelocity, vR).y;
          float T = texture2D(uVelocity, vT).x;
          float B = texture2D(uVelocity, vB).x;
          float vorticity = R - L - T + B;
          gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
        }
      `;

      const vorticityShader = `
        precision highp float;
        precision highp sampler2D;
        varying vec2 vUv;
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform sampler2D uVelocity;
        uniform sampler2D uCurl;
        uniform float curl;
        uniform float dt;
        void main () {
          float L = texture2D(uCurl, vL).x;
          float R = texture2D(uCurl, vR).x;
          float T = texture2D(uCurl, vT).x;
          float B = texture2D(uCurl, vB).x;
          float C = texture2D(uCurl, vUv).x;
          vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
          force /= length(force) + 0.0001;
          force *= curl * C;
          force.y *= -1.0;
          vec2 velocity = texture2D(uVelocity, vUv).xy;
          velocity += force * dt;
          velocity = min(max(velocity, -1000.0), 1000.0);
          gl_FragColor = vec4(velocity, 0.0, 1.0);
        }
      `;

      const pressureShader = `
        precision mediump float;
        precision mediump sampler2D;
        varying highp vec2 vUv;
        varying highp vec2 vL;
        varying highp vec2 vR;
        varying highp vec2 vT;
        varying highp vec2 vB;
        uniform sampler2D uPressure;
        uniform sampler2D uDivergence;
        void main () {
          float L = texture2D(uPressure, vL).x;
          float R = texture2D(uPressure, vR).x;
          float T = texture2D(uPressure, vT).x;
          float B = texture2D(uPressure, vB).x;
          float divergence = texture2D(uDivergence, vUv).x;
          float pressure = (L + R + B + T - divergence) * 0.25;
          gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
        }
      `;

      const gradientSubtractShader = `
        precision mediump float;
        precision mediump sampler2D;
        varying highp vec2 vUv;
        varying highp vec2 vL;
        varying highp vec2 vR;
        varying highp vec2 vT;
        varying highp vec2 vB;
        uniform sampler2D uPressure;
        uniform sampler2D uVelocity;
        void main () {
          float L = texture2D(uPressure, vL).x;
          float R = texture2D(uPressure, vR).x;
          float T = texture2D(uPressure, vT).x;
          float B = texture2D(uPressure, vB).x;
          vec2 velocity = texture2D(uVelocity, vUv).xy;
          velocity.xy -= vec2(R - L, T - B);
          gl_FragColor = vec4(velocity, 0.0, 1.0);
        }
      `;

      const clearProgram = createProgram(baseVertexShader, clearShader);
      const displayProgram = createProgram(baseVertexShader, displayShader);
      const splatProgram = createProgram(baseVertexShader, splatShader);
      const advectionProgram = createProgram(baseVertexShader, advectionShader);
      const divergenceProgram = createProgram(baseVertexShader, divergenceShader);
      const curlProgram = createProgram(baseVertexShader, curlShader);
      const vorticityProgram = createProgram(baseVertexShader, vorticityShader);
      const pressureProgram = createProgram(baseVertexShader, pressureShader);
      const gradientSubtractProgram = createProgram(baseVertexShader, gradientSubtractShader);

      if (
        !clearProgram ||
        !displayProgram ||
        !splatProgram ||
        !advectionProgram ||
        !divergenceProgram ||
        !curlProgram ||
        !vorticityProgram ||
        !pressureProgram ||
        !gradientSubtractProgram
      ) {
        return null;
      }

      const vertexBuffer = gl.createBuffer();
      const indexBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.enableVertexAttribArray(0);

      const blit = (target: FBO | null) => {
        if (!target) {
          gl!.viewport(0, 0, gl!.drawingBufferWidth, gl!.drawingBufferHeight);
          gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
        } else {
          gl!.viewport(0, 0, target.width, target.height);
          gl!.bindFramebuffer(gl!.FRAMEBUFFER, target.fbo);
        }
        gl!.drawElements(gl!.TRIANGLES, 6, gl!.UNSIGNED_SHORT, 0);
      };

      const createFBO = (w: number, h: number, internalFormat: number, format: number, type: number, param: number): FBO => {
        gl!.activeTexture(gl!.TEXTURE0);
        const texture = gl!.createTexture()!;
        gl!.bindTexture(gl!.TEXTURE_2D, texture);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, param);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, param);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
        gl!.texImage2D(gl!.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null);

        const fbo = gl!.createFramebuffer()!;
        gl!.bindFramebuffer(gl!.FRAMEBUFFER, fbo);
        gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, texture, 0);
        gl!.viewport(0, 0, w, h);
        gl!.clear(gl!.COLOR_BUFFER_BIT);

        return {
          texture,
          fbo,
          width: w,
          height: h,
          texelSizeX: 1 / w,
          texelSizeY: 1 / h,
          attach(id: number) {
            gl!.activeTexture(gl!.TEXTURE0 + id);
            gl!.bindTexture(gl!.TEXTURE_2D, texture);
            return id;
          }
        };
      };

      const createDoubleFBO = (
        w: number,
        h: number,
        internalFormat: number,
        format: number,
        type: number,
        param: number
      ): DoubleFBO => {
        let fbo1 = createFBO(w, h, internalFormat, format, type, param);
        let fbo2 = createFBO(w, h, internalFormat, format, type, param);
        return {
          width: w,
          height: h,
          texelSizeX: fbo1.texelSizeX,
          texelSizeY: fbo1.texelSizeY,
          get read() {
            return fbo1;
          },
          get write() {
            return fbo2;
          },
          swap() {
            const temp = fbo1;
            fbo1 = fbo2;
            fbo2 = temp;
          }
        };
      };

      const destroyFBO = (fbo: FBO | null) => {
        if (!fbo) return;
        gl!.deleteTexture(fbo.texture);
        gl!.deleteFramebuffer(fbo.fbo);
      };

      const destroyDoubleFBO = (dfbo: DoubleFBO | null) => {
        if (!dfbo) return;
        destroyFBO(dfbo.read);
        destroyFBO(dfbo.write);
      };

      const getResolution = (resolution: number) => {
        let aspectRatio = gl!.drawingBufferWidth / Math.max(1, gl!.drawingBufferHeight);
        if (aspectRatio < 1) aspectRatio = 1 / aspectRatio;
        const min = Math.round(resolution);
        const max = Math.round(resolution * aspectRatio);
        return gl!.drawingBufferWidth > gl!.drawingBufferHeight
          ? { width: max, height: min }
          : { width: min, height: max };
      };

      const resizeCanvas = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        const width = Math.max(1, Math.floor(window.innerWidth * dpr));
        const height = Math.max(1, Math.floor(window.innerHeight * dpr));
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
          return true;
        }
        return false;
      };

      resizeCanvas();

      const SIM_RESOLUTION = 128;
      const DYE_RESOLUTION = window.innerWidth < 768 ? 384 : 512;
      const SMOKE_LIFETIME_MS = 1500;
      const DENSITY_DISSIPATION = 3.85;
      const VELOCITY_DISSIPATION = 2.2;
      const PRESSURE = 0.8;
      const PRESSURE_ITERATIONS = 14;
      const CURL = 28;
      const SPLAT_RADIUS = 0.2;
      const SPLAT_FORCE = 4200;

      const clearFBO = (target: FBO | null) => {
        if (!target) return;
        gl!.bindFramebuffer(gl!.FRAMEBUFFER, target.fbo);
        gl!.viewport(0, 0, target.width, target.height);
        gl!.clearColor(0, 0, 0, 0);
        gl!.clear(gl!.COLOR_BUFFER_BIT);
      };

      const clearSimulationBuffers = () => {
        if (dye) {
          clearFBO(dye.read);
          clearFBO(dye.write);
        }
        if (velocity) {
          clearFBO(velocity.read);
          clearFBO(velocity.write);
        }
        if (pressure) {
          clearFBO(pressure.read);
          clearFBO(pressure.write);
        }
        clearFBO(divergence);
        clearFBO(curl);
      };

      const filtering = supportLinearFiltering ? gl.LINEAR : gl.NEAREST;

      let dye: DoubleFBO | null = null;
      let velocity: DoubleFBO | null = null;
      let divergence: FBO | null = null;
      let curl: FBO | null = null;
      let pressure: DoubleFBO | null = null;

      const initFramebuffers = () => {
        destroyDoubleFBO(dye);
        destroyDoubleFBO(velocity);
        destroyFBO(divergence);
        destroyFBO(curl);
        destroyDoubleFBO(pressure);

        const simRes = getResolution(SIM_RESOLUTION);
        const dyeRes = getResolution(DYE_RESOLUTION);

        dye = createDoubleFBO(
          dyeRes.width,
          dyeRes.height,
          formatRGBA.internalFormat,
          formatRGBA.format,
          halfFloatTexType,
          filtering
        );
        velocity = createDoubleFBO(
          simRes.width,
          simRes.height,
          formatRG.internalFormat,
          formatRG.format,
          halfFloatTexType,
          filtering
        );
        divergence = createFBO(
          simRes.width,
          simRes.height,
          formatR.internalFormat,
          formatR.format,
          halfFloatTexType,
          gl!.NEAREST
        );
        curl = createFBO(
          simRes.width,
          simRes.height,
          formatR.internalFormat,
          formatR.format,
          halfFloatTexType,
          gl!.NEAREST
        );
        pressure = createDoubleFBO(
          simRes.width,
          simRes.height,
          formatR.internalFormat,
          formatR.format,
          halfFloatTexType,
          gl!.NEAREST
        );
      };

      initFramebuffers();

      const correctRadius = (radius: number) => {
        const aspectRatio = canvas.width / Math.max(1, canvas.height);
        return aspectRatio > 1 ? radius * aspectRatio : radius;
      };

      const splat = (x: number, y: number, dx: number, dy: number, color: [number, number, number]) => {
        if (!velocity || !dye) return;
        splatProgram.bind();
        gl!.uniform1i(splatProgram.uniforms.uTarget, velocity.read.attach(0));
        gl!.uniform1f(splatProgram.uniforms.aspectRatio, canvas.width / Math.max(1, canvas.height));
        gl!.uniform2f(splatProgram.uniforms.point, x, y);
        gl!.uniform3f(splatProgram.uniforms.color, dx, dy, 0.0);
        gl!.uniform1f(splatProgram.uniforms.radius, correctRadius(SPLAT_RADIUS / 100));
        blit(velocity.write);
        velocity.swap();

        gl!.uniform1i(splatProgram.uniforms.uTarget, dye.read.attach(0));
        gl!.uniform3f(splatProgram.uniforms.color, color[0], color[1], color[2]);
        blit(dye.write);
        dye.swap();
      };

      const step = (dt: number) => {
        if (!velocity || !dye || !divergence || !curl || !pressure) return;
        gl!.disable(gl!.BLEND);

        curlProgram.bind();
        gl!.uniform2f(curlProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl!.uniform1i(curlProgram.uniforms.uVelocity, velocity.read.attach(0));
        blit(curl);

        vorticityProgram.bind();
        gl!.uniform2f(vorticityProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl!.uniform1i(vorticityProgram.uniforms.uVelocity, velocity.read.attach(0));
        gl!.uniform1i(vorticityProgram.uniforms.uCurl, curl.attach(1));
        gl!.uniform1f(vorticityProgram.uniforms.curl, CURL);
        gl!.uniform1f(vorticityProgram.uniforms.dt, dt);
        blit(velocity.write);
        velocity.swap();

        divergenceProgram.bind();
        gl!.uniform2f(divergenceProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl!.uniform1i(divergenceProgram.uniforms.uVelocity, velocity.read.attach(0));
        blit(divergence);

        clearProgram.bind();
        gl!.uniform1i(clearProgram.uniforms.uTexture, pressure.read.attach(0));
        gl!.uniform1f(clearProgram.uniforms.value, PRESSURE);
        blit(pressure.write);
        pressure.swap();

        pressureProgram.bind();
        gl!.uniform2f(pressureProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl!.uniform1i(pressureProgram.uniforms.uDivergence, divergence.attach(0));
        for (let i = 0; i < PRESSURE_ITERATIONS; i++) {
          gl!.uniform1i(pressureProgram.uniforms.uPressure, pressure.read.attach(1));
          blit(pressure.write);
          pressure.swap();
        }

        gradientSubtractProgram.bind();
        gl!.uniform2f(gradientSubtractProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl!.uniform1i(gradientSubtractProgram.uniforms.uPressure, pressure.read.attach(0));
        gl!.uniform1i(gradientSubtractProgram.uniforms.uVelocity, velocity.read.attach(1));
        blit(velocity.write);
        velocity.swap();

        advectionProgram.bind();
        gl!.uniform2f(advectionProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl!.uniform2f(advectionProgram.uniforms.dyeTexelSize, velocity.texelSizeX, velocity.texelSizeY);
        const velocityId = velocity.read.attach(0);
        gl!.uniform1i(advectionProgram.uniforms.uVelocity, velocityId);
        gl!.uniform1i(advectionProgram.uniforms.uSource, velocityId);
        gl!.uniform1f(advectionProgram.uniforms.dt, dt);
        gl!.uniform1f(advectionProgram.uniforms.dissipation, VELOCITY_DISSIPATION);
        blit(velocity.write);
        velocity.swap();

        gl!.uniform2f(advectionProgram.uniforms.dyeTexelSize, dye.texelSizeX, dye.texelSizeY);
        gl!.uniform1i(advectionProgram.uniforms.uVelocity, velocity.read.attach(0));
        gl!.uniform1i(advectionProgram.uniforms.uSource, dye.read.attach(1));
        gl!.uniform1f(advectionProgram.uniforms.dissipation, DENSITY_DISSIPATION);
        blit(dye.write);
        dye.swap();
      };

      const render = (fadeFactor: number) => {
        if (!dye) return;
        gl!.viewport(0, 0, gl!.drawingBufferWidth, gl!.drawingBufferHeight);
        gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
        gl!.clearColor(0, 0, 0, 0);
        gl!.clear(gl!.COLOR_BUFFER_BIT);
        gl!.enable(gl!.BLEND);
        gl!.blendFunc(gl!.ONE, gl!.ONE_MINUS_SRC_ALPHA);

        displayProgram.bind();
        gl!.uniform1i(displayProgram.uniforms.uTexture, dye.read.attach(0));
        gl!.uniform1f(displayProgram.uniforms.uIntensity, intensity);
        gl!.uniform1f(displayProgram.uniforms.uFade, fadeFactor);
        blit(null);
      };

      const pointers = new Map<number, PointerState>();
      let colorPhase = Math.random() * RAINBOW_PALETTE.length;
      let lastActivityTime = performance.now();
      let lastFrameTime = performance.now();
      let rafId = 0;
      let isRunning = false;
      let isTextSelected = hasActiveTextSelection();

      const syncSelectionState = () => {
        isTextSelected = hasActiveTextSelection();
        if (isTextSelected) {
          pointers.clear();
        }
      };

      const wakeLoop = () => {
        lastActivityTime = performance.now();
        if (!isRunning && document.visibilityState !== 'hidden') {
          isRunning = true;
          lastFrameTime = performance.now();
          rafId = window.requestAnimationFrame(update);
        }
      };

      const updatePointerMove = (id: number, clientX: number, clientY: number) => {
        if (isTextSelected || hasActiveTextSelection()) {
          isTextSelected = true;
          pointers.clear();
          return;
        }
        const texX = clientX / Math.max(1, window.innerWidth);
        const texY = 1 - clientY / Math.max(1, window.innerHeight);
        let pointer = pointers.get(id);
        if (!pointer) {
          colorPhase += 0.35;
          pointer = {
            id,
            texcoordX: texX,
            texcoordY: texY,
            prevTexcoordX: texX,
            prevTexcoordY: texY,
            deltaX: 0,
            deltaY: 0,
            moved: false,
            colorPhase
          };
          pointers.set(id, pointer);
          wakeLoop();
          return;
        }

        const aspectRatio = canvas.width / Math.max(1, canvas.height);
        let dx = texX - pointer.texcoordX;
        let dy = texY - pointer.texcoordY;
        if (aspectRatio < 1) dx *= aspectRatio;
        if (aspectRatio > 1) dy /= aspectRatio;

        pointer.prevTexcoordX = pointer.texcoordX;
        pointer.prevTexcoordY = pointer.texcoordY;
        pointer.texcoordX = texX;
        pointer.texcoordY = texY;
        pointer.deltaX = dx;
        pointer.deltaY = dy;
        pointer.moved = Math.abs(dx) > 0.0001 || Math.abs(dy) > 0.0001;
        if (pointer.moved) {
          pointer.colorPhase += 0.065;
        }
        wakeLoop();
      };

      const onMouseMove = (e: MouseEvent) => {
        updatePointerMove(-1, e.clientX, e.clientY);
      };

      const onTouchStart = (e: TouchEvent) => {
        for (let i = 0; i < e.changedTouches.length; i++) {
          const t = e.changedTouches[i];
          pointers.delete(t.identifier);
          updatePointerMove(t.identifier, t.clientX, t.clientY);
        }
      };

      const onTouchMove = (e: TouchEvent) => {
        for (let i = 0; i < e.changedTouches.length; i++) {
          const t = e.changedTouches[i];
          updatePointerMove(t.identifier, t.clientX, t.clientY);
        }
      };

      const onTouchEnd = (e: TouchEvent) => {
        for (let i = 0; i < e.changedTouches.length; i++) {
          pointers.delete(e.changedTouches[i].identifier);
        }
      };

      const onResize = () => {
        if (resizeCanvas()) {
          initFramebuffers();
          wakeLoop();
        }
      };

      const onVisibilityChange = () => {
        if (document.visibilityState === 'hidden') {
          isRunning = false;
          window.cancelAnimationFrame(rafId);
          clearSimulationBuffers();
          gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
          gl!.clearColor(0, 0, 0, 0);
          gl!.clear(gl!.COLOR_BUFFER_BIT);
        }
      };

      const update = (now: number) => {
        if (!isRunning) return;
        const dt = Math.min((now - lastFrameTime) / 1000, 0.016667);
        lastFrameTime = now;

        if (resizeCanvas()) {
          initFramebuffers();
        }

        pointers.forEach((p) => {
          if (!p.moved || isTextSelected) {
            p.moved = false;
            return;
          }
          p.moved = false;
          const dist = Math.hypot(p.deltaX, p.deltaY);
          const steps = Math.min(4, Math.max(1, Math.ceil(dist * 35)));
          for (let s = 1; s <= steps; s++) {
            const frac = s / steps;
            const ix = p.prevTexcoordX + (p.texcoordX - p.prevTexcoordX) * frac;
            const iy = p.prevTexcoordY + (p.texcoordY - p.prevTexcoordY) * frac;
            const color = sampleRainbowColor(p.colorPhase + frac * 0.08);
            const vividColor: [number, number, number] = [
              color[0] * 1.15,
              color[1] * 1.15,
              color[2] * 1.15
            ];
            const force = SPLAT_FORCE / steps;
            splat(ix, iy, p.deltaX * force, p.deltaY * force, vividColor);
          }
        });

        const idleMs = now - lastActivityTime;
        if (idleMs >= SMOKE_LIFETIME_MS) {
          isRunning = false;
          clearSimulationBuffers();
          gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
          gl!.clearColor(0, 0, 0, 0);
          gl!.clear(gl!.COLOR_BUFFER_BIT);
          return;
        }

        // Smooth natural envelope reaching 0 right at 1500ms after pointer stops
        const fadeStartMs = 600;
        let fadeFactor = 1;
        if (idleMs > fadeStartMs) {
          const t = Math.min(1, (idleMs - fadeStartMs) / (SMOKE_LIFETIME_MS - fadeStartMs));
          const smooth = t * t * (3 - 2 * t);
          fadeFactor = 1 - smooth;
        }

        step(dt);
        render(fadeFactor);

        rafId = window.requestAnimationFrame(update);
      };

      window.addEventListener('mousemove', onMouseMove, { passive: true });
      window.addEventListener('touchstart', onTouchStart, { passive: true });
      window.addEventListener('touchmove', onTouchMove, { passive: true });
      window.addEventListener('touchend', onTouchEnd, { passive: true });
      window.addEventListener('mouseup', syncSelectionState, { passive: true });
      window.addEventListener('keyup', syncSelectionState, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });
      document.addEventListener('selectionchange', syncSelectionState);
      document.addEventListener('visibilitychange', onVisibilityChange);

      return () => {
        isRunning = false;
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('touchstart', onTouchStart);
        window.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('touchend', onTouchEnd);
        window.removeEventListener('mouseup', syncSelectionState);
        window.removeEventListener('keyup', syncSelectionState);
        window.removeEventListener('resize', onResize);
        document.removeEventListener('selectionchange', syncSelectionState);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        destroyDoubleFBO(dye);
        destroyDoubleFBO(velocity);
        destroyFBO(divergence);
        destroyFBO(curl);
        destroyDoubleFBO(pressure);
        gl!.deleteBuffer(vertexBuffer);
        gl!.deleteBuffer(indexBuffer);
        [
          clearProgram,
          displayProgram,
          splatProgram,
          advectionProgram,
          divergenceProgram,
          curlProgram,
          vorticityProgram,
          pressureProgram,
          gradientSubtractProgram
        ].forEach((p) => gl!.deleteProgram(p.program));
      };
    };

    const initCanvas2DFallback = (): (() => void) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return () => undefined;

      const MAX_LIFETIME_MS = 1500;
      const MAX_PUFFS = 75;

      interface Puff {
        x: number;
        y: number;
        vx: number;
        vy: number;
        radius: number;
        createdAt: number;
        color: [number, number, number];
        wobble: number;
      }

      const puffs: Puff[] = [];
      let colorPhase = Math.random() * RAINBOW_PALETTE.length;
      let lastX: number | null = null;
      let lastY: number | null = null;
      let lastFrameTime = performance.now();
      let rafId = 0;
      let isRunning = false;
      let isTextSelected = hasActiveTextSelection();

      const syncSelectionState = () => {
        isTextSelected = hasActiveTextSelection();
        if (isTextSelected) {
          lastX = null;
          lastY = null;
        }
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
        canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();

      const spawnPuffs = (x: number, y: number) => {
        if (isTextSelected || hasActiveTextSelection()) {
          isTextSelected = true;
          lastX = null;
          lastY = null;
          return;
        }
        const now = performance.now();
        const dx = lastX !== null ? x - lastX : 0;
        const dy = lastY !== null ? y - lastY : 0;
        lastX = x;
        lastY = y;
        colorPhase += 0.08;
        const color = sampleRainbowColor(colorPhase);
        const speed = Math.min(18, Math.hypot(dx, dy));
        const count = speed > 6 ? 2 : 1;

        for (let i = 0; i < count; i++) {
          if (puffs.length >= MAX_PUFFS) puffs.shift();
          puffs.push({
            x: x + (Math.random() - 0.5) * 10,
            y: y + (Math.random() - 0.5) * 10,
            vx: dx * 8 + (Math.random() - 0.5) * 45,
            vy: dy * 8 - 18 + (Math.random() - 0.5) * 45,
            radius: 24 + Math.min(22, speed * 1.1) + Math.random() * 12,
            createdAt: now,
            color,
            wobble: Math.random() * Math.PI * 2
          });
        }

        if (!isRunning && document.visibilityState !== 'hidden') {
          isRunning = true;
          lastFrameTime = now;
          rafId = window.requestAnimationFrame(draw);
        }
      };

      const draw = (now: number) => {
        if (!isRunning) return;
        const dt = Math.min((now - lastFrameTime) / 1000, 0.033);
        lastFrameTime = now;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (let i = puffs.length - 1; i >= 0; i--) {
          const p = puffs[i];
          const age = now - p.createdAt;
          if (age >= MAX_LIFETIME_MS) {
            puffs.splice(i, 1);
            continue;
          }
          const progress = age / MAX_LIFETIME_MS;
          const lifeRemaining = 1 - progress;
          p.wobble += 4.5 * dt;
          p.x += (p.vx + Math.cos(p.wobble) * 24) * dt;
          p.y += (p.vy + Math.sin(p.wobble) * 24) * dt;
          const damping = Math.pow(0.08, dt);
          p.vx *= damping;
          p.vy *= damping;
          p.radius += 26 * dt;

          const alpha = Math.pow(lifeRemaining, 1.75) * 0.28 * intensity;
          const r = Math.round(p.color[0] * 255);
          const g = Math.round(p.color[1] * 255);
          const b = Math.round(p.color[2] * 255);
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha})`);
          grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${alpha * 0.45})`);
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        if (puffs.length === 0) {
          isRunning = false;
          lastX = null;
          lastY = null;
          ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
          return;
        }
        rafId = window.requestAnimationFrame(draw);
      };

      const onMouseMove = (e: MouseEvent) => spawnPuffs(e.clientX, e.clientY);
      const onTouchMove = (e: TouchEvent) => {
        if (e.touches[0]) spawnPuffs(e.touches[0].clientX, e.touches[0].clientY);
      };
      const onVisibilityChange = () => {
        if (document.visibilityState === 'hidden') {
          isRunning = false;
          puffs.length = 0;
          window.cancelAnimationFrame(rafId);
          ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        }
      };

      window.addEventListener('mousemove', onMouseMove, { passive: true });
      window.addEventListener('touchmove', onTouchMove, { passive: true });
      window.addEventListener('mouseup', syncSelectionState, { passive: true });
      window.addEventListener('keyup', syncSelectionState, { passive: true });
      window.addEventListener('resize', resize, { passive: true });
      document.addEventListener('selectionchange', syncSelectionState);
      document.addEventListener('visibilitychange', onVisibilityChange);

      return () => {
        isRunning = false;
        puffs.length = 0;
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('mouseup', syncSelectionState);
        window.removeEventListener('keyup', syncSelectionState);
        window.removeEventListener('resize', resize);
        document.removeEventListener('selectionchange', syncSelectionState);
        document.removeEventListener('visibilitychange', onVisibilityChange);
      };
    };

    cleanupActive = initWebGLFluid() ?? initCanvas2DFallback();

    return () => {
      cleanupActive?.();
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[15] mix-blend-multiply"
      aria-hidden="true"
    />
  );
};
