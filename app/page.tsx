'use client';

import { useEffect, useRef } from 'react';
import { SiteHeader } from './site-chrome';
import './home.css';

const institutions = [
  { name: 'IASE Deemed University', detail: 'Higher education & research', image: '/gvm-campus-aerial.jpg', position: '50% 62%' },
  { name: 'Basic Public School', detail: 'Values-based school education', image: '/gvm-basic-school.jpg', position: '50% 40%' },
  { name: 'Balbari School', detail: 'Foundations for lifelong learning', image: '/gvm-balbari.jpg', position: '50% 20%' },
];
const work = [
  { name: 'Education', detail: 'Learning for a better society', image: '/gvm-balbari.jpg', href: '/activities', featured: true },
  { name: 'Healthcare', detail: 'Accessible & compassionate care', image: '/gvm-activities.png', href: '/activities' },
  { name: 'Rural development', detail: 'Stronger livelihoods, stronger villages', image: '/gvm-campus-aerial.jpg', href: '/activities' },
  { name: 'Gaushala', detail: 'Care, conservation & compassion', image: '/gvm-cattle.jpg', href: '/gaushala' },
  { name: 'Child welfare', detail: 'Care, protection & opportunity', image: '/gvm-balbari.jpg', href: '/bal-griha' },
];
const stories = [
  { name: 'Learning beyond the classroom', image: '/gvm-students.jpg', href: '/activities' },
  { name: 'A legacy of human values', image: '/gvm-heritage.jpg', href: '/about' },
  { name: 'Compassion in everyday action', image: '/gvm-cattle.jpg', href: '/gaushala' },
];
const journey = [
  ['1950', 'Gandhi Vidya Mandir founded in Sardarshahr'],
  ['Learning', 'From early education to advanced research'],
  ['Service', 'Health, livelihoods and rural welfare'],
  ['Community', 'Care for children, families and animals'],
  ['Today', 'An enduring legacy of education & service'],
];

