import React from 'react';
import { Stars } from './shared';

export function Testimonials() {
  return (
    <section className="testimonials section--paper-2">
      <div className="testimonials__inner">
        <div className="testimonials__head">
          <div className="gold-rule"/>
          <div className="eyebrow no-rule" style={{marginTop: 8}}>What members say</div>
          <h2 className="section__title">Two hours on Monday. <br/>A different week.</h2>
        </div>

        <div className="testimonials__grid">
          <article className="tcard tcard--featured">
            <Stars n={5} size={16}/>
            <p className="tcard__quote">
              It's fellowship, networking with community leaders, new friends and worthwhile community service. I value my membership and commend it highly to others.
            </p>
            <div className="tcard__who">
              <div className="tcard__avatar">PH</div>
              <div>
                <div className="tcard__name">Preston Haskell</div>
                <div className="tcard__role">Founder, The Haskell Company · Meninak member</div>
              </div>
            </div>
          </article>

          <article className="tcard tcard--md">
            <Stars n={5}/>
            <p className="tcard__quote">
              I've been a member for nearly 25 years. While we aren't the largest service club in the city, we've quietly built a real endowment — and for over 100 years we've served those when no other help is available.
            </p>
            <div className="tcard__who">
              <div className="tcard__avatar">DT</div>
              <div>
                <div className="tcard__name">Dave T.</div>
                <div className="tcard__role">25-year member</div>
              </div>
            </div>
          </article>

          <article className="tcard tcard--sm">
            <Stars n={5}/>
            <p className="tcard__quote">
              A century-old civic club that supports scholarships, charity projects, and an historic lifeguard ocean swim. The programs are timely and engaging. Also — best club song ever.
            </p>
            <div className="tcard__who">
              <div className="tcard__avatar">BB</div>
              <div>
                <div className="tcard__name">Bob B.</div>
                <div className="tcard__role">Member, programs committee</div>
              </div>
            </div>
          </article>

          <article className="tcard tcard--sm">
            <Stars n={5}/>
            <p className="tcard__quote">
              Has served young people of our community for over 100 years — providing scholarships and capital improvements for facilities supporting youth in need.
            </p>
            <div className="tcard__who">
              <div className="tcard__avatar">BC</div>
              <div>
                <div className="tcard__name">Bill C.</div>
                <div className="tcard__role">Charity projects committee</div>
              </div>
            </div>
          </article>

          <article className="tcard tcard--sm">
            <Stars n={5}/>
            <p className="tcard__quote">
              Great group of people who genuinely <em>care</em> about our community. Proud to be part of this club.
            </p>
            <div className="tcard__who">
              <div className="tcard__avatar">JB</div>
              <div>
                <div className="tcard__name">James Brent D.</div>
                <div className="tcard__role">Active member</div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
