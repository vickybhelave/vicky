const fs = require('fs');
const path = require('path');

function toBoldItalicSerif(str) {
  if (!str) return str;
  let result = '';
  for (const char of str) {
    const code = char.charCodeAt(0);
    if (code >= 0x41 && code <= 0x5a) {
      result += String.fromCodePoint(0x1D468 + (code - 0x41));
    } else if (code >= 0x61 && code <= 0x7a) {
      result += String.fromCodePoint(0x1D482 + (code - 0x61));
    } else {
      result += char;
    }
  }
  return result;
}

const componentDir = path.join(__dirname, '..', 'src', 'components');
const files = fs.readdirSync(componentDir).filter(f => f.endsWith('.tsx'));

const SKIP_FILES = new Set(['BackgroundCanvas.tsx', 'CursorGlow.tsx', 'ScrollProgressBar.tsx']);

for (const file of files) {
  if (SKIP_FILES.has(file)) continue;
  const filePath = path.join(componentDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // 1. Transform text between JSX tags: >text<
  // We match > followed by non-tag chars, then <
  content = content.replace(/>([^<>{}\n\r]+)</g, (match, text) => {
    // If it's only whitespace or symbols, skip
    if (!/[A-Za-z]/.test(text)) return match;
    // Don't transform if it looks like an expression or code symbol
    const trimmed = text.trim();
    if (trimmed.startsWith('//') && trimmed.length <= 3) return match;
    
    // Transform only the text portion, preserving surrounding whitespace
    const leadingWs = text.match(/^\s*/)[0];
    const trailingWs = text.match(/\s*$/)[0];
    const core = text.substring(leadingWs.length, text.length - trailingWs.length);
    
    return `>${leadingWs}${toBoldItalicSerif(core)}${trailingWs}<`;
  });

  // 2. Transform placeholder="..."
  content = content.replace(/(placeholder\s*=\s*["'])([^"']*)(["'])/g, (match, prefix, val, suffix) => {
    return `${prefix}${toBoldItalicSerif(val)}${suffix}`;
  });

  // 3. Transform aria-label="..."
  content = content.replace(/(aria-label\s*=\s*["'])([^"']*)(["'])/g, (match, prefix, val, suffix) => {
    return `${prefix}${toBoldItalicSerif(val)}${suffix}`;
  });

  // 4. Transform title="..." for tooltips / labels
  content = content.replace(/(title\s*=\s*["'])([^"']*)(["'])/g, (match, prefix, val, suffix) => {
    return `${prefix}${toBoldItalicSerif(val)}${suffix}`;
  });

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Transformed ${file}`);
}

console.log('All components successfully processed!');
