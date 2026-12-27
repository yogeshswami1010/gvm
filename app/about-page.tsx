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
        <div className="about-story-heading"><span className="about-kicker">Introduction</span><h2 id="about-story-title">Education that<br />serves humanity.</h2></div>
        <div className="about-story-copy"><p>Founded in 1950 on 1,200 acres in Sardarshahr, GVM took root in a region challenged by drought, extreme temperatures and epidemics. Through continuing and need-based programmes in education, culture, livelihoods, health, hygiene and vocational learning, it has worked to address hardship and expand opportunities for surrounding communities.</p></div>
      </section>

      <section className="about-stats about-wrap" aria-label="GVM in numbers"><div><strong>1950</strong><span>Established</span></div><div><strong>75+</strong><span>Years of service</span></div><div><strong>1,200</strong><span>Approx. campus acres</span></div></section>

      <section className="about-founder" aria-labelledby="about-founder-title">
        <div className="about-founder-image"><img src="/swami-ram-sharanji.jpg" alt="Swami Shri Ram Sharanji" loading="lazy" /></div>
        <div className="about-founder-copy"><h2 id="about-founder-title">A life dedicated<br />to service.</h2><p>Swami Shri Ramsharanji · 1922–2022</p><span className="about-orange-rule" />
          <div className="about-founder-inspiration"><h3>Our inspiration</h3><p>GVM grew from founder Shri Kanhaiyalal Dugar’s dedication to Mahatma Gandhi’s ideals. Gandhi’s assassination profoundly moved him and helped shape the institution’s founding in 1950. Raised in a distinguished, wealthy family in Sardarshahr, then part of Bikaner State, he had been spiritually inclined from childhood.</p></div>
        </div>
      </section>

      <section className="about-values about-wrap" aria-label="Our vision and essence">
        <figure><img src="/gvm-balbari.jpg" alt="Children learning in a classroom at GVM" loading="lazy" /></figure>
        <article><span className="about-value-label">Vision</span><h2>Our vision.</h2><p>Ethics and human values are essential to education. GVM believes higher education should prepare students for society’s changing needs while developing a responsible outlook at every stage of learning. IASE University aspires to demonstrate how this approach can guide both personal growth and service to others.</p></article>
        <article><span className="about-value-label">Essence</span><h2>Essence of GVM.</h2><p>GVM’s history reflects perseverance, growth and achievement. Its guiding commitment is “Service with Sincerity.” The motto “Gyan-bhanur-bhasatam”—“May the Sun of Knowledge Shine”—expresses the enduring purpose of bringing knowledge and human values into people’s lives.</p><details className="about-mission-details"><summary>Read our full mission <span aria-hidden="true">+</span></summary><div><p>Gandhi Vidya Mandir (GVM) signifies an educational establishment that sows the seed of humanism into each human being. If I were to elaborate, ‘Gandhi Vidya’ would augment a life-style that is useful to all and benign to all; that would keep the human society held together despite diversity of views, environments and aptitudes, by an abiding bond of love; and that should, as well, be able to prevent degeneration of human society by providing equitable education of the highest order in different streams of knowledge. That would also foster rural upliftment, character building, creation of addiction-free society, self-purification, awareness for health and hygiene, “think no ill – do no ill” to anyone, and an urge to extend a helping hand in fulfilling the basic needs (of the society). I would call it GANDHI VIDYA, and its veritable sanctum would be MANDIR.</p><blockquote><p lang="hi">॥ कुछ ना चाहो | काम आ जाओ ॥<br />॥ कोई और नहीं | कोई गैर नहीं ॥</p><cite>—Swami Shri Ramsharanji</cite></blockquote></div></details></article>
      </section>

      <section className="about-history" aria-labelledby="about-history-title"><div className="about-wrap"><h2 id="about-history-title">Seventy-five years of purpose.</h2><span className="about-orange-rule" /><div className="about-history-row"><figure><img src="/gvm-heritage.jpg" alt="An archival inauguration at Gandhi Vidya Mandir" loading="lazy" /></figure><ol>{milestones.map(([year, text]) => <li key={year}><strong>{year}</strong><p>{text}</p></li>)}</ol></div></div></section>
    </div>

    <section className="gvm-page-cta inner-page-cta"><p>GANDHI VIDYA MANDIR · SARDARSHAHR, RAJASTHAN</p><h2>Education with<br /><em>social commitment.</em></h2><a href="/support-us">Support our cause <b>↗</b></a></section>
    <SiteFooter />
  </main>;
}
