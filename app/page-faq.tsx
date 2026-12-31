import './page-faq.css';

export type FaqItem = { question: string; answer: string };
export function PageFaq({items,title='A little more guidance.'}:{items:FaqItem[];title?:string}) {
  if(!items.length)return null;
  return <section className="page-faq" id="page-questions" aria-labelledby="page-questions-title"><div className="page-faq-heading"><span>Useful to know</span><h2 id="page-questions-title">{title}</h2><p>Find a starting point below. Our team can help with an enquiry specific to your interests.</p><a href="/contact">Speak with GVM <span aria-hidden="true">↗</span></a></div><div className="page-faq-list">{items.map((item,index)=><details key={item.question}><summary><span className="page-faq-number">{String(index+1).padStart(2,'0')}</span><span>{item.question}</span><svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M9 3v12M3 9h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg></summary><div className="page-faq-answer"><p>{item.answer}</p></div></details>)}</div></section>;
}
