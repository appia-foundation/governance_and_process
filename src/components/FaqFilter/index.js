import React, {useEffect, useRef, useState} from 'react';
import styles from './styles.module.css';

// Filters the FAQ's <details> items as you type, and hides empty groups.
export default function FaqFilter() {
  const [q, setQ] = useState('');
  const [count, setCount] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const article = ref.current && ref.current.closest('article');
    if (!article) return;
    const items = Array.from(article.querySelectorAll('.markdown details'));
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    items.forEach((d) => {
      const hit = words.every((w) => d.textContent.toLowerCase().includes(w));
      d.style.display = hit ? '' : 'none';
      if (hit) shown += 1;
    });
    Array.from(article.querySelectorAll('.markdown h2')).forEach((h) => {
      let el = h.nextElementSibling;
      let any = false;
      while (el && el.tagName !== 'H2') {
        if (el.tagName === 'DETAILS' && el.style.display !== 'none') any = true;
        el = el.nextElementSibling;
      }
      h.style.display = any ? '' : 'none';
    });
    setCount(words.length ? shown : null);
  }, [q]);

  return (
    <div className={styles.box} ref={ref}>
      <label htmlFor="faq-filter" className={styles.label}>Search the FAQ</label>
      <input
        id="faq-filter"
        type="search"
        className={styles.input}
        placeholder="Type a word, e.g. agenda, objection, email, vote"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <span className={styles.count} aria-live="polite">
        {count === null ? 'Click a question to see the answer.' : `${count} matching question${count === 1 ? '' : 's'}`}
      </span>
    </div>
  );
}
