export function SiteHeader() {
  return (
    <header className="nav reference-nav">
      <div className="nav-left">
        <a className="brand nav-cell logo-cell" href="/"><span className="logo-wordmark">Gandhi Vidhya Mandir</span></a>
      </div>
      <nav>
        <a href="/activities">ACTIVITIES</a>
        <a href="/about">ABOUT GVM</a>
        <a href="/gaushala">GAU SHALA</a>
        <a href="/bal-griha">BAL GRIHA</a>
        <a href="/contact">CONTACT</a>
      </nav>
      <details className="mobile-nav">
        <summary aria-label="Open navigation menu"><span>MENU</span><i aria-hidden="true"></i></summary>
        <div className="mobile-nav-panel">
          <a href="/activities">Activities</a><a href="/about">About GVM</a><a href="/gaushala">Gau Shala</a><a href="/bal-griha">Bal Griha</a><a href="/contact">Contact</a><a href="/support-us">Support GVM</a>
        </div>
      </details>
      <a className="request-offer" href="/support-us"><span>SUPPORT GVM</span><b>›</b></a>
    </header>
  );
}

export { SiteFooter } from './site-footer';
