'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';

/**
 * Native-scroll progressive enhancement for the public site. No initial hidden
 * state in CSS; the observer only animates content entering the viewport.
 * GSAP owns temporary entry properties, not layout, routes, video or hover.
 */
const cardSelector=[
  '.academy-card','.academy-stat','.fy-directory-card','.news-card','.service-card',
  '.fy-company-card','.fy-accordion details','.service-index li','.fy-benefit-card',
  '.contact-channels > a','.related-detail .service-index li'
].join(',');
const headingSelector='h1,h2,h3,h4';
const visualSelector=[
  '.academy-card-image','.card-image','.news-detail-cover','.gallery figure',
  '.editorial-plate','.fy-company-panel-photo','.fy-company-card-icon'
].join(',');
const blockSelector=[
  '.academy-about p','.academy-about .academy-button','.academy-cta p','.academy-cta .academy-button',
  '.academy-protection-intro p','.academy-protection-link','.academy-footer-main > *',
  '.fy-head p','.fy-head .fy-pill','.fy-stack-copy','.fy-tech-icon-art',
  '.fy-company-overview-text > p','.fy-company-intro-html','.fy-company-actions',
  '.detail-prose .prose > p','.detail-prose .prose > ul','.detail-prose .prose > ol',
  '.contact-summary','.contact-panel-title','.contact-form label','.contact-form button',
  '.callout-grid > *','.editorial-lead','.crumbs','.policy-note .prose > p',
  '[data-reveal]'
].join(',');
const ease='power3.out';

