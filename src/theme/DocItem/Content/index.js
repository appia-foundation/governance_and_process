import React, {useEffect} from 'react';
import {useLocation} from '@docusaurus/router';
import Admonition from '@theme/Admonition';
import Content from '@theme-original/DocItem/Content';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import StageBar, {PAGE_STAGE} from '@site/src/components/StageBar';

function toPlain(node) {
  if (node.tagName === 'UL' || node.tagName === 'OL') {
    return Array.from(node.children).map((li) => `- ${toPlain(li)}`).join('\n');
  }
  const clone = node.cloneNode(true);
  clone.querySelectorAll('a').forEach((a) => {
    const text = a.textContent.trim();
    const href = a.getAttribute('href') || '';
    a.replaceWith(/^https?:/.test(href) && text !== href ? `${text} (${href})` : text);
  });
  return clone.textContent.trim();
}

async function copy(html, text, button) {
  const original = button.dataset.label;
  try {
    if (html && navigator.clipboard && window.ClipboardItem) {
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': new Blob([html], {type: 'text/html'}),
          'text/plain': new Blob([text], {type: 'text/plain'}),
        }),
      ]);
    } else {
      await navigator.clipboard.writeText(text);
    }
    button.textContent = 'Copied ✓';
  } catch (e) {
    button.textContent = 'Copy failed. Select the text instead.';
  }
  setTimeout(() => { button.textContent = original; }, 2000);
}

function makeButton(label, onClick, primary) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = primary ? 'email-copy-btn email-copy-primary' : 'email-copy-btn';
  b.textContent = label;
  b.dataset.label = label;
  b.addEventListener('click', () => onClick(b));
  return b;
}

// Adds "Copy email" and "Copy subject" buttons under each email template (E1, E2 ...).
function useEmailCopyButtons() {
  const {pathname} = useLocation();
  useEffect(() => {
    if (!/\/docs\/templates\/emails/.test(pathname)) return undefined;
    const root = document.querySelector('.markdown');
    if (!root) return undefined;
    const added = [];
    try {
      Array.from(root.querySelectorAll('h2'))
        .filter((h) => /^E\d+\./.test(h.textContent.trim()))
        .forEach((h) => {
          const section = [];
          for (let n = h.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) {
            if (n.classList.contains('email-copy-bar')) continue;
            section.push(n);
          }
          const subjectIdx = section.findIndex((n) => /^Subject:/.test(n.textContent.trim()));
          if (subjectIdx < 0) return;
          let end = section.findIndex((n, i) => i > subjectIdx && /^(When to send|Notes?:)/i.test(n.textContent.trim()));
          if (end < 0) end = section.length;
          const subject = section[subjectIdx].textContent.replace(/^Subject:\s*/, '').trim();
          const bodyNodes = section.slice(subjectIdx + 1, end);
          const body = bodyNodes.map(toPlain).join('\n\n');
          const html = bodyNodes.map((n) => n.outerHTML).join('');

          const bar = document.createElement('div');
          bar.className = 'email-copy-bar';
          bar.append(
            makeButton('Copy email', (b) => copy(html, `Subject: ${subject}\n\n${body}`, b), true),
            makeButton('Copy subject', (b) => copy(null, subject, b), false),
          );
          const last = bodyNodes[bodyNodes.length - 1] || section[subjectIdx];
          last.after(bar);
          added.push(bar);
        });
    } catch (e) {
      // Copy buttons are a convenience. Never break the page.
    }
    return () => added.forEach((n) => n.remove());
  }, [pathname]);
}

// This guide is a draft for Working Group adoption. The banner is injected above every page,
// rather than written into each file, so it can be removed in one place once the WG adopts it.
// Pages in the meeting cycle also show which stage they belong to.
export default function ContentWrapper(props) {
  useEmailCopyButtons();
  const {metadata} = useDoc();
  const stage = PAGE_STAGE[metadata.id];
  return (
    <>
      {stage && <StageBar current={stage} />}
      <Admonition type="caution" title="Draft for Working Group adoption. Items marked TO CONFIRM are proposals, not agreed rules." />
      <Content {...props} />
    </>
  );
}
