import { lazy, Suspense, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import athleteImage from '../../assets/hero-character.png';
import { storyBeats } from '../data/story.js';
import DashboardPreview from './DashboardPreview.jsx';
const DumbbellScene = lazy(() => import('./DumbbellScene.jsx'));

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HeroJourney() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const athleteRef = useRef(null);
  const dashboardRef = useRef(null);
  const modelRef = useRef(null);
  const ropeRef = useRef(null);
  const trolleyRef = useRef(null);
  const endLockupRef = useRef(null);
  const scrollProgress = useRef(0);
  const [step, setStep] = useState(0);
  const [showModel, setShowModel] = useState(false);
  const activeBeat = storyBeats[step];

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const driver = { beat: 0 };
      let modelActivated = false;
      // Keep all 16 copy beats, the athlete, and the dashboard tied to one scrubbed scroll timeline.
      const timeline = gsap.timeline({
        scrollTrigger: {
          id: 'togym-journey',
          trigger: rootRef.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * 8.4}`,
          pin: stageRef.current,
          pinSpacing: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: self => {
            scrollProgress.current = self.progress;
            const next = Math.min(storyBeats.length - 1, Math.floor(self.progress * storyBeats.length));
            setStep(previous => previous === next ? previous : next);
            if (next >= 3 && !modelActivated) {
              modelActivated = true;
              setShowModel(true);
            }
          },
        },
      });

      timeline.to(driver, { beat: storyBeats.length, duration: storyBeats.length, ease: 'none' }, 0);
      timeline.fromTo(athleteRef.current,
        { autoAlpha: 1, y: 30, x: '2vw', scale: 0.92 },
        { autoAlpha: 1, y: 0, x: 0, scale: 1, duration: 2.4, ease: 'power3.out' }, 0,
      );
      timeline.to(athleteRef.current, { x: '-2vw', y: '-1vh', scale: 1.05, duration: 5.1, ease: 'none' }, 2.4);
      timeline.to(athleteRef.current, { x: '-4vw', y: '2vh', scale: 1.1, rotation: -2.2, duration: 4.7, ease: 'none' }, 7.5);
      timeline.to(athleteRef.current, { xPercent: () => window.innerWidth < 760 ? -43 : -88, y: '5vh', scale: 0.78, rotation: 1.2, autoAlpha: 0.88, duration: 3.2, ease: 'power1.inOut' }, 9.2);
      timeline.to(athleteRef.current, { xPercent: 0, y: 0, scale: 1.08, rotation: 0, autoAlpha: 0.95, duration: 1.8, ease: 'power2.out' }, 14.5);

      timeline.fromTo(ropeRef.current,
        { strokeDasharray: 1500, strokeDashoffset: 1500, autoAlpha: 0 },
        { strokeDashoffset: 0, autoAlpha: 0.92, duration: 8.1, ease: 'none' }, 1.2,
      );
      timeline.to(ropeRef.current, { autoAlpha: 0.1, duration: 1.1, ease: 'power2.out' }, 10.1);
      timeline.fromTo(modelRef.current,
        { autoAlpha: 0, y: 55, scale: 0.7, rotation: -0.24 },
        { autoAlpha: 0.56, y: 0, scale: 1, rotation: 0, duration: 2.1, ease: 'power3.out' }, 0.4,
      );
      timeline.to(modelRef.current, { scale: 1.07, rotation: 0.14, duration: 2.2, ease: 'none' }, 2.5);
      timeline.to(modelRef.current, { autoAlpha: 0, y: 24, scale: 0.72, duration: 1.1, ease: 'power2.in' }, 4.7);

      timeline.fromTo(dashboardRef.current,
        { autoAlpha: 0, xPercent: 105, scale: 0.88, rotationY: -9 },
        { autoAlpha: 1, xPercent: 0, scale: 1, rotationY: 0, duration: 3.5, ease: 'power2.out' }, 9.5,
      );
      timeline.to(dashboardRef.current, { xPercent: -5, scale: 1.025, duration: 2.7, ease: 'none' }, 13);
      timeline.to(dashboardRef.current, { autoAlpha: 0, xPercent: -16, y: -34, scale: 0.94, duration: 1.5, ease: 'power2.in' }, 14.6);
      timeline.fromTo(trolleyRef.current,
        { autoAlpha: 0, y: -18, scaleX: 0.82 },
        { autoAlpha: 1, y: 0, scaleX: 1, duration: 1.6, ease: 'power2.out' }, 10.1,
      );
      timeline.to(trolleyRef.current, { autoAlpha: 0, y: 12, duration: 1.1, ease: 'power2.in' }, 14.8);
      timeline.fromTo(endLockupRef.current,
        { autoAlpha: 0, scale: 0.82, y: 24 },
        { autoAlpha: 1, scale: 1, y: 0, duration: 1.5, ease: 'power3.out' }, 14.5,
      );

      return () => timeline.scrollTrigger?.kill();
    });
    media.add('(prefers-reduced-motion: reduce)', () => {
      scrollProgress.current = 0;
      setStep(0);
      gsap.set(athleteRef.current, { autoAlpha: 1, x: 0, y: 0, scale: 1 });
      gsap.set(modelRef.current, { autoAlpha: 0.9, x: 0, y: 0, scale: 1, rotation: 0 });
    });
    return () => media.revert();
  }, { scope: rootRef, dependencies: [], revertOnUpdate: true });

  function advanceJourney() {
    if (step === storyBeats.length - 1) {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const trigger = ScrollTrigger.getById('togym-journey');
    // Keep the story usable when reduced-motion preference disables the pinned timeline.
    if (!trigger) {
      setStep(current => Math.min(storyBeats.length - 1, current + 1));
      return;
    }
    const progress = Math.min(0.99, (step + 1.15) / storyBeats.length);
    window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * progress, behavior: 'smooth' });
  }

  return (
    <section className="cinematic-journey" id="home" ref={rootRef} aria-label="Scroll through the +togym story">
      <div className={`journey-stage ${step >= 10 ? 'journey-app-arrived' : ''} ${step === 15 ? 'journey-finale' : ''}`} data-step={step} ref={stageRef}>
        <div className="journey-ambient journey-ambient-one" />
        <div className="journey-ambient journey-ambient-two" />
        <div className="journey-grid" aria-hidden="true" />
        <div className="scene-label" aria-live="polite" aria-atomic="true">SCREEN {String(step + 1).padStart(2, '0')}/{String(storyBeats.length).padStart(2, '0')}</div>
        <div className="journey-copy">
          <div className="story-copy-live" key={step} aria-hidden={step === 15} inert={step === 15}>
            <span className="story-eyebrow"><i />{activeBeat.eyebrow}</span>
            <h1>{activeBeat.heading[0]}<br /><em>{activeBeat.heading[1]}</em></h1>
            <p>{activeBeat.body}</p>
            {step < storyBeats.length - 1 ? (
              <button type="button" className="primary-button story-button" onClick={advanceJourney}>{activeBeat.cta}<span aria-hidden="true">↗</span></button>
            ) : (
              <a className="primary-button story-button" href="#contact">{activeBeat.cta}<span aria-hidden="true">↗</span></a>
            )}
          </div>
          <div className="journey-progress" aria-label={`Story scene ${step + 1} of ${storyBeats.length}`}>
            <span className="journey-count">{String(step + 1).padStart(2, '0')}<i>/</i>{String(storyBeats.length).padStart(2, '0')}</span>
            <div className="journey-progress-track"><span style={{ transform: `scaleX(${(step + 1) / storyBeats.length})` }} /></div>
            <span className="journey-progress-label">A GYM, IN MOTION</span>
          </div>
        </div>

        <div className="journey-visual">
          <div className="visual-floor" />
          <div className="visual-ring visual-ring-one" />
          <div className="visual-ring visual-ring-two" />
          <svg className="pull-trail" viewBox="0 0 1000 760" preserveAspectRatio="none" aria-hidden="true">
            <path className="rope-shadow" d="M 470 492 C 580 470 645 526 740 505 C 840 483 900 475 1000 458" />
            <path ref={ropeRef} d="M 470 492 C 580 470 645 526 740 505 C 840 483 900 475 1000 458" />
          </svg>
          <div className="journey-athlete" ref={athleteRef}>
            <img src={athleteImage} alt="" onLoad={() => ScrollTrigger.refresh()} />
          </div>
          <div className="journey-dumbbell" ref={modelRef} aria-hidden={step < 3 || step > 14}>
            {showModel && <Suspense fallback={null}><DumbbellScene scrollProgress={scrollProgress} /></Suspense>}
            <span>STRENGTH · MOVEMENT · MOMENTUM</span>
          </div>
          <div className="journey-dashboard" ref={dashboardRef}>
            <DashboardPreview active={step >= 10 && step < 15} variant="hero" />
          </div>
          <div className="dashboard-trolley" ref={trolleyRef} aria-hidden="true">
            <span className="trolley-deck" /><span className="trolley-wheel trolley-wheel-one" /><span className="trolley-wheel trolley-wheel-two" />
          </div>
          <div className="journey-end-lockup" ref={endLockupRef} aria-hidden={step !== 15} inert={step !== 15}>
            <h1 className="journey-end-brand"><span>+</span>togym</h1>
            <small>BUILT FOR A STRONGER TOMORROW</small>
            <a href="#contact" className="primary-button">Start a conversation <span aria-hidden="true">↗</span></a>
          </div>
          <span className="visual-index">+TOGYM / OPERATIONS IN MOTION</span>
        </div>

        <div className="scroll-cue"><span />SCROLL THROUGH THE 16 SCENES</div>
      </div>
    </section>
  );
}
