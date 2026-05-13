import React from 'react';

export function Heritage() {
  return (
    <section className="section heritage" id="heritage">
      <div className="heritage__inner">
        <div className="heritage__year-block">
          <div className="heritage__since">Since</div>
          <div className="heritage__year">1919</div>
          <p className="heritage__sub">
            Older than the Jacksonville Jaguars by 76 years. Older than the Skyway by 70. Older than the Main Street Bridge by 22.
          </p>
        </div>
        <div className="heritage__text">
          <div className="eyebrow">Endure</div>
          <h2 className="section__title">Through wars, recessions, and one pandemic — the lunch never stopped.</h2>
          <p className="section__lead">
            The Meninak Club was founded by a small group of Jacksonville businessmen in 1919, just as the city was rebuilding from the Great Fire. We've met every week since — through the Depression, two world wars, civil-rights upheaval, hurricanes, and 2020. The faces change. The mission doesn't.
          </p>
          <blockquote className="heritage__quote">
            We believe in the dignity of all people, in service before self, and that the strongest communities are built one Monday at a time.
            <span className="heritage__quote-by">— from the Meninak Creed</span>
          </blockquote>

          <div className="heritage__stats">
            <div>
              <div className="heritage__stat-k"><b>5,500+</b></div>
              <div className="heritage__stat-l">Monday meetings held since 1919</div>
            </div>
            <div>
              <div className="heritage__stat-k"><b>30</b></div>
              <div className="heritage__stat-l">Years running the Leadership Scholarship</div>
            </div>
            <div>
              <div className="heritage__stat-k"><b>40+</b></div>
              <div className="heritage__stat-l">Nonprofit grants awarded by the Foundation</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
