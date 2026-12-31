'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { navigationGroups } from './site-map';
import './header.css';

function MenuChevron() {
  return <svg className="gvm-menu-chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function SiteHeader() {
  const root = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const activeGroup = pathname === '/gaushala' ? '/our-work' : navigationGroups.find(group => pathname === group.href || group.items.some(item => pathname === item.href))?.href;
  const closeMenus = () => root.current?.querySelectorAll<HTMLDetailsElement>('details[open]').forEach(menu => { menu.open = false; });
  useEffect(() => { closeMenus(); }, [pathname]);
  useEffect(() => {
    const outside = (event: PointerEvent) => { if (event.target instanceof Node && !root.current?.contains(event.target)) closeMenus(); };
    const escape = (event: KeyboardEvent) => {
      if(event.key !== 'Escape') return;
      const openMenu = root.current?.querySelector<HTMLDetailsElement>('.gvm-nav-dropdown[open],.gvm-mobile-menu[open]');
      closeMenus();
      openMenu?.querySelector<HTMLElement>('summary')?.focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, []);
  return <header className="nav reference-nav gvm-header" ref={root}>
    <div className="nav-left"><a className="brand nav-cell logo-cell" href="/" aria-label="Gandhi Vidya Mandir home"><span className="logo-wordmark">Gandhi Vidya Mandir</span></a></div>
    <nav className="gvm-primary-nav" aria-label="Main navigation">
      {navigationGroups.map(group => <details className={`gvm-nav-dropdown${group.label === 'Institutions' ? ' gvm-nav-mega' : ''}`} key={group.href} onToggle={event => {
        if(!event.currentTarget.open) return;
        root.current?.querySelectorAll<HTMLDetailsElement>('.gvm-nav-dropdown').forEach(menu => { if(menu !== event.currentTarget) menu.open = false; });
      }}><summary className={activeGroup === group.href ? 'is-active' : ''}>{group.label}<MenuChevron /></summary>
        <div className="gvm-nav-panel"><div className="gvm-nav-panel-heading"><span>{group.description}</span><a href={group.href} onClick={closeMenus}>Explore {group.label} <b aria-hidden="true">↗</b></a></div><div className="gvm-nav-panel-links">{group.items.map((item,index) => <a key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined} onClick={closeMenus}><span aria-hidden="true">{String(index+1).padStart(2,'0')}</span>{item.label}<b aria-hidden="true">↗</b></a>)}</div></div>
      </details>)}
      <a className="gvm-contact-link" href="/contact" aria-current={pathname === '/contact' ? 'page' : undefined}>Contact</a>
    </nav>
    <details className="gvm-mobile-menu"><summary><span>Menu</span><i aria-hidden="true" /></summary><div className="gvm-mobile-panel"><a className="gvm-mobile-home" href="/" onClick={closeMenus}>Home <span aria-hidden="true">↗</span></a>{navigationGroups.map(group => <details key={group.href} className="gvm-mobile-group"><summary>{group.label}<MenuChevron /></summary><div><a href={group.href} onClick={closeMenus}>Explore {group.label} <b aria-hidden="true">↗</b></a>{group.items.map(item => <a key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined} onClick={closeMenus}>{item.label}</a>)}</div></details>)}<a className="gvm-mobile-home" href="/contact" onClick={closeMenus}>Contact <span aria-hidden="true">↗</span></a><a className="gvm-mobile-support" href="/support-us" onClick={closeMenus}>Support GVM <span aria-hidden="true">→</span></a></div></details>
    <a className="request-offer" href="/support-us"><span>Support GVM</span><b aria-hidden="true">↗</b></a>
  </header>;
}

export { SiteFooter } from './site-footer';