export function AcademyMotion(){
  const pathname=usePathname();
  useEffect(()=>{
    const root=document.querySelector<HTMLElement>('.academy-site');
    if(!root)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const desktop=matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
    let generation=0;
    const encountered=new WeakSet<HTMLElement>();
    let heroPlayed=false;
    let dispose:()=>void=()=>{};
    const initialize=()=>{
      const current=++generation;
      dispose();
      dispose=()=>{};
      if(reduced.matches){root.dataset.wsgMotion='reduced';return;}
      root.dataset.wsgMotion='loading';
      void Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([{gsap},{ScrollTrigger}])=>{
        if(current!==generation||reduced.matches||!root.isConnected)return;
        gsap.registerPlugin(ScrollTrigger);
        const rich=desktop.matches;
        const seen=encountered;
        const registered=new WeakSet<HTMLElement>();
        const parallaxRegistered=new WeakSet<HTMLElement>();
        const marked=new Set<HTMLElement>();
        const restoreCounters=new Map<HTMLElement,string>();
        let active=true,scanFrame=0,refreshFrame=0;
        const ctx=gsap.context(()=>{},root);
        const mark=(el:HTMLElement)=>{seen.add(el);marked.add(el);el.dataset.wsgSeen='true';};
        const eligible=(el:HTMLElement)=>el.getClientRects().length>0&&!el.closest('[hidden],.sr-only,[aria-hidden=true]:not(.fy-tech-icon-art):not(.fy-company-panel-photo)')&&getComputedStyle(el).visibility!=='hidden';
        const visible=(el:HTMLElement,pad=100)=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight+pad;};
        const register=(el:HTMLElement,fn:()=>void)=>{
          if(registered.has(el)||!eligible(el))return;
          registered.add(el);
          if(seen.has(el)){mark(el);return;}
          const r=el.getBoundingClientRect();
          if(r.bottom<=0||r.top<innerHeight*.83){mark(el);return;}
          ctx.add(()=>ScrollTrigger.create({trigger:el,start:'top 96%',once:true,onEnter:()=>{
            if(!active||seen.has(el))return;
            mark(el);
            if(visible(el))ctx.add(fn);
          }}));
        };
        const quickEntry=(el:HTMLElement,kind:'copy'|'heading'|'icon'='copy')=>{
          if(kind==='heading'){
            gsap.fromTo(el,{clipPath:'inset(0 0 38% 0)',y:rich?20:10,opacity:.45},{clipPath:'inset(0 0 0% 0)',y:0,opacity:1,duration:rich?1.03:.66,ease:'power4.out',clearProps:'clipPath,transform,opacity',overwrite:'auto'});
          }else{
            gsap.fromTo(el,{y:kind==='icon'?(rich?13:7):(rich?27:14),opacity:.55},{y:0,opacity:1,duration:rich?.88:.56,ease,clearProps:'transform,opacity',overwrite:'auto'});
          }
        };
        const playCards=(elements:HTMLElement[])=>{
          if(!active)return;
          const pending=elements.filter(el=>!seen.has(el));
          pending.forEach(mark);
          const targets=pending.filter(el=>visible(el,100));
          if(!targets.length)return;
          // The independent translate property preserves CSS hover transforms.
          ctx.add(()=>{
            gsap.fromTo(targets,{translate:'0px '+(rich?32:16)+'px',opacity:.35},{translate:'0px 0px',opacity:1,duration:rich?.94:.60,stagger:rich?.11:.055,ease,clearProps:'translate,opacity',overwrite:'auto'});
            if(rich)targets.forEach((card,i)=>{
              const icon=card.querySelector<HTMLElement>('.academy-service-icon svg,.fy-directory-icon svg,.academy-stat > svg');
              if(icon)gsap.fromTo(icon,{y:10,opacity:.65},{y:0,opacity:1,duration:.72,delay:.10+i*.11,ease,clearProps:'transform,opacity',overwrite:'auto'});
            });
          });
        };
        const imageReveal=(frame:HTMLElement)=>{
          gsap.fromTo(frame,{clipPath:rich?'inset(0 0 13% 0 round 2px)':'inset(0 0 7% 0)',opacity:.65},{clipPath:'inset(0 0 0% 0)',opacity:1,duration:rich?1.15:.65,ease:'power4.out',clearProps:'clipPath,opacity',overwrite:'auto'});
        };
        const addDepth=(frame:HTMLElement)=>{
          if(!rich||parallaxRegistered.has(frame)||!frame.matches('.academy-card-image,.card-image,.gallery figure,.editorial-plate'))return;
          const img=frame.querySelector<HTMLElement>('img');
          if(!img||!eligible(frame))return;
          const overflow=getComputedStyle(frame).overflow;
          if(overflow!=='hidden'&&overflow!=='clip')return;
          parallaxRegistered.add(frame);
          // Subtle scale and vertical depth while scrolling, no pin and no scroll hijacking.
          ctx.add(()=>gsap.fromTo(img,{scale:1.05,yPercent:-1.3},{scale:1,yPercent:0,ease:'none',scrollTrigger:{trigger:frame,start:'top bottom',end:'center 52%',scrub:.35,invalidateOnRefresh:true}}));
        };
        const registerCount=(el:HTMLElement)=>{
          const end=Number(el.dataset.wsgCount);
          if(!Number.isFinite(end))return;
          register(el,()=>{
            const original=el.textContent||'';
            restoreCounters.set(el,original);
            const numeric={v:0};
            const formatter=new Intl.NumberFormat(document.documentElement.lang||'en',{maximumFractionDigits:0});
            gsap.to(numeric,{v:end,duration:rich?1.15:.7,ease:'power2.out',onUpdate:()=>{if(active)el.textContent=formatter.format(Math.round(numeric.v));},onComplete:()=>{el.textContent=original;restoreCounters.delete(el);}});
          });
        };
        const scan=(initial=false)=>{
          if(!active)return;
          const cards=[...root.querySelectorAll<HTMLElement>(cardSelector)].filter(el=>!registered.has(el)&&eligible(el));
          const below:HTMLElement[]=[];
          cards.forEach(el=>{
            registered.add(el);
            if(seen.has(el)){mark(el);return;}
            const r=el.getBoundingClientRect();
            if(r.bottom<=0){mark(el);return;}
            if(r.top<innerHeight*.83){
              if(!initial&&el.closest('[data-wsg-carousel-grid]'))playCards([el]);else mark(el);
            }else below.push(el);
          });
          if(below.length)ctx.add(()=>ScrollTrigger.batch(below,{start:'top 96%',once:true,interval:rich?.07:.03,batchMax:rich?4:1,onEnter:els=>playCards(els as HTMLElement[])}));
          root.querySelectorAll<HTMLElement>(headingSelector).forEach(el=>{
            if(el.closest(cardSelector)||el.closest('.academy-hero')||el.closest('.contact-panel-title')||el.closest('.fy-stack-copy'))return;
            register(el,()=>quickEntry(el,'heading'));
          });
          root.querySelectorAll<HTMLElement>(blockSelector).forEach(el=>{
            if(el.closest(cardSelector)||el.closest('.academy-hero')||el.closest('.contact-summary')!==null&&!el.matches('.contact-summary'))return;
            if(el.matches('[data-reveal]')&&(el.querySelector(headingSelector)||el.querySelector(cardSelector)))return;
            register(el,()=>quickEntry(el,el.matches('.fy-tech-icon-art')?'icon':'copy'));
          });
          root.querySelectorAll<HTMLElement>(visualSelector).forEach(el=>{register(el,()=>imageReveal(el));addDepth(el);});
          root.querySelectorAll<HTMLElement>('[data-wsg-count]').forEach(registerCount);
        };
        // The hero is visible on arrival; apply only a gentle, non-blocking entrance.
        const hero=root.querySelector<HTMLElement>('.academy-hero');
        if(hero&&!heroPlayed&&visible(hero,0)&&scrollY<120){
          heroPlayed=true;
          const lines=[...hero.querySelectorAll<HTMLElement>('.academy-hero-line')];
          const copy=[...hero.querySelectorAll<HTMLElement>('.academy-hero-copy p,.academy-hero-actions')];
          ctx.add(()=>{
            if(lines.length)gsap.fromTo(lines,{y:rich?16:8,opacity:.79,clipPath:'inset(0 0 10% 0)'},{y:0,opacity:1,clipPath:'inset(0 0 0% 0)',duration:rich?1.10:.64,stagger:.12,ease:'power4.out',clearProps:'transform,opacity,clipPath'});
            if(copy.length)gsap.fromTo(copy,{y:rich?13:7,opacity:.82},{y:0,opacity:1,duration:rich?.88:.58,delay:.12,stagger:.10,ease,clearProps:'transform,opacity'});
          });
        }
        if(!hero&&!heroPlayed&&scrollY<120){
          const title=root.querySelector<HTMLElement>('.editorial-copy h1');
          const intro=root.querySelector<HTMLElement>('.editorial-lead');
          if(title&&visible(title,0)){
            heroPlayed=true;
            ctx.add(()=>{
              gsap.fromTo(title,{y:rich?13:7,opacity:.82,clipPath:'inset(0 0 8% 0)'},{y:0,opacity:1,clipPath:'inset(0 0 0% 0)',duration:rich?.95:.58,ease:'power4.out',clearProps:'transform,opacity,clipPath'});
              if(intro)gsap.fromTo(intro,{y:8,opacity:.85},{y:0,opacity:1,duration:rich?.8:.5,delay:.10,ease,clearProps:'transform,opacity'});
            });
          }
        }
        scan(true);
        function refresh(){if(refreshFrame)return;refreshFrame=requestAnimationFrame(()=>{refreshFrame=0;if(active)ScrollTrigger.refresh();});}
        // Carousel page swaps and CMS-driven DOM updates only. Do not observe styles or animation frames.
        const observer=new MutationObserver(records=>{
          if(!active||scanFrame||!records.some(record=>record.type==='childList'&&[...record.addedNodes].some(node=>node.nodeType===1)))return;
          scanFrame=requestAnimationFrame(()=>{scanFrame=0;scan();refresh();});
        });
        observer.observe(root,{childList:true,subtree:true});
        window.addEventListener('resize',refresh,{passive:true});
        root.addEventListener('load',refresh,true);
        root.dataset.wsgMotion='ready';
        refresh();
        dispose=()=>{
          active=false;observer.disconnect();window.removeEventListener('resize',refresh);root.removeEventListener('load',refresh,true);
          if(scanFrame)cancelAnimationFrame(scanFrame);if(refreshFrame)cancelAnimationFrame(refreshFrame);
          ctx.revert();marked.forEach(el=>delete el.dataset.wsgSeen);
          restoreCounters.forEach((value,el)=>{el.textContent=value;});
          delete root.dataset.wsgMotion;
        };
      }).catch(()=>{if(current===generation)root.dataset.wsgMotion='fallback';});
    };
    reduced.addEventListener('change',initialize);
    desktop.addEventListener('change',initialize);
    // No Lenis on this variant: native input is preserved and scroll-scrubbing uses ScrollTrigger.
    initialize();
    return()=>{++generation;reduced.removeEventListener('change',initialize);desktop.removeEventListener('change',initialize);dispose();delete root.dataset.wsgMotion;};
  },[pathname]);
  return null;
}
