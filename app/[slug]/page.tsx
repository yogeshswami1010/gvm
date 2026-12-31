import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GvmPage } from '../gvm-page';
import { pages } from '../gvm-content';
import { ContentPage } from '../content-page';
import { contentPages } from '../content-pages';

type RouteProps = { params: Promise<{ slug: string }> };
export async function generateMetadata({params}:RouteProps):Promise<Metadata> {
  const {slug}=await params;
  const page=Object.hasOwn(contentPages,slug)?contentPages[slug]:Object.hasOwn(pages,slug)?pages[slug]:null;
  return page?{title:`${page.title} | Gandhi Vidya Mandir`,description:page.lead}:{};
}
export default async function Page({params}:RouteProps) {
  const {slug}=await params;
  if(Object.hasOwn(contentPages,slug)) return <ContentPage page={contentPages[slug]} slug={slug} />;
  if(!Object.hasOwn(pages,slug)) notFound();
  return <GvmPage page={pages[slug]} />;
}
