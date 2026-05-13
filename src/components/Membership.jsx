import React from 'react';
import { Icon } from './shared';

const STEPS = [
  {
    num: '1',
    kicker: 'No commitment',
    title: 'Visit a Monday meeting',
    body: "RSVP, show up at the Doubletree at 11:45a, have lunch on us. Hear the speaker. Meet a few members. Decide if it's your kind of room.",
    metaIcon: 'calendar',
    metaText: <><b>~75 minutes.</b> Lunch included. Bring a colleague if you want.</>,
  },
  {
    num: '2',
    kicker: 'Get sponsored',
    title: 'Submit your application',
    body: 'Two current members sponsor you, you fill out a short form (background, why Meninak, what you bring). The membership committee reviews monthly.',
    metaIcon: 'shield',
    metaText: <><b>4–6 weeks</b> from submission to vote. No interview required.</>,
    primary: true,
  },
  {
    num: '3',
    kicker: 'Welcome in',
    title: 'Induction & first year',
    body: 'Pay annual dues, get inducted at a regular meeting, and pick which programs you want to plug into — mentoring, scholarships, or service committees.',
    metaIcon: 'sparkles',
    metaText: <><b>Dues run ~$300/yr</b>, plus lunches. All-in, far less than most clubs.</>,
  },
];

export function Membership() {
  return (
    <section className="section" id="membership">
      <div className="membership__head">
        <div className="gold-rule"/>
        <div className="eyebrow no-rule">How to join</div>
        <h2 className="section__title">From first Monday to full member, in three steps.</h2>
        <p className="section__lead">
          Meninak is a small club by design. We meet weekly, know each other by name, and grow deliberately. New members are sponsored by two current members and approved by committee.
        </p>
      </div>

      <div className="membership__steps">
        {STEPS.map((s, i) => (
          <div key={i} className={'mstep' + (s.primary ? ' is-primary' : '')}>
            <div className="mstep__num">{s.num}</div>
            <div className="mstep__kicker">{s.kicker}</div>
            <h3 className="mstep__title">{s.title}</h3>
            <p className="mstep__body">{s.body}</p>
            <div className="mstep__meta">
              <Icon name={s.metaIcon} size={16}/>
              <span>{s.metaText}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="membership__dues">
        <div>
          <div className="eyebrow eyebrow--light no-rule" style={{marginBottom: 12}}>What it costs</div>
          <h3 className="membership__dues-h">Simple dues. Everything else is voluntary.</h3>
          <p className="membership__dues-s">Initiation, annual dues, and a weekly meal. No tiered memberships, no hidden fees, no equity buy-in.</p>
        </div>
        <div className="dues-cell">
          <div className="dues-cell__k">$100</div>
          <div className="dues-cell__l">One-time initiation</div>
        </div>
        <div className="dues-cell">
          <div className="dues-cell__k">$300</div>
          <div className="dues-cell__l">Annual dues</div>
        </div>
      </div>
    </section>
  );
}
