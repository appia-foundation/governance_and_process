import React, {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import ContributionFlow from '@site/src/components/ContributionFlow';
import MeetingCycle from '@site/src/components/MeetingCycle';

import styles from './index.module.css';

const ABOUT = [
  {label: 'What it is', text: 'One place that explains how Appia Working Groups develop specifications: contributions, meetings, decisions, records and GitHub, with Charter references.'},
  {label: 'Who it is for', text: 'Everyone in a Working Group, task force or editing team: contributors, editors, task force leads, Chairs and Vice Chairs.'},
  {label: 'How to use it', text: 'Follow the meeting cycle: before, during and after the meeting. Every rule links to where it comes from.'},
  {label: 'What governs', text: 'The Appia Membership Agreement Package (JDF v6.0, APPIA 1.0). This guide explains it and does not replace it.'},
];

// The three stages of every meeting cycle.
const JOURNEY = [
  {n: 1, key: 'before', stage: 'Before the meeting', title: 'Contribute and prepare', text: 'Contributions in 7 days ahead; agenda circulated', to: '/docs/contributions/overview'},
  {n: 2, key: 'during', stage: 'During the meeting', title: 'Present, discuss, decide', text: 'Consensus first; a vote only if needed', to: '/docs/meetings/running'},
  {n: 3, key: 'after', stage: 'After the meeting', title: 'Record, implement, approve', text: 'Minutes, decisions on issues, the baseline', to: '/docs/meetings/minutes'},
];

// "Where are you?": situations grouped by stage.
const STAGE_SITUATIONS = [
  {n: 1, key: 'before', stage: 'Before the meeting', items: [
    {icon: '📝', title: 'I want to propose a change to a specification', cta: 'Submit a contribution', to: '/docs/contributions/submitting'},
    {icon: '📅', title: 'I am chairing a meeting next week', cta: 'Set the agenda', to: '/docs/meetings/agenda'},
    {icon: '⚖️', title: 'There are two competing drafts for the same text', cta: 'Agree the baseline first', to: '/docs/governance/baseline'},
  ]},
  {n: 2, key: 'during', stage: 'During the meeting', items: [
    {icon: '🎤', title: 'I am presenting my contribution', cta: 'Review and disposition', to: '/docs/contributions/review-and-disposition'},
    {icon: '✋', title: 'I cannot accept a proposal', cta: 'How to object', to: '/docs/governance/decision-making'},
    {icon: '🗳️', title: 'A review or vote is open in GitHub', cta: 'Reviews and votes', to: '/docs/governance/review-issues'},
  ]},
  {n: 3, key: 'after', stage: 'After the meeting', items: [
    {icon: '🗒️', title: 'I am writing up the minutes', cta: 'Minutes and decision records', to: '/docs/meetings/minutes'},
    {icon: '✏️', title: 'I am an editor implementing a decision', cta: 'What editors may and may not do', to: '/docs/roles/editors'},
    {icon: '🙋', title: 'I think the process was not followed', cta: 'Raise it, then appeal', to: '/docs/governance/decision-making#if-you-think-the-process-was-not-followed'},
  ]},
];

const SECTIONS = [
  {kicker: 'Governance', title: 'How Appia is organised', description: 'The Steering Committee, Working Groups and task forces, and who decides what.', to: '/docs/governance/structure'},
  {kicker: 'Governance', title: 'Roles and responsibilities', description: 'Chair, Vice Chair, task force leads, editors and contributors, and how they are appointed.', to: '/docs/roles'},
  {kicker: 'Governance', title: 'Membership Agreement Package', description: 'The full text Members sign, with every clause this guide cites. Downloadable.', to: '/docs/governance/membership-agreement'},
  {kicker: 'GitHub', title: 'Working in GitHub', description: 'From issue to baseline, branches, issue forms, and a quick reference.', to: '/docs/github/overview'},
  {kicker: 'Reference', title: 'Templates', description: 'Agenda, minutes, contribution, review and email templates.', to: '/docs/templates'},
  {kicker: 'Reference', title: 'FAQ', description: 'Short answers to the questions that come up most, with search.', to: '/docs/reference/faq'},
  {kicker: 'Reference', title: 'Glossary', description: 'Defined terms from the Charter and this guide.', to: '/docs/reference/glossary'},
  {kicker: 'Reference', title: 'Sources and rule map', description: 'Which rule comes from the Charter, and how other standards bodies do it.', to: '/docs/reference/sources'},
];

function Hero() {
  return (
    <header className={styles.hero}>
      <div className="container">
        <p className={styles.eyebrow}>Appia Foundation · Joint Development Foundation Projects, LLC, APPIA Series</p>
        <Heading as="h1" className={styles.title}>
          Specification Collaboration and Governance
        </Heading>
        <p className={styles.subtitle}>
          How Appia Working Groups turn contributions into agreed specification text: in the open, on the record,
          and with every participant given a fair hearing.
        </p>
        <div className={styles.journey}>
          {JOURNEY.map((j) => (
            <Link key={j.n} to={j.to} className={styles.journeyCard} style={{'--c': `var(--${j.key})`}}>
              <span className={styles.journeyNum}>{j.n}</span>
              <span className={styles.journeyStage}>{j.stage}</span>
              <span className={styles.journeyTitle}>{j.title} →</span>
              <span className={styles.journeyText}>{j.text}</span>
            </Link>
          ))}
        </div>
        <a className={styles.textButton} href="#how-contributions-work">
          How a contribution moves ↓
        </a>
      </div>
    </header>
  );
}

function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.aboutGrid}>
        {ABOUT.map((item) => (
          <div key={item.label} className={styles.aboutItem}>
            <span className={styles.aboutLabel}>{item.label}</span>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
      <div className={styles.rule}>
        <div className={styles.ruleIcon} aria-hidden="true">§</div>
        <div>
          <p className={styles.ruleTitle}>The Working Group decides, in the open</p>
          <p className={styles.ruleText}>
            Every contribution is registered in GitHub, circulated a week before the meeting, presented by its author
            and decided by the Working Group. If it is not recorded, it was not decided.
          </p>
        </div>
        <Link className={styles.ruleLink} to="/docs/getting-started#ground-rules">
          The ground rules →
        </Link>
      </div>
    </section>
  );
}

function Situations() {
  return (
    <section id="where-are-you" className={styles.situations}>
      <Heading as="h2">Where are you?</Heading>
      <p className={styles.lede}>Pick the situation you are in. Each page says who does what, by when, and how it is recorded.</p>
      <div className={styles.stageGrid}>
        {STAGE_SITUATIONS.map((st) => (
          <div key={st.n} className={styles.stageCol} style={{'--c': `var(--${st.key})`}}>
            <p className={styles.stageHead}>
              <span className={styles.stageNum}>{st.n}</span>
              {st.stage}
            </p>
            {st.items.map((item) => (
              <Link key={item.title} className={styles.stageCard} to={item.to}>
                <span className={styles.icon} aria-hidden="true">{item.icon}</span>
                <span className={styles.stageCardTitle}>{item.title}</span>
                <span className={styles.cta}>{item.cta} →</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function Sections() {
  return (
    <section id="explore" className={styles.sections}>
      <Heading as="h2">Governance and reference</Heading>
      <div className={styles.sectionGrid}>
        {SECTIONS.map((item) => (
          <Link key={item.to} className={styles.sectionCard} to={item.to}>
            <span className={styles.kicker}>{item.kicker}</span>
            <Heading as="h3">{item.title}</Heading>
            <p>{item.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

// "On this page" menu: numbered, sticky, and highlights the section being read.
const TOC = [
  {id: 'about', label: 'About this guide'},
  {id: 'how-contributions-work', label: 'How a contribution moves'},
  {id: 'where-are-you', label: 'Where are you?'},
  {id: 'meeting-cycle', label: 'The meeting cycle'},
  {id: 'explore', label: 'Governance and reference'},
];

function OnThisPage() {
  const [active, setActive] = useState(TOC[0].id);
  const navRef = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      let current = TOC[0].id;
      TOC.forEach(({id}) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top - 140 <= 0) current = id;
      });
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
  // On small screens the menu scrolls sideways: keep the current item in view.
  useEffect(() => {
    const nav = navRef.current;
    const link = nav && nav.querySelector('[aria-current="location"]');
    if (nav && link && nav.scrollWidth > nav.clientWidth) nav.scrollTo({left: link.offsetLeft - 16, behavior: 'smooth'});
  }, [active]);
  const activeIndex = TOC.findIndex((s) => s.id === active);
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
              style={{'--c': `var(--stage-${Math.round(1 + (i * 8) / (TOC.length - 1))})`}}>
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
      title="Specification Collaboration and Governance"
      description="How Appia Foundation Working Groups make contributions, run meetings, take decisions and use GitHub: before, during and after the meeting.">
      <Hero />
      <main className={styles.layout}>
        <OnThisPage />
        <div className={styles.content}>
          <About />
          <ContributionFlow />
          <Situations />
          <MeetingCycle />
          <Sections />
        </div>
      </main>
    </Layout>
  );
}
