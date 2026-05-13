import React from 'react';
import { BrandLockup, Icon } from './shared';

export function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={'header' + (scrolled ? ' is-scrolled' : '')}>
      <div className="header__top">
        <div className="header__top-inner">
          <div className="header__top-links">
            <Icon name="map-pin" size={13} color="var(--color-gold-light)"/>
            <span style={{opacity:.9}}>Doubletree Hotel — Southbank, 1201 Riverplace Blvd, Jacksonville FL</span>
          </div>
          <div className="header__top-links">
            <span style={{opacity:.6}}>Mondays 11:45a–1:15p</span>
            <span>·</span>
            <a href="tel:9047453393"><Icon name="phone" size={12} color="currentColor"/> &nbsp;(904) 745-3393</a>
          </div>
        </div>
      </div>
      <div className="header__inner">
        <BrandLockup />
        <nav className="header__nav">
          <a href="#connect">Connect</a>
          <a href="#give">Give</a>
          <a href="#serve">Serve</a>
          <a href="#endure">Endure</a>
          <a href="#membership">Membership</a>
          <a href="#speakers">Speakers</a>
        </nav>
        <div className="header__actions">
          <a href="https://www.paypal.com/webapps/shoppingcart?flowlogging_id=f33351105be5a&mfid=1741789933553_f33351105be5a#/checkout/openButton" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Donate</a>
          <a href="mailto:cathy@meninak.org?subject=Visiting%20a%20Meninak%20meeting" className="btn btn-gold">
            Visit a Meeting <Icon name="arrow-right" size={14}/>
          </a>
        </div>
      </div>
    </header>
  );
}
