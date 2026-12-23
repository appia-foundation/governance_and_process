import React, {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import ContributionFlow from '@site/src/components/ContributionFlow';
import MeetingCycle from '@site/src/components/MeetingCycle';

import styles from './index.module.css';

const SITUATIONS = [
  { icon: '📝', accent: 'navy', title: 'I want to propose a change to a specification', cta: 'Raise a contribution against the baseline', to: '/docs/contributions/submitting' },
  { icon: '📅', accent: 'blue', title: 'I am chairing a meeting next week', cta: 'Build and circulate the agenda', to: '/docs/meetings/agenda' },
  { icon: '✏️', accent: 'teal', title: 'I am an editor with contributions and comments to handle', cta: 'What editors may and may not do', to: '/docs/roles/editors' },
  { icon: '⚖️', accent: 'amber', title: 'There are two competing drafts for the same text', cta: 'Agree the baseline first', to: '/docs/governance/baseline' },
  { icon: '🙋', accent: 'navy', title: 'I think the process was not followed', cta: 'Raise it, then appeal if needed', to: '/docs/governance/decision-making#if-you-think-the-process-was-not-followed' },
  { icon: '🧭', accent: 'teal', title: 'I am new to GitHub\'s web workflow', cta: 'GitHub quick reference for issues and edits', to: '/docs/github/how-to' },
  { icon: '📋', accent: 'blue', title: 'I need a template', cta: 'Agenda, minutes, contribution, emails', to: '/docs/templates' },
];

const SECTIONS = [
  { title: 'Getting started', description: 'The rules every participant should know, and where they come from.', to: '/docs/getting-started' },
  { title: 'Governance', description: 'Who does what, how decisions are made, and what the baseline is.', to: '/docs/governance/structure' },
  { title: 'Roles and responsibilities', description: 'What the Chair, Vice Chair, task force leads, editors and contributors each do.', to: '/docs/roles' },
  { title: 'Contributions', description: 'How to submit, how contributions are reviewed, and how comments are dispositioned.', to: '/docs/contributions/overview' },
  { title: 'Meetings', description: 'The meeting cycle, setting the agenda, running the meeting and taking minutes.', to: '/docs/meetings/cycle' },
  { title: 'Working in GitHub', description: 'Quick reference for issues, edits and pull requests, plus where things live.', to: '/docs/github/how-to' },
  { title: 'Templates', description: 'Copy-ready agenda, minutes, contribution, comment resolution and email templates.', to: '/docs/templates' },
  { title: 'FAQ', description: 'Short answers to the questions that come up most.', to: '/docs/reference/faq' },
  { title: 'Sources', description: 'Which rule comes from the Charter, and how other standards bodies do it.', to: '/docs/reference/sources' },
];

function HomepageHeader() {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <p className={styles.eyebrow}>Appia Foundation Working Groups</p>
        <Heading as="h1" className="hero__title">
          Governance and Process
        </Heading>
        <p className="hero__subtitle">
          One shared way of working: how contributions are made against a baseline, circulated before
          meetings, presented, decided and recorded, so every participant gets a fair hearing.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/getting-started">
            Start here
          </Link>
          <a className={styles.textButton} href="#how-contributions-work">
            See the steps
          </a>
        </div>
      </div>
    </header>
  );
}

function Situations() {
  return (
    <section className={styles.situations} id="situations">
      <div className="container">
        <Heading as="h2">What do you need to do?</Heading>
        <p className={styles.lede}>Pick the situation you are in. Each page says who does what, by when, and how it is recorded.</p>
        <div className={styles.situationGrid}>
          {SITUATIONS.map((item) => (
            <Link key={item.to} className={clsx(styles.situationCard, styles[item.accent])} to={item.to}>
              <span className={styles.icon} aria-hidden="true">{item.icon}</span>
              <Heading as="h3">{item.title}</Heading>
              <span className={styles.cta}>{item.cta} →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cards({title, items, id}) {
  return (
    <section className={styles.sections} id={id}>
      <div className="container">
        <Heading as="h2">{title}</Heading>
        <div className={styles.sectionGrid}>
          {items.map((item) => (
            <Link key={item.to} className={styles.sectionCard} to={item.to}>
              <Heading as="h3">{item.title}</Heading>
              <p>{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// "On this page" menu: numbered, sticky, and highlights the section you are reading.
const TOC = [
  {id: 'guide-sections', label: 'Guide sections'},
  {id: 'situations', label: 'What do you need to do?'},
  {id: 'how-contributions-work', label: 'How a contribution moves'},
  {id: 'meeting-cycle', label: 'The meeting cycle'},
];

function OnThisPage() {
  const [active, setActive] = useState(TOC[0].id);
  useEffect(() => {
    const onScroll = () => {
      const offset = 140;
      let current = TOC[0].id;
      TOC.forEach(({id}) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top - offset <= 0) current = id;
      });
      // At the very bottom, the last section is the one being read.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = TOC[TOC.length - 1].id;
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  const activeIndex = TOC.findIndex((s) => s.id === active);
  const navRef = useRef(null);
  // On small screens the menu scrolls sideways: keep the current item in view.
  useEffect(() => {
    const nav = navRef.current;
    const link = nav && nav.querySelector('[aria-current="location"]');
    if (nav && link && nav.scrollWidth > nav.clientWidth) {
      nav.scrollTo({left: link.offsetLeft - 16, behavior: 'smooth'});
    }
  }, [active]);
  return (
    <nav className={styles.toc} aria-label="On this page" ref={navRef}>
      <p className={styles.tocTitle}>On this page</p>
      <ol className={styles.tocList}>
        {TOC.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={clsx(styles.tocLink, i === activeIndex && styles.tocActive, i < activeIndex && styles.tocDone)}
              aria-current={i === activeIndex ? 'location' : undefined}
              style={{'--stage': `var(--stage-${Math.round(1 + (i * 8) / (TOC.length - 1))})`}}>
              <span className={styles.tocNum}>{i + 1}</span>
              <span>{s.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function Home() {
  return (
    <Layout
      title="Governance and Process"
      description="How Appia Foundation Working Groups make contributions, run meetings, take decisions and use GitHub.">
      <HomepageHeader />
      <main className={styles.layout}>
        <OnThisPage />
        <div className={styles.content}>
          <Cards title="Guide sections" items={SECTIONS} id="guide-sections" />
          <Situations />
          <ContributionFlow />
          <MeetingCycle />
        </div>
      </main>
    </Layout>
  );
}
