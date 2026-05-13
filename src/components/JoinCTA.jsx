import React from 'react';
import { Icon } from './shared';

export function JoinCTA() {
  return (
    <section className="joincta" id="join">
      <div className="joincta__pattern"/>
      <div className="joincta__inner">
        <div className="joincta__eyebrow">
          <span style={{width:8,height:8,borderRadius:'50%',background:'var(--color-gold-light)',boxShadow:'0 0 12px var(--color-gold-light)'}}/>
          Your invitation is open
        </div>
        <h2 className="joincta__title">
          See yourself at Meninak?
          <span className="caps">We can.</span>
        </h2>
        <p className="joincta__sub">
          The easiest first step is to come to lunch. Tell us you're coming, we'll save you a seat, you'll leave with a much better picture of whether Meninak is your room. No pitch, no pressure.
        </p>
        <div className="joincta__ctas">
          <a href="mailto:cathy@meninak.org?subject=Visiting%20a%20Meninak%20meeting" className="btn btn-lg btn-gold">
            RSVP for a Monday lunch <Icon name="arrow-right" size={16}/>
          </a>
          <a href="tel:9047453393" className="btn btn-lg btn-ghost-dark">
            <Icon name="phone" size={14}/> Call (904) 745-3393
          </a>
        </div>
        <div className="joincta__fine">
          Questions about membership? Email <a href="mailto:cathy@meninak.org">cathy@meninak.org</a> · Or just show up at the Doubletree on Southbank any Monday at 11:45.
        </div>
      </div>
    </section>
  );
}
