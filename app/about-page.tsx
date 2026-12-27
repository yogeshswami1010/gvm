import { SiteFooter, SiteHeader } from './site-chrome';
import './about.css';

const milestones = [
  ['1950', 'GVM founded at Sardarshahr'],
  ['1955', 'Foundation stone of the main campus'],
  ['1976', 'Bal Griha: care and education for children'],
  ['2010', 'Basic Public School: quality education for the region'],
  ['2025', 'Seventy-five years of service'],
];

export function AboutPage() {
  return <main className="gvm-site inner-page about-page">
    <SiteHeader />
    <div className="about-body">
      <section className="about-opening about-wrap" aria-labelledby="about-title">
        <nav className="about-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">About</span></nav>
        <div className="about-title-row"><h1 id="about-title">A legacy built<br />on purpose.</h1><p>Gandhi Vidya Mandir ·<br />Sardarshahr, Rajasthan · Since 1950</p></div>
      </section>

      <figure className="about-campus"><img src="/institutions/iase-deemed.jpeg" alt="The Gandhi Vidya Mandir campus in Sardarshahr, Rajasthan" fetchPriority="high" /><figcaption>The Gandhi Vidya Mandir campus, Sardarshahr, Rajasthan</figcaption></figure>

      <section className="about-story about-wrap" aria-labelledby="about-story-title">
        <div className="about-story-heading"><span className="about-kicker">Our story</span><h2 id="about-story-title">Education that<br />serves humanity.</h2></div>
        <div className="about-story-copy"><p>Gandhi Vidya Mandir (GVM) was established in 1950 at Sardarshahr, Rajasthan, with a simple yet enduring belief — that education must nurture character, cultivate compassion, and contribute to the welfare of society.</p><p>Over the decades, GVM has grown into a multi-institutional campus that brings together education, care and community development, with a continued focus on the holistic growth of individuals and the well-being of the surrounding community.</p></div>
      </section>

      <section className="about-stats about-wrap" aria-label="GVM in numbers"><div><strong>1950</strong><span>Established</span></div><div><strong>75+</strong><span>Years of service</span></div><div><strong>1,200</strong><span>Approx. campus acres</span></div></section>

      <section className="about-founder" aria-labelledby="about-founder-title">
        <div className="about-founder-image"><img src="/swami-ram-sharanji.jpg" alt="Swami Shri Ram Sharanji" loading="lazy" /></div>
        <div className="about-founder-copy"><h2 id="about-founder-title">A life dedicated<br />to service.</h2><p>Swami Shri Ramsharanji · 1922–2022</p><span className="about-orange-rule" />
          <details className="about-founder-details"><summary>Discover his story <span aria-hidden="true">→</span></summary><div><p>Formerly Shri Kanhaiyalalji Dugar, Swami Shri Ram Sharanji was born and brought up in Sardarshahr in the erstwhile princely State of Bikaner. Spiritually inclined since childhood, he devoted his life to giving back to society and left his luxurious home to establish his dream charity project.</p><p>Inspired by Gandhian ideals, his legacy lives on through education, human values and service with sincerity.</p></div></details>
        </div>
      </section>

      <section className="about-values about-wrap" aria-label="Our vision and mission">
        <figure><img src="/gvm-balbari.jpg" alt="Children learning in a classroom at GVM" loading="lazy" /></figure>
        <article><h2>Our vision.</h2><p>A compassionate and educated society where knowledge, values and service come together to build stronger individuals and more caring communities.</p></article>
        <article><h2>Our mission.</h2><p>To provide value-based education, support the all-round development of learners, and undertake meaningful initiatives for the welfare and upliftment of the community.</p><details className="about-mission-details"><summary>Read our full mission <span aria-hidden="true">+</span></summary><div><p>Gandhi Vidya Mandir (GVM) signifies an educational establishment that sows the seed of humanism into each human being. If I were to elaborate, ‘Gandhi Vidya’ would augment a life-style that is useful to all and benign to all; that would keep the human society held together despite diversity of views, environments and aptitudes, by an abiding bond of love; and that should, as well, be able to prevent degeneration of human society by providing equitable education of the highest order in different streams of knowledge. That would also foster rural upliftment, character building, creation of addiction-free society, self-purification, awareness for health and hygiene, “think no ill – do no ill” to anyone, and an urge to extend a helping hand in fulfilling the basic needs (of the society). I would call it GANDHI VIDYA, and its veritable sanctum would be MANDIR.</p><blockquote><p lang="hi">॥ कुछ ना चाहो | काम आ जाओ ॥<br />॥ कोई और नहीं | कोई गैर नहीं ॥</p><cite>—Swami Shri Ramsharanji</cite></blockquote></div></details></article>
      </section>

      <section className="about-history" aria-labelledby="about-history-title"><div className="about-wrap"><h2 id="about-history-title">Seventy-five years of purpose.</h2><span className="about-orange-rule" /><div className="about-history-row"><figure><img src="/gvm-heritage.jpg" alt="An archival inauguration at Gandhi Vidya Mandir" loading="lazy" /></figure><ol>{milestones.map(([year, text]) => <li key={year}><strong>{year}</strong><p>{text}</p></li>)}</ol></div></div></section>
    </div>

    <section className="gvm-page-cta inner-page-cta"><p>GANDHI VIDYA MANDIR · SARDARSHAHR, RAJASTHAN</p><h2>Education with<br /><em>social commitment.</em></h2><a href="/support-us">Support our cause <b>↗</b></a></section>
    <SiteFooter />
  </main>;
}