export default function Home() {
  useEffect(() => {
    const onScroll = () => document.querySelector('.reference-nav')?.classList.toggle('is-small', window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const nodes = document.querySelectorAll<HTMLElement>([
      '.home-stats > div', '.home-founder-photo', '.home-founder-copy',
      '.home-section-intro', '.home-institution-card', '.home-work-card',
      '.home-journey-photo', '.home-journey-copy', '.home-campus > div',
      '.home-campus > button', '.home-story', '.home-support > *', '.home-footer > div',
    ].join(','));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('home-revealed');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    nodes.forEach(node => {
      node.dataset.homeReveal = '';
      const siblingIndex = Array.from(node.parentElement?.children ?? []).indexOf(node);
      node.style.setProperty('--home-delay', `${Math.min(Math.max(siblingIndex, 0), 3) * 85}ms`);
      observer.observe(node);
    });
    return () => {
      observer.disconnect();
      nodes.forEach(node => {
        delete node.dataset.homeReveal;
        node.classList.remove('home-revealed');
        node.style.removeProperty('--home-delay');
      });
    };
  }, []);
  useEffect(() => {
    const timeline = document.querySelector<HTMLElement>('.home-journey-timeline');
    if (!timeline) return;
    const milestones = Array.from(timeline.querySelectorAll<HTMLElement>('li'));
    const markers = Array.from(timeline.querySelectorAll<HTMLElement>('.home-journey-marker'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const duration = 12000;
    let frame = 0;
    let started = false;
    let startTime: number | null = null;
    let progress = reducedMotion.matches ? 1 : 0;
    let thresholds: number[] = [];
    const render = () => {
      timeline.style.setProperty('--journey-progress', String(progress));
      milestones.forEach((milestone, index) => {
        milestone.classList.toggle('is-reached', progress >= (thresholds[index] ?? 0));
      });
    };
    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      progress = Math.min(1, (now - startTime) / duration);
      render();
      frame = progress < 1 ? window.requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (started) return;
      started = true;
      if (reducedMotion.matches) { progress = 1; render(); }
      else frame = window.requestAnimationFrame(tick);
    };
    const measure = () => {
      const bounds = timeline.getBoundingClientRect();
      const positions = markers.map(marker => {
        const point = marker.getBoundingClientRect();
        return { x: point.left + point.width / 2 - bounds.left, y: point.top + point.height / 2 - bounds.top };
      });
      if (!positions.length) return;
      const first = positions[0], last = positions[positions.length - 1];
      const vertical = window.matchMedia('(max-width: 700px)').matches;
      const length = Math.max(1, vertical ? last.y - first.y : last.x - first.x);
      thresholds = positions.map(point => (vertical ? point.y - first.y : point.x - first.x) / length);
      timeline.style.setProperty('--journey-track-x', `${first.x}px`);
      timeline.style.setProperty('--journey-track-y', `${first.y}px`);
      timeline.style.setProperty('--journey-track-length', `${length}px`);
      render();
    };
    const onMotionChange = () => {
      if (!reducedMotion.matches) return;
      window.cancelAnimationFrame(frame);
      frame = 0;
      progress = 1;
      render();
    };
    timeline.dataset.journeyProgress = '';
    measure();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          window.cancelAnimationFrame(frame);
          frame = 0;
          started = false;
          startTime = null;
          progress = reducedMotion.matches ? 1 : 0;
          render();
          return;
        }
        const visibleHeight = Math.min(entry.boundingClientRect.height * .6, window.innerHeight * .35);
        if (entry.intersectionRect.height >= visibleHeight) start();
      });
    }, { threshold: [0, .1, .2, .3, .4, .5, .6, .7, .8, .9, 1], rootMargin: '0px 0px -15% 0px' });
    observer.observe(timeline);
    window.addEventListener('resize', measure);
    reducedMotion.addEventListener('change', onMotionChange);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', measure);
      reducedMotion.removeEventListener('change', onMotionChange);
      delete timeline.dataset.journeyProgress;
    };
  }, []);
  const film = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const closeFilm = () => { video.current?.pause(); film.current?.close(); };

  return <main className="home-page">
    <section className="hero" id="home">
  <video className="hero-media" autoPlay muted loop playsInline preload="metadata" poster="https://cdn.prod.website-files.com/67890d3b1a9365a1173c954e/68414b36c5bc5cd43e314e77_Videoframe.webp"><source src="/gvm-drone-hero.mp4" type="video/mp4"/></video><div className="hero-shade"/>
  <SiteHeader />
  <div className="hero-copy shell"><div className="art-caption mono"><span>SWAMI SHRI RAM SHARANJI</span><span>1922–2022</span></div><h1>Gandhi Vidya<br/><em>Mandir (GVM)</em></h1><div className="hero-bottom"><p>Education with purpose. Service with sincerity. Gandhi Vidya Mandir nurtures knowledge, compassion and human values to empower communities and shape a brighter future.</p><a className="pill light" href="#offer">Discover GVM <span>↗</span></a></div></div>
  <div className="scroll-cue mono">SCROLL TO DISCOVER <span>↓</span></div>
 </section>

    <section className="home-stats" aria-label="GVM at a glance">
      <div><strong>1950</strong><span>Established</span></div>
      <div><strong>75+</strong><span>Years of service</span></div>
      <div><strong>1,200</strong><span>Campus acres</span></div>
    </section>

    <section className="home-founder" id="about" aria-labelledby="home-founder-title">
      <a href="/about" className="home-founder-photo" aria-label="Read about Swami Shri Ram Sharanji"><img src="/swami-ram-sharanji.jpg" alt="Swami Shri Ram Sharanji, founder of Gandhi Vidya Mandir" fetchPriority="high" /></a>
      <div className="home-founder-copy home-mission-copy">
        <span className="home-rule" />
        <h2 id="home-founder-title">Our Mission</h2>
        <p>Gandhi Vidya Mandir (GVM) signifies an educational establishment that sows the seed of humanism into each human being. If I were to elaborate, ‘Gandhi Vidya’ would augment a life-style that is useful to all and benign to all; that would keep the human society held together despite diversity of views, environments and aptitudes, by an abiding bond of love; and that should, as well, be able to prevent degeneration of human society by providing equitable education of the highest order in different streams of knowledge. That would also foster rural upliftment, character building, creation of addiction-free society, self-purification, awareness for health and hygiene, “think no ill – do no ill” to anyone, and an urge to extend a helping hand in fulfilling the basic needs (of the society). I would call it GANDHI VIDYA, and its veritable sanctum would be MANDIR.</p>
        <blockquote className="home-mission-quote">
          <p lang="hi">॥ कुछ ना चाहो | काम आ जाओ ॥<br />॥ कोई और नहीं | कोई गैर नहीं ॥</p>
          <cite>—Swami Shri Ramsharanji</cite>
          <span>Formerly Shri Kanhaiyalal Dugar<br />Our Founder</span>
        </blockquote>
        <a className="home-small-link" href="/about">Discover his legacy <span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <section className="home-institutions home-row" aria-labelledby="institutions-title">
      <div className="home-section-intro"><span className="home-rule" /><h2 id="institutions-title">One vision.<br />Many institutions.</h2><p>A group of educational institutions serving learners across disciplines and generations.</p><a className="home-small-link" href="/activities">Explore education <span aria-hidden="true">↗</span></a></div>
      <div className="home-institution-grid">{institutions.map(item => <a className="home-institution-card" href="/activities" key={item.name}><img src={item.image} alt={item.name === 'IASE Deemed University' ? 'IASE campus at Gandhi Vidya Mandir' : 'Education at Gandhi Vidya Mandir'} style={{objectPosition:item.position}} loading="lazy" /><div><h3>{item.name}</h3><p>{item.detail}</p><span className="home-arrow" aria-hidden="true">→</span></div></a>)}</div>
    </section>

    <section className="home-work home-row" aria-labelledby="work-title">
      <div className="home-section-intro"><span className="home-rule" /><h2 id="work-title">Creating meaningful change.</h2><p>Beyond the classroom, GVM works for health, self-reliance and the well-being of communities.</p><a className="home-small-link" href="/activities">Our work <span aria-hidden="true">↗</span></a></div>
      <div className="home-work-grid">{work.map(item => <a className={`home-work-card${item.featured ? ' home-work-featured' : ''}`} href={item.href} key={item.name}><img src={item.image} alt="" loading="lazy" /><div><h3>{item.name}</h3><p>{item.detail}</p></div><span className="home-arrow" aria-hidden="true">↗</span></a>)}</div>
    </section>

    <section className="home-journey" aria-labelledby="journey-title">
      <a href="/about" className="home-journey-photo" aria-label="Explore GVM history"><img src="/gvm-heritage.jpg" alt="An archival gathering at Gandhi Vidya Mandir" loading="lazy" /></a>
      <div className="home-journey-copy"><h2 id="journey-title">A journey of service</h2><div className="home-journey-timeline"><div className="home-journey-track" aria-hidden="true"><span /></div><ol>{journey.map(([year,description]) => <li key={year}><strong>{year}</strong><i className="home-journey-marker" aria-hidden="true" /><span>{description}</span></li>)}</ol></div></div>
    </section>

    <section className="home-campus" aria-labelledby="campus-title">
      <img src="/gvm-campus-aerial.jpg" alt="Aerial view of the green Gandhi Vidya Mandir campus in Sardarshahr" loading="lazy" />
      <div><h2 id="campus-title">Explore our campus.</h2><p>A sprawling, green campus in<br />Sardarshahr, Rajasthan.</p></div>
      <button type="button" onClick={() => film.current?.showModal()} aria-label="Watch the GVM campus film"><span aria-hidden="true">▶</span></button>
      <a href="/about" className="home-campus-link">Discover GVM <span aria-hidden="true">↗</span></a>
    </section>

    <section className="home-life home-row" aria-labelledby="life-title">
      <div className="home-section-intro"><span className="home-rule" /><h2 id="life-title">Life at GVM.</h2><p>Stories of learning, service and community from across our campus.</p></div>
      <div className="home-story-grid">{stories.map(item => <a className="home-story" href={item.href} key={item.name}><img src={item.image} alt="" loading="lazy" /><div><h3>{item.name}</h3><span aria-hidden="true">→</span></div></a>)}</div>
    </section>

    <section className="home-support" id="offer"><h2>Help education serve humanity.</h2><a href="/support-us">Support GVM <span aria-hidden="true">→</span></a></section>

    <footer className="home-footer" id="contact">
      <div className="home-footer-brand"><a href="/">Gandhi Vidya Mandir</a><p>Education · Service · Social welfare</p><span>Sardarshahr, Rajasthan – 331401, India</span></div>
      <div><h2>About</h2><a href="/about">Our history</a><a href="/team">Our team</a><a href="/about">Mission & values</a></div>
      <div><h2>Institutions</h2><a href="/activities">IASE Deemed University</a><a href="/activities">Basic Public School</a><a href="/activities">Balbari School</a></div>
      <div><h2>Our work</h2><a href="/activities">Education</a><a href="/activities">Healthcare</a><a href="/activities">Rural development</a><a href="/gaushala">Gaushala</a></div>
      <div><h2>Connect</h2><a href="/contact">Contact us</a><a href="/bal-griha">Bal Griha</a><a href="/support-us">Support GVM</a></div>
      <a className="home-footer-seal" href="/about" aria-label="About Gandhi Vidya Mandir"><img src="/gvm-logo.png" alt="Gandhi Vidya Mandir seal" loading="lazy" /></a>
      <div className="home-footer-bottom"><span>© 2026 Gandhi Vidya Mandir</span><a href="mailto:gvmcentraloffice@gmail.com">gvmcentraloffice@gmail.com</a><a href="tel:+911564220025">01564-220025</a></div>
    </footer>

    <dialog ref={film} className="home-film" aria-labelledby="home-film-title" onCancel={() => video.current?.pause()} onClick={event => { if(event.target === event.currentTarget) closeFilm(); }}><div><button className="home-film-close" type="button" onClick={closeFilm}>Close ×</button><h2 id="home-film-title">Explore Gandhi Vidya Mandir</h2><video ref={video} controls playsInline preload="none" poster="/gvm-campus-aerial.jpg"><source src="/gvm-drone-hero.mp4" type="video/mp4" /><p>Your browser does not support video. <a href="/gvm-drone-hero.mp4">Open the campus film</a>.</p></video></div></dialog>
  </main>;
}
