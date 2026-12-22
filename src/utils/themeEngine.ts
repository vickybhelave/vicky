import { UiSettings } from '../types';

export const DEFAULT_UI_SETTINGS: UiSettings = {
  colorMode: 'light',
  primaryColor: '#FF6A00',
  secondaryColor: '#4f46e5',
  backgroundColor: '#ebedf2',
  surfaceColor: '#ffffff',
  textColor: '#09090b',
  fontFamily: 'modern',
  fontScale: 1,
  buttonStyle: 'rounded',
  cardStyle: 'elevated',
  borderRadius: 28,
  sectionSpacing: 'normal',
  containerWidth: 'full',
  animationsEnabled: true,
  smokeCursorEnabled: true,
  introLoaderEnabled: true,
  navbarStyle: 'solid',
  footerStyle: 'dark',
  sectionOrder: [
    'hero',
    'about',
    'skills',
    'projects',
    'experience',
    'education',
    'certificates',
    'contact'
  ],
  sectionVisibility: {
    hero: true,
    about: true,
    skills: true,
    projects: true,
    experience: true,
    education: true,
    certificates: true,
    contact: true
  }
};

export function isDefaultUiSettings(ui: UiSettings): boolean {
  return (
    ui.colorMode === DEFAULT_UI_SETTINGS.colorMode &&
    ui.primaryColor.toLowerCase() === DEFAULT_UI_SETTINGS.primaryColor.toLowerCase() &&
    ui.secondaryColor.toLowerCase() === DEFAULT_UI_SETTINGS.secondaryColor.toLowerCase() &&
    ui.backgroundColor.toLowerCase() === DEFAULT_UI_SETTINGS.backgroundColor.toLowerCase() &&
    ui.surfaceColor.toLowerCase() === DEFAULT_UI_SETTINGS.surfaceColor.toLowerCase() &&
    ui.textColor.toLowerCase() === DEFAULT_UI_SETTINGS.textColor.toLowerCase() &&
    ui.fontFamily === DEFAULT_UI_SETTINGS.fontFamily &&
    Math.abs(ui.fontScale - DEFAULT_UI_SETTINGS.fontScale) < 0.001 &&
    ui.buttonStyle === DEFAULT_UI_SETTINGS.buttonStyle &&
    ui.cardStyle === DEFAULT_UI_SETTINGS.cardStyle &&
    ui.borderRadius === DEFAULT_UI_SETTINGS.borderRadius &&
    ui.sectionSpacing === DEFAULT_UI_SETTINGS.sectionSpacing &&
    ui.containerWidth === DEFAULT_UI_SETTINGS.containerWidth &&
    ui.navbarStyle === DEFAULT_UI_SETTINGS.navbarStyle &&
    ui.footerStyle === DEFAULT_UI_SETTINGS.footerStyle
  );
}

export function applyUiSettings(settings?: Partial<UiSettings> | null): void {
  if (typeof document === 'undefined') return;
  const ui: UiSettings = {
    ...DEFAULT_UI_SETTINGS,
    ...(settings || {}),
    sectionOrder:
      Array.isArray(settings?.sectionOrder) && settings.sectionOrder.length > 0
        ? settings.sectionOrder
        : DEFAULT_UI_SETTINGS.sectionOrder,
    sectionVisibility: {
      ...DEFAULT_UI_SETTINGS.sectionVisibility,
      ...(settings?.sectionVisibility || {})
    }
  };

  const root = document.documentElement;
  const effectiveBg =
    ui.colorMode === 'dark' && ui.backgroundColor.toLowerCase() === '#ebedf2'
      ? '#09090b'
      : ui.backgroundColor;
  const effectiveSurface =
    ui.colorMode === 'dark' && ui.surfaceColor.toLowerCase() === '#ffffff'
      ? '#13131a'
      : ui.surfaceColor;
  const effectiveText =
    ui.colorMode === 'dark' && ui.textColor.toLowerCase() === '#09090b'
      ? '#f4f4f5'
      : ui.textColor;

  root.style.setProperty('--cms-primary', ui.primaryColor);
  root.style.setProperty('--cms-secondary', ui.secondaryColor);
  root.style.setProperty('--cms-bg', effectiveBg);
  root.style.setProperty('--cms-surface', effectiveSurface);
  root.style.setProperty('--cms-text', effectiveText);
  root.style.setProperty('--cms-radius', `${ui.borderRadius}px`);
  root.style.setProperty(
    '--cms-btn-radius',
    ui.buttonStyle === 'pill' ? '9999px' : ui.buttonStyle === 'sharp' ? '4px' : '12px'
  );
  root.style.setProperty(
    '--cms-container-max',
    ui.containerWidth === 'standard' ? '1280px' : ui.containerWidth === 'wide' ? '1440px' : '1600px'
  );
  root.style.setProperty(
    '--cms-section-gap',
    ui.sectionSpacing === 'compact' ? '0.85rem' : ui.sectionSpacing === 'spacious' ? '3.25rem' : '1.5rem'
  );
  root.style.setProperty(
    '--cms-font-scale',
    String(Math.min(1.2, Math.max(0.85, Number(ui.fontScale || 1))))
  );

  root.dataset.cmsTheme = ui.colorMode;
  root.dataset.cmsFont = ui.fontFamily;
  root.dataset.cmsButton = ui.buttonStyle;
  root.dataset.cmsCard = ui.cardStyle;
  root.dataset.cmsNavbar = ui.navbarStyle;
  root.dataset.cmsFooter = ui.footerStyle;
  root.dataset.cmsSpacing = ui.sectionSpacing;
  root.dataset.cmsContainer = ui.containerWidth;
  root.dataset.cmsCustom = isDefaultUiSettings(ui) ? 'false' : 'true';
}
