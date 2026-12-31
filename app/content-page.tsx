'use client';

import { useEffect, useRef, useState } from 'react';
import { SiteFooter, SiteHeader } from './site-chrome';
import type { ContentPageData } from './content-pages';
import { campusContacts } from './campus-contacts';
import { galleryPhotos } from './gallery-data';
import './content-page.css';

export function ContentPage({page,slug}:{page:ContentPageData;slug:string}) {
  const body=useRef<HTMLDivElement>(null);
  const lightbox=useRef<HTMLDialogElement>(null);
  const [filter,setFilter]=useState('All');
  const [galleryFilter,setGalleryFilter]=useState('All');
  const [selected,setSelected]=useState(0);
  const [galleryOpen,setGalleryOpen]=useState(false);
  const [query,setQuery]=useState('');
  const cards=page.cards ?? [];
  const groups=['All',...Array.from(new Set(cards.map(card=>card.group).filter((group):group is string=>!!group)))];
  const visibleCards=filter==='All'?cards:cards.filter(card=>card.group===filter);
  const photos=galleryFilter==='All'?galleryPhotos:galleryPhotos.filter(photo=>photo.group===galleryFilter);
  const activePhoto=photos[selected] ?? photos[0];
  const contacts=campusContacts.filter(([name])=>name.toLowerCase().includes(query.toLowerCase().trim()));
  const primary=page.primary ?? {label:'Get in touch',href:'/contact'};
  useEffect(()=>{
    if(!body.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const nodes=body.current.querySelectorAll<HTMLElement>('.cp-hero-copy,.cp-hero-media,.cp-intro > div,.cp-feature,.cp-detail,.cp-card,.cp-office,.cp-gallery-tile,.cp-next > div');
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('cp-visible');observer.unobserve(entry.target);}}),{threshold:.08,rootMargin:'0px 0px -24px 0px'});
    nodes.forEach(node=>{node.dataset.cpReveal='';const index=Array.from(node.parentElement?.children??[]).indexOf(node);node.style.setProperty('--cp-delay',Math.min(Math.max(index,0),3)*70+'ms');observer.observe(node);});
    return()=>{observer.disconnect();nodes.forEach(node=>{delete node.dataset.cpReveal;node.classList.remove('cp-visible');node.style.removeProperty('--cp-delay');});};
  },[slug]);
  useEffect(()=>{
    if(!galleryOpen) return;
    const previous=document.body.style.overflow;
    document.body.style.overflow='hidden';
    return()=>{document.body.style.overflow=previous;};
  },[galleryOpen]);
  const stepPhoto=(direction:number)=>setSelected(index=>(index+direction+photos.length)%photos.length);
  return <main className="gvm-site content-page"><SiteHeader /><div className="cp-body" ref={body}>
    <nav className="cp-breadcrumb cp-wrap" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span>{page.parent && <><a href={page.parent.href}>{page.parent.label}</a><span aria-hidden="true">/</span></>}<span aria-current="page">{page.category==='Institution'?page.title:page.category}</span></nav>
    <section className="cp-hero cp-wrap" aria-labelledby="content-title"><div className="cp-hero-copy"><span className="cp-eyebrow">{page.category} · Gandhi Vidya Mandir</span><h1 id="content-title" className={page.title.length>48?'cp-long-title':''}>{page.title}</h1><p>{page.lead}</p><div className="cp-hero-actions"><a className="cp-button" href={primary.href}>{primary.label}<span aria-hidden="true">↗</span></a><a className="cp-text-link" href="#overview">Discover more <span aria-hidden="true">↓</span></a></div><span className="cp-location">Sardarshahr, Rajasthan <i aria-hidden="true" /> Education · Service · Human values</span></div><figure className="cp-hero-media">{page.video?<video autoPlay muted loop playsInline preload="metadata" poster={page.image} aria-label={page.imageAlt}><source src={page.video} type="video/mp4" /></video>:<img src={page.image} alt={page.imageAlt} style={{objectPosition:page.imagePosition??'50% 50%'}} fetchPriority="high" />}<figcaption>GVM · Sardarshahr</figcaption></figure></section>
    <div className="cp-divider cp-wrap"><span>Purpose in every step.</span><span>Explore · Learn · Connect</span></div>
    <section id="overview" className="cp-intro cp-wrap" aria-labelledby="overview-title"><div><span className="cp-eyebrow">An introduction</span><h2 id="overview-title">{page.introTitle}</h2></div><div>{page.intro.map(text=><p key={text}>{text}</p>)}</div></section>
    {page.features.length>0 && <section className="cp-features cp-wrap" aria-label="Focus areas">{page.features.map((feature,index)=><article className="cp-feature" key={feature.title}><span>{String(index+1).padStart(2,'0')}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</section>}
    {page.details?.map(detail=><section className="cp-detail cp-wrap" key={detail.title}><h2>{detail.title}</h2><div>{detail.text.map(text=><p key={text}>{text}</p>)}{detail.points&&<ol>{detail.points.map(point=><li key={point}>{point}</li>)}</ol>}</div></section>)}
    {page.quote && <section className="cp-quote" aria-label="Our guiding purpose"><div className="cp-wrap"><span aria-hidden="true">“</span><blockquote><p>{page.quote.text}</p><cite>{page.quote.by}</cite></blockquote></div></section>}
    {page.official && <div className="cp-official cp-wrap"><span>Looking for current institutional information?</span><a href={page.official.href} target="_blank" rel="noopener noreferrer">{page.official.label}<span aria-hidden="true">↗</span><span className="cp-sr-only"> (opens in a new tab)</span></a></div>}
    {cards.length>0 && <section id="discover" className="cp-discover cp-wrap" aria-labelledby="discover-title"><div className="cp-section-heading"><div><span className="cp-eyebrow">Explore & connect</span><h2 id="discover-title">{page.cardTitle??'Discover more.'}</h2></div><span className="cp-count">{String(cards.length).padStart(2,'0')} places to begin</span></div>{groups.length>1 && <div className="cp-filters" role="group" aria-label="Filter institutions">{groups.map(group=><button type="button" aria-pressed={filter===group} onClick={()=>setFilter(group)} key={group}>{group}</button>)}</div>}<div className="cp-card-grid">{visibleCards.map((card,index)=><a className="cp-card" href={card.href} key={card.href}><div className="cp-card-image"><img src={card.image} alt="" loading="lazy" /><span>{String(index+1).padStart(2,'0')}</span></div><div className="cp-card-copy"><h3>{card.title}</h3><p>{card.text}</p><span className="cp-card-link">Explore <b aria-hidden="true">↗</b></span></div></a>)}</div></section>}
    {page.kind==='gallery' && <section id="gallery" className="cp-gallery cp-wrap" aria-labelledby="gallery-title"><div className="cp-section-heading"><div><span className="cp-eyebrow">Our collection</span><h2 id="gallery-title">See the story.</h2></div><span className="cp-count" role="status">{photos.length} photographs</span></div><div className="cp-filters" role="group" aria-label="Filter photographs">{['All','Campus','Schools','Heritage','Care'].map(group=><button type="button" key={group} aria-pressed={galleryFilter===group} onClick={()=>{setGalleryFilter(group);setSelected(0);}}>{group}</button>)}</div><div className="cp-gallery-grid">{photos.map((photo,index)=><button className="cp-gallery-tile" type="button" key={photo.src} aria-label={`Open photograph: ${photo.caption}`} onClick={()=>{setSelected(index);lightbox.current?.showModal();setGalleryOpen(true);}}><img src={photo.src} alt={photo.caption} loading="lazy" /><span>{photo.caption}<b aria-hidden="true">↗</b></span></button>)}</div></section>}
    {page.kind==='contact' && <section className="cp-contact cp-wrap" aria-labelledby="office-title"><div className="cp-section-heading"><div><span className="cp-eyebrow">Speak to us</span><h2 id="office-title">Our offices.</h2></div></div><div className="cp-office-grid"><article className="cp-office"><span>01 · CENTRAL OFFICE</span><h3>Gandhi Vidya Mandir</h3><p>Sardarshahr, Churu – 331401,<br />Rajasthan, India.</p><a href="mailto:gvmcentraloffice@gmail.com">gvmcentraloffice@gmail.com ↗</a><a href="tel:+911564220025">01564-220025</a><a href="tel:+911564223642">01564-223642</a><a href="tel:+911564223054">01564-223054</a></article><article className="cp-office"><span>02 · REGIONAL OFFICE (EAST)</span><h3>Howrah office</h3><p>5P, Mahatma Gandhi Road,<br />Howrah Maidan, Howrah – 711101,<br />West Bengal, India.</p><a href="tel:+913326413465">033-26413465</a><a href="tel:+91332641499">033-2641499</a></article></div><div className="cp-directory-heading"><h2>Campus directory.</h2><label><span>Find an institution or department</span><input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search the directory" /></label></div><p className="cp-directory-count" role="status">{contacts.length} {contacts.length===1?'contact':'contacts'} found</p><div className="cp-directory">{contacts.map(([name,phone])=><a href={`tel:+91${phone.replace(/[^0-9]/g,'').replace(/^0/,'')}`} key={name}><strong>{name}</strong><span>{phone} <b aria-hidden="true">↗</b></span></a>)}</div>{contacts.length===0&&<p className="cp-empty">No matching department. Try another name or contact the central office.</p>}</section>}
    <section className="cp-next"><div className="cp-wrap"><div><span className="cp-eyebrow">Stay connected</span><h2>Let’s start<br /><em>a conversation.</em></h2><p>Whether you are exploring an institution, planning a visit or looking to contribute, our team can guide your next step.</p></div><a className="cp-button" href={page.kind==='contact'?'mailto:gvmcentraloffice@gmail.com':'/contact'}>{page.kind==='contact'?'Email the central office':'Connect with GVM'}<span aria-hidden="true">↗</span></a></div></section>
  </div><SiteFooter />
  {page.kind==='gallery'&&<dialog className="cp-lightbox" ref={lightbox} aria-label="Photograph viewer" onClose={()=>setGalleryOpen(false)} onClick={event=>{if(event.target===event.currentTarget)lightbox.current?.close();}} onKeyDown={event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();stepPhoto(event.key==='ArrowLeft'?-1:1);}}}><div><button className="cp-lightbox-close" type="button" onClick={()=>lightbox.current?.close()} autoFocus>Close ×</button><img src={activePhoto.src} alt={activePhoto.caption} /><div className="cp-lightbox-bottom"><button type="button" aria-label="Previous photograph" onClick={()=>stepPhoto(-1)}>←</button><p aria-live="polite">{activePhoto.caption}<span>{selected+1} / {photos.length}</span></p><button type="button" aria-label="Next photograph" onClick={()=>stepPhoto(1)}>→</button></div></div></dialog>}
  </main>;
}
