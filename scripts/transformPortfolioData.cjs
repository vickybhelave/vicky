const fs = require('fs');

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

const filePath = 'src/data/portfolioData.ts';
const content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

const SKIP_KEYS = new Set([
  'id', 'number', 'liveUrl', 'githubUrl', 'verifyUrl', 'websiteUrl',
  'certificateUrl', 'github', 'linkedin', 'resumeUrl', 'image', 'images',
  'portraitImage', 'icon', 'color', 'email', 'personalEmail', 'supportEmail',
  'raw', 'ping', 'uptime', 'status', 'workMode'
]);

const SECTION_IDS = new Set([
  'hero', 'about', 'skills', 'projects', 'experience', 'education', 'certificates', 'contact', 'services', 'all', 'frontend', 'backend', 'database', 'ai-tools'
]);

let inSkipArray = false;

const convertedLines = lines.map((line, idx) => {
  // If line starts with an import statement or type definition, skip
  if (/^\s*import\s/.test(line) || /^\s*export\s+interface\s/.test(line)) {
    return line;
  }

  // Check if line defines an ignored key
  for (const key of SKIP_KEYS) {
    const regex = new RegExp(`^\\s*${key}\\s*:`);
    if (regex.test(line)) {
      if (line.includes('[') && !line.includes(']')) {
        inSkipArray = true;
      }
      return line;
    }
  }

  if (inSkipArray) {
    if (line.includes(']')) inSkipArray = false;
    return line;
  }

  // Check section metadata keys e.g. "hero: {"
  if (/^\s*(hero|about|skills|projects|experience|education|certificates|contact|services)\s*:\s*\{/.test(line)) {
    return line;
  }

  // Transform string literals inside this line
  return line.replace(/(["'])(.*?)\1/g, (match, quote, str) => {
    // If it's a URL, file path, color, or email, skip
    if (
      str.startsWith('http://') ||
      str.startsWith('https://') ||
      str.startsWith('/') ||
      str.startsWith('#') ||
      str.includes('@') ||
      str.startsWith('../')
    ) {
      return match;
    }

    // Skip section IDs
    if (SECTION_IDS.has(str)) {
      return match;
    }

    // Convert Latin text to Bold Italic Serif
    return quote + toBoldItalicSerif(str) + quote;
  });
});

fs.writeFileSync(filePath, convertedLines.join('\n'), 'utf8');
console.log('Successfully transformed portfolioData.ts to Unicode Bold Italic Serif!');
