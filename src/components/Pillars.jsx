import React from 'react';

const PILLARS = [
  {
    id: 'connect',
    num: '01',
    title: 'Connect',
    body: "Weekly Monday lunches with a curated speaker — politicians, doctors, founders, civic leaders. Members say it's the most useful two hours of their week.",
    list: ['Weekly speakers', 'Quarterly socials with family + guests', 'Member-only directory'],
  },
  {
    id: 'give',
    num: '02',
    title: 'Give',
    body: "The Meninak Foundation funds Leadership Scholarships for graduating seniors and capital grants to nonprofits serving Jacksonville's at-risk youth.",
    list: ['30+ Leadership Scholarships', 'Annual Charity Project Grants', '501(c)(3) Foundation'],
  },
  {
    id: 'serve',
    num: '03',
    title: 'Serve',
    body: 'Hands-on service — not just checks. Members mentor youth, count kettles for the Salvation Army, and sponsor the historic Volunteer Lifeguard Marathon Swim.',
    list: ['Youth mentoring', 'Lifeguard Marathon Swim', 'Salvation Army Toy & Kettle Drives'],
  },
  {
    id: 'endure',
    num: '04',
    title: 'Endure',
    body: 'Since 1919, through two world wars, a depression, and a pandemic. The Meninak Club is older than your favorite Jacksonville institution — and still meeting every Monday.',
    list: ['Founded 1919', 'Unbroken weekly cadence', 'New members each year'],
  },
];

export function Pillars() {
  return (
    <section className="section" id="pillars">
      <div className="pillars__head">
        <div className="pillars__intro">
          <div className="eyebrow">The Meninak Framework</div>
          <h2 className="section__title">Four words. <br/>A century of practice.</h2>
        </div>
        <p className="pillars__motto">
          Every member <b>connects, gives, serves, and endures</b>. That's the whole job.
        </p>
      </div>
      <div className="pillars__grid">
        {PILLARS.map((p) => (
          <a key={p.id} href={'#' + p.id} className="pillar" id={p.id}>
            <div className="pillar__num">{p.num} <span>/ 04</span></div>
            <h3 className="pillar__title">{p.title}</h3>
            <div className="pillar__rule"/>
            <p className="pillar__body">{p.body}</p>
            <ul className="pillar__list">
              {p.list.map((item, idx) => <li key={idx}>{item}</li>)}
            </ul>
            <span className="pillar__more">Explore</span>
          </a>
        ))}
      </div>
    </section>
  );
}
