import React from 'react';
import { BrandMark, Icon } from './shared';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <div className="footer__brand-row">
            <BrandMark size={48}/>
            <div>
              <div className="footer__word">Meninak</div>
              <div style={{fontSize:11,letterSpacing:'.18em',textTransform:'uppercase',color:'rgba(250,247,240,.45)',fontWeight:600,marginTop:4}}>Club of Jacksonville · Est. 1919</div>
            </div>
          </div>
          <p className="footer__tag">
            Jacksonville's longest-running civic lunch club. Connect. Give. Serve. Endure.
          </p>
          <div className="footer__socials">
            <a className="footer__social" href="https://facebook.com/meninakjax" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Icon name="facebook" size={16}/></a>
            <a className="footer__social" href="https://instagram.com/meninakclub/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon name="instagram" size={16}/></a>
            <a className="footer__social" href="https://linkedin.com/company/meninak-club-of-jacksonville-inc" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={16}/></a>
          </div>
        </div>

        <div>
          <h4 className="footer__h">The Club</h4>
          <ul className="footer__list">
            <li><a href="#connect">Connect — Meetings</a></li>
            <li><a href="#speakers">Upcoming Speakers</a></li>
            <li><a href="#speakers">Past Speakers</a></li>
            <li><a href="#connect">Social Activities</a></li>
            <li><a href="#endure">Our Creed</a></li>
          </ul>
        </div>

        <div>
          <h4 className="footer__h">Service</h4>
          <ul className="footer__list">
            <li><a href="#give">The Meninak Foundation</a></li>
            <li><a href="#give">Leadership Scholarships</a></li>
            <li><a href="#give">Charity Project Grants</a></li>
            <li><a href="#serve">Youth Mentoring</a></li>
            <li><a href="#serve">Lifeguard Marathon Swim</a></li>
            <li><a href="#serve">Salvation Army Partnerships</a></li>
          </ul>
        </div>

        <div className="footer__contact">
          <h4 className="footer__h">Visit Us</h4>
          <b>Monday Meetings</b>
          11:45 AM — 1:15 PM<br/>
          Doubletree Hotel — Southbank<br/>
          1201 Riverplace Blvd<br/>
          Jacksonville, FL 32207

          <b>Contact</b>
          <a href="tel:9047453393">(904) 745-3393</a><br/>
          <a href="tel:9042073818">(904) 207-3818</a><br/>
          <a href="mailto:cathy@meninak.org">cathy@meninak.org</a>

          <b>Mail</b>
          PO Box 8626<br/>
          Jacksonville, FL 32229
        </div>
      </div>

      <div className="footer__base">
        <div>© 2026 Meninak Club of Jacksonville, Inc. · A 501(c)(3) charitable organization.</div>
        <div className="footer__base-links">
          <a href="https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=WC68GURME67ZQ" target="_blank" rel="noopener noreferrer">Member Pay</a>
          <a href="https://www.paypal.com/webapps/shoppingcart?flowlogging_id=f33351105be5a&mfid=1741789933553_f33351105be5a#/checkout/openButton" target="_blank" rel="noopener noreferrer">Donate</a>
          <a href="/terms">Terms of Use</a>
          <a href="/privacy">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
