import React from 'react';
import { Icon } from './shared';

const SPEAKERS = [
  { day: '11', month: 'May', name: 'Dr. Quincy Gibson', topic: 'St. Johns River Dolphins — 15 years of urban-river research.', tag: 'NEXT UP', tagKind: 'gold', rsvp: true },
  { day: '18', month: 'May', name: '30th Leadership Scholarship Awards', topic: "Annual ceremony honoring this year's Jacksonville Youth Leadership Scholars.", tag: 'SIGNATURE EVENT', tagKind: 'gold', rsvp: true, special: true },
  { day: '25', month: 'May', name: 'No Meeting — Memorial Day', topic: 'Club is dark for the federal holiday. Back next Monday.', tag: 'DARK', tagKind: 'off', rsvp: false },
  { day: '01', month: 'Jun', name: 'Dr. Javier Garcia-Bengochea', topic: 'Cuba — what 60 years of isolation has done, and what comes next.', tag: 'SPEAKER', tagKind: 'ghost', rsvp: true },
  { day: '05', month: 'Jun', name: 'Meninak Night at the Symphony', topic: 'Members + guests · Jacksonville Symphony · Friday evening.', tag: 'FAMILY · FRI', tagKind: 'gold', rsvp: true, special: true },
  { day: '08', month: 'Jun', name: 'Political Analyst Chris Hand', topic: 'Florida ahead of the 2026 midterms — what to actually watch.', tag: 'SPEAKER', tagKind: 'ghost', rsvp: true },
  { day: '22', month: 'Jun', name: 'To Be Announced', topic: 'Speaker confirming this week. Check back, or RSVP to be notified.', tag: 'SPEAKER', tagKind: 'ghost', rsvp: true },
  { day: '29', month: 'Jun', name: 'No Meeting — Independence Week', topic: 'Club is dark. Members traveling. Back July 13.', tag: 'DARK', tagKind: 'off', rsvp: false },
];

export function Speakers({ showCount = true }) {
  return (
    <section className="speakers" id="speakers">
      <div className="speakers__pattern"/>
      <div className="speakers__inner">
        <div className="speakers__head">
          <div>
            <div className="eyebrow eyebrow--light">Upcoming Mondays</div>
            <h2 className="section__title">The next eight weeks at Meninak.</h2>
            <p className="section__lead">
              Every Monday, a different speaker. Free to visit as a prospective member — just RSVP so we know to set a place.
              {showCount && <> <b style={{color:'var(--color-gold-light)'}}>{SPEAKERS.filter(s=>s.rsvp).length} of the next 8 meetings are open to guests.</b></>}
            </p>
          </div>
          <a href="#speakers" className="speakers__viewmore">
            Full speaker archive <Icon name="external" size={14}/>
          </a>
        </div>

        <div className="speakers__grid">
          {SPEAKERS.map((s, i) => (
            <article key={i} className={'speaker-card' + (s.special ? ' is-special' : '')}>
              <div className="speaker-card__top">
                <div className="speaker-card__date">
                  <b>{s.day}</b>
                  <span>{s.month}</span>
                </div>
                <span className={'speaker-card__pill speaker-card__pill--' + s.tagKind}>{s.tag}</span>
              </div>
              <h3 className="speaker-card__name">{s.name}</h3>
              <p className="speaker-card__topic">{s.topic}</p>
              <div className="speaker-card__foot">
                <span>Monday · 11:45a</span>
                {s.rsvp && <a href="#join" className="speaker-card__rsvp">RSVP</a>}
              </div>
            </article>
          ))}
        </div>

        <div className="speakers__legend">
          <div className="speakers__legend-key">
            <b style={{background:'var(--brand-gradient)'}}></b> Signature event — RSVP early
          </div>
          <div className="speakers__legend-key">
            <b style={{background:'rgba(228,211,139,.1)'}}></b> Guest speaker — visitors welcome
          </div>
          <div className="speakers__legend-key">
            <b style={{background:'rgba(250,247,240,.06)'}}></b> Club dark
          </div>
        </div>
      </div>
    </section>
  );
}
