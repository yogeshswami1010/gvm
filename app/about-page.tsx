'use client';

import { useEffect, useRef } from 'react';
import { SiteFooter, SiteHeader } from './site-chrome';
import './about.css';
import { PageFaq } from './page-faq';

const milestones = [
  ['1950', 'Gandhi Vidya Mandir founded in Sardarshahr'],
  ['1953', 'Teacher education begins with the Basic Teachers’ Training College'],
  ['1955', 'Dr. Rajendra Prasad lays the university building’s foundation stone'],
  ['1956', 'Degree courses begin, followed by postgraduate study in 1958'],
  ['1968', 'Doctoral study becomes part of the educational journey'],
  ['1993', 'The Institute of Advanced Studies in Education takes shape'],
  ['2002', 'IASE receives recognition as a Deemed to be University'],
];

export function AboutPage() {
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!body.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const nodes = body.current.querySelectorAll<HTMLElement>([
      '.about-title-row > *', '.about-campus', '.about-story > div', '.about-stats > div',
      '.about-founder-image', '.about-founder-copy', '.about-values > *', '.about-principles article',
      '.about-mission-layout > *', '.about-outreach > *', '.about-history h2', '.about-history-row > figure', '.about-history li', '.page-faq-heading', '.page-faq-list > details',
    ].join(','));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('about-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .08, rootMargin: '0px 0px -30px 0px' });
    nodes.forEach(node => {
      node.dataset.aboutReveal = '';
      const index = Array.from(node.parentElement?.children ?? []).indexOf(node);
      node.style.setProperty('--about-delay', Math.min(Math.max(index,0),3) * 80 + 'ms');
      observer.observe(node);
    });
    return () => {
      observer.disconnect();
      nodes.forEach(node => { delete node.dataset.aboutReveal; node.classList.remove('about-visible'); node.style.removeProperty('--about-delay'); });
    };
  }, []);
  return <main className="gvm-site inner-page about-page">
    <SiteHeader />
    <div className="about-body" ref={body}>
      <section className="about-opening about-wrap" aria-labelledby="about-title">
        <nav className="about-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">About</span></nav>
        <div className="about-title-row"><h1 id="about-title">A legacy built<br />on purpose.</h1><p>Gandhi Vidya Mandir ·<br />Sardarshahr, Rajasthan · Since 1950</p></div>
      </section>
      <nav className="about-section-nav about-wrap" aria-label="Explore this page"><span>Explore GVM</span><a href="#our-story">Our story</a><a href="#our-founder">Our founder</a><a href="#our-values">Vision & values</a><a href="#our-mission">Our mission</a><a href="#our-work">Our work</a><a href="#our-journey">Our journey</a><a href="#page-questions">Useful to know</a></nav>

      <figure className="about-campus"><img src="/institutions/iase-deemed.jpeg" alt="The Gandhi Vidya Mandir campus in Sardarshahr, Rajasthan" fetchPriority="high" /><figcaption>The Gandhi Vidya Mandir campus, Sardarshahr, Rajasthan</figcaption></figure>

      <section id="our-story" className="about-story about-wrap" aria-labelledby="about-story-title">
        <div className="about-story-heading"><span className="about-kicker">Introduction</span><h2 id="about-story-title">Education that<br />serves humanity.</h2></div>
        <div className="about-story-copy"><p>Founded in 1950 on 1,200 acres in Sardarshahr, GVM took root in a region challenged by drought, extreme temperatures and epidemics. Through continuing and need-based programmes in education, culture, livelihoods, health, hygiene and vocational learning, it has worked to address hardship and expand opportunities for surrounding communities.</p><p>Set within Rajasthan’s Thar desert, the campus brings together teaching spaces, gardens, playgrounds and cultural life. Its educational journey spans early learning to doctoral study, connecting students and teachers within a wider community of learning.</p></div>
      </section>

      <section className="about-stats about-wrap" aria-label="GVM in numbers"><div><strong>1950</strong><span>Established</span></div><div><strong>75+</strong><span>Years of service</span></div><div><strong>1,200</strong><span>Approx. campus acres</span></div></section>

      <section id="our-founder" className="about-founder" aria-labelledby="about-founder-title">
        <div className="about-founder-image"><img src="/swami-ram-sharanji.jpg" alt="Swami Shri Ram Sharanji" loading="lazy" /></div>
        <div className="about-founder-copy"><h2 id="about-founder-title">A life dedicated<br />to service.</h2><p>Swami Shri Ramsharanji · 1922–2022</p><span className="about-orange-rule" />
          <div className="about-founder-inspiration"><h3>Our inspiration</h3><p>GVM grew from founder Shri Kanhaiyalal Dugar’s dedication to Mahatma Gandhi’s ideals. Gandhi’s assassination profoundly moved him and helped shape the institution’s founding in 1950. Raised in a distinguished, wealthy family in Sardarshahr, then part of Bikaner State, he had been spiritually inclined from childhood.</p><p>After consulting Vinoba Bhave and fellow Gandhians, he chose to serve his own desert hometown. He exchanged the comfort of his mansion for a simple dwelling, Om Kutir, built around two Shami trees. This personal commitment helped turn an educational ideal into a living community.</p></div>
        </div>
      </section>

      <section id="our-values" className="about-values about-wrap" aria-label="Our vision and essence">
        <figure><img src="/gvm-balbari.jpg" alt="Children learning in a classroom at GVM" loading="lazy" /></figure>
        <article><span className="about-value-label">Vision</span><h2>Our vision.</h2><p>Ethics and human values are essential to education. GVM believes higher education should prepare students for society’s changing needs while developing a responsible outlook at every stage of learning. IASE University aspires to demonstrate how this approach can guide both personal growth and service to others.</p><p className="about-value-extra">Learning should remain connected to the country’s social, cultural and economic realities. Relevant curricula and thoughtful teaching can prepare learners for work while strengthening their responsibility to society.</p></article>
        <article><span className="about-value-label">Essence</span><h2>Essence of GVM.</h2><p>GVM’s history reflects perseverance, growth and achievement. Its guiding commitment is “Service with Sincerity.” The motto “Gyan-bhanur-bhasatam”—“May the Sun of Knowledge Shine”—expresses the enduring purpose of bringing knowledge and human values into people’s lives.</p></article>
      </section>


      <section className="about-principles about-wrap" aria-labelledby="principles-title">
        <div className="about-principles-heading"><span className="about-kicker">What guides us</span><h2 id="principles-title">Values lived,<br /><em>not just taught.</em></h2></div>
        <div className="about-principle-grid"><article><span>01</span><h3>Ahimsa</h3><p>Non-violence invites care in how we think, act and relate to others.</p></article><article><span>02</span><h3>Sarvodaya</h3><p>The well-being of all places shared progress at the heart of learning and service.</p></article><article><span>03</span><h3>Universal brotherhood</h3><p>A spirit of belonging welcomes people across differences of background, faith and circumstance.</p></article></div>
      </section>

      <section id="our-mission" className="about-mission-panel" aria-labelledby="mission-panel-title"><div className="about-wrap"><div className="about-mission-heading"><span className="about-kicker">Our mission</span><h2 id="mission-panel-title">Knowledge with<br /><em>a human purpose.</em></h2></div><div className="about-mission-layout"><div className="about-mission-text"><p>Gandhi Vidya Mandir (GVM) signifies an educational establishment that sows the seed of humanism into each human being. If I were to elaborate, ‘Gandhi Vidya’ would augment a life-style that is useful to all and benign to all; that would keep the human society held together despite diversity of views, environments and aptitudes, by an abiding bond of love; and that should, as well, be able to prevent degeneration of human society by providing equitable education of the highest order in different streams of knowledge. That would also foster rural upliftment, character building, creation of addiction-free society, self-purification, awareness for health and hygiene, “think no ill – do no ill” to anyone, and an urge to extend a helping hand in fulfilling the basic needs (of the society). I would call it GANDHI VIDYA, and its veritable sanctum would be MANDIR.</p></div><div className="about-mission-quotation"><blockquote><p lang="hi">॥ कुछ ना चाहो | काम आ जाओ ॥<br />॥ कोई और नहीं | कोई गैर नहीं ॥</p><cite>—Swami Shri Ramsharanji</cite></blockquote><span>Formerly Shri Kanhaiyalal Dugar<br />Our Founder</span></div></div></div></section>

      <section id="our-work" className="about-outreach about-wrap" aria-labelledby="outreach-title"><figure><img src="/institutions/balbari.jpeg" alt="School grounds and gardens at Gandhi Vidya Mandir" loading="lazy" /><figcaption>Rooted in Sardarshahr. Connected to its communities.</figcaption></figure><div><span className="about-kicker">Beyond the classroom</span><h2 id="outreach-title">Learning becomes<br /><em>service.</em></h2><p>The founder’s approach connected learning with direct social engagement. Students encountered village life and community needs through practical service. Libraries, health initiatives, vocational skills, agriculture and care for children formed part of this wider commitment.</p><div className="about-outreach-links"><a href="/activities"><span><strong>Education & opportunity</strong><small>Learning across disciplines and stages of life</small></span><b aria-hidden="true">↗</b></a><a href="/activities"><span><strong>Health & rural welfare</strong><small>Knowledge and care beyond campus boundaries</small></span><b aria-hidden="true">↗</b></a><a href="/bal-griha"><span><strong>Care with dignity</strong><small>Compassion, belonging and human values</small></span><b aria-hidden="true">↗</b></a></div></div></section>

      <section id="our-journey" className="about-history" aria-labelledby="about-history-title"><div className="about-wrap"><h2 id="about-history-title">From a vision<br />to a university.</h2><p className="about-history-lead">An educational journey shaped by generations of commitment.</p><span className="about-orange-rule" /><div className="about-history-row"><figure><img src="/gvm-heritage.jpg" alt="An archival inauguration at Gandhi Vidya Mandir" loading="lazy" /></figure><ol tabIndex={0} aria-label="Explore academic milestones">{milestones.map(([year, text]) => <li key={year}><strong>{year}</strong><p>{text}</p></li>)}</ol></div></div></section>
      <PageFaq title="Get to know GVM." items={[
        {question:'What is Gandhi Vidya Mandir?',answer:'GVM is an educational and service community established in 1950 at Sardarshahr, Rajasthan. Its institutions and activities connect learning, human values and a commitment to society.'},
        {question:'How can I explore the different institutions?',answer:'The Institutions page brings all nine entries together. Each institution has a dedicated page with an introduction and an enquiry route.'},
        {question:'Where can I learn about GVM’s work beyond education?',answer:'Our Work introduces healthcare, rural development, Gaushala and child welfare alongside education. The individual pages explain their focus and how to connect with GVM.'},
        {question:'Can I arrange a campus visit?',answer:'Contact GVM or the relevant institution before travelling. The team can help confirm the location and suitable visit arrangements.'},
      ]} />
    </div>

    <section className="gvm-page-cta inner-page-cta"><p>GANDHI VIDYA MANDIR · SARDARSHAHR, RAJASTHAN</p><h2>Education with<br /><em>social commitment.</em></h2><a href="/support-us">Support our cause <b>↗</b></a></section>
    <SiteFooter />
  </main>;
}
