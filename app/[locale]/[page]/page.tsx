import Link from 'next/link';
import {Plus} from 'lucide-react';
import {managedRedirect} from '@/lib/legacy';
import {notFound} from 'next/navigation';
import {localeOf,pathFor,tr} from '@/lib/catalog';
import {pageData} from '@/lib/public-data';
import {seo} from '@/lib/seo';
import {editorialSections,isCompanyValue,isCompanyObjective} from '@/lib/editorial-sections';
import {CompanyAboutText} from '@/components/company-about';
import {AboutTopicIcon} from '@/components/about-topic-icon';
import {BodyText,Callout,EditorialHero,Forward} from '@/components/editorial';
type Props={params:Promise<{locale:string;page:string}>};

export async function generateMetadata({params}:Props){
  const {locale,page}=await params;const l=localeOf(locale);if(!l)return {};
  const doc=await pageData(l,page);
  return doc?{...await seo(l,page,doc.seoTitle||doc.title,doc.seoDescription||doc.intro,doc.image),...(page==='privacy'?{robots:{index:false,follow:true}}:{})}:{};
}
export default async function Page({params}:Props){
  const {locale,page}=await params;const l=localeOf(locale);if(!l)notFound();
  const doc=await pageData(l,page);
  if(!doc){await managedRedirect('/'+l+'/'+page);notFound();}
  const {intro,items}=editorialSections(doc.body,doc.sections,l);
  const about=page==='about',privacy=page==='privacy';
  if(about){
    const contact=tr(l,'تواصل مع الفريق','Contact our team');
    const tx=(ar:string,en:string)=>tr(l,ar,en);
    const values=items.filter(isCompanyValue);
    const principles=items.filter(item=>!isCompanyValue(item));
    const mission=values.find(item=>/^(الرسالة|mission)$/iu.test(item.title.trim()));
    const vision=values.find(item=>/^(الرؤية|الرؤيا|vision)$/iu.test(item.title.trim()));
    const orderedValues=[vision,mission,...values.filter(item=>isCompanyObjective(item.title)),...values.filter(item=>item!==vision&&item!==mission&&!isCompanyObjective(item.title))].filter((item):item is NonNullable<typeof item>=>!!item);
    return <div className="fy-company-page">
      <EditorialHero locale={l} variant="compact" title={doc.title}
        intro={tx('حراسات الوطن، أمانٌ يدوم وثقةٌ تتجدد. الحراسات الأمنية والخدمات المساندة لحماية المنشآت والأفراد والأصول.','Alwatan Guards: security that lasts, trust that grows. Security guarding and support services to protect facilities, people and assets.')}
        items={[{title:doc.title,path:'about'}]}/>
      <section className="fy-section fy-company-manifesto" aria-labelledby="fy-company-intro">
        <div className="fy-container fy-company-overview-grid">
          <div className="fy-company-overview-text">
            <span className="fy-pill">{tx('من نحن','Who we are')}</span>
            <h2 id="fy-company-intro">{doc.heading||doc.title}</h2>
            {doc.intro&&<p className="fy-company-statement">{doc.intro}</p>}
            {intro&&<div className="fy-company-intro-html"><BodyText text={intro} html/></div>}
            <div className="fy-company-actions fy-company-overview-actions"><Link className="fy-button" href={pathFor(l,'contact')}>{contact}</Link><Link className="fy-button fy-button-outline" href={pathFor(l,'services')}>{tx('اكتشف خدماتنا','Explore our services')}</Link></div>
          </div>
          {orderedValues.length>0&&<div className="fy-accordion fy-company-overview-values" aria-label={tx('قيمنا والتزاماتنا','Our values and commitments')}>
            {orderedValues.map((item,i)=><details name="fy-company-values" key={item.id} id={item.id} open={i===0}><summary><h3><AboutTopicIcon title={item.title}/>{item.title}</h3><Plus size={22} aria-hidden="true"/></summary><div className="fy-accordion-content"><CompanyAboutText item={item}/></div></details>)}
          </div>}
        </div>
      </section>
      {principles.length>0&&<section className="fy-section fy-company-principles" aria-labelledby="fy-company-principles-title">
        <header className="fy-head"><span className="fy-pill">{tx('منهجنا','Our approach')}</span><h2 id="fy-company-principles-title">{tx('خبرة والتزام في كل مهمة','Expertise and commitment in every assignment')}</h2></header>
        <div className="fy-container fy-company-card-grid">{principles.map(item=><article key={item.id} id={item.id} className="fy-company-card">
          <div className="fy-company-card-icon"><AboutTopicIcon title={item.title}/></div><h3>{item.title}</h3>
          <div className="fy-company-card-copy"><CompanyAboutText item={item}/></div>
        </article>)}</div>
      </section>}
      <section className="fy-container fy-cta fy-company-cta" aria-labelledby="fy-company-contact"><div><h2 id="fy-company-contact">{tx('لنبدأ الحديث عن احتياجاتك الأمنية.','Let’s talk about your security needs.')}</h2><p>{tx('فريقنا جاهز لتقديم الاستشارة والحلول المناسبة لعملك.','Our team is ready to advise and provide solutions for your business.')}</p><Link className="fy-button fy-button-light" href={pathFor(l,'contact')}>{contact}</Link></div></section>
    </div>;
  }
  return <>
    <EditorialHero locale={l} variant="compact" title={doc.title} intro={privacy?undefined:doc.intro}
      image={doc.image} items={[{title:doc.title,path:page}]}/>
    {privacy?
      <section className="section section-tight policy-body"><div className="shell"><article className="policy-note">
        {doc.intro&&<BodyText text={doc.intro}/>}
        {intro&&<BodyText text={intro} html/>}{items.map(s=><section className="page-section" id={s.id} key={s.id}><h2>{s.title}</h2><BodyText text={s.body} html={s.html}/></section>)}
      </article></div></section>:
    <section className="section section-tight light"><div className="shell read-layout about-layout">
      <aside className="read-rail about-rail" aria-label={tr(l,'في هذه الصفحة','On this page')}>
        {items.length>0&&<nav aria-label={tr(l,'أقسام الصفحة','Page sections')}><ol>
          {items.map((s,i)=><li key={s.id}><a href={'#'+s.id}><span className="about-rail-marker"><small dir="ltr">{String(i+1).padStart(2,'0')}</small></span><span>{s.title}</span><Forward size={15}/></a></li>)}
        </ol></nav>}
      </aside>
      <article className="about-copy-stream">{intro&&<BodyText text={intro} html/>}{items.map((s,i)=><section key={s.id} data-reveal
        className={'page-section chapter'+(s.id==='responsibility'?' impact-chapter':'')} id={s.id}>
        <span className="chapter-number" aria-hidden="true" dir="ltr">{String(i+1).padStart(2,'0')}</span><div><h2><span>{s.title}</span></h2><BodyText text={s.body} html={s.html}/></div>
      </section>)}</article>
    </div></section>}
    {!privacy&&<Callout locale={l}/>}
  </>;
}
