'use client';

import { useEffect, useRef } from 'react';
import './footer.css';

export function SiteFooter() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!root.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const nodes = Array.from(root.current.children).filter(node => node.tagName === 'DIV') as HTMLElement[];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('footer-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .08 });
    nodes.forEach((node, index) => {
      node.dataset.footerReveal = '';
      node.style.setProperty('--footer-delay', Math.min(index,3) * 70 + 'ms');
      observer.observe(node);
    });
    return () => {
      observer.disconnect();
      nodes.forEach(node => { delete node.dataset.footerReveal; node.classList.remove('footer-visible'); node.style.removeProperty('--footer-delay'); });
    };
  }, []);
  return <footer className="home-footer" id="contact" ref={root}>
      <div className="home-footer-brand"><a href="/">Gandhi Vidya Mandir</a><p>Education · Service · Social welfare</p><span>Sardarshahr, Rajasthan – 331401, India</span></div>
      <div><h2>About</h2><a href="/our-story">Our history</a><a href="/founder">Our founder</a><a href="/team">Our team</a><a href="/vision-mission">Mission & values</a></div>
      <div><h2>Institutions</h2><a href="/iase-university">IASE Deemed University</a><a href="/basic-public-school">Basic Public School</a><a href="/balbari-montessori-school">Balbari School</a><a href="/institutions">All institutions ↗</a></div>
      <div><h2>Our work</h2><a href="/education">Education</a><a href="/healthcare">Healthcare</a><a href="/rural-development">Rural development</a><a href="/gaushala">Gaushala</a></div>
      <div><h2>Connect</h2><a href="/life-at-gvm">Life at GVM</a><a href="/gallery">Gallery</a><a href="/contact">Contact us</a><a href="/bal-griha">Bal Griha</a><a href="/support-us">Support GVM</a></div>
      <a className="home-footer-seal" href="/about" aria-label="About Gandhi Vidya Mandir"><img src="/gvm-logo.png" alt="Gandhi Vidya Mandir seal" loading="lazy" /></a>
      <div className="home-footer-bottom"><span>© 2026 Gandhi Vidya Mandir</span><a href="mailto:gvmcentraloffice@gmail.com">gvmcentraloffice@gmail.com</a><a href="tel:+911564220025">01564-220025</a></div>
    </footer>;
}
