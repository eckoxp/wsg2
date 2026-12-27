'use client';

import {useEffect} from 'react';
import {usePathname} from 'next/navigation';

type Motion='headline'|'visual'|'body'|'card';

// Keep the pinned video, navigation, company tabs and footer scrub independent.
// Reveal content-sized blocks, not entire tall sections or nested cards.
const groups:[string,Motion][]=[
  ['.fy-home .fy-head > *, .fy-news-head > *, .fy-support-heading, .fy-company-principles .fy-head > *, .fy-company-overview-text > .fy-pill, .fy-company-overview-text > h2, .section-head, .contact-summary > h2, .contact-panel-title','headline'],
  ['.fy-benefit-grid > *, .fy-support-grid > *, .fy-stack-card, .fy-news-grid > *, .fy-directory-card, .fy-company-card, .fy-company-overview-values > details, .cards > a, .service-index > li, .contact-channels > *, .contact-form > label, .contact-form > button, .news-feature, .page-section.chapter','card'],
  ['.news-detail-cover, .gallery > figure, .detail-prose .prose img','visual'],
  ['.fy-benefits > .fy-center, .fy-cta > div > *, .callout-grid > *, .fy-company-overview-text > p, .fy-company-intro-html .prose > *, .fy-company-overview-actions, .contact-summary > p, .contact-field-note, .news-detail-info > *, .detail-prose .prose > :not(img), .detail-prose .prose:empty, .policy-note > .prose > *, .policy-note > .page-section, .about-copy-stream > .prose > *, .pagination, .empty-state','body'],
];

export function CyverixMotion(){
  const path=usePathname();
  useEffect(()=>{
    if(!('IntersectionObserver' in window)||!('animate' in Element.prototype))return;
    const scope=document.querySelector<HTMLElement>('.cy-public main#main');
    if(!scope)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let observer:IntersectionObserver|undefined;
    let mutations:MutationObserver|undefined;
    let frame=0;
    let seen=new WeakSet<Element>();
    const pending=new Map<Element,Motion>();
    const active=new Map<Element,Animation>();
    const stop=()=>{
      observer?.disconnect();observer=undefined;
      mutations?.disconnect();mutations=undefined;
      if(frame)cancelAnimationFrame(frame);frame=0;
      active.forEach(a=>a.cancel());active.clear();pending.clear();
      seen=new WeakSet<Element>();
    };
    const finishFocus=(event:FocusEvent)=>{
      if(!(event.target instanceof Element))return;
      for(const [el,a] of active)if(el.contains(event.target)){a.cancel();active.delete(el);}
    };
    const register=()=>{
      stop();
      if(reduced.matches)return;
      const scan=()=>{
        frame=0;
        for(const [el] of pending)if(!el.isConnected){observer?.unobserve(el);pending.delete(el);}
        for(const [el,a] of active)if(!el.isConnected){a.cancel();active.delete(el);}
        for(const [selector,type] of groups){
          scope.querySelectorAll<HTMLElement>(selector).forEach(el=>{
            if(seen.has(el))return;
            // Avoid double fades, e.g. a picture inside an animated paragraph.
            if([...pending.keys(),...active.keys()].some(parent=>parent!==el&&parent.contains(el)))return;
            seen.add(el);
            const rect=el.getBoundingClientRect();
            if(!rect.width||!rect.height||rect.top<innerHeight-12)return;
            pending.set(el,type);observer?.observe(el);
          });
        }
      };
      observer=new IntersectionObserver(entries=>{
        const rtl=getComputedStyle(scope).direction==='rtl';
        const mobile=innerWidth<760;
        const entering=entries.filter(e=>e.isIntersecting&&pending.has(e.target))
          .sort((a,b)=>Math.abs(a.boundingClientRect.top-b.boundingClientRect.top)<20
            ?(rtl?b.boundingClientRect.left-a.boundingClientRect.left:a.boundingClientRect.left-b.boundingClientRect.left)
            :a.boundingClientRect.top-b.boundingClientRect.top);
        let rowTop=-Infinity,order=0;
        for(const e of entering){
          const el=e.target,type=pending.get(el);
          observer?.unobserve(el);pending.delete(el);
          if(!type||el.matches(':focus-within'))continue;
          const top=e.boundingClientRect.top;
          // Stagger actual visual rows (including the reordered mobile bento).
          order=Math.abs(top-rowTop)<20?order+1:0;rowTop=top;
          const shift=mobile?(type==='headline'?30:25):(type==='headline'?48:42);
          const start:Keyframe={opacity:type==='headline'?.08:.14,translate:'0 '+shift+'px'};
          const end:Keyframe={opacity:1,translate:'0 0'};
          if(type==='visual'){start.scale='.98';end.scale='1';}
          const duration=mobile?650:type==='headline'?850:900;
          const delay=Math.min(order,3)*(mobile?35:85);
          // Native compositor animation; independent translate preserves existing
          // hover transforms, sticky layout, Arabic type, and interactive controls.
          const animation=el.animate([start,end],{duration,delay,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
          active.set(el,animation);
          animation.onfinish=()=>{active.delete(el);};
        }
      },{threshold:0,rootMargin:'0px'});
      scan();
      mutations=new MutationObserver(()=>{if(!frame)frame=requestAnimationFrame(scan);});
      mutations.observe(scope,{childList:true,subtree:true});
    };
    register();
    scope.addEventListener('focusin',finishFocus);
    reduced.addEventListener('change',register);
    return()=>{scope.removeEventListener('focusin',finishFocus);reduced.removeEventListener('change',register);stop();};
  },[path]);
  return null;
}
