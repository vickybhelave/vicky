import React from 'react';
import { Palette, RotateCcw, ArrowUp, ArrowDown, Eye, EyeOff, Sparkles } from 'lucide-react';
import { SectionKey, UiSettings } from '../../types';
import { DEFAULT_UI_SETTINGS } from '../../utils/themeEngine';
import { AdminSectionHeader, CmsEditorProps, cardCls, inputCls, labelCls, moveArrayItem } from './adminShared';

const SECTION_LABELS: Record<SectionKey, string> = {
  hero: 'Hero & Portrait',
  about: 'About Me',
  skills: 'Technical Skills',
  projects: 'Featured Projects',
  experience: 'Work Experience',
  education: 'Education Timeline',
  certificates: 'Certificates',
  contact: 'Contact Me & Form',
};

export const AdminThemeCustomizer: React.FC<CmsEditorProps> = ({ snapshot, onChange }) => {
  const ui = snapshot.uiSettings;

  const updateUi = (patch: Partial<UiSettings>) => {
    onChange((prev) => ({
      ...prev,
      uiSettings: { ...prev.uiSettings, ...patch },
    }));
  };

  const resetUi = () => {
    onChange((prev) => ({
      ...prev,
      uiSettings: {
        ...DEFAULT_UI_SETTINGS,
        sectionOrder: [...DEFAULT_UI_SETTINGS.sectionOrder],
        sectionVisibility: { ...DEFAULT_UI_SETTINGS.sectionVisibility },
      },
    }));
  };

  return (
    <div className="space-y-5">
      <AdminSectionHeader
        title="UI Theme & Layout Customizer"
        subtitle="Customize theme mode, colors, typography, button & card styles, spacing, animations, navbar/footer appearance, and section ordering."
        action={
          <button
            type="button"
            onClick={resetUi}
            className="px-3.5 py-2 rounded-xl border border-zinc-200 bg-white hover:border-[#FF6A00] text-zinc-700 hover:text-[#FF6A00] text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Theme
          </button>
        }
      />

      {/* Theme Mode & Color Palette */}
      <div className={`${cardCls} space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-[#FF6A00]" />
            <h3 className="text-sm font-bold text-zinc-900">Color Mode & Palette</h3>
          </div>
          <div className="inline-flex rounded-xl border border-zinc-200 bg-zinc-100 p-1">
            {(['light', 'dark'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => updateUi({ colorMode: mode })}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold capitalize cursor-pointer ${
                  ui.colorMode === mode ? 'bg-white text-zinc-900 shadow-2xs' : 'text-zinc-500'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {(
            [
              ['primaryColor', 'Primary Color'],
              ['secondaryColor', 'Secondary Color'],
              ['backgroundColor', 'Background'],
              ['surfaceColor', 'Card Surface'],
              ['textColor', 'Text Color'],
            ] as const
          ).map(([field, label]) => (
            <div key={field}>
              <label className={labelCls}>{label}</label>
              <div className="flex items-center gap-1.5">
                <input
                  type="color"
                  value={ui[field]}
                  onChange={(e) => updateUi({ [field]: e.target.value })}
                  className="h-9 w-10 rounded-lg border border-zinc-200 cursor-pointer bg-white p-0.5 shrink-0"
                />
                <input
                  value={ui[field]}
                  onChange={(e) => updateUi({ [field]: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Typography, Buttons, Cards, Spacing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className={`${cardCls} space-y-4`}>
          <h3 className="text-sm font-bold text-zinc-900">Typography & Geometry</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Font Family</label>
              <select
                value={ui.fontFamily}
                onChange={(e) => updateUi({ fontFamily: e.target.value as UiSettings['fontFamily'] })}
                className={inputCls}
              >
                <option value="modern">Space Grotesk / Modern (Default)</option>
                <option value="inter">Inter Clean Sans</option>
                <option value="poppins">Poppins Geometric</option>
                <option value="space">Space Display</option>
                <option value="mono">JetBrains Mono</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Font Scale ({Math.round(ui.fontScale * 100)}%)</label>
              <input
                type="range"
                min={0.85}
                max={1.15}
                step={0.05}
                value={ui.fontScale}
                onChange={(e) => updateUi({ fontScale: Number(e.target.value) })}
                className="w-full accent-[#FF6A00] mt-2"
              />
            </div>
            <div>
              <label className={labelCls}>Button Style</label>
              <select
                value={ui.buttonStyle}
                onChange={(e) => updateUi({ buttonStyle: e.target.value as UiSettings['buttonStyle'] })}
                className={inputCls}
              >
                <option value="rounded">Rounded Corners</option>
                <option value="pill">Pill Buttons</option>
                <option value="sharp">Sharp Technical</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Card Appearance</label>
              <select
                value={ui.cardStyle}
                onChange={(e) => updateUi({ cardStyle: e.target.value as UiSettings['cardStyle'] })}
                className={inputCls}
              >
                <option value="elevated">Elevated Shadow</option>
                <option value="bordered">Crisp Bordered</option>
                <option value="glass">Glassmorphism Blur</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Card Border Radius ({ui.borderRadius}px)</label>
              <input
                type="range"
                min={8}
                max={48}
                step={2}
                value={ui.borderRadius}
                onChange={(e) => updateUi({ borderRadius: Number(e.target.value) })}
                className="w-full accent-[#FF6A00] mt-2"
              />
            </div>
            <div>
              <label className={labelCls}>Container Width</label>
              <select
                value={ui.containerWidth}
                onChange={(e) => updateUi({ containerWidth: e.target.value as UiSettings['containerWidth'] })}
                className={inputCls}
              >
                <option value="full">Full (1600px Default)</option>
                <option value="wide">Wide (1400px)</option>
                <option value="standard">Compact (1200px)</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Section Spacing</label>
              <select
                value={ui.sectionSpacing}
                onChange={(e) => updateUi({ sectionSpacing: e.target.value as UiSettings['sectionSpacing'] })}
                className={inputCls}
              >
                <option value="compact">Compact</option>
                <option value="normal">Normal (Default)</option>
                <option value="spacious">Spacious</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Navbar Style</label>
              <select
                value={ui.navbarStyle}
                onChange={(e) => updateUi({ navbarStyle: e.target.value as UiSettings['navbarStyle'] })}
                className={inputCls}
              >
                <option value="solid">Solid Surface (Default)</option>
                <option value="glass">Frosted Glass</option>
                <option value="minimal">Minimal Flat</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Footer Appearance</label>
              <select
                value={ui.footerStyle}
                onChange={(e) => updateUi({ footerStyle: e.target.value as UiSettings['footerStyle'] })}
                className={inputCls}
              >
                <option value="dark">Dark Charcoal (Default)</option>
                <option value="light">Light Surface</option>
                <option value="accent">Deep Black Accent</option>
              </select>
            </div>
          </div>

          <div className="pt-2 border-t border-zinc-100 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-900">
              <Sparkles className="w-3.5 h-3.5 text-[#FF6A00]" />
              Interactive Effects & Animations
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(
                [
                  ['animationsEnabled', 'Scroll Animations'],
                  ['smokeCursorEnabled', 'Smoke Cursor'],
                  ['introLoaderEnabled', 'Welcome Loader'],
                ] as const
              ).map(([field, label]) => (
                <label
                  key={field}
                  className="flex items-center justify-between px-3 py-2 rounded-xl border border-zinc-200 bg-zinc-50 text-xs font-semibold cursor-pointer"
                >
                  <span>{label}</span>
                  <input
                    type="checkbox"
                    checked={ui[field] !== false}
                    onChange={(e) => updateUi({ [field]: e.target.checked })}
                    className="accent-[#FF6A00] w-4 h-4"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Section Order & Visibility */}
        <div className={`${cardCls} space-y-3`}>
          <div>
            <h3 className="text-sm font-bold text-zinc-900">Homepage Section Ordering & Visibility</h3>
            <p className="text-[11px] text-zinc-500 mt-0.5">
              Reorder sections vertically or hide/show entire portfolio blocks without editing code.
            </p>
          </div>
          <div className="space-y-2">
            {ui.sectionOrder.map((key, idx) => {
              const isVisible = ui.sectionVisibility[key] !== false;
              return (
                <div
                  key={key}
                  className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 px-3 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50/70"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#FF6A00] shrink-0">0{idx + 1}</span>
                    <span className="text-xs sm:text-sm font-bold text-zinc-900 truncate">
                      {SECTION_LABELS[key] || key}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        updateUi({
                          sectionVisibility: {
                            ...ui.sectionVisibility,
                            [key]: !isVisible,
                          },
                        })
                      }
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold flex items-center gap-1 cursor-pointer ${
                        isVisible
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-zinc-200 border-zinc-300 text-zinc-600'
                      }`}
                    >
                      {isVisible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {isVisible ? 'Shown' : 'Hidden'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateUi({ sectionOrder: moveArrayItem(ui.sectionOrder, idx, idx - 1) })
                      }
                      disabled={idx === 0}
                      className="p-1.5 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-100 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateUi({ sectionOrder: moveArrayItem(ui.sectionOrder, idx, idx + 1) })
                      }
                      disabled={idx === ui.sectionOrder.length - 1}
                      className="p-1.5 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-100 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
