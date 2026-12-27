'use client';
import {useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {usePathname} from 'next/navigation';
import {ChevronDown,Eye,Search,Phone,Mail,Menu,X,ShieldCheck} from 'lucide-react';
import {content,pathFor,phoneHref,publicWordmark,tr,type Locale} from '@/lib/catalog';

export function AcademyHeader({locale:l,company:c}:{locale:Locale;company:typeof content.company}){
  const path=usePathname()||pathFor(l),other=l==='ar'?'en':'ar';
  const tx=(ar:string,en:string)=>tr(l,ar,en);
  const [menu,setMenu]=useState(false),[search,setSearch]=useState(false),[query,setQuery]=useState(''),[contrast,setContrast]=useState(false);
  const links=[['',tx('الرئيسية','Home')],['about',tx('عن الشركة','About us')],['services',tx('خدماتنا','Our Services')],['news',tx('المركز الإعلامي','Media Center')],['contact',tx('تواصل معنا','Contact Us')]];
  const results=[...links.map(([slug,title])=>({title,href:pathFor(l,slug)})),...content.services.map(x=>({title:x.title[l],href:pathFor(l,'services/'+x.slug)})),...content.news.map(x=>({title:x.title[l],href:pathFor(l,'news/'+x.slug)}))].filter(x=>query.trim()&&x.title.toLowerCase().includes(query.trim().toLowerCase()));
  function changeContrast(){setContrast(!contrast);document.documentElement.classList.toggle('academy-contrast',!contrast);}
  return <header className="academy-header">
    <div className="academy-top"><div className="academy-wrap academy-top-inner">
      <div className="academy-top-contact"><a href={phoneHref(c.phone)}><Phone size={13}/><bdi>{c.phone}</bdi></a><a href={'mailto:'+c.email}><Mail size={14}/><bdi>{c.email}</bdi></a></div>
      <div className="academy-tools"><a className="academy-language" href={path.replace(/^\/(ar|en)(?=\/|$)/,'/'+other)} lang={other}>{other==='ar'?'العربية':'English'}<i/></a><button onClick={changeContrast} aria-pressed={contrast} aria-label={tx('تباين الألوان','Toggle contrast')}><Eye size={18}/></button><button onClick={()=>setSearch(!search)} aria-expanded={search}><Search size={17}/>{tx('بحث','Search')}</button></div>
    </div></div>
    <div className="academy-wrap academy-nav">
      <Link href={pathFor(l)} className="academy-brand"><Image src={publicWordmark} width={1690} height={486} alt={c.name[l]} priority unoptimized/></Link>
      <nav className={menu?'academy-navlinks open':'academy-navlinks'} aria-label={tx('القائمة الرئيسية','Main navigation')}>{links.map(([slug,title])=><div key={slug} className="academy-navitem"><Link href={pathFor(l,slug)} aria-current={path===pathFor(l,slug)?'page':undefined} onClick={()=>setMenu(false)}>{title}{slug==='services'&&<ChevronDown size={13}/>}</Link>{slug==='services'&&<div className="academy-dropdown">{content.services.map(s=><Link key={s.slug} href={pathFor(l,'services/'+s.slug)} onClick={()=>setMenu(false)}>{s.title[l]}</Link>)}</div>}</div>)}</nav>
      <Link href={pathFor(l,'contact')} className="academy-company-mark"><ShieldCheck size={40} strokeWidth={1.2}/><span><strong>{tx('حراسات الوطن','Alwatan Guards')}</strong><small>{tx('حلول أمنية متكاملة','Integrated security solutions')}</small></span></Link>
      <button className="academy-menu" aria-expanded={menu} aria-label={tx('القائمة','Menu')} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
    </div>
    {search&&<div className="academy-search academy-wrap"><label htmlFor="academy-search">{tx('البحث في الموقع','Search the website')}</label><input id="academy-search" value={query} onChange={e=>setQuery(e.target.value)} type="search" autoFocus placeholder={tx('اكتب كلمة البحث','Enter a search term')}/><div>{results.map(r=><Link onClick={()=>{setSearch(false);setQuery('')}} key={r.href} href={r.href}>{r.title}</Link>)}{query.trim()&&!results.length&&<p>{tx('لا توجد نتائج','No results found')}</p>}</div></div>}
  </header>;
}
