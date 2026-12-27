'use client';

import {useEffect,useRef} from 'react';
import Link from 'next/link';
import {pathFor,tr,type Locale} from '@/lib/catalog';

const source='/source/wsg-scroll-hero-hd.mp4';
const poster='/source/wsg-scroll-hero-hd-poster.jpg';
const fps=24;
const initialDuration=10;

export function ScrollVideoHero({locale:l,name}:{locale:Locale;name:string}){
  const section=useRef<HTMLElement>(null);
  const media=useRef<HTMLVideoElement>(null);

  useEffect(()=>{
    const hero=section.current,video=media.current;
    if(!hero||!video)return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    let generation=0;
    let dispose=()=>{};

    const initialize=()=>{
      const token=++generation;
      dispose();
      dispose=()=>{};
      hero.dataset.scrollState='static';
      hero.dataset.videoState='poster';
      if(reduced.matches)return;

      let alive=true;
      let duration=initialDuration;
      let progress=0;
      let frame=0;
      let lastTime=-1;
      let stopMotion=()=>{};
      let refreshMotion=()=>{};
      const isCurrent=()=>alive&&token===generation&&!reduced.matches;
      const requestSeek=()=>{
        if(!isCurrent()||frame||document.hidden)return;
        frame=requestAnimationFrame(()=>{
          frame=0;
          if(!isCurrent()||document.hidden||video.readyState<1||video.seeking)return;
          // Seek to the nearest real source frame and never beyond the last frame.
          const lastFrame=Math.max(0,Math.ceil(duration*fps)-1);
          const time=Math.round(progress*lastFrame)/fps;
          if(Math.abs(time-lastTime)<.5/fps&&Math.abs(video.currentTime-time)<.5/fps)return;
          if(Math.abs(video.currentTime-time)<.5/fps){lastTime=time;return;}
          try{video.currentTime=time;lastTime=time;}catch{/* Wait for the next media event. */}
        });
      };
      const setProgress=(value:number)=>{
        progress=Math.min(1,Math.max(0,value));
        requestSeek();
      };
      const metadata=()=>{
        if(!isCurrent())return;
        if(Number.isFinite(video.duration)&&video.duration>0){
          const changed=Math.abs(video.duration-duration)>.5;
          duration=video.duration;
          if(changed)refreshMotion();
          requestSeek();
        }
      };
      const decoded=()=>{
        if(!isCurrent())return;
        hero.dataset.videoState='ready';
        requestSeek();
      };
      const failure=()=>{
        if(!isCurrent())return;
        hero.dataset.videoState='error';
        hero.dataset.scrollState='static';
        stopMotion();
        alive=false;
        if(frame)cancelAnimationFrame(frame);
        frame=0;
      };
      video.addEventListener('loadedmetadata',metadata);
      video.addEventListener('loadeddata',decoded);
      video.addEventListener('seeked',requestSeek);
      video.addEventListener('canplay',requestSeek);
      video.addEventListener('error',failure);
      document.addEventListener('visibilitychange',requestSeek);
      video.src=source;
      video.load();

      void Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([{gsap},{ScrollTrigger}])=>{
        if(!isCurrent())return;
        gsap.registerPlugin(ScrollTrigger);
        const state={progress:0};
        const context=gsap.context(()=>{
          gsap.to(state,{
            progress:1,duration:1,ease:'none',
            onUpdate:()=>setProgress(state.progress),
            scrollTrigger:{
              id:'wsg-video-hero',
              trigger:hero,start:'top top',
              end:()=>{
                const mobile=window.matchMedia('(max-width: 820px), (pointer: coarse)').matches;
                return '+='+Math.round(Math.max(hero.offsetHeight*(mobile?1.25:2),duration*(mobile?115:210)));
              },
              pin:hero,pinSpacing:true,anticipatePin:1,
              // Lenis already smooths desktop scrolling; direct scrub avoids a second lag.
              scrub:true,invalidateOnRefresh:true,
              onRefresh:self=>setProgress(self.progress),
            },
          });
        },hero);
        stopMotion=()=>context.revert();
        refreshMotion=()=>ScrollTrigger.refresh();
        hero.dataset.scrollState='active';
        // Refresh after the pin spacer changes the document height.
        ScrollTrigger.refresh();
        requestSeek();
      }).catch(()=>failure());

      dispose=()=>{
        alive=false;
        if(frame)cancelAnimationFrame(frame);
        stopMotion();
        video.removeEventListener('loadedmetadata',metadata);
        video.removeEventListener('loadeddata',decoded);
        video.removeEventListener('seeked',requestSeek);
        video.removeEventListener('canplay',requestSeek);
        video.removeEventListener('error',failure);
        document.removeEventListener('visibilitychange',requestSeek);
        video.pause();
        video.removeAttribute('src');
        video.load();
      };
    };
    reduced.addEventListener('change',initialize);
    initialize();
    return()=>{
      ++generation;
      reduced.removeEventListener('change',initialize);
      dispose();
    };
  },[]);

  return <section ref={section} className="fy-hero fy-scroll-hero" aria-labelledby="landing-title" data-scroll-state="static" data-video-state="poster">
    <div className="fy-scroll-media" aria-hidden="true">
      <video ref={media} preload="metadata" muted playsInline poster={poster} disablePictureInPicture disableRemotePlayback tabIndex={-1}/>
    </div>
    <div className="fy-scroll-shade" aria-hidden="true"/>
    <div className="fy-hero-copy fy-scroll-copy">
      <span className="fy-pill">{name}</span>
      <h1 id="landing-title">{tr(l,'حلول أمنية متكاملة','Integrated security solutions')}<br/>{tr(l,'لحماية ما يهمك','to protect what matters')}</h1>
      <p>{tr(l,'حلول أمنية متخصصة لحماية المنشآت والأفراد والأصول، تجمع بين فرق الحراسة المدربة وتقنيات المراقبة والأمن الرقمي.','Specialised security solutions for facilities, people and assets, combining trained guarding teams with surveillance technology and digital security.')}</p>
      <div className="fy-actions">
        <Link className="fy-button" href={pathFor(l,'contact')}>{tr(l,'اطلب الخدمة','Request a service')}</Link>
        <a className="fy-button fy-button-glass scroll-link" href="#services">{tr(l,'اكتشف خدماتنا','Explore our services')}</a>
      </div>
    </div>
  </section>;
}
