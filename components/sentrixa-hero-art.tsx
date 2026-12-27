import Image from 'next/image';

export function SentrixaHeroArt(){
  return <div className="sx-hero-art" aria-hidden="true">
    <svg viewBox="0 0 1100 500" fill="none" preserveAspectRatio="xMidYMid meet" className="sx-circuits">
      <defs>
        <linearGradient id="sx-circuit-line" x1="0" x2="1" y1="0" y2="0"><stop stopColor="#c5a477" stopOpacity="0"/><stop offset=".4" stopColor="#b89b6c" stopOpacity=".5"/><stop offset=".5" stopColor="#a88a5a"/><stop offset=".6" stopColor="#b89b6c" stopOpacity=".5"/><stop offset="1" stopColor="#c5a477" stopOpacity="0"/></linearGradient>
        <radialGradient id="sx-floor-light"><stop stopColor="#e5d5b5" stopOpacity=".8"/><stop offset="1" stopColor="#e5d5b5" stopOpacity="0"/></radialGradient>
      </defs>
      <ellipse cx="550" cy="400" rx="440" ry="94" fill="url(#sx-floor-light)"/>
      <g stroke="url(#sx-circuit-line)" strokeWidth="1.15">
        <path d="M0 110H274L330 166H445M0 168H218L284 234H437M22 225H231L292 285H439M0 294H190L249 352H454M0 381H243L310 314H443"/>
        <path d="M1100 110H826L770 166H655M1100 168H882L816 234H663M1078 225H869L808 285H661M1100 294H910L851 352H646M1100 381H857L790 314H657"/>
        <path d="M336 0v79l72 72v82M764 0v79l-72 72v82M450 0v63l45 44v84M650 0v63l-45 44v84"/>
        <path d="M210 452h680M300 470H800M390 487H710"/>
        <ellipse cx="550" cy="399" rx="305" ry="57" strokeDasharray="4 7"/><ellipse cx="550" cy="399" rx="237" ry="44"/><ellipse cx="550" cy="399" rx="165" ry="30"/>
      </g>
      <g fill="#b89b6c">
        {[ [274,110],[218,168],[231,225],[190,294],[243,381],[826,110],[882,168],[869,225],[910,294],[857,381],[336,79],[764,79],[450,63],[650,63] ].map(([x,y])=><circle key={x+':'+y} cx={x} cy={y} r="3"/>)}
      </g>
    </svg>
    <div className="sx-shield">
      <svg viewBox="0 0 320 360" fill="none" className="sx-shield-body">
        <defs>
          <linearGradient id="sx-metal" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#f3e4c9"/><stop offset=".27" stopColor="#c6a575"/><stop offset=".52" stopColor="#f5e6cb"/><stop offset=".8" stopColor="#b39361"/><stop offset="1" stopColor="#e7ca98"/></linearGradient>
          <linearGradient id="sx-navy-metal" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#263a51"/><stop offset=".48" stopColor="#101c2d"/><stop offset="1" stopColor="#081221"/></linearGradient>
        </defs>
        <path d="M160 21 292 77v88c0 80-52 133-132 178C80 298 28 245 28 165V77L160 21Z" fill="#a6895c" opacity=".12" transform="translate(0 7)"/>
        <path d="M160 15 287 69v92c0 78-48 132-127 178C81 293 33 239 33 161V69L160 15Z" fill="url(#sx-navy-metal)" stroke="url(#sx-metal)" strokeWidth="7"/>
        <path d="M160 34 270 81v80c0 68-40 118-110 160C90 279 50 229 50 161V81L160 34Z" stroke="#e2c69a" strokeOpacity=".36" strokeWidth="1.4"/>
        <path d="M160 35v284" stroke="#ffffff" strokeOpacity=".055"/>
      </svg>
      <div className="sx-emblem"><Image src="/source/favicon.png" alt="" width={140} height={140} unoptimized/></div>
    </div>
  </div>;
}
