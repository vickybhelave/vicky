import { useEffect } from 'react';

/**
 * Converts standard Latin letters (A-Z, a-z) into Unicode Mathematical Bold Italic Serif characters.
 * Preserves numbers, punctuation, spaces, emojis, and characters that do not have bold italic equivalents.
 * Idempotent: Characters already in bold italic remain unchanged.
 */
export function toBoldItalicSerif(str: string): string {
  if (!str) return str;
  let result = '';
  for (const char of str) {
    const code = char.charCodeAt(0);
    if (code >= 0x41 && code <= 0x5a) {
      // 'A' to 'Z' -> U+1D468 to U+1D481
      result += String.fromCodePoint(0x1D468 + (code - 0x41));
    } else if (code >= 0x61 && code <= 0x7a) {
      // 'a' to 'z' -> U+1D482 to U+1D49B
      result += String.fromCodePoint(0x1D482 + (code - 0x61));
    } else {
      result += char;
    }
  }
  return result;
}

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
      if (/[A-Za-z]/.test(text)) {
        const converted = toBoldItalicSerif(text);
        if (converted !== text) {
          textNodesToUpdate.push({ node: textNode, newText: converted });
        }
      }
    } else if (current.nodeType === Node.ELEMENT_NODE) {
      const el = current as HTMLElement;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        const inputEl = el as HTMLInputElement | HTMLTextAreaElement;
        const ph = inputEl.getAttribute('placeholder');
        if (ph && /[A-Za-z]/.test(ph)) {
          const converted = toBoldItalicSerif(ph);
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

  // Also convert page title if it has standard letters
  if (document.title && /[A-Za-z]/.test(document.title)) {
    document.title = toBoldItalicSerif(document.title);
  }
}

/**
 * React Hook that keeps all visible text on the page automatically formatted in Unicode Bold Italic Serif.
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
          if (/[A-Za-z]/.test(val)) {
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
