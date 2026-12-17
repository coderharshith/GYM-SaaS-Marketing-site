import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import DashboardPreview from './DashboardPreview.jsx';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function useSectionReveal(ref) {
  useGSAP(() => {
    const items = ref.current?.querySelectorAll('[data-reveal]');
    if (!items?.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(items, { autoAlpha: 1, y: 0 });
      return;
    }
    gsap.fromTo(items,
      { autoAlpha: 0, y: 34 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 76%', once: true },
      },
    );
  }, { scope: ref, dependencies: [], revertOnUpdate: true });
}

export function ProofRail() {
  const railRef = useRef(null);
  useSectionReveal(railRef);

  return (
    <section className="proof-rail" ref={railRef} aria-label="Example workspace summary">
      <p data-reveal>ONE CONNECTED VIEW OF THE GYM DAY</p>
      <div className="proof-rail-items" data-reveal>
        <span><b>248</b> sample members</span><i />
        <span><b>312</b> sample check-ins</span><i />
        <span><b>8</b> active trainers</span><i />
        <span><b>₹1.28L</b> sample revenue</span>
      </div>
    </section>
  );
}

export function PlatformSection() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <section className="platform-section content-section" id="platform" ref={sectionRef}>
      <div className="section-intro" data-reveal>
        <span className="section-kicker"><i /> THE +TOGYM WORKSPACE</span>
        <h2>Every moving part.<br /><em>One clear view.</em></h2>
        <p>Bring memberships, front-desk check-ins, billing, classes, trainer activity, and business reporting into one connected operating rhythm.</p>
      </div>
      <div className="dashboard-feature" data-reveal>
        <DashboardPreview variant="feature" />
      </div>
      <div className="platform-caption" data-reveal><span>01 / DAILY OPERATIONS</span><span>EXAMPLE WORKSPACE · SAMPLE DATA</span></div>
    </section>
  );
}

const features = [
  { number: '01', title: 'Members & check-ins', text: 'Keep profiles, membership plans, visit history, and floor capacity close at hand.', word: 'MEMBERS' },
  { number: '02', title: 'Billing & renewals', text: 'See collections and dues together, so follow-ups do not get lost in the day.', word: 'BILLING' },
  { number: '03', title: 'Classes & trainers', text: 'Keep schedules, coach assignments, clients, and sessions moving in sync.', word: 'COACHES' },
  { number: '04', title: 'Business reporting', text: 'Read revenue and activity in context, then make the next operating decision.', word: 'INSIGHT' },
];

export function FeaturesSection() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <section className="features-section content-section" id="features" ref={sectionRef}>
      <div className="features-heading" data-reveal>
        <span className="section-kicker"><i /> BUILT AROUND YOUR ROUTINE</span>
        <h2>Made for the work<br /><em>behind every workout.</em></h2>
      </div>
      <div className="feature-grid">
        {features.map(feature => (
          <article className="feature-card" data-reveal key={feature.number}>
            <div className="feature-card-top"><span>{feature.number} / 04</span><span className="feature-orbit" aria-hidden="true">+</span></div>
            <div className="feature-word" aria-hidden="true">{feature.word}</div>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
            <span className="feature-rule" />
          </article>
        ))}
      </div>
    </section>
  );
}

export function WorkflowSection() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <section className="workflow-section content-section" ref={sectionRef}>
      <div className="workflow-copy" data-reveal>
        <span className="section-kicker"><i /> THE EVERYDAY ADVANTAGE</span>
        <h2>Clear the admin.<br /><em>Make room to coach.</em></h2>
        <p>When the business is easier to read, the next action is easier to take. +togym gives owners and teams a shared place to manage the details between sessions.</p>
        <a className="text-link" href="#contact">See +togym in action <span aria-hidden="true">↗</span></a>
      </div>
      <div className="workflow-visual" data-reveal>
        <div className="workflow-orbit orbit-a" />
        <div className="workflow-orbit orbit-b" />
        <div className="workflow-stat"><small>THE DAILY VIEW</small><strong>One team.<br /><em>One rhythm.</em></strong><span>MEMBERS · TRAINERS · OPERATIONS</span></div>
        <div className="workflow-dot dot-a" /><div className="workflow-dot dot-b" /><div className="workflow-dot dot-c" />
      </div>
    </section>
  );
}

export function ContactSection() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <section className="contact-section" id="contact" ref={sectionRef}>
      <div className="contact-glow" />
      <span className="section-kicker" data-reveal><i /> YOUR GYM, IN SYNC</span>
      <h2 data-reveal>Ready to run<br /><em>a stronger day?</em></h2>
      <p data-reveal>Get a closer look at the workspace for memberships, check-ins, billing, schedules, and your team.</p>
      <a className="primary-button contact-button" data-reveal href="mailto:?subject=%2Btogym%20product%20walkthrough&body=Hi%20%2Btogym%2C%20I%E2%80%99d%20like%20to%20see%20the%20gym%20management%20workspace.">Request a walkthrough <span aria-hidden="true">↗</span></a>
      <div className="contact-bottom" data-reveal><span>NO FIXED PLANS SHOWN</span><span>LET’S TALK ABOUT YOUR GYM</span></div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="wordmark footer-wordmark" href="#home"><span className="wordmark-plus">+</span><span>togym</span></a>
      <p>Gym operations, in one stronger rhythm.</p>
      <nav aria-label="Footer navigation"><a href="#platform">Platform</a><a href="#features">Features</a><a href="#contact">Contact</a></nav>
      <span className="footer-copy">© {new Date().getFullYear()} +togym</span>
    </footer>
  );
}
