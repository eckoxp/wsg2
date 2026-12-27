'use client';

import {useEffect} from 'react';
import {usePathname} from 'next/navigation';

export function FooterMotion(){
  const pathname=usePathname();
  useEffect(()=>{
    const footer=document.querySelector<HTMLElement>('footer.fy-footer');
    const landscape=footer?.querySelector<HTMLElement>('.fy-footer-landscape');
    const signature=footer?.querySelector<HTMLElement>('.fy-footer-slogan');
    const words=signature?.querySelector<HTMLElement>('span');
    if(!footer||!landscape||!signature||!words)return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    let generation=0;
    let dispose=()=>{};
    const setup=()=>{
      const token=++generation;
      dispose();
      dispose=()=>{};
      if(reduced.matches)return;
      void Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([{gsap},{ScrollTrigger}])=>{
        if(generation!==token||reduced.matches)return;
        gsap.registerPlugin(ScrollTrigger);
        const finalOpacity=Number.parseFloat(getComputedStyle(words).opacity)||.14;
        const ctx=gsap.context(()=>{
          gsap.fromTo(landscape,{opacity:.08,y:()=>window.innerWidth<=540?120:260},{
            opacity:1,y:0,ease:'none',
            scrollTrigger:{id:'wsg-footer-landscape',trigger:footer,start:'top bottom',end:'bottom bottom',scrub:.28,invalidateOnRefresh:true},
          });
          gsap.fromTo(words,{opacity:0,y:()=>window.innerWidth<=540?85:180},{
            opacity:finalOpacity,y:0,ease:'none',
            scrollTrigger:{id:'wsg-footer-slogan',trigger:signature,start:'top bottom',end:'bottom bottom',scrub:.28,invalidateOnRefresh:true},
          });
        },footer);
        dispose=()=>ctx.revert();
        ScrollTrigger.refresh();
      }).catch(()=>{/* Static artwork remains visible if the animation cannot load. */});
    };
    reduced.addEventListener('change',setup);
    setup();
    return()=>{
      ++generation;
      reduced.removeEventListener('change',setup);
      dispose();
    };
  },[pathname]);
  return null;
}
