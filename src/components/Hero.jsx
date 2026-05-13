import React from 'react';
import { Icon } from './shared';

const HERO_COPY = {
  heritage: {
    badge: <><b>EST. 1919</b> · A CENTURY OF SERVICE IN JACKSONVILLE</>,
    title: <>The civic club where Jacksonville's leaders</>,
    caps: 'Show up for the next generation.',
    sub: 'Since 1919, the Meninak Club has gathered the people who build this city — to mentor youth, fund scholarships, and serve neighbors who need it most. Every Monday at noon, over lunch.',
  },
  invitation: {
    badge: <>NEW MEMBERS WELCOME · <b>VISIT ANY MONDAY</b></>,
    title: <>Connect. Give. Serve.</>,
    caps: 'Become a Meninak.',
    sub: "Jacksonville's longest-running civic club is open for visitors every Monday. Hear a great speaker, eat a great lunch, meet the leaders who actually move this city — then decide if you want in.",
  },
  impact: {
    badge: <>$1M+ IN SCHOLARSHIPS · <b>30 YEARS OF LEADERS</b></>,
    title: <>One Monday lunch.</>,
    caps: 'A century of impact.',
    sub: "The Meninak Club has quietly funded scholarships, mentored students, and supported Jacksonville charities since 1919. Members say it's the most worthwhile two hours of their week.",
  },
};

function NextMeetingCard() {
  return (
    <div className="next-meeting">
      <div className="next-meeting__shimmer"/>
      <div className="next-meeting__label">
        <span className="next-meeting__pulse"/>
        Next Monday · RSVP Open
      </div>
      <div className="next-meeting__date">
        <span className="next-meeting__day">11</span>
        <span className="next-meeting__month">May</span>
      </div>
      <div className="next-meeting__weekday">Monday · 11:45 AM</div>
      <div style={{marginTop: 22}}>
        <div className="next-meeting__speaker">Dr. Quincy Gibson</div>
        <div className="next-meeting__topic">
          St. Johns River Dolphins — what 15 years of research tells us about our river's health.
        </div>
      </div>
      <div className="next-meeting__meta">
        <div className="next-meeting__meta-row">
          <Icon name="map-pin" size={14}/>
          Doubletree Hotel · Southbank
        </div>
        <div className="next-meeting__meta-row">
          <Icon name="clock" size={14}/>
          11:45 AM — 1:15 PM · Lunch included
        </div>
        <div className="next-meeting__meta-row">
          <Icon name="users" size={14}/>
          Open to visitors · Bring a colleague
        </div>
      </div>
      <a href="#join" className="btn btn-gold next-meeting__rsvp">
        RSVP as a Guest <Icon name="arrow-right" size={14}/>
      </a>
    </div>
  );
}

export function Hero({ variant = 'heritage' }) {
  const copy = HERO_COPY[variant] || HERO_COPY.heritage;
  return (
    <section className="hero" id="top">
      <div className="hero__bg-pattern"/>
      <div className="hero__compass" aria-hidden="true"/>
      <div className="hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot"/>
            {copy.badge}
          </div>
          <h1 className="hero__title">
            {copy.title}
            <span className="caps">{copy.caps}</span>
          </h1>
          <p className="hero__sub">{copy.sub}</p>
          <div className="hero__ctas">
            <a href="#join" className="btn btn-lg btn-gold">
              Visit a Monday Meeting <Icon name="arrow-right" size={16}/>
            </a>
            <a href="#membership" className="btn btn-lg btn-ghost-dark">
              How membership works
            </a>
          </div>
          <div className="hero__low-friction">
            <Icon name="check" size={14} color="var(--color-gold-light)"/>
            No commitment to visit · <b>Free first lunch</b> for prospective members
          </div>
        </div>

        <aside className="hero__card-col">
          <NextMeetingCard />
          <div className="hero__mini-meta">
            <div className="hero__mini">
              <div className="hero__mini-k">~85</div>
              <div className="hero__mini-l">Active members</div>
            </div>
            <div className="hero__mini">
              <div className="hero__mini-k">52</div>
              <div className="hero__mini-l">Meetings / year</div>
            </div>
          </div>
        </aside>
      </div>

      <div className="hero__signals">
        <div className="hero__signal">
          <div className="hero__signal-k">106</div>
          <div className="hero__signal-l">years of unbroken weekly meetings</div>
        </div>
        <div className="hero__signal-sep"/>
        <div className="hero__signal">
          <div className="hero__signal-k">30+</div>
          <div className="hero__signal-l">leadership scholarships awarded</div>
        </div>
        <div className="hero__signal-sep"/>
        <div className="hero__signal">
          <div className="hero__signal-k">$1M+</div>
          <div className="hero__signal-l">deployed to Jacksonville youth charities</div>
        </div>
        <div className="hero__signal-sep"/>
        <div className="hero__signal">
          <div className="hero__signal-k">3</div>
          <div className="hero__signal-l">long-standing service programs</div>
        </div>
      </div>
    </section>
  );
}
