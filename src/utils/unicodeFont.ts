import { useEffect } from 'react';

const NEEDS_UNICODE_REGEX = /[A-Za-z0-9\u{1D468}-\u{1D49B}\u210E]/u;

/**
 * Converts standard Latin letters (A-Z, a-z), digits (0-9), and Mathematical Bold Italic characters
 * into upright Mathematical Bold Serif characters (matching 𝐈’𝐦 𝐕𝐢𝐜𝐤𝐲... 𝟑...).
 * Idempotent: Characters already in upright Bold Serif remain unchanged.
 */
export function toBoldSerif(str: string): string {
  if (!str) return str;
  let result = '';
  for (const char of str) {
    const code = char.codePointAt(0);
    if (code === undefined) continue;
    if (code >= 0x41 && code <= 0x5a) {
      // 'A' to 'Z' -> U+1D400 to U+1D419
      result += String.fromCodePoint(0x1D400 + (code - 0x41));
    } else if (code >= 0x61 && code <= 0x7a) {
      // 'a' to 'z' -> U+1D41A to U+1D433
      result += String.fromCodePoint(0x1D41A + (code - 0x61));
    } else if (code >= 0x30 && code <= 0x39) {
      // '0' to '9' -> U+1D7CE to U+1D7D7
      result += String.fromCodePoint(0x1D7CE + (code - 0x30));
    } else if (code >= 0x1D468 && code <= 0x1D49B) {
      // Existing Bold Italic Serif -> Upright Bold Serif
      result += String.fromCodePoint(0x1D400 + (code - 0x1D468));
    } else if (code === 0x210e) {
      // Planck constant italic 'h' -> Upright Bold Serif '𝐡'
      result += String.fromCodePoint(0x1D421);
    } else {
      result += char;
    }
  }
  return result;
}

export const toBoldItalicSerif = toBoldSerif;

// Elements whose text contents should NOT be transformed
const IGNORED_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'PATH', 'IFRAME', 'CANVAS']);

/**
 * Traverses a DOM node recursively and transforms all visible text nodes and input placeholders.
 */
export function transformDomToUnicodeBoldItalic(root: Node = document.body): void {
  if (typeof window === 'undefined' || !root) return;

  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
    {
      acceptNode(node: Node) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const el = node as HTMLElement;
          if (IGNORED_TAGS.has(el.tagName) || el.hasAttribute('data-no-unicode')) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
        if (node.nodeType === Node.TEXT_NODE) {
          const parent = node.parentElement;
          if (parent && (IGNORED_TAGS.has(parent.tagName) || parent.closest('[data-no-unicode]'))) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
        return NodeFilter.FILTER_SKIP;
      }
    }
  );

  const textNodesToUpdate: { node: Text; newText: string }[] = [];
  const inputsToUpdate: { el: HTMLInputElement | HTMLTextAreaElement; newPlaceholder: string }[] = [];

  let current = walker.nextNode();
  while (current) {
    if (current.nodeType === Node.TEXT_NODE) {
      const textNode = current as Text;
      const text = textNode.nodeValue || '';
      if (NEEDS_UNICODE_REGEX.test(text)) {
        const converted = toBoldSerif(text);
        if (converted !== text) {
          textNodesToUpdate.push({ node: textNode, newText: converted });
        }
      }
    } else if (current.nodeType === Node.ELEMENT_NODE) {
      const el = current as HTMLElement;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        const inputEl = el as HTMLInputElement | HTMLTextAreaElement;
        const ph = inputEl.getAttribute('placeholder');
        if (ph && NEEDS_UNICODE_REGEX.test(ph)) {
          const converted = toBoldSerif(ph);
          if (converted !== ph) {
            inputsToUpdate.push({ el: inputEl, newPlaceholder: converted });
          }
        }
      }
    }
    current = walker.nextNode();
  }

  // Batch update without triggering infinite mutation cycles
  for (const item of textNodesToUpdate) {
    item.node.nodeValue = item.newText;
  }
  for (const item of inputsToUpdate) {
    item.el.setAttribute('placeholder', item.newPlaceholder);
  }

  // Also convert page title if it has standard letters or bold italic chars
  if (document.title && NEEDS_UNICODE_REGEX.test(document.title)) {
    document.title = toBoldSerif(document.title);
  }
}

/**
 * React Hook that keeps all visible text on the page automatically formatted in upright Unicode Bold Serif.
 */
export function useUnicodeBoldItalicText(): void {
  useEffect(() => {
    let isTransforming = false;

    const runTransform = () => {
      if (isTransforming) return;
      isTransforming = true;
      try {
        transformDomToUnicodeBoldItalic(document.body);
      } finally {
        isTransforming = false;
      }
    };

    // Initial transform
    runTransform();

    // Observe mutations for any newly mounted components, route changes, or dynamic modals
    const observer = new MutationObserver((mutations) => {
      let shouldRun = false;
      for (const mutation of mutations) {
        if (mutation.type === 'characterData') {
          const val = mutation.target.nodeValue || '';
          if (NEEDS_UNICODE_REGEX.test(val)) {
            shouldRun = true;
            break;
          }
        } else if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          shouldRun = true;
          break;
        }
      }

      if (shouldRun) {
        observer.disconnect();
        runTransform();
        observer.observe(document.body, {
          childList: true,
          subtree: true,
          characterData: true
        });
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });

    return () => {
      observer.disconnect();
    };
  }, []);
}
