import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{i as t,r as n,t as r}from"./vendor-D0RUMPTR.js";import{$n as i,Cr as a,Ct as o,D as s,E as c,En as l,Et as u,G as d,Gn as f,Gt as p,H as m,In as h,Jn as g,L as _,M as v,Mn as y,Mt as b,N as x,Nt as S,P as C,Qn as w,Qt as T,Sn as E,Sr as D,Tn as ee,Tr as te,U as ne,Un as O,V as k,Vt as re,W as A,Wn as j,Wt as M,Xt as ie,Y as ae,Yn as oe,Yt as se,Zt as N,ar as ce,br as le,bt as P,c as ue,cn as de,ct as fe,d as pe,dt as me,en as he,er as ge,f as _e,fn as F,in as ve,jt as ye,kn as be,kt as xe,l as Se,ln as Ce,lr as we,or as Te,r as Ee,rr as De,s as Oe,st as ke,t as Ae,tn as je,u as Me,un as Ne,ut as Pe,wn as Fe,wr as Ie,xr as I,xt as Le,zt as L}from"./index-DKS3h29T.js";import{c as Re,f as ze,l as R,m as z,o as Be,p as Ve,s as He,u as Ue}from"./free-solid-svg-icons-BHHi87qB.js";import{t as We}from"./ThemedSelect-BqAgpc-G.js";import{a as Ge,c as Ke,i as qe,l as Je,n as Ye,o as Xe,r as Ze,s as B,u as V}from"./episodeRatings-DjQ7r0Uj.js";import{n as Qe}from"./progress-BHL1OhNM.js";import{a as H,o as $e,r as et}from"./client-CDfHraBL.js";import{n as tt,r as nt}from"./fa6-CvAIW9nf.js";import{a as rt,l as it,o as at,s as ot,t as st}from"./Skeletons-Bys1i1PC.js";import{t as ct}from"./titleLogo-CnUReMEK.js";var U=e(t(),1);function lt(e){let t=String(e||``).matchAll(/(?:^|[^0-9])(20\d{12})(?!\d)/g),n=0;for(let e of t){let t=e[1],r=Number(t.slice(0,4)),i=Number(t.slice(4,6)),a=Number(t.slice(6,8)),o=Number(t.slice(8,10)),s=Number(t.slice(10,12)),c=Number(t.slice(12,14)),l=Date.UTC(r,i-1,a,o,s,c);r>=2020&&r<=2100&&i>=1&&i<=12&&a>=1&&a<=31&&o<=23&&s<=59&&c<=59&&Number.isFinite(l)&&(n=Math.max(n,l))}if(n>0&&Date.now()>n+3e4)return!0;try{let t=new URL(String(e||``)).searchParams;for(let[e,n]of t.entries()){if(!/^(?:exp|expires|expiry|token_expiry|tokenexpires)$/i.test(e))continue;let t=Number(n);if(!Number.isFinite(t))continue;let r=t>=1e12?t:t>=1e9?t*1e3:0;if(r>0&&Date.now()>r+3e4)return!0}}catch{}return!1}function ut(e){let t=String(e?.type||e?.mime||``).trim().toLowerCase(),n=String(e?.url||``).toLowerCase();return t===`embed`||t===`iframe`||t===`page`||t.includes(`embed`)?`embed`:t===`hls`||t===`m3u8`||t.includes(`mpegurl`)||/\.m3u8(?:$|[?#])/.test(n)?`hls`:t===`dash`||t===`mpd`||t.includes(`dash+xml`)||/\.mpd(?:$|[?#])/.test(n)?`dash`:t===`mp4`||t===`m4v`||t.includes(`video/mp4`)||/\.(?:mp4|m4v)(?:$|[?#])/.test(n)?`mp4`:t===`webm`||t.includes(`video/webm`)||/\.webm(?:$|[?#])/.test(n)?`webm`:t===`ogg`||t===`ogv`||t.includes(`video/ogg`)||t.includes(`audio/ogg`)||/\.(?:ogg|ogv)(?:$|[?#])/.test(n)?`ogg`:t===`mpeg`||t===`mpg`||t.includes(`video/mpeg`)||/\.(?:mpeg|mpg)(?:$|[?#])/.test(n)?`mpeg`:`native`}function W(e){return/^https?:\/\/(?:www\.)?kwik\.cx\//i.test(String(e||``))}function dt(e){return/megaplay\.(buzz|site|top|xyz|pro|club|cc|live)/i.test(String(e||``))}function ft(e){return String(e?.verification||e?.Verification||``).trim().toLowerCase()}function pt(e){return ut(e)!==`embed`||!e?.url?!1:ft(e)!==`dead`&&!lt(e.url)}function mt(e){if(!pt(e))return!1;try{let t=new URL(e.url);return t.protocol===`https:`&&t.hostname===`kwik.cx`&&/^\/e\/[A-Za-z0-9_-]{6,128}$/.test(t.pathname)}catch{return!1}}function ht(e){return pt(e)&&!mt(e)}function gt(e,t){let n=(Array.isArray(e)?e:[]).filter(e=>e?.url&&t(e));return n.find(e=>!/mp4upload\.com\/embed/i.test(e.url))||n[0]||null}var G=r();function _t(){try{let e=localStorage.getItem(`aniraku:settings`);if(e){let t=JSON.parse(e)?.settings?.hideSpoiler;if(typeof t==`boolean`)return t}}catch{}return!1}function vt(e){try{let t=localStorage.getItem(`aniraku:settings`),n=(t?JSON.parse(t):{})||{};if(typeof n!=`object`)return;n.settings={...n.settings&&typeof n.settings==`object`?n.settings:{},hideSpoiler:e},localStorage.setItem(`aniraku:settings`,JSON.stringify(n)),window.dispatchEvent(new CustomEvent(`aniraku:hide-spoiler`,{detail:{value:e}}))}catch{}}var yt=C.div`
  background-color: transparent;
  color: var(--global-text);
  border: 0;
  border-radius: 0;
  overflow: hidden;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  max-height: ${({$maxHeight:e})=>e};
  @media (max-width: 1000px) {
    /* phones/tablets share the same bounded scroller: the old ≤500px block
       re-applied the measured player height here (~193px = 2.5 episodes,
       torn mid-item per the mobile screencast) */
    max-height: 18rem;
  }
`,bt=C.div`
  display: grid;
  grid-template-columns: ${({$isRowLayout:e,$isCards:t})=>e?`1fr`:t?`repeat(auto-fill, minmax(13rem, 1fr))`:`repeat(auto-fill, minmax(4rem, 1fr))`};
  gap: ${({$isCards:e})=>e?`0.8rem`:`0.3rem`};
  padding: 0.75rem;
  overflow-x: hidden;
  overflow-y: auto;
  flex-grow: 1;
  min-width: 0;
  overscroll-behavior: contain;
  scrollbar-width: thin;
`,xt=C.div`
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background-color: var(--surface-3);
  border-radius: 0.55rem;
`,St=C.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  &.spoiler-hidden {
    filter: blur(8px) brightness(1.5);
  }
`,K=C.span`
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: var(--z-index-above);
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  font-size: 0.9rem;
  color: var(--global-primary-bg);
  background: var(--global-text);
  border-radius: var(--radius-pill);
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.9);
  transition:
    opacity 0.2s ease-in-out,
    transform 0.2s ease-in-out;
`,Ct=C.span`
  position: absolute;
  top: 0.4rem;
  left: 0.4rem;
  z-index: var(--z-index-above);
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.5rem;
  font-size: 0.66rem;
  font-weight: 700;
  color: ${({$selected:e})=>e?`var(--primary-accent-contrast)`:`#fff`};
  background: ${({$selected:e})=>e?`var(--primary-accent)`:`rgb(0 0 0 / 62%)`};
  border-radius: 999px;
  text-shadow: none;
`,q=C.span`
  position: absolute;
  top: 0.4rem;
  right: 0.4rem;
  z-index: var(--z-index-above);
  display: grid;
  place-items: center;
  width: 1.5rem;
  height: 1.5rem;
  font-size: 0.65rem;
  color: var(--ongoing);
  background: rgb(0 0 0 / 62%);
  border-radius: var(--radius-pill);
`,J=C.div`
  display: flex;
  gap: 0.4rem;
  align-items: center;
  min-width: 0;
  padding: 0.55rem 0.15rem 0.15rem;
`,wt=C.span`
  min-width: 0;
  overflow: hidden;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Tt=C.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 700;
  color: #fff;
  pointer-events: none;
  background: transparent;
  mix-blend-mode: difference;
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
  &.visible {
    opacity: 1;
  }
`,Et=C.button`
  position: relative;
  display: flex;
  flex-direction: ${({$isRowLayout:e})=>e?`row`:`column`};
  gap: ${({$isRowLayout:e})=>e?`0.6rem`:`0`};
  padding: ${({$isRowLayout:e})=>e?`0.6rem 0.75rem`:`0.4rem 0`};
  text-align: ${({$isRowLayout:e})=>e?`left`:`center`};
  cursor: pointer;
  justify-content: flex-start;
  align-items: center;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  font-family: var(--app-font-family);
  transition:
    padding 0.3s ease-in-out,
    background-color 0.2s ease-in-out;
  animation: popIn 0.3s ease-in-out;
  background-color: ${({$isSelected:e,$isWatched:t})=>e?t?`var(--primary-accent)`:`var(--primary-accent-bg)`:t?`var(--global-div)`:`var(--global-tertiary-bg)`};
  border: none;
  border-radius: var(--radius-sm);
  color: ${({$isSelected:e,$isWatched:t})=>e?`var(--global-text)`:t?`var(--global-text-muted-strong)`:`var(--global-text-muted)`};

  /* Cards mode: the ring is the selection language. */
  &:focus-visible {
    outline: 2px solid var(--primary-accent);
    outline-offset: 2px;
  }

  &[data-variant='card'] {
    padding: 0;
    background: transparent;
    color: var(--global-text);
    outline: 2px solid
      ${({$isSelected:e})=>e?`var(--primary-accent)`:`transparent`};
    outline-offset: -2px;
    border-radius: 0.55rem;

    ${K} {
      opacity: ${({$isSelected:e})=>+!!e};
      transform: translate(-50%, -50%) scale(${({$isSelected:e})=>e?1:.9});
    }

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        ${K} {
          opacity: 1;
          transform: translate(-50%, -50%) scale(1);
        }
        ${wt} {
          color: var(--global-text);
        }
      }
    }
  }

  &:hover,
  &:active {
    ${({$isSelected:e})=>e?`filter: brightness(1.1)`:`background-color: var(--global-button-hover-bg); color: var(--global-text)`};
    padding-left: ${({$isRowLayout:e})=>e?`1rem`:``};
  }
`,Dt=C.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  background-color: transparent;
  border-bottom: 1px solid var(--line-soft);
  padding: 0.7rem 0.8rem;
`,Ot=C.button`
  width: 2.35rem;
  height: 2.35rem;
  box-sizing: border-box;
  display: grid;
  place-items: center;
  padding: 0;
  background-color: transparent;
  border: 1px solid var(--global-border-color);
  cursor: pointer;
  color: var(--global-text);
  border-radius: 999px;
  transition:
    background-color 0.15s,
    color 0.15s;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: var(--global-button-hover-bg);
    }
  }
  &:active {
    transform: scale(0.9);
  }
`,kt=C.div`
  display: flex;
  flex: 1;
  align-items: center;
  background-color: var(--surface-2);
  border: 1px solid var(--line-soft);
  padding: 0.55rem 0.8rem;
  gap: 0.25rem;
  border-radius: 999px;
`,At=C.input`
  border: none;
  background-color: transparent;
  color: var(--global-text);
  outline: none;
  width: 100%;

  &::placeholder {
    color: var(--global-text-muted);
  }

  /* iOS Safari zooms the page when focusing text fields below 16px. */
  @media (pointer: coarse) {
    font-size: 16px;
  }
`,jt=C.div`
  color: var(--global-text);
  opacity: 0.5;
  font-size: 0.8rem;
  transition: opacity 0.2s;

  @media (max-width: 768px) {
    display: none; /* Hide on mobile */
  }
`,Y=C.span`
  flex-shrink: 0;
  min-width: 1.6rem;
  font-variant-numeric: tabular-nums;
  opacity: 0.75;
`,Mt=C.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Nt=C.span`
  display: inline-flex;
  gap: 0.35rem;
  align-items: center;
  flex-shrink: 0;
  margin-left: auto;
  padding-right: 0.4rem;
  font-size: 0.8rem;
  opacity: 0.85;

  svg {
    display: block;
  }
`,Pt=({animeId:e,episodes:t,selectedEpisodeId:n,onEpisodeSelect:r,maxListHeight:i,dubEpisodeCount:a=0})=>{let o=(0,U.useRef)(null),s=(0,U.useRef)({}),[c,l]=(0,U.useState)([0,99]),[u,d]=(0,U.useState)(()=>{let t=e?localStorage.getItem(`listLayout-[${e}]`):null;return t===null?null:t!==`grid`}),[f,p]=(0,U.useState)(``),[m,h]=(0,U.useState)([]),g=t.some(e=>e.image)?`imageList`:t.every(e=>e.title)?`list`:`grid`,[_,v]=(0,U.useState)(()=>(e?localStorage.getItem(`listLayout-[${e}]`):null)||(u===null?g:u?`list`:`grid`)),y=_!==`grid`,[b,x]=(0,U.useState)(!1);(0,U.useEffect)(()=>{if(!e)return;localStorage.setItem(`listLayout-[${e}]`,_);let t=()=>{try{let t=localStorage.getItem(`watched-episodes`);if(t){let n=JSON.parse(t)[e];h(Array.isArray(n)?n:[]);return}}catch{}h([])};return t(),L(()=>t())},[e]);let S=(0,U.useCallback)(e=>{x(!0),r(e)},[r]),C=(0,U.useMemo)(()=>t.reduce((e,n,r)=>{if(r%100==0){let n=r,i=Math.min(r+99,t.length-1);e.push({start:n,end:i})}return e},[]),[t]),w=(0,U.useCallback)(e=>{let[t,n]=e.split(`-`).map(Number);l([t,n])},[]),[T,E]=(0,U.useState)(_t),D=(0,U.useCallback)(()=>{E(e=>{let t=!e;return vt(t),t})},[]),ee=(0,U.useCallback)(()=>{let t=_===`list`?`grid`:_===`grid`?`imageList`:`list`;v(t),d(t!==`grid`),e&&localStorage.setItem(`listLayout-[${e}]`,t)},[_,e]),te=(0,U.useMemo)(()=>{let e=f.toLowerCase();return t.filter(t=>t.title?.toLowerCase().includes(e)||t.number.toString().includes(e))},[t,f]),ne=(0,U.useMemo)(()=>f?te:t.slice(c[0],c[1]+1),[t,te,c,f]);return(0,U.useEffect)(()=>{if(!b){let e=t.find(e=>e.id===n);if(e)for(let t=0;t<C.length;t++){let{start:n,end:r}=C[t];if(e.number>=n+1&&e.number<=r+1){l([n,r]);break}}}},[t,n,C,b]),(0,U.useEffect)(()=>{let e=setTimeout(()=>{if(n&&s.current[n]&&o.current&&!b){let e=s.current[n],t=o.current;if(e&&t){let n=e.getBoundingClientRect().top-t.getBoundingClientRect().top,r=e.offsetHeight,i=t.offsetHeight,a=n+r/2-i/2;t.scrollTo({top:a,behavior:`smooth`}),x(!1)}}},100);return()=>clearTimeout(e)},[n,t,_,b]),(0,G.jsxs)(yt,{$maxHeight:i,children:[(0,G.jsxs)(Dt,{children:[(0,G.jsx)(We,{onChange:w,value:`${c[0]}-${c[1]}`,ariaLabel:`Episode range`,options:C.map(({start:e,end:t})=>({value:`${e}-${t}`,label:`${e+1} - ${t+1}`}))}),(0,G.jsxs)(kt,{children:[(0,G.jsx)(jt,{children:(0,G.jsx)(z,{icon:Ue})}),(0,G.jsx)(At,{type:`text`,placeholder:`Filter episodes...`,value:f,onChange:e=>p(e.target.value)})]}),(0,G.jsx)(Ot,{onClick:D,title:`Toggle Spoilers`,"aria-label":T?`Show spoilers`:`Hide spoilers`,children:(0,G.jsx)(z,{icon:T?He:Be})}),(0,G.jsxs)(Ot,{onClick:ee,"aria-label":_===`grid`?`Switch to list view`:`Switch to grid view`,children:[_===`list`&&(0,G.jsx)(z,{icon:Ve}),_===`grid`&&(0,G.jsx)(z,{icon:ze}),_===`imageList`&&(0,G.jsx)(z,{icon:Re})]})]}),(0,G.jsx)(bt,{$isRowLayout:y,$isCards:_===`imageList`,ref:o,children:ne.map(e=>{let t=e.id===n,r=m.some(t=>t.id===e.id),i=_===`list`&&e.image&&!T?{backgroundImage:`linear-gradient(rgba(8, 8, 8, 0.72), rgba(8, 8, 8, 0.72)), url("${e.image}")`,backgroundSize:`cover`,backgroundPosition:`center`}:void 0,o=i===void 0?void 0:{color:`#fff`,textShadow:`0 1px 3px #000`},c=(0,G.jsxs)(Nt,{style:o,"aria-hidden":`true`,children:[(0,G.jsx)(be,{}),a>=Number(e.number)&&(0,G.jsx)(O,{})]});return(0,G.jsx)(Et,{"data-variant":_===`imageList`?`card`:void 0,$isSelected:t,$isRowLayout:y,$isWatched:r,onClick:()=>S(e.id),"aria-selected":t,"aria-label":`EP ${e.number}: ${e.title}`,title:`EP ${e.number}: ${e.title}`,style:i,ref:t=>{s.current[e.id]=t},children:_===`imageList`?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(xt,{children:[(0,G.jsx)(St,{className:T?`spoiler-hidden`:void 0,src:e.image,loading:`lazy`,decoding:`async`,alt:T?`EP ${e.number}`:`EP ${e.number} titled '${e.title}'`}),(0,G.jsxs)(Ct,{$selected:t,children:[`EP `,e.number]}),r&&(0,G.jsx)(q,{children:(0,G.jsx)(z,{icon:Be})}),(0,G.jsx)(K,{children:(0,G.jsx)(z,{icon:R})}),(0,G.jsx)(Tt,{className:T?`visible`:void 0,children:`HIDDEN SPOILER`})]}),(0,G.jsxs)(J,{children:[(0,G.jsx)(wt,{children:e.title||`Episode ${e.number}`}),(0,G.jsxs)(Nt,{"aria-hidden":`true`,children:[(0,G.jsx)(be,{}),a>=Number(e.number)&&(0,G.jsx)(O,{})]})]})]}):_===`grid`?(0,G.jsx)(G.Fragment,{children:(0,G.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,justifyContent:`center`,alignItems:`center`,height:`100%`},children:t?(0,G.jsx)(z,{icon:R}):(0,G.jsx)(Y,{children:e.number})})}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(Y,{style:o,children:[e.number,`.`,` `]}),(0,G.jsx)(Mt,{style:o,children:e.title}),c,t&&(0,G.jsx)(z,{icon:R})]})},e.id)})},`episode-grid-${_}`)]})},Ft=`/assets/Homemade-Apple-B9Gxm21w.woff2`,It=`/assets/Butterfly-Kids-CBYd3AY8.woff2`,Lt=Object.freeze({intro:Object.freeze({label:`Intro`,color:`rgba(234, 179, 8, 0.55)`}),main:Object.freeze({label:`Main episode`,color:`rgba(148, 163, 184, 0.22)`}),outro:Object.freeze({label:`Outro`,color:`rgba(234, 179, 8, 0.55)`})});function Rt(e,t=0){let n=Number(e);return Number.isFinite(n)?n:t}function zt(e){let t=Math.max(0,Math.floor(Rt(e))),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}function X(e={},t=0){let n=Rt(t);if(n<=0)return[];let r=e=>{if(!e)return null;let t=Math.max(0,Rt(e.start,-1)),r=Math.min(n,Rt(e.end,-1));return t<0||r<=t?null:{start:t,end:r}},i=r(e?.intro),a=r(e?.outro);if(!i&&!a)return[];let o=[];i&&o.push([`intro`,i.start,i.end]);let s=i?i.end:0,c=a?a.start:n;return c>s&&o.push([`main`,s,c]),a&&o.push([`outro`,a.start,a.end]),o.map(([e,t,r])=>({type:e,label:Lt[e].label,start:t,end:r,leftPercent:t/n*100,widthPercent:(r-t)/n*100}))}function Bt({ratio:e=0,duration:t=0,segments:n={}}={}){let r=Rt(t);if(r<=0)return null;let i=Math.min(1,Math.max(0,Rt(e))),a=i*r;return{ratio:i,time:a,marker:X(n,r).find(e=>a>=e.start&&a<=e.end)||null}}function Vt(e){let t=document.createElement(`span`);return t.className=`watch-timeline-marker watch-timeline-marker-${e.type}`,t.setAttribute(`aria-hidden`,`true`),t.style.position=`absolute`,t.style.top=`0`,t.style.bottom=`0`,t.style.pointerEvents=`none`,t.style.background=Lt[e.type].color,t.style.left=`${e.leftPercent}%`,t.style.width=`${e.widthPercent}%`,t}function Ht(e,t){e.replaceChildren();let n=document.createElement(`strong`);if(n.className=`watch-timeline-tooltip-time`,n.textContent=zt(t.time),e.append(n),t.marker){let n=document.createElement(`span`);n.className=`watch-timeline-tooltip-range`,n.textContent=`${t.marker.label} · ${zt(t.marker.start)}–${zt(t.marker.end)}`,e.append(n)}}function Ut(e,t,n=()=>({})){if(!e||!t||typeof document>`u`)return{cleanup:()=>{},refresh:()=>{}};t.classList.add(`watch-timeline-track`);let r=document.createElement(`div`);r.className=`watch-timeline-markers`,r.setAttribute(`aria-hidden`,`true`);let i=document.createElement(`div`);i.className=`watch-timeline-hover-tooltip`,i.setAttribute(`role`,`status`),Object.assign(i.style,{position:`fixed`,zIndex:`1000`,transform:`translateX(-50%)`,padding:`6px 9px`,borderRadius:`6px`,background:`rgba(15, 23, 42, 0.96)`,color:`#f8fafc`,border:`1px solid rgba(148, 163, 184, 0.35)`,boxShadow:`0 5px 18px rgba(0, 0, 0, 0.35)`,fontSize:`11px`,lineHeight:`1.35`,whiteSpace:`nowrap`,pointerEvents:`none`}),i.setAttribute(`aria-live`,`polite`),i.hidden=!0,t.append(r),document.body.append(i);let a=()=>{let t=X(n(),e.duration);r.replaceChildren(...t.map(Vt))},o=()=>{i.hidden=!0},s=r=>{if(r.pointerType===`touch`)return;let a=t.getBoundingClientRect(),s=Rt(e.duration);if(!a.width||s<=0){o();return}let c=Bt({ratio:(r.clientX-a.left)/a.width,duration:s,segments:n()});if(!c){o();return}Ht(i,c),i.hidden=!1;let l=Math.min(110,Math.max(42,i.offsetWidth/2)),u=Math.min(window.innerWidth-8-l,Math.max(8+l,r.clientX));i.style.left=`${u}px`,i.style.top=`${Math.max(8+i.offsetHeight,a.top-8)}px`},c=[[`pointerenter`,s],[`pointermove`,s],[`pointerleave`,o],[`loadedmetadata`,a],[`durationchange`,a]];return c.forEach(([n,r])=>{n.startsWith(`pointer`)?t.addEventListener(n,r):e.addEventListener(n,r)}),a(),{refresh:a,cleanup:()=>{c.forEach(([n,r])=>{n.startsWith(`pointer`)?t.removeEventListener(n,r):e.removeEventListener(n,r)}),r.remove(),i.remove(),t.classList.remove(`watch-timeline-track`)}}}function Wt(e){return[e?.name,e?.provider,e?.label,e?.id].map(e=>String(e||``).trim().toLowerCase()).filter(Boolean).some(e=>/(^|[:\s_-])bonk($|[:\s_-])/.test(e))}function Gt(e){return[e?.name,e?.provider,e?.label,e?.id].map(e=>String(e||``).trim().toLowerCase()).filter(Boolean).some(e=>/(^|[:\s_-])pewe($|[:\s_-])/.test(e))}Object.freeze([Object.freeze({name:`bonkProxyOnly`,predicate:Wt,transport:Object.freeze({proxyOnly:!0})}),Object.freeze({name:`peweDirect`,predicate:Gt,transport:Object.freeze({directPreferred:!0})})]);function Kt(e){return/(?:^|\/\/)(?:[^/]+\.)?(?:uwucdn|owocdn)\.(?:top|net|com)\//i.test(String(e||``))}var qt=1048576,Jt=new Set([401,403,404,410,429]);function Yt(e={},{kiwi:t=!1}={}){return t?{maxBufferLength:120,maxMaxBufferLength:300,backBufferLength:90,frontBufferFlushThreshold:30,maxBufferSize:512*qt}:{maxBufferSize:128*qt}}function Xt(e={}){return`default`}function Zt(e){return Jt.has(Number(e))}function Qt(){let e=(e,t,n,r)=>!Zt(r?.code??r?.status),t=(t,n,r)=>({maxNumRetry:t,retryDelayMs:n,maxRetryDelayMs:r,backoff:`exponential`,shouldRetry:e});return{manifestLoadPolicy:{default:{maxTimeToFirstByteMs:15e3,maxLoadTimeMs:3e4,timeoutRetry:t(1,750,2e3),errorRetry:t(1,1e3,3e3)}},playlistLoadPolicy:{default:{maxTimeToFirstByteMs:15e3,maxLoadTimeMs:3e4,timeoutRetry:t(2,750,3e3),errorRetry:t(2,1e3,4e3)}},fragLoadPolicy:{default:{maxTimeToFirstByteMs:15e3,maxLoadTimeMs:9e4,timeoutRetry:t(2,750,3e3),errorRetry:t(3,1e3,6e3)}}}}var $t=50331648,en=4,Z=new Map,tn=0,nn=0,rn=0,an=[],Q=3,on=null;function sn(e,t,n){return t==null?e:`${e}::${t}-${n??``}`}function cn(){if(!(tn<=$t))for(let e of[!0,!1])for(let[t,n]of Z){if(tn<=$t)return;e===n.delivered&&(tn-=n.bytes,Z.delete(t))}}function ln(){for(;rn<Q&&an.length>0;){let e=an.shift();if(!e)return;rn+=1,e()}}function un(e){on=e&&Object.keys(e).length>0?e:null}function dn(){nn+=1,Z=new Map,tn=0,rn=0,an.length=0}function fn(e,t,n,r){if(Z.has(e))return;let i=nn,a=t.includes(`/api/v1/proxy`)?{}:{...on??{}};n!=null&&(a.Range=r==null?`bytes=${n}-`:`bytes=${n}-${r-1}`);let o=performance.now(),s=(async()=>{let e=await fetch(t,{headers:a,cache:`default`,priority:`high`});if(!e.ok)throw Error(`segment prefetch ${e.status}`);let i=await e.arrayBuffer();return n!=null&&r!=null?i.slice(n,r):i})(),c={promise:s.then(e=>e),bytes:0,createdAt:Date.now(),delivered:!1,trequest:o,tfirst:0,tload:0};Z.set(e,c),s.then(t=>{if(i!==nn)return;let n=performance.now(),r=Z.get(e);r&&r.promise===s&&(r.bytes=t.byteLength,r.tfirst=n,r.tload=n),tn+=t.byteLength,cn()}).catch(()=>{if(i===nn){let t=Z.get(e);tn-=t?.bytes??0,Z.delete(e)}}).finally(()=>{--rn,ln()})}function pn(e,t=en){let n=0;for(let r of e){if(n>=t)break;let e=sn(r.url,r.byteRange?.[0],r.byteRange?.[1]);Z.has(e)||(fn(e,r.url,r.byteRange?.[0],r.byteRange?.[1]),n+=1)}ln()}function mn(e){let t=e.DefaultConfig.loader;return class extends t{load(e,t,n){let r=sn(e.url,e.rangeStart,e.rangeEnd),i=Z.get(r);i?i.promise.then(t=>{if(this.aborted||this.destroyed)return;let a=Z.get(r),o=a?.trequest??i.trequest,s=a?.tfirst??i.tfirst,c=performance.now();this.stats={...this.stats,trequest:o,tfirst:s,tload:c,loaded:t.byteLength,total:t.byteLength,loading:{start:o,first:s,end:c}},a&&a.promise===i.promise&&(a.delivered=!0),n.onSuccess({url:e.url,data:t},this.stats,e,null)}).catch(()=>{this.aborted||this.destroyed||super.load(e,t,n)}):super.load(e,t,n)}}}function hn(e,t){let n=Number(e?.start),r=Number(e?.end),i=Number(t);return Number.isFinite(n)&&Number.isFinite(r)&&Number.isFinite(i)&&i>=n-2&&i<r-.5}function gn({segment:e,currentTime:t,autoSkip:n,autoSkipFailed:r,autoSkipHandled:i}){return hn(e,t)?i===!0||!n||r===!0:!1}function _n(e,t){let n=Number(e?.end);if(!Number.isFinite(n)||n<=0)return null;let r=Number(t),i=Math.min(n,Math.max(0,r>0&&Number.isFinite(r)?r-.5:n));return Number.isFinite(i)?i:null}function vn(e,t){if(!e)return!1;let n=_n(t,e.duration);if(n===null)return!1;try{e.currentTime=n;let t=Number(e.currentTime);return Number.isFinite(t)&&Math.abs(t-n)<1||Number(e.readyState)>=1&&e.seeking===!0}catch{return!1}}function yn(e){let t=Object.keys(e.streamHeaders||{}).sort().map(t=>[t,e.streamHeaders[t]]),n=(e.subTracks||[]).map(e=>({url:e.url,lang:e.lang,label:e.label??``,type:e.type??``}));return JSON.stringify({src:e.src,srcType:e.srcType,subTracks:n,streamHeaders:t})}function bn(e,t){if(!e||!Number.isFinite(t))return null;let n=Number.isFinite(e.duration)&&e.duration>0?e.duration:1/0,r=Number.isFinite(e.currentTime)?e.currentTime:0,i=Math.min(n,Math.max(0,r+t));try{return e.currentTime=i,i}catch{return null}}var xn,Sn=null;async function Cn(){return xn===void 0?(Sn||=fe().then(e=>(xn=e,Sn=null,e)),Sn):xn}function wn(e){return e?[`mal`,`anilist`].filter(t=>{let n=e[t];return!!n?.connected&&(n?.configured??!0)}):[]}var Tn=new Map,En=6e4;async function Dn(e){let t={synced:[],failed:[]},n=Math.floor(Number(e.animeId)),r=Math.floor(Number(e.episode));if(!Number.isFinite(n)||n<=0||!Number.isFinite(r)||r<=0)return t;let i=Math.floor(Number(e.duration)||0);if(i<=0)return t;let a=e.mode===`completed`?i:Math.floor(Number(e.progress)||0);if(a<=0)return t;if(e.mode===`watching`){let e=`${n}:${r}`,i=Date.now();if(i-(Tn.get(e)??0)<En)return t;Tn.set(e,i)}let o=wn(await Cn().catch(()=>null));if(!o.length)return t;let s=e.mode===`completed`?`completed`:`watching`,c=await Promise.allSettled(o.map(e=>P({provider:e,animeId:n,episode:r,progress:a,status:s}))),l=[],u=[];return c.forEach((e,t)=>{e.status===`fulfilled`&&e.value?.ok?l.push(o[t]):u.push(o[t])}),{synced:l,failed:u}}async function On(e,t){let n={synced:[],failed:[]},r=Math.floor(Number(e));if(!Number.isFinite(r)||r<=0)return n;let i=Ye(t);if(i===null)return n;let a=wn(await Cn().catch(()=>null));if(!a.length)return n;let o=await Promise.allSettled(a.map(e=>Ke({provider:e,animeId:r,score:i}))),s=[],c=[];return o.forEach((e,t)=>{e.status===`fulfilled`&&e.value?.ok?s.push(a[t]):c.push(a[t])}),{synced:s,failed:c}}function kn(e){let t=e.replace(/^\uFEFF/,``).trimStart().slice(0,8192);return t.startsWith(`WEBVTT`)?`vtt`:t.includes(`[Script Info]`)||/^Dialogue:/m.test(t)?`ass`:/^\d{2}:\d{2}:\d{2},\d{3}\s+-->/m.test(t)?`srt`:null}function An(e){return le({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M21 5v14l-8 -7l8 -7`},child:[]},{tag:`path`,attr:{d:`M10 5v14l-8 -7l8 -7`},child:[]}]})(e)}function jn(e){return le({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M3 5v14l8 -7l-8 -7`},child:[]},{tag:`path`,attr:{d:`M14 5v14l8 -7l-8 -7`},child:[]}]})(e)}function Mn(e){return le({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M3.604 7.197l7.138 -3.109a.96 .96 0 0 1 1.27 .527l4.924 11.902a1 1 0 0 1 -.514 1.304l-7.137 3.109a.96 .96 0 0 1 -1.271 -.527l-4.924 -11.903a1 1 0 0 1 .514 -1.304l0 .001`},child:[]},{tag:`path`,attr:{d:`M15 4h1a1 1 0 0 1 1 1v3.5`},child:[]},{tag:`path`,attr:{d:`M20 6c.264 .112 .52 .217 .768 .315a1 1 0 0 1 .53 1.311l-2.298 5.374`},child:[]}]})(e)}function Nn(e){return le({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`currentColor`},child:[{tag:`path`,attr:{d:`M4 3H20C20.5523 3 21 3.44772 21 4V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V4C3 3.44772 3.44772 3 4 3Z`},child:[]}]})(e)}var Pn=30,Fn=()=>{try{let e=localStorage.getItem(`aniraku:watching`);if(e){let t=JSON.parse(e);if(t&&typeof t.historyPaused==`boolean`)return t.historyPaused}let t=localStorage.getItem(`aniraku:watching:history-paused`);if(t!==null)return JSON.parse(t)===!0}catch{}return!1},In=C.button`
  display: inline-flex;
  align-items: center;
  gap: 0.1rem;
  padding: 0.25rem;
  font-size: 0.8rem;
  color: var(--global-text-muted);
  cursor: pointer;
  background-color: var(--global-div-tr);
  border: none;
  border-radius: var(--global-border-radius);
  svg {
    margin-bottom: -0.1rem;
    color: inherit;
  }
  @media (max-width: 500px) {
    font-size: 0.7rem;
  }

  &:hover,
  &:focus-visible {
    color: var(--global-text);
    background-color: var(--global-div);
  }
  &:active {
    background-color: var(--global-div);
    transform: scale(0.9);
  }
  &:disabled {
    cursor: not-allowed;
    opacity: 0.4;
  }
  &.active {
    background-color: var(--primary-accent);
  }
`,Ln=C.div`
  width: 100%;
  aspect-ratio: ${({$aspect:e})=>e??`16 / 9`};
  min-height: 12rem;
  position: relative;
  overflow: hidden;
  background-color: black;
  border-radius: var(--global-border-radius);

  > .player,
  > iframe {
    width: 100%;
    height: 100%;
  }
`,Rn=C.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  .player-menu {
    position: static !important;
    width: 100%;
    z-index: 1;
  }
`,zn=C.div`
  position: relative;
  width: 100%;
  aspect-ratio: ${({$aspect:e})=>e??`16 / 9`};
  min-height: 12rem;
  background-color: black;
  overflow: hidden;
`,Bn=C.iframe`
  width: 100%;
  height: 100%;
  display: block;
  border: none;
  border-radius: var(--global-border-radius);
  background-color: black;
  transform: translateZ(0);
  backface-visibility: hidden;
`;function Vn(e){let t=new Set;return e.filter(e=>{let n=`${(e.lang||``).toLowerCase()}|${(e.label||``).trim().toLowerCase()}|${e.url}`,r=`lang:${(e.lang||``).toLowerCase()}`;return t.has(n)||t.has(r)?!1:(t.add(n),t.add(r),!0)}).map(e=>({url:e.url,lang:e.lang,label:e.label??``,type:e.type}))}var Hn=`aniraku-subtitle-preferences-v1`,Un=`aniraku-player-preferences-v1`,Wn=Object.freeze({track:`auto`,size:`100`,color:`#ffffff`,outlineThickness:`4`,outlineColor:`#000000`,background:`transparent`,position:`100`,font:`helvetica`,weight:`600`,opacity:`100`}),Gn=[{value:`#ffffff`,label:`White`},{value:`#d4d4d4`,label:`Light Gray`},{value:`#a3a3a3`,label:`Gray`},{value:`#5f5f5f`,label:`Dark Gray`},{value:`#000000`,label:`Black`},{value:`#ffe14d`,label:`Yellow`},{value:`#ffd700`,label:`Gold`},{value:`#ffa500`,label:`Orange`},{value:`#ff4d4d`,label:`Red`},{value:`#ff85a2`,label:`Pink`},{value:`#b57edc`,label:`Purple`},{value:`#61a5ff`,label:`Blue`},{value:`#4dd9ff`,label:`Cyan`},{value:`#4ade80`,label:`Green`}],Kn=[{value:`transparent`,label:`Transparent`},{value:`dark`,label:`Dark`},{value:`light`,label:`Light`}],qn=[{value:`helvetica`,label:`Helvetica`},{value:`arial`,label:`Arial`},{value:`verdana`,label:`Verdana`},{value:`tahoma`,label:`Tahoma`},{value:`times-new-roman`,label:`Times New Roman`},{value:`georgia`,label:`Georgia`},{value:`courier-new`,label:`Courier New`},{value:`homemade-apple`,label:`Homemade Apple`},{value:`butterfly-kids`,label:`Butterfly Kids`}],Jn=[100,50,200,5],Yn=[100,0,400,10],Xn=[4,0,4,1];function Zn(e){let t={small:`80`,medium:`100`,large:`130`,xl:`160`},n={bottom:`100`,middle:`200`,top:`300`},r={soft:`3`,strong:`4`,none:`0`},i={system:`helvetica`,serif:`georgia`,mono:`courier-new`,rounded:`verdana`},a={none:`transparent`,solid:`dark`},o=e=>/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(e||``)),s=(e,t,n,r)=>{let i=Number(e);return Number.isFinite(i)?String(Math.min(r,Math.max(n,i))):t},c=t[e?.size]||s(e?.size,`100`,50,200),l=n[e?.position]||s(e?.position,`100`,0,400),u=r[e?.outline]||s(e?.outlineThickness,`4`,0,4);return{...Wn,...e&&typeof e==`object`?e:{},size:c,position:l,outlineThickness:u,outlineColor:o(e?.outlineColor)?e.outlineColor:`#000000`,color:o(e?.color)?e.color:`#ffffff`,background:a[e?.background]||([`transparent`,`dark`,`light`].includes(e?.background)?e.background:`transparent`),font:i[e?.font]||(qn.some(t=>t.value===e?.font)?e.font:`helvetica`)}}function Qn(e){try{let t=document.cookie.split(`; `).find(t=>t.startsWith(`${e}=`));return t?decodeURIComponent(t.slice(e.length+1)):``}catch{return``}}function $n(e,t){try{document.cookie=`${e}=${encodeURIComponent(t)}; Max-Age=31536000; Path=/; SameSite=Lax; Secure`}catch{}}function er(){try{let e=Qn(`aniraku-player-preferences-v1`)||localStorage.getItem(`aniraku-player-preferences-v1`)||`{}`,t=JSON.parse(e);return{volume:Number.isFinite(Number(t?.volume))?Math.max(0,Math.min(1,Number(t.volume))):.7,muted:!!t?.muted,playbackRate:Number.isFinite(Number(t?.playbackRate))?Math.max(.5,Math.min(2,Number(t.playbackRate))):1,qualityMode:t?.qualityMode===`auto`?`auto`:t?.qualityMode===`adaptive`?`adaptive`:null,qualityTarget:Number.isFinite(Number(t?.qualityTarget))&&Number(t.qualityTarget)>=144&&Number(t.qualityTarget)<=4320?Number(t.qualityTarget):null}}catch{return{volume:.7,muted:!1,playbackRate:1,qualityMode:null,qualityTarget:null}}}function tr(e){let t=JSON.stringify(e);$n(Un,t);try{localStorage.setItem(Un,t)}catch{}}function nr(){try{return Zn(JSON.parse(localStorage.getItem(`aniraku-subtitle-preferences-v1`)||`{}`))}catch{return{...Wn}}}function rr(e){try{localStorage.setItem(Hn,JSON.stringify(e))}catch{}}function ir(e){let t=String(e||``).split(`?`)[0].split(`#`)[0].split(`.`).pop()?.toLowerCase();return t===`srt`||t===`ass`||t===`vtt`?t:`vtt`}var ar=new Map;async function or(e,t){if(t!==`vtt`||!e.includes(`/api/v1/proxy`))return t;let n=ar.get(e);if(n)return n;try{let t=await fetch(e,{credentials:`same-origin`,headers:{range:`bytes=0-255`}});if(t.ok){let n=kn(await t.text());if(n)return ar.set(e,n),n}}catch{}return t}function sr(e){let t=new Set;return(Array.isArray(e)?e:[]).map((e,n)=>{let r=String(e?.url||``).trim();if(!r||t.has(r))return null;t.add(r);let i=String(e?.lang||``).trim().toLowerCase(),a=String(e?.label||``).trim()||(i===`en`||i===`eng`||i===`english`?`English`:i===`th`?`Thai`:i===`vi`?`Vietnamese`:i===`id`?`Indonesian`:i?i.toUpperCase():`Subtitle ${n+1}`),o=String(e?.type||``).trim().toLowerCase(),s=o===`srt`||o===`ass`||o===`vtt`?o:ir(r);return{id:`${n}:${r}`,url:r,lang:i,label:a,type:s}}).filter(Boolean)}function cr(e){return e.find(e=>/^(en|eng|english)(?:[-_].*)?$/i.test(e.lang)||/english/i.test(e.label))||e[0]||null}function lr(e){let t=(e,t,n,r)=>{let i=Number(e);return Number.isFinite(i)?Math.min(r,Math.max(n,i)):t},n=t(e?.size,100,50,200),r=t(e?.position,100,0,400),i=t(e?.outlineThickness,4,0,4),a=e?.outlineColor||`#000000`,o=e?.color||`#ffffff`,s={dark:`rgba(0, 0, 0, 0.72)`,light:`rgba(255, 255, 255, 0.92)`,transparent:`transparent`}[e?.background]||`transparent`,c={helvetica:`Helvetica, "Helvetica Neue", Arial, sans-serif`,arial:`Arial, "Helvetica Neue", sans-serif`,verdana:`Verdana, Geneva, sans-serif`,tahoma:`Tahoma, Geneva, sans-serif`,"times-new-roman":`"Times New Roman", Times, serif`,georgia:`Georgia, "Times New Roman", serif`,"courier-new":`"Courier New", Courier, monospace`,"homemade-apple":`"Homemade Apple", cursive`,"butterfly-kids":`"Butterfly Kids", cursive`}[e?.font]||`Helvetica, "Helvetica Neue", Arial, sans-serif`,l=i>0?(i*.45).toFixed(2):null,u=i>0?[`0 0 ${i}px ${a}`,`0 0 ${i*2}px ${a}`,`1px 1px ${a}`,`-1px -1px ${a}`,`1px -1px ${a}`,`-1px 1px ${a}`].join(`, `):`none`;return{top:`auto`,bottom:`${r}px`,left:`4%`,right:`4%`,width:`92%`,color:o,fontSize:`${Math.round(20*n/100)}px`,fontFamily:c,fontWeight:e?.weight||`600`,lineHeight:`1.35`,backgroundColor:s,borderRadius:s===`transparent`?`0`:`5px`,padding:s===`transparent`?`2px 0`:`4px 10px`,WebkitTextStroke:l?`${l}px ${a}`:`unset`,textShadow:u,opacity:`${t(e?.opacity,100,0,100)/100}`,boxSizing:`border-box`,textAlign:`center`,letterSpacing:[`homemade-apple`,`butterfly-kids`].includes(e?.font)?`0.015em`:`normal`}}function ur(e,t){let n=e?.template?.$subtitle;if(!n)return;let r=lr(t);Object.assign(n.style,r),n.querySelectorAll(`.art-subtitle-line`).forEach(e=>{Object.assign(e.style,{color:r.color,fontFamily:r.fontFamily,fontSize:r.fontSize,fontWeight:r.fontWeight,lineHeight:r.lineHeight,WebkitTextStroke:r.WebkitTextStroke,textShadow:r.textShadow,letterSpacing:r.letterSpacing})})}function dr(e){let t=e?.subtitle,n=t?.textTrack;if(!t?.update||!n||n.cues==null)return!1;try{let e=t.update();return e&&typeof e.catch==`function`&&e.catch(()=>{}),!0}catch{return!1}}function fr(e){return String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}var pr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="width:100%;height:100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>`,mr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="width:100%;height:100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3 9 15"/><rect width="12" height="12" x="3" y="3" rx="1"/><rect width="9" height="9" x="12" y="12" rx="2"/></svg>`,hr=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" style="width:100%;height:100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="14" x="3" y="5" rx="2" ry="2"/><path d="M7 15h4M15 15h2M7 11h2M13 11h4"/></svg>`,gr=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" style="width:100%;height:100%" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19v-4"/><path d="M12 19v-9"/><path d="M19 19V5"/></svg>`,_r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="width:100%;height:100%"></svg>`,vr=`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" style="width:100%;height:100%" fill="currentColor"><path d="M480-260q75 0 127.5-52.5T660-440q0-75-52.5-127.5T480-620q-75 0-127.5 52.5T300-440q0 75 52.5 127.5T480-260Zm0-80q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29ZM160-120q-33 0-56.5-23.5T80-200v-480q0-33 23.5-56.5T160-760h126l74-80h240l74 80h126q33 0 56.5 23.5T880-680v480q0 33-23.5 56.5T800-120H160Zm0-80h640v-480H638l-73-80H395l-73 80H160v480Zm320-240Z"/></svg>`;function yr(e,t){if(!e||!t)return()=>{};let n=document.createElement(`div`);n.className=`watch-buffer-indicator`,n.setAttribute(`aria-hidden`,`true`),t.appendChild(n);let r=0,i=``,a=()=>{r=0;let t=Number(e.duration);if(!Number.isFinite(t)||t<=0){i&&=(n.innerHTML=``,``);return}let a=e.buffered,o=``;for(let e=0;e<a.length;e+=1)o+=`${Math.round(a.start(e)*10)},${Math.round(a.end(e)*10)};`;if(o===i)return;i=o;let s=``;for(let e=0;e<a.length;e+=1){let n=a.start(e),r=a.end(e),i=Math.min(100,Math.max(0,n/t*100)),o=Math.min(100-i,Math.max(0,(r-n)/t*100));o<.25||(s+=`<span class="watch-buffer-indicator-segment" style="left:${i}%;width:${o}%"></span>`)}n.innerHTML=s},o=()=>{r||=requestAnimationFrame(a)},s=[`loadedmetadata`,`progress`,`timeupdate`,`canplay`,`playing`,`seeked`,`seeking`];return s.forEach(t=>e.addEventListener(t,o)),o(),()=>{s.forEach(t=>e.removeEventListener(t,o)),r&&cancelAnimationFrame(r),r=0,n.remove()}}function br(e,t){if(!Number.isFinite(t)||t<=0)return[];let n=e=>Math.min(t,Math.max(0,e)),r=e=>{if(!e)return null;let t=n(Number(e.start)),r=n(Number(e.end));return!Number.isFinite(t)||!Number.isFinite(r)||r<=t?null:{start:t,end:r}},i=r(e?.intro),a=r(e?.outro);if(!i&&!a)return[];let o=[];i&&o.push({id:`intro`,label:`Intro`,start:i.start,end:i.end});let s=i?i.end:0,c=a?a.start:t;return c>s&&o.push({id:`main`,label:`Main episode`,start:s,end:c}),a&&o.push({id:`outro`,label:`Outro`,start:a.start,end:a.end}),o}function xr(e,t,n){if(!e||!t)return{refresh:()=>{},cleanup:()=>{}};let r=document.createElement(`div`);r.className=`watch-chapter-segments`,r.setAttribute(`aria-hidden`,`true`),t.appendChild(r);let i=()=>{let t=Number(e.duration);if(r.replaceChildren(),!Number.isFinite(t)||t<=0)return;let i=br(n(),t);if(!i.length)return;let a=new Set;for(let n of i){let i=n.start/t*100;for(let e of[n.start,n.end]){let n=e/t*100;if(n<=.01||n>=99.99)continue;let i=Math.round(n*10);if(a.has(i))continue;a.add(i);let o=document.createElement(`span`);o.className=`watch-chapter-segment__divider`,o.style.left=`${n}%`,r.appendChild(o)}if(n.start>0){let a=document.createElement(`div`);a.className=`watch-chapter-segment__hit`,a.dataset.chapter=n.id,a.style.left=`calc(${i}% - 7px)`,a.addEventListener(`mousedown`,e=>{e.stopPropagation()}),a.addEventListener(`touchstart`,e=>{e.stopPropagation()},{passive:!0}),a.addEventListener(`click`,r=>{e.currentTime=Math.min(t,Math.max(0,n.start)),r.preventDefault(),r.stopPropagation()}),r.appendChild(a)}}},a=()=>i();return e.addEventListener(`loadedmetadata`,a),e.addEventListener(`durationchange`,a),i(),{refresh:i,cleanup:()=>{e.removeEventListener(`loadedmetadata`,a),e.removeEventListener(`durationchange`,a),r.remove()}}}function Sr(e){let{video:t,control:n,root:r,src:i,isHls:a,hlsLoader:o,buildUrl:s}=e;if(!t||!n||!r||!i||!(typeof window.matchMedia==`function`&&window.matchMedia(`(hover: hover) and (pointer: fine)`).matches))return()=>{};let c=!1,l=!1,u=null,d=null,f=null,p=null,m=!1,h=null,g=null,_=null,v=0,y=!1,b=n.closest(`.art-video-player`),x=()=>{g===null&&(g=window.setTimeout(()=>{g=null,d?.classList.remove(`is-visible`)},150))},S=()=>{if(l||!u||!f||!y||!b?.classList.contains(`art-control-show`)||u.readyState<2||!u.videoWidth)return;let e=f.getContext(`2d`);if(!e)return;let t=u.videoWidth,n=u.videoHeight,r=f.width/f.height,i=t/n,a=0,o=0,s=t,c=n;i>r?(s=n*r,a=(t-s)/2):(c=t/r,o=(n-c)/2),e.drawImage(u,a,o,s,c,0,0,f.width,f.height),d?.classList.add(`is-visible`)},C=()=>{l||c||(c=!0,u=document.createElement(`video`),u.className=`watch-hover-preview-video`,u.muted=!0,u.playsInline=!0,u.preload=`auto`,u.setAttribute(`aria-hidden`,`true`),u.setAttribute(`disablepictureinpicture`,`true`),u.addEventListener(`seeked`,S),u.addEventListener(`loadeddata`,S),r.appendChild(u),d=document.createElement(`div`),d.className=`watch-hover-preview`,d.setAttribute(`aria-hidden`,`true`),f=document.createElement(`canvas`),f.width=320,f.height=180,d.appendChild(f),n.appendChild(d),a&&o?o.then(e=>{if(l||!e||!u)return;let n=e.default??e??null,r=e;if(!n||r.isSupported&&!r.isSupported())return;let a=new n({autoStartLoad:!1,startFragPrefetch:!0,startLevel:0,maxBufferLength:12,maxMaxBufferLength:16,backBufferLength:8});if(a.autoLevelCapping=0,a.loadSource(s(i)),a.attachMedia(u),p=a,h!==null){let e=h;h=null,m||(m=!0,a.startLoad(e));try{u.currentTime=e}catch{}}else{let e=Number.isFinite(t.currentTime)?Math.max(0,t.currentTime):0;m=!0,a.startLoad(e);try{u.currentTime=e}catch{}}}):u.src=i)},w=e=>{if(!l&&u){v=Date.now();try{p?(m||(m=!0,p.startLoad(e)),u.currentTime=e):a?h=e:u.currentTime=e}catch{}}},T=e=>{if(l)return;let t=Date.now()-v;t>=120?w(e):(_!==null&&window.clearTimeout(_),_=window.setTimeout(()=>{_=null,w(e)},140-Math.max(0,t)))},E=e=>{if(l)return;let r=Number(t.duration);if(!Number.isFinite(r)||r<=0)return;let i=n.getBoundingClientRect();if(!i.width)return;let a=e.clientX-i.left,o=Math.min(1,Math.max(0,a/i.width));y=!0,g!==null&&(window.clearTimeout(g),g=null),C(),d&&(d.style.left=`${Math.min(i.width-84,Math.max(84,a))}px`,T(o*r))},D=()=>{y=!1,x()};return n.addEventListener(`pointermove`,E),n.addEventListener(`pointerleave`,D),()=>{if(l=!0,n.removeEventListener(`pointermove`,E),n.removeEventListener(`pointerleave`,D),g!==null&&window.clearTimeout(g),_!==null&&window.clearTimeout(_),p){try{p.destroy()}catch{}p=null}u?.removeEventListener(`seeked`,S),u?.removeEventListener(`loadeddata`,S),u?.remove(),u=null,d?.remove(),d=null,f=null}}function Cr(e,t){return e.find(e=>String(e.value)===String(t))?.label}function wr(e,t,n,r,i,a){return{name:e,width:280,html:t,tooltip:Cr(r,i()[n])||r[0]?.label||``,selector:r.map(e=>({default:String(i()[n])===String(e.value),html:fr(e.label),value:e.value})),onSelect:e=>(a(n,e.value),Cr(r,e.value)||e.html)}}function Tr(e,t,n,r,i,a,o){let s=()=>{let e=Number(a()[n]);return Number.isFinite(e)?Math.min(r[2],Math.max(r[1],e)):r[0]};return{name:e,width:280,html:t,icon:_r,range:[s(),r[1],r[2],r[3]],tooltip:i(s()),onChange:e=>{let t=Number(e.range[0])||0;return o(n,String(t)),i(t)},onRange:e=>{let t=Number(e.range[0])||0;return o(n,String(t)),i(t)}}}function Er(e,t){return[Tr(`subtitleSize`,`Font Size`,`size`,Jn,e=>`${e}%`,e,t),Tr(`subtitlePosition`,`Position`,`position`,Yn,e=>`${e<=75?`Bottom`:e<=175?`Lower third`:e<=275?`Middle`:e<=350?`Upper third`:`Top`} · ${e}px`,e,t),wr(`subtitleFont`,`Font Family`,`font`,qn,e,t),wr(`subtitleColor`,`Text Color`,`color`,Gn,e,t),wr(`subtitleBackground`,`Background`,`background`,Kn,e,t),Tr(`subtitleOutlineThickness`,`Thickness`,`outlineThickness`,Xn,e=>`${e}`,e,t),wr(`subtitleOutlineColor`,`Outline Color`,`outlineColor`,Gn,e,t)]}function Dr(e,t){return{name:`subtitleSettings`,width:280,html:`Subtitle Settings`,icon:gr,selector:Er(e,t)}}var Or=typeof navigator<`u`?navigator.userAgent:``,kr=/iPad|iPhone|iPod/.test(Or)&&!(`MSStream`in window),Ar=kr||/Android/i.test(Or)||/webOS|BlackBerry|IEMobile|Opera Mini|Mobile Safari/i.test(Or),jr=/Smart-TV|Apple-TV|GoogleTV|AndroidTV|HbbTV|NetCast|VIERA|SMART-TV/i.test(Or),Mr=15;function Nr(e,t){return bn(e?.video,t)}function Pr(e){return`<span class="watch-art-seek-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false" shape-rendering="geometricPrecision"><path d="${e<0?`M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z`:`M12 5V1L17 6l-5 5V7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6h2c0 4.42-3.58 8-8 8s-8-3.58-8-8 3.58-8 8-8z`}" fill="currentColor"/><text x="12" y="15.35" text-anchor="middle" font-family="-apple-system, 'Segoe UI', Roboto, Arial, sans-serif" font-size="6.6" font-weight="800" letter-spacing="-0.2" fill="currentColor">${String(Mr)}</text></svg></span>`}function Fr(){return`<span class="watch-art-prev-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false" width="22" height="22" shape-rendering="geometricPrecision"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" fill="currentColor"/></svg></span>`}function Ir(){return`<span class="watch-art-next-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false" width="22" height="22" shape-rendering="geometricPrecision"><path d="M16 6h2v12h-2zM6 6v12l8.5-6z" fill="currentColor"/></svg></span>`}function Lr(e){let t=String(e??``).trim(),n=t.toLowerCase();return/2160|4k|uhd/.test(n)?{label:`4K`,badge:`Ultra HD`,rank:2160,key:`2160p`,isAuto:!1}:/1440|2k|qhd/.test(n)?{label:`1440p`,badge:`QHD`,rank:1440,key:`1440p`,isAuto:!1}:/1080|full.?hd|fhd/.test(n)?{label:`1080p`,badge:`Full HD`,rank:1080,key:`1080p`,isAuto:!1}:/720|hd/.test(n)?{label:`720p`,badge:`HD`,rank:720,key:`720p`,isAuto:!1}:/480/.test(n)?{label:`480p`,badge:`SD`,rank:480,key:`480p`,isAuto:!1}:/360/.test(n)?{label:`360p`,badge:`Low`,rank:360,key:`360p`,isAuto:!1}:/auto|adaptive|master|original|default/.test(n)||!t?{label:`Auto`,badge:`Adaptive`,rank:0,key:`auto`,isAuto:!0}:{label:t.length>12?`${t.slice(0,12)}…`:t,badge:`Source`,rank:0,key:n,isAuto:!1}}function Rr(e){let t=e.badge?`<span class="watch-quality-badge">${fr(e.badge)}</span>`:``;return`<span class="watch-quality-option"><span class="watch-quality-name">${fr(e.label)}</span>${t}</span>`}function zr(e){let t=Lr(`${Number(e)}p`);return t.rank>0?t:{...t,badge:``}}function Br(e){let t=Number(e);return!Number.isFinite(t)||t===1?`Normal`:t.toFixed(1)}function Vr(e){let t=String(e?.label||e?.html||``).replace(/<[^>]*>/g,``).trim();return t?t.replace(/(\d+)\s*p\b/gi,`$1p`):`Auto`}function Hr(e,t,n,r){let i=e?.setting?.find?.(t);if(i&&(r&&(i.tooltip=r),Array.isArray(i.selector))){i.selector.forEach(e=>{let t=String(e.value)===String(n);e.default=t;let r=e.$control_item||e.$item;r&&r.classList.toggle(`art-current`,t)});let t=i.selector.find(e=>String(e.value)===String(n));if(t)try{(e?.setting)?.check?.(t)}catch{}}}function Ur(e){let t=Number(e?.height||0),n=Number(e?.bitrate||0);return t>0?`${t}p`:n>0?`${Math.round(n/1e3)}kbps`:`Source`}function Wr(e,t,n=1/0){let r=e.filter(e=>Number(e?.height)>0);if(!r.length)return null;let i=Number(t),a=r.filter(e=>{let t=Number(e?.bitrate||0);return t<=0||t<=Number(n)});return[...a.length?a:r].sort((e,t)=>{let n=Number(e.height),r=Number(t.height),a=n<=i;return a===r<=i?Math.abs(n-i)-Math.abs(r-i)||r-n:a?-1:1})[0]}var Gr={background:`var(--bg-card, var(--global-card-bg, rgba(255,255,255,0.07)))`,padding:`10px 18px`,borderRadius:8,color:`var(--text-secondary, #cbd5e1)`,textDecoration:`none`,fontSize:13,display:`flex`,alignItems:`center`,gap:6,fontWeight:500,minHeight:44,border:`1px solid var(--border, rgba(255,255,255,0.16))`,transition:`all 0.15s`,cursor:`pointer`};function Kr({animeId:e,episode:t,lang:n=`sub`,banner:r,poster:i,malId:a,srcOverride:o,srcOverrideType:c,subsOverride:l,headersOverride:u,onEpisodeEnd:d,onPrevEpisode:p,onNextEpisode:h,onPlaybackStart:g,onReady:_,suppressPoster:v=!1,onPosterHidden:y,animeTitle:b,hasPrev:x=!0,hasNext:C=!0,lightsOn:w=!1,embedded:T=!1,embeddedUrl:E=``,aspectRatio:D,serversSub:te=[],serversDub:ne=[],selectedServer:O=``,onSelectServer:re,onPlayingSource:A}){let[j,M]=(0,U.useState)(``),ie=(0,U.useRef)(!1),oe=(0,U.useRef)(0),se=(0,U.useRef)({currentTime:0,duration:0,hasTriggeredEnd:!1}),{settings:N,setSettings:ce}=s(),le=(0,U.useCallback)((n,r,i)=>{if(Fn()||!e||!t)return;let a=Math.floor(Number(i)||0);if(a<=0)return;let o=Math.floor(Number(r)||0);Qe(e,{episode:Number(t),position_sec:o,completed:n===`completed`},n===`completed`).catch(()=>{}),N.autoSync&&Dn({animeId:e,episode:Number(t),progress:o,duration:a,mode:n}).then(({synced:e})=>{e.length>0&&n===`completed`&&F(`Progress synced to ${e.map(e=>ae[e]??e).join(` & `)}`,{type:`success`})}).catch(()=>{})},[e,t,N.autoSync]),{isLoggedIn:P}=m(),[ue,de]=(0,U.useState)(``),[fe,pe]=(0,U.useState)(`hls`),[me,he]=(0,U.useState)([]),[_e,be]=(0,U.useState)({}),we=(0,U.useRef)([]),Ee=(0,U.useRef)(-1),De=(0,U.useRef)(!1),Oe=(0,U.useRef)(new Set),ke=(0,U.useRef)(new Set),Ae=(0,U.useRef)(!1),Me=(0,U.useRef)(()=>{}),[Fe,Ie]=(0,U.useState)(0),[I,Le]=(0,U.useState)(!1),[L,Re]=(0,U.useState)(!1),[ze,R]=(0,U.useState)(0),[z,Be]=(0,U.useState)({}),Ve=(e,t)=>{if(e.label)return e.label;let n=(e.lang||``).toLowerCase();return[`en`,`eng`,`english`].includes(n)?`English`:n===`th`?`Thai`:n===`vi`?`Vietnamese`:n===`id`?`Indonesian`:n?n.toUpperCase():`Subtitle ${t+1}`},He=String(t),Ue=`${e}-episode-${t}`,We=b,{autoPlay:Ge}=N,Ke=e=>{try{let t=localStorage.getItem(`aniraku:settings`),n=t?JSON.parse(t)?.settings:null;return!(n&&typeof n==`object`&&e in n)}catch{return!0}},qe=Ke(`autoSkip`)?!0:N.autoSkip,Je=Ke(`autoNext`)?!0:N.autoNext,Ye=(0,U.useRef)(d),Xe=(0,U.useRef)(Je);(0,U.useEffect)(()=>{Ye.current=d,Xe.current=Je},[d,Je]),(0,U.useEffect)(()=>{let e=document.createElement(`style`);return e.dataset.anirakuCaptionFont=`custom-google-fonts`,e.textContent=`
      @font-face {
        font-family: 'Homemade Apple';
        font-style: normal;
        font-weight: 400;
        font-display: swap;
        src: url('${Ft}') format('woff2');
      }
      @font-face {
        font-family: 'Butterfly Kids';
        font-style: normal;
        font-weight: 400;
        font-display: swap;
        src: url('${It}') format('woff2');
      }
    `,document.head.appendChild(e),document.fonts?.load(`400 32px "Homemade Apple"`),document.fonts?.load(`400 32px "Butterfly Kids"`),()=>e.remove()},[]);let Ze=(0,U.useRef)(null),B=(0,U.useRef)(null),V=(0,U.useRef)(null),H=(0,U.useRef)(0),et=(0,U.useRef)(0),nt=(0,U.useRef)(0),rt=(0,U.useRef)(``),it=(0,U.useRef)(null),at=(0,U.useRef)(null),ot=(0,U.useRef)(null),st=(0,U.useRef)(null),ct=(0,U.useRef)(null),lt=(0,U.useRef)(null),ut=(0,U.useRef)(0),ft=(0,U.useRef)(!1),pt=(0,U.useRef)(0),[mt,ht]=(0,U.useState)(null),[gt,_t]=(0,U.useState)(0),vt=(0,U.useRef)(null),yt=(0,U.useRef)(null),bt=(0,U.useCallback)(()=>{yt.current!=null&&(clearInterval(yt.current),yt.current=null)},[]),xt=(0,U.useCallback)(e=>{let t=vt.current;if(ut.current!==e||t==null||!(t>Pn))return;ft.current=!0,vt.current=null,bt(),ht(null),_t(0);let n=B.current?.video;if(n&&n.readyState>=1&&pt.current===e)try{n.currentTime=t}catch{}else n&&pt.current===e?n.addEventListener(`loadedmetadata`,()=>{if(ut.current===e)try{n.currentTime=t}catch{}},{once:!0}):lt.current=t},[bt]),St=(0,U.useCallback)(()=>{vt.current=null,ft.current=!0,bt(),ht(null),_t(0)},[bt]),K=(0,U.useRef)(null),Ct=(0,U.useRef)(0),q=(0,U.useRef)(nr()),J=(0,U.useRef)(er()),wt=(0,U.useRef)({intro:null,outro:null}),Tt=(0,U.useRef)(null),Et=(0,U.useCallback)(()=>{let e=Tt.current;e&&(document.removeEventListener(`keydown`,e,!0),Tt.current=null)},[]),[Dt,Ot]=(0,U.useState)(!1),[kt,At]=(0,U.useState)(!1);(0,U.useEffect)(()=>{At(!1)},[t,i,r]);let jt=(0,U.useRef)(qe),Y=(0,U.useRef)({intro:!1,outro:!1}),[Mt,Nt]=(0,U.useState)({intro:!1,outro:!1}),Pt=(0,U.useRef)(Mt);Pt.current=Mt,(0,U.useEffect)(()=>{jt.current=qe},[qe]);let[Lt,Rt]=(0,U.useState)(!1),zt=(0,U.useRef)(C),X=(0,U.useRef)(x);zt.current=C,X.current=x;let Bt=(0,U.useRef)(p),Vt=(0,U.useRef)(h),Ht=(0,U.useRef)(g),Wt=(0,U.useRef)(_),Gt=(0,U.useRef)(y),qt=(0,U.useRef)(!1);Ht.current=g,Wt.current=_,Gt.current=y;let Jt=(0,U.useRef)(()=>Promise.resolve());Bt.current=p,Vt.current=h;let Zt=(0,U.useRef)(D);Zt.current=D;let $t=(0,U.useRef)({serversSub:te,serversDub:ne,selectedServer:O,onSelectServer:re});$t.current={serversSub:te,serversDub:ne,selectedServer:O,onSelectServer:re};let en=(0,U.useRef)({serversSub:te,serversDub:ne,lang:`sub`,onPlayingSource:void 0});en.current={serversSub:te,serversDub:ne,lang:n===`dub`?`dub`:`sub`,onPlayingSource:A};let Z=(0,U.useRef)(``),tn=(0,U.useCallback)((e,t)=>{let n={...q.current,[e]:t};q.current=n,rr(n);let r=B.current;return r?.subtitle?.style&&(r.subtitle.style(lr(n)),dr(r),ur(r,n)),n},[]),nn=(0,U.useCallback)(()=>{if(document.documentElement.classList.remove(`body-hidden`),document.body.classList.remove(`body-hidden`),Et(),dn(),at.current?.(),at.current=null,ot.current?.(),ot.current=null,st.current?.cleanup(),st.current=null,ct.current?.cleanup(),ct.current=null,V.current){try{V.current.destroy()}catch{}V.current=null}let e=B.current;if(e){try{e.video?.pause?.()}catch{}try{e.destroy(!1)}catch{}if(B.current=null,Ze.current)try{Ze.current.querySelectorAll(`.art-video-player`).forEach(e=>e.remove())}catch{}}},[]);(0,U.useEffect)(()=>()=>{nn()},[nn]);let rn=T&&!(L&&Fe>0&&ue),an=rn&&!!E?.includes(`flixcloud.cc`),Q=`${e}-${t}-${E||``}`;(0,U.useEffect)(()=>{if(!T||E){Re(!1);return}Re(!1);let e=window.setTimeout(()=>Re(!0),1200);return()=>window.clearTimeout(e)},[T,E]),(0,U.useEffect)(()=>{T&&!(L&&Fe>0)?(et.current+=1,rt.current=``,de(``),he([])):(De.current=!1,Ae.current=!1,Oe.current.clear(),ke.current.clear(),Rt(!1),Cn())},[e,t,n,o,c,l,u,T,L,Fe]),(0,U.useEffect)(()=>{nt.current+=1,Be({}),wt.current={intro:null,outro:null},Y.current={intro:!1,outro:!1};let e={intro:!1,outro:!1};Pt.current=e,Nt(e),(!T||L&&Fe>0)&&sn()},[e,t,a,T,L,Fe]),(0,U.useEffect)(()=>{let n=++ut.current;ft.current=!1,lt.current=null,vt.current=null,bt(),ht(null),_t(0),qt.current=!1;let r=()=>{bt(),vt.current=null};if(T)return r;let i=e=>{if(ut.current!==n||ft.current||!(e>Pn))return;ft.current=!0,vt.current=e,ht(e);let t=3;_t(t),yt.current=setInterval(()=>{--t,t<=0?(bt(),_t(0)):_t(t)},1e3)},a=0;try{let n=JSON.parse(localStorage.getItem(xe.EPISODE_PLAYBACK)||`{}`),r=[`${e}-episode-${t}`];try{let n=JSON.parse(localStorage.getItem(xe.WATCHED_EPISODES)||`{}`)?.[String(e)]?.find(e=>Math.floor(Number(e?.number))===Math.floor(Number(t)));n?.id&&typeof n.id==`string`&&r.unshift(n.id)}catch{}for(let e of r){let t=Number(n?.[e]?.currentTime);Number.isFinite(t)&&Math.floor(t)>a&&(a=Math.floor(t))}}catch{}try{let n=S().find(n=>n.anime_id===Number(e)&&n.episode_number===Number(t));n&&Number(n.progress)>a&&(a=Math.floor(Number(n.progress)))}catch{}return P?((async()=>{try{let n=await ye(e,Number(t));if(n&&n.currentTime>0){i(Math.max(n.currentTime,a));return}}catch{}i(a)})(),r):(i(a),r)},[e,t,T,P]),(0,U.useEffect)(()=>{gt>0||mt==null||xt(ut.current)},[gt,mt,xt]);function on(){let r=we.current,i=r[Ee.current];bn(i),i?.url&&o&&i.url===o&&(De.current=!0);let a=Ee.current+1;for(;a<r.length;){let e=r[a];if(e&&!_n(e)){Ee.current=a,ln(e,!0);return}a+=1}Ae.current?(console.error(`[Player] media error with no candidates left`),Le(!0)):(Ae.current=!0,we.current=[],Ee.current=-1,Ce({animeId:e,episode:Number(t),lang:n}),Me.current())}async function sn(){if(!a||!t)return;let e=++nt.current,n=t=>{nt.current===e&&Be(e=>({intro:e.intro??t.intro,outro:e.outro??t.outro}))},r=`aniraku-skip-v2:${a}:${t}`;try{let e=localStorage.getItem(r);if(e){let t=JSON.parse(e);if(Date.now()-t.ts<864e5){n(t.data??{});return}localStorage.removeItem(r)}}catch{}try{let i=await ve({malId:a.toString(),episodeNumber:String(t)});if(nt.current!==e)return;let o=i.results.find(({skipType:e})=>e===`op`),s=i.results.find(({skipType:e})=>e===`ed`),c={intro:o?{start:o.interval.startTime,end:o.interval.endTime}:void 0,outro:s?{start:s.interval.startTime,end:s.interval.endTime}:void 0};n(c);try{localStorage.setItem(r,JSON.stringify({ts:Date.now(),data:c}))}catch{}}catch(e){console.error(`Failed to fetch skip times`,e)}}function cn(e,t){return t===`hls`||/m3u8/i.test(e)||/\.m3u8($|\?)/i.test(e)}function ln(e,t=!1){let n=$e(e.url),r=cn(e.url,e.type)?`hls`:`mp4`,i=Vn(Array.isArray(e.subs)?e.subs:[]).map(e=>({...e,url:$e(e.url)})),a=e.headers??{},o=yn({src:n,srcType:r,subTracks:i,streamHeaders:a});un(e.headers??null),Sn(e.url,t),rt.current!==o&&(rt.current=o,de(n),pe(r),he(i),be(a))}function fn(e){let{serversSub:t,serversDub:n}=en.current,r=[{list:t,lang:`sub`},{list:n,lang:`dub`}];for(let{list:t,lang:n}of r){let r=(t??[]).find(t=>t?.name&&(t?.sources??[]).some(t=>t?.url===e));if(r)return{key:`${n}:${r.name}`,lang:n}}return null}function hn(e){return e.serverKey??fn(e.url)?.key??null}function _n(e){if(ke.current.has(e.url))return!0;let t=hn(e);return t!==null&&Oe.current.has(t)}function bn(e){if(!e?.url)return;ke.current.add(e.url);let t=hn(e);t&&Oe.current.add(t)}function xn(){let{serversSub:e,serversDub:t,lang:n}=en.current,r=(n===`dub`?t:e)??[];if(!Array.isArray(r)||r.length===0)return[];let i=e=>`${n}:${e?.name}`,a=$t.current.selectedServer,o=r.findIndex(e=>e?.name&&i(e)===a),s=o>=0?[...r.slice(o),...r.slice(0,o)]:r,c=[],l=new Set;for(let e of s){if(!e?.name)continue;let t=i(e);if(!Oe.current.has(t))for(let n of e.sources??[]){if(!n?.url||n.type===`embed`)continue;let r=n.url;l.has(r)||ke.current.has(r)||(l.add(r),c.push({url:r,type:typeof n.type==`string`?n.type:void 0,subs:Array.isArray(n.subtitles)?n.subtitles:[],headers:e.headers??{},quality:typeof n.quality==`string`?n.quality:void 0,serverKey:t}))}}return c}function Sn(e,t){let{lang:n,onPlayingSource:r}=en.current;if(!r)return;let i=fn(e),a=`${i?.key??`auto`}:${t?`1`:`0`}`;Z.current!==a&&(Z.current=a,r({key:i?.key??null,lang:i?.lang??n,auto:t}))}async function Cn(){let r=++et.current;Le(!1),Z.current=``;try{let i=null;try{i=await je({animeId:e,episode:t,lang:n})}catch{}if(et.current!==r)return;let a=Array.isArray(i?.sources)?i.sources:[],s=i?.headers??{},d=e=>e?.type===`hls`?3:e?.verification===`proxy`?2:+(e?.verification===`direct`),f=a.filter(e=>e?.url&&e?.type!==`embed`&&(e?.type===`hls`||e?.verification===`proxy`||e?.verification===`direct`)).sort((e,t)=>d(t)-d(e)).map(e=>({url:e.url,type:e.type,subs:Array.isArray(e.subtitles)?e.subtitles:[],headers:s,quality:typeof e?.quality==`string`?e.quality:void 0,serverKey:fn(e.url)?.key??null})),p=xn(),m=[],h=new Set,g=e=>{e?.url&&!h.has(e.url)&&(h.add(e.url),m.push(e))};if(o&&!De.current){let e=f.find(e=>e.url===o)?.quality??f.find(e=>typeof e.quality==`string`&&o.includes(String(e.quality)))?.quality;g({url:o,type:c??(cn(o)?`hls`:void 0),subs:Array.isArray(l)?l:[],headers:u??s,quality:e??`current`,serverKey:$t.current.selectedServer||fn(o)?.key||null})}p.length>0&&p.forEach(g),f.forEach(g),we.current=m;let _=m.findIndex(e=>!_n(e));Ee.current=_;let v=_>=0?m[_]:void 0;v?.url?(ln(v,De.current),i&&Be(e=>({intro:i?.intro??e.intro,outro:i?.outro??e.outro}))):(console.error(`No directly-playable source (all embed-only?)`,i),Le(!0))}catch(e){console.error(`Failed to fetch anime streaming links`,e),Le(!0)}}Me.current=Cn;let wn=()=>Ie(e=>e+1);function Tn(e){let t=Math.floor(e/60),n=Math.floor(e%60);return`${t.toString().padStart(2,`0`)}:${n.toString().padStart(2,`0`)}`}let En=e=>{let t=wt.current[e],n=B.current;return!t||!n?.video?(F(e===`intro`?`Intro skip data is unavailable`:`Outro skip data is unavailable`,{type:`warning`}),!1):vn(n.video,t)?(Y.current[e]=!0,F(e===`intro`?`Intro skipped`:`Outro skipped`,{type:`success`}),!0):(F(e===`intro`?`Intro could not be skipped`:`Outro could not be skipped`,{type:`warning`}),!1)},On=()=>{let e=!Ge;if(ce({...N,autoPlay:e}),e){let e=B.current?.play();e&&typeof e.catch==`function`&&e.catch(()=>{})}},kn=()=>{ce({autoNext:!Je})},Mn=()=>{let e=!qe;jt.current=e,Y.current={intro:!1,outro:!1};let t={intro:!1,outro:!1};Pt.current=t,Nt(t),ce({autoSkip:e})};(0,U.useEffect)(()=>{if(!E)M(``);else try{let e=new URL(E);e.hostname.includes(`flixcloud.cc`)?(e.searchParams.set(`autoPlay`,Ge?`true`:`false`),e.searchParams.set(`skI`,qe?`true`:`false`),e.searchParams.set(`skO`,qe?`true`:`false`)):Ge?e.searchParams.set(`autoplay`,`1`):e.searchParams.delete(`autoplay`),M(e.toString())}catch(e){console.warn(`[Player] Failed to build embedded URL:`,e,E),M(E)}},[E,Ge,qe]);let Hn=(0,U.useRef)(null);(0,U.useEffect)(()=>{let e=Hn.current;if(!j||!e)return;let t=null,n=null,r=/(^|[-_])(?:ad|ads|advert|advertisement|banner|popup|popunder|sponsor)([-_]|$)/i,i=()=>{try{let i=e.contentDocument,a=e.contentWindow;if(!i||!a)return;if(!i.getElementById(`aniraku-embed-ad-guard`)){let e=i.createElement(`style`);e.id=`aniraku-embed-ad-guard`,e.textContent=`
            [id*="advert"], [class*="advert"], [id*="popup"], [class*="popup"],
            [id*="popunder"], [class*="popunder"], [id*="banner-ad"], [class*="banner-ad"],
            [data-ad], [data-ad-slot], iframe[src*="ad" i], iframe[src*="popup" i] {
              display: none !important;
              visibility: hidden !important;
              pointer-events: none !important;
            }
          `,i.head?.appendChild(e)}n=a.open;try{a.open=(e,t,i)=>{let o=String(e||``);return!o||r.test(o)?null:n?n.call(a,e,t,i):null}}catch{}let o=()=>{i.querySelectorAll(`[id], [class], [data-ad], [data-ad-slot]`).forEach(e=>{if(e===i.body||e.matches(`video, audio, source, track, canvas`))return;let t=`${e.id||``} ${e.className||``}`;r.test(t)&&e.style.setProperty(`display`,`none`,`important`)})};o(),t=new window.MutationObserver(o),t.observe(i.documentElement,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`id`,`class`,`data-ad`,`data-ad-slot`]})}catch{}};return e.addEventListener(`load`,i),i(),()=>{e.removeEventListener(`load`,i),t?.disconnect();try{n&&e.contentWindow&&(e.contentWindow.open=n)}catch{}}},[j]),(0,U.useEffect)(()=>{if(!rn)return;let e=async()=>{if(!(ie.current||Date.now()<oe.current)){Wn(se.current.duration),ie.current=!0,oe.current=Date.now()+2e3;try{if(!Xe.current)return;await new Promise(e=>setTimeout(e,200)),await Ye.current()}catch(e){console.error(`[Player] auto-next error:`,e)}finally{window.setTimeout(()=>{ie.current=!1,oe.current=0},2200)}}},t=(t,n)=>{if(!Ue||n<=0||Fn())return;let r=Math.floor(Number(t)||0),i=Math.floor(Number(n)||0),a=r/i*100;se.current={...se.current,currentTime:r,duration:i};try{let e=JSON.parse(localStorage.getItem(`all_episode_times`)||`{}`);e[Ue]={currentTime:r,playbackPercentage:a,timestamp:Date.now()},localStorage.setItem(`all_episode_times`,JSON.stringify(e))}catch{}if(t>0&&!qt.current&&(qt.current=!0,Ht.current?.()),N.aniListSync&&P)try{let e=Math.floor(Number(se.current.duration)||0),n=Math.floor(Number(t)||0);e>0&&n>=e*((N.syncThreshold||80)/100)&&le(`watching`,n,e)}catch{}if(an){let r=n-t;!se.current.hasTriggeredEnd&&(r<2||a>99)&&(se.current.hasTriggeredEnd=!0,e())}},n=()=>{let{currentTime:e,duration:n}=se.current;n>0&&t(e,n)},r=n=>{if(!Array.from(document.querySelectorAll(`iframe`)).some(e=>e.contentWindow===n.source))return;let r=n.data;if(typeof r==`string`){if(r.trim().toLowerCase()===`ended`){e();return}try{r=JSON.parse(r)}catch{return}}if(!r||typeof r!=`object`)return;r.detail&&typeof r.detail==`object`&&(r=r.detail),r.data&&typeof r.data==`object`&&(r=r.data);let i={...r,source:String(r.source||``).toLowerCase(),type:String(r.type||``).toLowerCase(),event:String(r.event||``).toLowerCase(),query:String(r.query||``).toLowerCase(),action:String(r.action||``).toLowerCase(),name:String(r.name||``).toLowerCase(),playerStatus:String(r.playerStatus||``).toLowerCase(),channel:String(r.channel||``).toLowerCase(),currentTime:typeof r.currentTime==`number`?r.currentTime:typeof r.currentTime==`string`&&r.currentTime.trim()!==``?Number(r.currentTime):void 0,duration:typeof r.duration==`number`?r.duration:typeof r.duration==`string`&&r.duration.trim()!==``?Number(r.duration):void 0};if(an&&i.playerStatus===`ended`)e();else if(i.channel===`megacloud`)i.event===`complete`?e():typeof i.time==`number`&&typeof i.duration==`number`&&t(i.time,i.duration);else if(i.type===`watching-log`)typeof i.currentTime==`number`&&typeof i.duration==`number`&&t(i.currentTime,i.duration);else if(i.source===`artplayer`){if(i.query===`ended`||i.type===`ended`||i.event===`ended`||i.type===`video:ended`){e();return}typeof i.currentTime==`number`&&typeof i.duration==`number`&&t(i.currentTime,i.duration)}else if(i.channel===`flixcloud`||i.source===`flixcloud`){if(i.event===`ended`||i.event===`complete`||i.type===`ended`){e();return}typeof i.currentTime==`number`&&typeof i.duration==`number`&&t(i.currentTime,i.duration)}else typeof i.currentTime==`number`&&typeof i.duration==`number`&&t(i.currentTime,i.duration),(i.event===`ended`||i.type===`ended`||i.type===`video:ended`||i.query===`ended`||i.action===`ended`||i.name===`ended`)&&e()};return window.addEventListener(`message`,r),window.addEventListener(`pagehide`,n),window.addEventListener(`beforeunload`,n),()=>{window.removeEventListener(`message`,r),window.removeEventListener(`pagehide`,n),window.removeEventListener(`beforeunload`,n)}},[rn,an,Ue,N,P]),Jt.current=async()=>{let e=oe.current;if(!(ie.current||e>0&&Date.now()<e)){ie.current=!0,oe.current=Date.now()+2e3;try{try{let e=Math.floor(Number(B.current?.video?.duration??se.current.duration??0)||0);e>0&&le(`completed`,e,e)}catch{}if(!Xe.current||!C){Rt(!0);return}B.current?.video?.pause(),await new Promise(e=>setTimeout(e,250)),await Ye.current()}catch(e){console.error(`Error moving to the next episode:`,e)}finally{window.setTimeout(()=>{ie.current=!1,oe.current=0},2200)}}};let Un=()=>{let e=B.current;e?.video&&(e.video.currentTime=0,e.play()),Rt(!1)},Wn=e=>{let t=Math.floor(Number(e)||0);if(!(!Ue||t<=0)&&!Fn()){try{let e=JSON.parse(localStorage.getItem(`all_episode_times`)||`{}`),n=e[Ue];if(Number(n?.currentTime)>=t&&Number(n?.playbackPercentage)>=100)return;e[Ue]={currentTime:t,playbackPercentage:100,timestamp:Date.now()},localStorage.setItem(`all_episode_times`,JSON.stringify(e))}catch{}le(`completed`,t,t),Pe().catch(()=>{})}};(0,U.useEffect)(()=>{wt.current={intro:z.intro??null,outro:z.outro??null},st.current?.refresh(),ct.current?.refresh()},[z]),(0,U.useEffect)(()=>{if(rn||!ue){nn();return}let e=Ze.current;if(!e)return;let n=++H.current,r=!1,i,a;return it.current||=Se(()=>import(`./hls-CCsf8DEd.js`).then(e=>e?.default??null),[]).catch(()=>null),(async()=>{let o=e=>Ne(e,_e),s=sr(me.map((e,t,n)=>{let r=e.lang||`Unknown`,i=n.slice(0,t).filter(e=>e.lang===r).length,a=n.filter(e=>e.lang===r).length,s=Ve(e,t),c=a>1?`${s} ${i+1}`:s;return{url:o(e.url),lang:r,label:c,type:e.type}})),c=q.current.track,l=s.find(e=>e.url===c)||cr(s),u=c===`off`,d=l||s[0]||null,f=d?or(d.url,d.type):null,p=async e=>{let t=++Ct.current,n=B.current,r=e&&s.some(t=>t.url===e.url)?e:null;if(n){let e=n;e._anirakuActiveSubtitleUrl=r?.url||null,e._anirakuSubtitleEnabled=!!r}if(tn(`track`,r?r.url:`off`),!n?.subtitle)return null;if(!r){if(n.template.$subtitle&&(n.template.$subtitle.style.display=`none`,n.template.$subtitle.innerHTML=``),n.subtitle.textTrack)try{n.subtitle.textTrack.mode=`disabled`}catch{}return F(`Subtitles Off`),null}let i=n;i._anirakuSubtitleEnabled=!0,n.template.$subtitle&&(n.template.$subtitle.style.display=``);let a=o(r.url),c=await or(a,r.type);if(t!==Ct.current)return null;let l=await n.subtitle.switch(a,{type:c,name:r.label,encoding:`utf-8`,style:lr(q.current)}).catch(()=>null);if(l&&t===Ct.current&&B.current===n){try{n.subtitle.textTrack&&(n.subtitle.textTrack.mode=`showing`)}catch{}ur(n,q.current),dr(n),ur(n,q.current),F(`Subtitles: ${r.label}`,{type:`success`})}return l},m=s.length>0?[{default:!1,html:`Off`,value:`off`},...s.map(e=>({default:e.url===l?.url,html:fr(e.label),value:e.url}))]:[],h=s.length>0?{name:`subtitleTrack`,width:280,html:`Captions`,icon:hr,tooltip:u?`Off`:l?.label||`Off`,selector:m.map(e=>({...e,default:u?e.value===`off`:e.default})),onSelect:e=>{let t=s.find(t=>t.url===e.value)||null,n=e.value===`off`?`Off`:t?.label||`Track`;return p(t),Hr(B.current,`subtitleTrack`,e.value,n),n}}:null,g=async()=>{let e=B.current?.video;if(!e||!e.videoWidth)F(`Play the video a moment before capturing a frame`,{type:`warning`});else try{let n=document.createElement(`canvas`);n.width=e.videoWidth,n.height=e.videoHeight;let r=n.getContext(`2d`);if(!r)throw Error(`2d context unavailable`);r.drawImage(e,0,0,n.width,n.height);let i=await new Promise(e=>n.toBlob(e,`image/png`));if(!i)throw Error(`screenshot encode failed`);let a=URL.createObjectURL(i),o=document.createElement(`a`);o.href=a,o.download=`Aniraku-E${t}-${Tn(e.currentTime||0).replace(/[^0-9a-zA-Z]+/g,`-`)}.png`,document.body.appendChild(o),o.click(),o.remove(),window.setTimeout(()=>URL.revokeObjectURL(a),4e3),F(`Screenshot saved`,{type:`success`}),B.current?.emit(`screenshot`,a)}catch{F(`Screenshot unavailable for this stream`,{type:`warning`})}},_={container:e,url:ue,type:fe===`hls`?`m3u8`:`native`,autoplay:Ge,pip:!kr&&!jr,autoSize:!1,autoMini:!Ar,fullscreen:!0,fullscreenWeb:!1,mutex:!0,backdrop:!0,playsInline:!0,miniProgressBar:!0,fastForward:!0,autoPlayback:!0,autoOrientation:!jr,airplay:!1,screenshot:!1,setting:!0,icons:{play:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="width:100%;height:100%" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z"/></svg>`,pause:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="width:100%;height:100%" fill="currentColor"><rect x="6" y="4" width="4.2" height="16" rx="1.35"/><rect x="13.8" y="4" width="4.2" height="16" rx="1.35"/></svg>`,setting:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" style="width:100%;height:100%" fill="currentColor"><path d="m370-80-16-128q-13-5-24.5-12T307-235l-119 50L78-375l103-78q-1-7-1-13.5v-27q0-6.5 1-13.5L78-585l110-190 119 50q11-8 23-15t24-12l16-128h220l16 128q13 5 24.5 12t22.5 15l119-50 110 190-103 78q1 7 1 13.5v27q0 6.5-2 13.5l103 78-110 190-118-50q-11 8-23 15t-24 12L590-80H370Zm70-80h79l14-106q31-8 57.5-23.5T639-327l99 41 39-68-86-65q5-14 7-29.5t2-31.5q0-16-2-31.5t-7-29.5l86-65-39-68-99 42q-22-23-48.5-38.5T533-694l-13-106h-79l-14 106q-31 8-57.5 23.5T321-633l-99-41-39 68 86 64q-5 15-7 30t-2 32q0 16 2 31t7 30l-86 65 39 68 99-42q22 23 48.5 38.5T427-266l13 106Zm42-180q58 0 99-41t41-99q0-58-41-99t-99-41q-59 0-99.5 41T342-480q0 58 40.5 99t99.5 41Zm-2-140Z"/></svg>`,volume:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="width:100%;height:100%" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`,volumeClose:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="width:100%;height:100%" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>`,fullscreen:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="width:100%;height:100%" fill="currentColor"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>`,fullscreenWeb:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="width:100%;height:100%" fill="currentColor"><path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>`,pip:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" style="width:100%;height:100%" fill="currentColor"><path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm0-80h640v-480H160v480Zm0 0v-480 480Zm280-40h320v-240H440v240Zm80-80v-80h160v80H520Z"/></svg>`,screenshot:vr,loading:`<div style="width: 60px; height: 60px; margin: auto; color: white;"><svg version="1.1" class="svg-loader" xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 80 80" style="width:100%;height:100%"><path fill="currentColor" d="M10,40c0,0,0-0.4,0-1.1c0-0.3,0-0.8,0-1.3c0-0.3,0-0.5,0-0.8c0-0.3,0.1-0.6,0.1-0.9c0.1-0.6,0.1-1.4,0.2-2.1c0.2-0.8,0.3-1.6,0.5-2.5c0.2-0.9,0.6-1.8,0.8-2.8c0.3-1,0.8-1.9,1.2-3c0.5-1,1.1-2,1.7-3.1c0.7-1,1.4-2.1,2.2-3.1c1.6-2.1,3.7-3.9,6-5.6c2.3-1.7,5-3,7.9-4.1c0.7-0.2,1.5-0.4,2.2-0.7c0.7-0.3,1.5-0.3,2.3-0.5c0.8-0.2,1.5-0.3,2.3-0.4l1.2-0.1l0.6-0.1l0.3,0l0.1,0l0.1,0l0,0c0.1,0-0.1,0,0.1,0c1.5,0,2.9-0.1,4.5,0.2c0.8,0.1,1.6,0.1,2.4,0.3c0.8,0.2,1.5,0.3,2.3,0.5c3,0.8,5.9,2,8.5,3.6c2.6,1.6,4.9,3.4,6.8,5.4c1,1,1.8,2.1,2.7,3.1c0.8,1.1,1.5,2.1,2.1,3.2c0.6,1.1,1.2,2.1,1.6,3.1c0.4,1,0.9,2,1.2,3c0.3,1,0.6,1.9,0.8,2.7c0.2,0.9,0.3,1.6,0.5,2.4c0.1,0.4,0.1,0.7,0.2,1c0,0.3,0.1,0.6,0.1,0.9c0.1,0.6,0.1,1,0.1,1.4C74,39.6,74,40,74,40c0.2,2.2-1.5,4.1-3.7,4.3s-4.1-1.5-4.3-3.7c0-0.1,0-0.2,0-0.3l0-0.4c0,0,0-0.3,0-0.9c0-0.3,0-0.7,0-1.1c0-0.2,0-0.5,0-0.7c0-0.2-0.1-0.5-0.1-0.8c-0.1-0.6-0.1-1.2-0.2-1.9c-0.1-0.7-0.3-1.4-0.4-2.2c-0.2-0.8-0.5-1.6-0.7-2.4c-0.3-0.8-0.7-1.7-1.1-2.6c-0.5-0.9-0.9-1.8-1.5-2.7c-0.6-0.9-1.2-1.8-1.9-2.7c-1.4-1.8-3.2-3.4-5.2-4.9c-2-1.5-4.4-2.7-6.9-3.6c-0.6-0.2-1.3-0.4-1.9-0.6c-0.7-0.2-1.3-0.3-1.9-0.4c-1.2-0.3-2.8-0.4-4.2-0.5l-2,0c-0.7,0-1.4,0.1-2.1,0.1c-0.7,0.1-1.4,0.1-2,0.3c-0.7,0.1-1.3,0.3-2,0.4c-2.6,0.7-5.2,1.7-7.5,3.1c-2.2,1.4-4.3,2.9-6,4.7c-0.9,0.8-1.6,1.8-2.4,2.7c-0.7,0.9-1.3,1.9-1.9,2.8c-0.5,1-1,1.9-1.4,2.8c-0.4,0.9-0.8,1.8-1,2.6c-0.3,0.9-0.5,1.6-0.7,2.4c-0.2,0.7-0.3,1.4-0.4,2.1c-0.1,0.3-0.1,0.6-0.2,0.9c0,0.3-0.1,0.6-0.1,0.8c0,0.5-0.1,0.9-0.1,1.3C10,39.6,10,40,10,40z"><animateTransform attributeType="xml" attributeName="transform" type="rotate" from="0 40 40" to="360 40 40" dur="0.8s" repeatCount="indefinite"/></path><path fill="currentColor" d="M62,40.1c0,0,0,0.2-0.1,0.7c0,0.2,0,0.5-0.1,0.8c0,0.2,0,0.3,0,0.5c0,0.2-0.1,0.4-0.1,0.7c-0.1,0.5-0.2,1-0.3,1.6c-0.2,0.5-0.3,1.1-0.5,1.8c-0.2,0.6-0.5,1.3-0.7,1.9c-0.3,0.7-0.7,1.3-1,2.1c-0.4,0.7-0.9,1.4-1.4,2.1c-0.5,0.7-1.1,1.4-1.7,2c-1.2,1.3-2.7,2.5-4.4,3.6c-1.7,1-3.6,1.8-5.5,2.4c-2,0.5-4,0.7-6.2,0.7c-1.9-0.1-4.1-0.4-6-1.1c-1.9-0.7-3.7-1.5-5.2-2.6c-1.5-1.1-2.9-2.3-4-3.7c-0.6-0.6-1-1.4-1.5-2c-0.4-0.7-0.8-1.4-1.2-2c-0.3-0.7-0.6-1.3-0.8-2c-0.2-0.6-0.4-1.2-0.6-1.8c-0.1-0.6-0.3-1.1-0.4-1.6c-0.1-0.5-0.1-1-0.2-1.4c-0.1-0.9-0.1-1.5-0.1-2c0-0.5,0-0.7,0-0.7s0,0.2,0.1,0.7c0.1,0.5,0,1.1,0.2,2c0.1,0.4,0.2,0.9,0.3,1.4c0.1,0.5,0.3,1,0.5,1.6c0.2,0.6,0.4,1.1,0.7,1.8c0.3,0.6,0.6,1.2,0.9,1.9c0.4,0.6,0.8,1.3,1.2,1.9c0.5,0.6,1,1.3,1.6,1.8c1.1,1.2,2.5,2.3,4,3.2c1.5,0.9,3.2,1.6,5,2.1c1.8,0.5,3.6,0.6,5.6,0.6c1.8-0.1,3.7-0.4,5.4-1c1.7-0.6,3.3-1.4,4.7-2.4c1.4-1,2.6-2.1,3.6-3.3c0.5-0.6,0.9-1.2,1.3-1.8c0.4-0.6,0.7-1.2,1-1.8c0.3-0.6,0.6-1.2,0.8-1.8c0.2-0.6,0.4-1.1,0.5-1.7c0.1-0.5,0.2-1,0.3-1.5c0.1-0.4,0.1-0.8,0.1-1.2c0-0.2,0-0.4,0.1-0.5c0-0.2,0-0.4,0-0.5c0-0.3,0-0.6,0-0.8c0-0.5,0-0.7,0-0.7c0-1.1,0.9-2,2-2s2,0.9,2,2C62,40,62,40.1,62,40.1z"><animateTransform attributeType="xml" attributeName="transform" type="rotate" from="0 40 40" to="-360 40 40" dur="0.6s" repeatCount="indefinite"/></path></svg></div>`},hotkey:!1,theme:getComputedStyle(document.documentElement).getPropertyValue(`--primary-accent`).trim()||`#ff5c3d`,volume:J.current.volume,isLive:!1,lang:(navigator.language||`en`).toLowerCase()===`zh-cn`?`zh-cn`:`en`,i18n:{en:{"Show Setting":`Settings`,"PIP Mode":`Miniplayer`,Rate:`Play Speed`}},moreVideoAttr:{crossOrigin:`anonymous`,preload:`auto`,playsInline:!0,"webkit-playsinline":`true`},controls:[{name:`prevEpisode`,position:`left`,index:15,html:Fr(),tooltip:`Previous Episode`,style:{width:`36px`,margin:`0`},click:function(){X.current?Bt.current():F(`This is the first episode`)}},{name:`nextEpisode`,position:`left`,index:16,html:Ir(),tooltip:`Next Episode`,style:{width:`36px`,margin:`0`,display:zt.current?``:`none`},click:function(){zt.current&&Vt.current()}},{name:`seekBackward15`,position:`right`,index:5,html:Pr(-1),tooltip:`Rewind ${Mr}s`,style:{width:`36px`,margin:`0`},click:function(){let e=Nr(B.current,-15);e!==null&&F(`−${Mr}s · ${Tn(e)}`)}},{name:`seekForward15`,position:`right`,index:6,html:Pr(1),tooltip:`Forward ${Mr}s`,style:{width:`36px`,margin:`0`},click:function(){let e=Nr(B.current,Mr);e!==null&&F(`+${Mr}s · ${Tn(e)}`)}},{name:`screenshot`,position:`right`,index:20,html:`<i class="art-icon">${vr}</i>`,tooltip:`Screenshot`,style:{width:`40px`,margin:`0`},click:function(){g()}}],layers:[{name:`brand`,html:`<span class="watch-brand-mark"><img src="${k}" alt="" draggable="false" /><span>Aniraku</span></span>`}],settings:[{name:`playSpeed`,width:280,html:`Play Speed`,icon:pr,tooltip:Br(J.current.playbackRate),selector:[.5,.8,1,1.3,1.5,2].map(e=>({default:Number(J.current.playbackRate)===e,html:Br(e),value:e})),onSelect:e=>{let t=B.current?.video;if(t&&Number.isFinite(Number(e.value))){let n=Number(e.value);t.playbackRate=n,J.current={...J.current,playbackRate:n},tr(J.current),F(`Speed ${e.value}x`,{type:`success`})}return Br(e.value)}},{name:`aspectRatio`,width:280,html:`Aspect Ratio`,icon:mr,tooltip:`Default`,selector:[{default:!0,html:`Default`,value:`default`},{html:`4:3`,value:`4:3`},{html:`16:9`,value:`16:9`}],onSelect:e=>{let t=B.current;if(t)try{t.aspectRatio=e.value}catch{}return e.html}},...h?[h]:[],Dr(()=>q.current,tn),{name:`quality`,width:280,html:`Quality`,icon:gr,tooltip:`Auto`,selector:[{default:!0,html:Rr(Lr(`auto`)),value:`auto`}],onSelect:e=>{if(String(e.value)!==`auto`)return e.html;K.current=null,J.current={...J.current,qualityMode:`auto`,qualityTarget:null},tr(J.current);let t=V.current;return t&&(t.autoLevelCapping=-1,t.startLevel=-1,t.loadLevel=-1,t.currentLevel=-1,t.nextLevel=-1),`Auto`}}],customType:{m3u8:async(e,t,i)=>{let a=o(t),s=Array.from(new Set([a,t]).values()).filter(Boolean),c=0,l=async()=>{try{let t=await fetch(s[c],{cache:`no-store`});if(!t.ok)return;let n=(await t.text()).split(/\r?\n/),r=[];for(let e=0;e<n.length;e+=1){let t=n[e];if(!t.startsWith(`#EXT-X-STREAM-INF:`))continue;let i=n.slice(e+1).find(e=>e&&!e.startsWith(`#`)),a=Number(t.match(/RESOLUTION=\d+x(\d+)/i)?.[1]||0);i&&a&&(r.some(e=>e.height===a)||r.push({height:a}))}if(r.sort((e,t)=>t.height-e.height),r.length<1||!i?.setting?.update)return;let a=Number(K.current)||null;i.setting.update({name:`quality`,width:280,icon:gr,html:`Quality`,tooltip:Vr(a?{label:`${a}P`}:{label:``}),selector:[{default:!a,html:Rr(Lr(`auto`)),value:`auto`},...r.map(e=>({default:a===e.height,html:Rr(zr(e.height)),value:`target:${e.height}`}))],onSelect:t=>{let n=String(t.value).startsWith(`target:`)?Number(String(t.value).replace(`target:`,``)):null;return K.current=n,J.current={...J.current,qualityMode:`auto`,qualityTarget:n},tr(J.current),n?(lt.current??=Number(e.currentTime)||null,Ot(!0),`${n}P`):`Auto`}})}catch{}},u=()=>{e.preload=`auto`,e.src=s[c];let t=e.play();t&&typeof t.catch==`function`&&t.catch(()=>{}),l()},d=async()=>{if(e.onerror=null,r||H.current!==n)return;let o;try{let e=await(it.current||Se(()=>import(`./hls-CCsf8DEd.js`),[]));o=e?.default||e}catch{F(`HLS engine failed to load — try another server.`,{duration:6e3});return}if(!o.isSupported()){try{e.preload=`auto`,e.src=a;let t=e.play();t&&typeof t.catch==`function`&&t.catch(()=>{})}catch{}return}if(V.current){try{V.current.destroy()}catch{}V.current=null}let l=Yt({},{kiwi:Kt(t)}),u={enableWorker:!1,fLoader:mn(o),renderTextTracksNatively:!1,capLevelToPlayerSize:!1,minAutoBitrate:0,maxBufferLength:30,maxMaxBufferLength:60,backBufferLength:90,...l,startFragPrefetch:!0,lowLatencyMode:!1,appendInSequenceGaps:!0,forceKeyFrameOnDiscontinuity:!0,...Qt(),defaultAudioCodec:`mp4a.40.2`,fetchSetup:(e,t={})=>{let n={...t,cache:Xt(e)};return new Request(e.url,n)}},d=new o(u),f=0,p=!1,m=0,h=0,g=null,_=null;e.addEventListener(`playing`,()=>{p=!0,m=0},{once:!0});let v=()=>{r||H.current!==n||on()};d.on(o.Events.ERROR,(i,a)=>{if(!(r||H.current!==n)){if(!a?.fatal){if(a?.type!==o.ErrorTypes.NETWORK_ERROR)return;let e=Date.now();if(m=e-h<=15e3?m+1:1,h=e,m<4)return}if(a.details===o.ErrorDetails.MANIFEST_PARSING_ERROR){try{d.destroy()}catch{}V.current=null;try{e.preload=`auto`,e.src=t,e.load()}catch{}}else if(a.type===o.ErrorTypes.MEDIA_ERROR){if(f<1){f+=1;try{d.recoverMediaError(),g!==null&&g>=0&&(d.autoLevelCapping=-1,d.startLevel=g,d.loadLevel=g,d.currentLevel=g,d.nextLevel=g)}catch{v()}return}v()}else if(a.type===o.ErrorTypes.NETWORK_ERROR){if(!p&&c+1<s.length){c+=1;try{f=0,d.loadSource(s[c]);return}catch{}}v()}else v()}});let y=null,b=()=>{let e=(d.levels||[]).map((e,t)=>({index:t,height:Number(e?.height||0),bitrate:Number(e?.bitrate||e?.averageBitrate||e?.bandwidth||0)})).filter(e=>e.height>0||e.bitrate>0).map(e=>({...e,label:Ur(e)})).filter((e,t,n)=>n.findIndex(t=>t.label===e.label)===t).sort((e,t)=>t.height-e.height||t.bitrate-e.bitrate);if(e.length===0||!i?.setting?.update){if(e.length!==0||!i?.setting?.update)return;let t=we.current[Ee.current]?.url,n=(we.current??[]).filter(e=>e?.url&&e?.quality),r=[];for(let e of n)r.some(t=>String(t.quality).toLowerCase()===String(e.quality).toLowerCase())||r.push(e);if(r.length===0)return;let a=Lr(`auto`);i.setting.update({name:`quality`,width:280,icon:gr,html:`Quality`,tooltip:_??`Auto`,selector:[{default:!_,html:Rr(a),value:`auto`},...r.map(e=>({default:e.url===t,html:Rr(Lr(e.quality)),value:`src:${e.url}`}))],onSelect:e=>{if(String(e.value)===`auto`)return _=null,`Auto`;let t=String(e.value).replace(`src:`,``),n=r.find(e=>e.url===t);return n?(ln(n),g=null,_=Vr({label:Lr(n.quality).label}),_):_??`Auto`}}),y=null;return}let t=Lr(`auto`),n=Number(K.current)||null;if(n){let t=Wr(e,n);t?(g=t.index,_=`${t.height}P`,d.autoLevelCapping=-1,d.startLevel=g,d.loadLevel=g,d.currentLevel=g,d.nextLevel=g):(g=null,_=null,d.autoLevelCapping=-1)}else g!=null&&Number(g)>=0?(d.autoLevelCapping=-1,d.currentLevel=g,d.nextLevel=g):(g=null,_=null,d.autoLevelCapping=-1,d.startLevel=0,d.currentLevel=-1,d.nextLevel=-1);let r=()=>g!=null&&Number(g)>=0?`idx:${g}`:`auto`,a=t=>({label:Vr({label:_||(Number(t)===-1?`Auto`:Ur(e.find(e=>Number(e.index)===Number(t))))}),title:`Quality`}),o=(e=d.currentLevel)=>{let t=a(e),n=i.setting.find(`quality`);if(n){n.html=t.title,n.tooltip=t.label;let e=r();if(Array.isArray(n.selector)){n.selector.forEach(t=>{let n=t.value===e;t.default=n;let r=t.$control_item||t.$item;r&&r.classList.toggle(`art-current`,n)});let t=n.selector.find(t=>t.value===e);if(t)try{i.setting.check?.(t)}catch{}}}return t};i.setting.update((n=>{let r=a(n);return{name:`quality`,width:280,icon:gr,html:r.title,tooltip:r.label,selector:[{default:!_&&Number(n)===-1,html:Rr(t),value:`auto`},...e.map(e=>({default:Number(g)===Number(e.index),html:Rr(e.height>0?zr(e.height):{label:e.label,badge:``,rank:0,key:e.label,isAuto:!1}),value:`idx:${e.index}`}))],onSelect:t=>{if(String(t.value)===`auto`)return g=null,_=null,K.current=null,J.current={...J.current,qualityMode:`auto`,qualityTarget:null},tr(J.current),d.autoLevelCapping=-1,d.currentLevel=-1,d.nextLevel=-1,o().label;let n=Number(String(t.value).replace(`idx:`,``)),r=e.find(e=>Number(e.index)===n);return r&&(g=r.index,_=r.height>0?`${r.height}P`:null,K.current=r.height>0?r.height:null,J.current={...J.current,qualityMode:`auto`,qualityTarget:r.height>0?r.height:null},tr(J.current),d.autoLevelCapping=-1,d.startLevel=r.index,d.loadLevel=r.index,d.currentLevel=r.index,d.nextLevel=r.index),o().label}}})(d.currentLevel)),y=()=>o()},x=()=>{try{let t=d.levels?.[d.currentLevel]?.details??d.levels?.[d.loadLevel]?.details;if(!t?.fragments?.length)return;let n=Number(e.currentTime)||0,r=[];for(let e of t.fragments){if(r.length>=8)break;if((Number(e.start)||0)+(Number(e.duration)||0)<=n||!e.url)continue;let t=e.byteRange;r.push({url:e.url,byteRange:t&&Number(t[1])>0?[Number(t[0]),Number(t[1])]:void 0})}let i=t.initSegment;i?.url&&r.unshift({url:i.url}),pn(r)}catch{}};d.on(o.Events.LEVEL_LOADED,()=>{r||H.current!==n||x()}),d.on(o.Events.FRAG_BUFFERED,()=>{r||H.current!==n||x()}),e.addEventListener(`seeked`,x),d.on(o.Events.LEVEL_SWITCHED,()=>{r||H.current!==n||x()}),d.on(o.Events.MANIFEST_PARSED,()=>{if(!(r||H.current!==n)){try{b()}catch(e){console.error(`[aniraku] quality menu setup failed:`,e)}x(),console.debug(`[aniraku] MANIFEST_PARSED — levels:`,(d.levels||[]).map(e=>`${e?.height}p/${Math.round((e?.bitrate||0)/1e3)}k`),`sourceQualityOptions:`,(we.current??[]).filter(e=>e?.quality).length)}}),d.on(o.Events.LEVELS_UPDATED,()=>{if(!(r||H.current!==n))try{b()}catch(e){console.error(`[aniraku] quality menu setup failed:`,e)}}),setTimeout(()=>{if(!(r||H.current!==n)&&(d.levels||[]).length>0)try{b()}catch{}},2500),d.on(o.Events.LEVEL_SWITCHED,()=>{r||H.current!==n||y?.()});let S=e.play();S&&typeof S.catch==`function`&&S.catch(()=>{}),dn();try{d.loadSource(s[c]),d.attachMedia(e),V.current=d}catch{v()}};if(!Dt&&Kt(t)&&e.canPlayType(`application/vnd.apple.mpegurl`)){e.onerror=()=>{if(!(r||H.current!==n)){if(c+1<s.length){c+=1;try{u()}catch{e.onerror=null,d()}}else d()}};try{u()}catch{e.onerror=null,await d()}}else await d()}}};d&&f&&(_.subtitle={url:o(d.url),type:await f,name:d.label,encoding:`utf-8`,style:lr(q.current)});let v;try{v=(await Se(()=>import(`./artplayer-CqAqVOMG.js`),[])).default}catch{F(`Player failed to load — check your connection.`,{duration:6e3});return}if(r||H.current!==n)return;nn(),v.FAST_FORWARD_VALUE=2;let y=new v(_),b=!1,S=()=>{r||H.current!==n||b||(b=!0,Wt.current?.())},w=y.video;a=w;let T=()=>{if(w&&!b){if(typeof w.requestVideoFrameCallback==`function`){if(i!=null)return;i=w.requestVideoFrameCallback(()=>{S()}),w.readyState>=2&&S()}else y.on(`video:loadeddata`,S),y.on(`video:canplay`,S),w.readyState>=2&&S()}};T(),w&&w.readyState>=2&&T();let E=()=>{let e=y.template?.$player,t=y.muted?0:y.volume,n=Math.min(1,Math.max(0,Number(t)||0)),r=e?.querySelector(`.art-volume-loaded`);r&&(r.style.width=`${n*100}%`);let i=e?.querySelector(`.art-volume-indicator`);i&&(i.style.left=`${n*100}%`)};y.on(`video:volumechange`,E),E();let D=J.current;y.volume=D.volume,y.muted=D.muted,y.video&&(y.video.playbackRate=D.playbackRate);let ee=()=>{J.current={...J.current,volume:Number.isFinite(Number(y.volume))?Number(y.volume):J.current.volume,muted:!!y.muted,playbackRate:Number.isFinite(Number(y.video?.playbackRate))?Number(y.video.playbackRate):J.current.playbackRate},tr(J.current)};if(y.video?.addEventListener(`volumechange`,ee),y.video?.addEventListener(`ratechange`,ee),Ge){let e=t=>{let n=y.video;if(!n)return;t&&(n.muted=!0,y.muted=!0);let r=n.play();r&&typeof r.catch==`function`&&r.catch(()=>{t||e(!0)})};y.video&&y.video.readyState>=1?e(!1):y.video?.addEventListener(`canplay`,()=>e(!1),{once:!0})}if(lt.current!=null&&lt.current>0){let e=lt.current;lt.current=null;let t=()=>{if(!(r||H.current!==n))try{y.video.currentTime=e,ft.current=!0}catch{}};y.video&&y.video.readyState>=1?t():y.video?.addEventListener(`loadedmetadata`,t,{once:!0})}let te=y.video?.closest(`.art-video-player`)?.querySelector(`.art-control-progress-inner`)??null;at.current=yr(y.video,te);let ne=y.video?.closest(`.art-video-player`)??null;ot.current=Sr({video:y.video,control:ne?.querySelector(`.art-control-progress`)??null,root:ne,src:ue,isHls:fe===`hls`,hlsLoader:it.current,buildUrl:o}),st.current=Ut(y.video,te,()=>wt.current),ct.current=xr(y.video,te,()=>wt.current),y.off(`video:error`),y.on(`video:error`,()=>{let e=y.video,t=String(e?.error?.message||``);if(e&&!e.muted&&/AUDIO_RENDERER|audio render/i.test(t)){y.muted=!0;try{V.current?.recoverMediaError()}catch{}let t=e.play();t&&typeof t.catch==`function`&&t.catch(()=>{}),F(`This device has no audio output — playing muted.`,{type:`warning`,duration:6e3})}else V.current||on()});let O=y;if(O._anirakuSubtitles=s,O._anirakuSwitchSubtitle=p,O._anirakuActiveSubtitleUrl=l?.url||null,O._anirakuSubtitleEnabled=!!l&&!u,!l||u){let e=y.template.$subtitle;e&&(e.style.display=`none`,e.innerHTML=``);let t=y.subtitle.textTrack;if(t)try{t.mode=`disabled`}catch{}}y.on(`subtitleLoad`,()=>{let e=O._anirakuSubtitleEnabled===!0;try{let t=y.subtitle.textTrack;t&&(t.mode=e?`showing`:`disabled`)}catch{}e&&ur(y,q.current)}),y.on(`subtitleAfterUpdate`,()=>{if(O._anirakuSubtitleEnabled!==!0){let e=y.template.$subtitle;e&&(e.style.display=`none`,e.innerHTML=``)}else ur(y,q.current)}),y.on(`video:ended`,()=>{Wn(y.video?.duration),Jt.current()});let re=0;y.on(`fullscreen`,e=>{e?(re=window.scrollY,document.documentElement.classList.add(`body-hidden`)):(document.documentElement.classList.remove(`body-hidden`),window.scrollTo({top:re,left:0,behavior:`auto`}))});let A=!1,j=()=>{At(!0),A||(A=!0,Gt.current?.())};y.on(`video:play`,j),y.on(`video:playing`,j),y.on(`mousemove`,j),y.on(`setting`,e=>{e&&j()});let M=0,ie=0;y.on(`video:timeupdate`,()=>{let e=Date.now(),t=Number(y.video?.currentTime)||0;if(t>0&&!qt.current&&(qt.current=!0,Ht.current?.()),jt.current&&!y.video?.seeking){let e=wt.current;for(let n of[`intro`,`outro`]){let r=e[n];if(r){if(t<r.start-3&&(Y.current[n]=!1,Pt.current[n])){let e={...Pt.current,[n]:!1};Pt.current=e,Nt(e)}if(!Y.current[n]&&!Pt.current[n]&&t>=r.start-.25&&t<r.end-.5){if(vn(y.video,r))Y.current[n]=!0;else{let e={...Pt.current,[n]:!0};Pt.current=e,Nt(e),F(n===`intro`?`Automatic intro skip failed — use Skip Intro`:`Automatic outro skip failed — use Skip Outro`,{type:`warning`})}break}}}}if(e-ie>500&&(ie=e,R(t)),e-M<1e4||(M=e,Fn()))return;let n=Math.floor(Number(y.video?.currentTime)||0),r=Math.floor(Number(y.video?.duration)||0),i=JSON.parse(localStorage.getItem(`all_episode_times`)||`{}`);i[Ue]={currentTime:n,playbackPercentage:n/(r||1)*100,timestamp:e},localStorage.setItem(`all_episode_times`,JSON.stringify(i)),r>0&&n>=r*((N.syncThreshold||80)/100)&&le(`watching`,n,r)}),B.current=y,pt.current=ut.current;let ae=e=>{let t=B.current;if(!t)return;let n=e.target,r=n?.tagName;if(r===`INPUT`||r===`TEXTAREA`||r===`SELECT`||r===`BUTTON`||r===`A`||n?.isContentEditable||n?.closest?.(`[contenteditable=""], [contenteditable="true"], [role="textbox"], [role="combobox"], [role="searchbox"]`)||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;let i=e.code,a=t.video;if(a){if(i===`Space`||i===`KeyK`)e.preventDefault(),t.toggle();else if(i===`ArrowLeft`||i===`KeyJ`||i===`Home`){e.preventDefault();let n=Nr(t,-15);n!==null&&F(`−${Mr}s · ${Tn(n)}`)}else if(i===`ArrowRight`||i===`KeyL`||i===`End`){e.preventDefault();let n=Nr(t,Mr);n!==null&&F(`+${Mr}s · ${Tn(n)}`)}else if(i===`ArrowUp`){e.preventDefault();let n=Math.min(1,t.volume+.05);t.volume=n,F(`Volume ${Math.round(n*100)}%`)}else if(i===`ArrowDown`){e.preventDefault();let n=Math.max(0,t.volume-.05);t.volume=n,F(`Volume ${Math.round(n*100)}%`)}else if(i===`KeyF`)e.preventDefault(),e.stopImmediatePropagation(),t.fullscreen=!t.fullscreen;else if(i===`KeyP`){e.preventDefault();try{t.pip=!t.pip}catch{}}else if(i===`KeyM`)e.preventDefault(),t.muted=!t.muted,F(t.muted?`Muted`:`Volume ${Math.round(t.volume*100)}%`);else if(i===`KeyC`){e.preventDefault();let n=t,r=n._anirakuSubtitles||[];if(r.length>0&&typeof n._anirakuSwitchSubtitle==`function`){let e=t.subtitle,i=n._anirakuSubtitleEnabled===!0&&(n._anirakuActiveSubtitleUrl||e?.option?.url||e?.url)||null,a=(r.findIndex(e=>e.url===i)+1)%(r.length+1);n._anirakuSwitchSubtitle(a>=r.length?null:r[a])}else F(`No subtitles available`)}else if(i===`KeyN`)e.preventDefault(),C&&Vt.current();else if(i===`KeyB`)e.preventDefault(),x&&Bt.current();else if(i===`KeyD`||i===`KeyS`){e.preventDefault();let{serversSub:t,serversDub:n,selectedServer:r,onSelectServer:a}=$t.current;if(!a)return;let o=[...t.filter(e=>e?.name).map(e=>({key:`sub:${e.name}`,lang:`sub`,label:String(e.name)})),...n.filter(e=>e?.name).map(e=>({key:`dub:${e.name}`,lang:`dub`,label:String(e.name)}))];if(o.length<2)return;let s=o.findIndex(e=>e.key===r);if(i===`KeyD`){let e=o[(s+1)%o.length];e&&(a(e.key,e.lang),F(`${e.lang.toUpperCase()} via ${e.label}`));return}let c=(s+1)%o.length,l=0;for(;o[c]?.key===r&&l<o.length;)c=(c+1)%o.length,l++;let u=o[c];u&&(a(u.key,u.lang),F(`${u.label} (${u.lang.toUpperCase()})`))}else if(i===`Comma`){e.preventDefault();let t=[.5,.75,1,1.25,1.5,1.75,2],n=a.playbackRate,r=t.findIndex(e=>e>=n),i=r>0?t[r-1]:t[0];a.playbackRate=i,F(`Speed ${i}x`)}else if(i===`Period`){e.preventDefault();let t=[.5,.75,1,1.25,1.5,1.75,2],n=a.playbackRate,r=t.findIndex(e=>e>n),i=r>=0?t[r]:t[t.length-1];a.playbackRate=i,F(`Speed ${i}x`)}else if(i===`Escape`){let n=!!(t.fullscreen||document.fullscreenElement),r=t.fullscreenWeb===!0,i=Zt.current===`21/9`;if(!n&&!r&&!i)return;e.preventDefault(),e.stopImmediatePropagation(),document.fullscreenElement?document.exitFullscreen().catch(()=>{}):t.fullscreen&&=!1,t.fullscreenWeb&&=!1,i&&window.dispatchEvent(new CustomEvent(`aniraku:shortcut`,{detail:{action:`theater`}}))}}};Tt.current&&document.removeEventListener(`keydown`,Tt.current,!0),document.addEventListener(`keydown`,ae,!0),Tt.current=ae})(),()=>{r=!0,i!=null&&typeof a?.cancelVideoFrameCallback==`function`&&a.cancelVideoFrameCallback(i),nn()}},[rn,ue,fe,me,_e,Dt,t,e,nn,Et,tn]),(0,U.useEffect)(()=>{let e=Ze.current?.querySelector(`.art-control-nextEpisode`);e&&(e.style.display=C?``:`none`)},[C]);let Gn=gn({segment:z.intro,currentTime:ze,autoSkip:qe,autoSkipFailed:Mt.intro,autoSkipHandled:Y.current.intro}),Kn=gn({segment:z.outro,currentTime:ze,autoSkip:qe,autoSkipFailed:Mt.outro,autoSkipHandled:Y.current.outro}),qn=e=>{En(e)},Jn=(rn?L:I)?(0,G.jsxs)(`div`,{className:`watch-no-source`,role:`status`,"aria-label":`No streaming source available`,style:{position:`absolute`,inset:0,zIndex:8,display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,gap:14,background:`rgba(0,0,0,0.82)`,backdropFilter:`blur(4px)`,textAlign:`center`,padding:24},children:[(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`div`,{style:{fontSize:20,fontWeight:700,color:`#f1f5f9`,marginBottom:6},children:`No streaming source for this anime yet`}),(0,G.jsx)(`div`,{style:{fontSize:13,color:`#94a3b8`},children:rn?`This server returned no playable embed for this episode — retry, or pick another server.`:`No provider returned a playable source for this episode right now — try again in a moment.`})]}),(0,G.jsxs)(`button`,{type:`button`,onClick:wn,style:{...Gr,background:`var(--accent, var(--primary-accent, #ff5c3d))`,color:`#0f172a`},children:[(0,G.jsx)(f,{}),` Retry`]})]}):null,Yn=(0,G.jsxs)(`div`,{className:`player-menu`,children:[(0,G.jsxs)(In,{onClick:On,title:`Self Explanatory`,children:[Ge?(0,G.jsx)(tt,{}):(0,G.jsx)(Nn,{}),` Autoplay`]}),(0,G.jsxs)(In,{onClick:Mn,title:`Auto skip intros/outros.`,"data-autoskip":qe,children:[qe?(0,G.jsx)(tt,{}):(0,G.jsx)(Nn,{}),` Auto Skip`]}),rn&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(In,{className:`epNav`,onClick:p,title:`Previous Episode`,disabled:!x,children:[(0,G.jsx)(An,{}),x?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`span`,{className:`epShort`,children:`EP ${t-1}`}),(0,G.jsx)(`span`,{className:`epLong`,children:`Episode ${t-1}`})]}):`Prev`]}),(0,G.jsxs)(In,{onClick:h,title:`Next Episode`,disabled:!C,children:[(0,G.jsx)(jn,{}),C?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`span`,{className:`epShort`,children:`EP ${t+1}`}),(0,G.jsx)(`span`,{className:`epLong`,children:`Episode ${t+1}`})]}):`Next`]})]}),(0,G.jsxs)(In,{onClick:kn,title:`Auto next episode on end.`,children:[Je?(0,G.jsx)(tt,{}):(0,G.jsx)(Nn,{}),` Auto Next`]}),(0,G.jsxs)(In,{onClick:()=>window.dispatchEvent(new CustomEvent(`aniraku:shortcut`,{detail:{action:`lights`}})),title:`Dim background for immersion.`,"aria-pressed":w,children:[w?(0,G.jsx)(tt,{}):(0,G.jsx)(Nn,{}),` `,w?`Lights Off`:`Lights On`]})]});return(0,G.jsx)(`div`,{style:{position:`relative`},className:`player-cc`,children:rn?(0,G.jsxs)(Rn,{children:[(0,G.jsxs)(zn,{$aspect:D,children:[j&&(0,G.jsx)(Bn,{ref:Hn,src:j,allowFullScreen:!0,allow:`accelerometer; gyroscope; magnetometer; autoplay; fullscreen; picture-in-picture; screen-wake-lock`,title:`${We||`Anime`} - Episode ${He}`,sandbox:W(j)||dt(j)?void 0:`allow-forms allow-modals allow-pointer-lock allow-presentation allow-popups allow-same-origin allow-scripts`,referrerPolicy:`no-referrer-when-downgrade`}),Jn]},Q),Yn]}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(Ln,{$aspect:D,children:[(0,G.jsx)(`div`,{className:`watch-art-mount`,ref:Ze,style:{width:`100%`,height:`100%`}}),(i||r)&&!kt&&!v&&(0,G.jsx)(`div`,{className:`watch-art-poster`,onClick:()=>{B.current?.play()},style:{cursor:`pointer`,background:`url(${i||r}) center / cover no-repeat`},"aria-hidden":`true`}),mt!=null&&(0,G.jsxs)(`div`,{className:`watch-resume`,role:`dialog`,"aria-label":`Resume playback`,style:{position:`absolute`,bottom:`calc(46px + env(safe-area-inset-bottom, 0px))`,left:`50%`,transform:`translateX(-50%)`,zIndex:90,display:`flex`,alignItems:`center`,gap:14,padding:`14px 18px`,maxWidth:`92vw`,background:`rgba(6,10,20,0.92)`,color:`#e2e8f0`,border:`1px solid rgba(255,255,255,0.12)`,borderRadius:12,boxShadow:`0 8px 24px rgba(0,0,0,0.5)`,backdropFilter:`blur(10px)`,WebkitBackdropFilter:`blur(10px)`,pointerEvents:`auto`},children:[(0,G.jsxs)(`div`,{style:{fontSize:13},children:[`Resume from`,` `,(0,G.jsx)(`strong`,{style:{color:`#a5b4fc`},children:Tn(mt)}),`?`,(0,G.jsxs)(`div`,{style:{fontSize:11,opacity:.7,marginTop:2},children:[`Auto-resuming in `,gt,`s`]})]}),(0,G.jsx)(`button`,{type:`button`,onClick:()=>xt(ut.current),style:{background:`var(--accent, var(--primary-accent, #ff5c3d))`,color:`#0f172a`,border:`none`,borderRadius:8,padding:`8px 14px`,fontSize:13,fontWeight:600,cursor:`pointer`,minHeight:40},children:`Resume`}),(0,G.jsx)(`button`,{type:`button`,onClick:St,style:{background:`transparent`,color:`#94a3b8`,border:`1px solid rgba(255,255,255,0.18)`,borderRadius:8,padding:`8px 14px`,fontSize:13,cursor:`pointer`,minHeight:40},children:`Start Over`})]}),Lt&&(0,G.jsxs)(`div`,{className:`watch-ended`,role:`dialog`,"aria-label":`Episode finished`,style:{position:`absolute`,inset:0,zIndex:7,display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,gap:18,background:`rgba(0,0,0,0.82)`,backdropFilter:`blur(4px)`,textAlign:`center`,padding:24},children:[(0,G.jsx)(ee,{size:44,color:`#22c55e`,style:{opacity:.9}}),(0,G.jsxs)(`div`,{children:[(0,G.jsxs)(`div`,{style:{fontSize:22,fontWeight:700,color:`#f1f5f9`,marginBottom:6},children:[`Episode `,He,` finished`]}),(0,G.jsx)(`div`,{style:{fontSize:13,color:`#94a3b8`},children:C?`Auto-next is off — press Next to continue watching.`:`You've watched every released episode.`})]}),(0,G.jsxs)(`div`,{style:{display:`flex`,gap:10,flexWrap:`wrap`,justifyContent:`center`},children:[(0,G.jsxs)(`button`,{type:`button`,onClick:Un,style:{...Gr,background:`var(--accent, var(--primary-accent, #ff5c3d))`,color:`#0f172a`},children:[(0,G.jsx)(f,{}),` Replay`]}),C&&(0,G.jsxs)(`button`,{type:`button`,onClick:()=>h(),style:Gr,children:[`Next `,(0,G.jsx)(ge,{})]}),(0,G.jsxs)(`button`,{type:`button`,onClick:()=>Rt(!1),style:Gr,"aria-label":`Close`,children:[(0,G.jsx)(Te,{}),` Continue`]})]})]}),Jn,Gn&&(0,G.jsx)(`div`,{className:`watch-skip-overlay`,"aria-label":`Skip intro`,style:{position:`absolute`,left:`20px`,bottom:`calc(90px + env(safe-area-inset-bottom, 0px))`,zIndex:100,pointerEvents:`none`},children:(0,G.jsx)(`button`,{type:`button`,className:`watch-skip-btn`,onClick:()=>qn(`intro`),children:(0,G.jsx)(`span`,{className:`watch-skip-btn-text`,children:`Skip Intro`})})}),Kn&&(0,G.jsx)(`div`,{className:`watch-skip-overlay`,"aria-label":`Skip outro`,style:{position:`absolute`,right:`20px`,bottom:`calc(90px + env(safe-area-inset-bottom, 0px))`,zIndex:100,pointerEvents:`none`},children:(0,G.jsx)(`button`,{type:`button`,className:`watch-skip-btn`,onClick:()=>qn(`outro`),children:(0,G.jsx)(`span`,{className:`watch-skip-btn-text`,children:`Skip Outro`})})})]}),Yn]})})}var qr={episodes:`Loading episodes…`,sources:`Connecting to a source…`,playback:`Preparing playback…`},Jr=new Set;function Yr(e){e&&Jr.add(e)}var Xr=({poster:e,phase:t=`playback`,title:n,aspectRatio:r})=>{let[i,a]=(0,U.useState)(()=>!!e&&Jr.has(e));(0,U.useEffect)(()=>{a(!!e&&Jr.has(e))},[e]);let o=qr[t],s=n?`${n}: ${o}`:o;return(0,G.jsx)(`div`,{className:`watchPlayerLoading`,role:`status`,"aria-label":s,children:(0,G.jsxs)(`div`,{className:`watchPlayerLoadingStage`,style:r?{aspectRatio:r}:void 0,children:[e?(0,G.jsx)(`img`,{className:`watchPlayerLoadingPoster${i?` is-loaded`:``}`,src:e,alt:``,decoding:`sync`,fetchPriority:`high`,onLoad:()=>{e&&Jr.add(e),a(!0)}}):null,(0,G.jsxs)(`div`,{className:`watchPlayerLoadingStatus`,"aria-hidden":`true`,children:[(0,G.jsx)(`span`,{className:`watchPlayerLoadingSpinner`}),(0,G.jsx)(`span`,{className:`watchPlayerLoadingHint`,children:o})]})]})})},Zr=C.div`
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  width: 100%;
  min-width: 0;

  .Section-Title {
    display: flex;
    gap: 0.4rem;
    align-items: center;
    margin: 0 0 0.85rem;
    padding: 0;
    color: var(--global-text);
    font-size: clamp(1.1rem, 1.8vw, 1.35rem);
    font-weight: 700;
    letter-spacing: -0.03em;
  }
`,Qr=C.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
  gap: 0.75rem;
  padding: 0;
  background-color: transparent;
  border: none;
  border-radius: 0;

  .Section-Title {
    grid-column: 1 / -1;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`,$r=C.div`
  position: relative;
  display: flex;
  align-items: stretch;
  min-height: 5.5rem;
  background-color: var(--global-card-bg);
  border-radius: var(--radius-md);
  align-items: center;
  overflow: hidden;
  gap: 0.6rem;
  cursor: pointer;
  animation: slideUp 0.5s ease-in-out;
  animation-fill-mode: backwards;
  transition:
    background-color 0.2s ease-in-out,
    transform 0.2s ease-in-out;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: var(--global-button-hover-bg);
      transform: translateX(2px);
    }
  }
  &:active {
    transform: translateX(2px);
  }
`,ei=C.img`
  width: 4rem;
  align-self: stretch;
  object-fit: cover;
  border-radius: var(--radius-sm) 0 0 var(--radius-sm);
`,ti=C.div`
  min-width: 0;
  flex: 1;
`,ni=C.p`
  display: -webkit-box;
  margin: 0 0 0.3rem;
  overflow: hidden;
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.3;
  line-clamp: 2;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`,ri=C.p`
  display: -webkit-box;
  margin: 0.15rem 0 0.3rem;
  overflow: hidden;
  color: var(--global-text-muted);
  font-size: 0.7rem;
  line-height: 1.45;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
`,ii=C.p`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  align-items: center;
  margin: 0;
  padding-left: 0.5rem;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--global-text-muted);

  svg {
    color: var(--global-text-muted);
  }
`,ai=C.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
`,oi=e=>(e||``).replace(/<[^>]+>/g,` `).replace(/\s+/g,` `).trim(),si=({animeData:e})=>{let{nsfwEnabled:t}=_e(),n=Me(e.recommendations.filter(e=>[`OVA`,`SPECIAL`,`TV`,`TV_SHORT`,`MOVIE`,`ONA`,`MUSIC`].includes(e.type||``)),t),r=Me(e.relations.filter(e=>[`OVA`,`SPECIAL`,`TV`,`TV_SHORT`,`MOVIE`,`ONA`,`MUSIC`].includes(e.type||``)),t);return(0,G.jsxs)(Zr,{children:[r.length>0&&(0,G.jsx)(Qr,{children:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`p`,{className:`Section-Title`,children:`Related`}),r.slice(0,window.innerWidth>500?5:3).map((e,t)=>(0,G.jsx)(D,{to:A(e),style:{textDecoration:`none`,color:`inherit`},title:`Watch ${_(e.title)}`,"aria-label":`Watch ${_(e.title)}`,children:(0,G.jsxs)($r,{style:{animationDelay:`${t*.1}s`},children:[(0,G.jsx)(ei,{src:e.image,alt:_(e.title),loading:`lazy`,decoding:`async`}),(0,G.jsx)(I,{status:e.status,className:`statusBadge`}),(0,G.jsxs)(ti,{children:[(0,G.jsx)(ni,{children:_(e.title)}),oi(e.description)&&(0,G.jsx)(ri,{children:oi(e.description)}),(0,G.jsxs)(ii,{"aria-label":`Details about ${_(e.title)}`,children:[e.type&&(0,G.jsx)(ai,{children:e.type}),e.episodes&&(0,G.jsxs)(ai,{children:[(0,G.jsx)(Mn,{"aria-hidden":`true`}),`${e.episodes}`]}),e.rating&&(0,G.jsxs)(ai,{children:[(0,G.jsx)(i,{"aria-hidden":`true`}),`${e.rating}`]})]})]})]})},e.id))]})}),n.length>0&&(0,G.jsx)(Qr,{children:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`p`,{className:`Section-Title`,children:`Recommendations`}),n.slice(0,window.innerWidth>500?5:3).map((e,t)=>(0,G.jsx)(D,{to:A(e),style:{textDecoration:`none`,color:`inherit`},title:`Watch ${_(e.title)}`,"aria-label":`Watch ${_(e.title)}`,children:(0,G.jsxs)($r,{style:{animationDelay:`${t*.1}s`},children:[(0,G.jsx)(ei,{src:e.image,alt:_(e.title),loading:`lazy`,decoding:`async`}),(0,G.jsxs)(ti,{children:[(0,G.jsx)(ni,{children:_(e.title)}),oi(e.description)&&(0,G.jsx)(ri,{children:oi(e.description)}),(0,G.jsxs)(ii,{"aria-label":`Details about ${_(e.title)}`,children:[e.type&&(0,G.jsx)(ai,{children:e.type}),e.episodes&&(0,G.jsxs)(ai,{children:[(0,G.jsx)(Mn,{"aria-hidden":`true`}),`${e.episodes}`]}),e.rating&&(0,G.jsxs)(ai,{children:[(0,G.jsx)(i,{"aria-hidden":`true`}),`${e.rating}`]})]})]})]})},e.id))]})})]})},$={modalContent:`_modalContent_1tfyf_1`,title:`_title_1tfyf_17`,formContainer:`_formContainer_1tfyf_25`,section:`_section_1tfyf_26`,label:`_label_1tfyf_36`,providersGrid:`_providersGrid_1tfyf_42`,quickActionsGrid:`_quickActionsGrid_1tfyf_46`,checkboxLabel:`_checkboxLabel_1tfyf_50`,textArea:`_textArea_1tfyf_71`,buttonContainer:`_buttonContainer_1tfyf_93`,button:`_button_1tfyf_93`},ci=`
._modalContent_1tfyf_1{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;gap:.75rem;width:80%;max-width:35rem;max-height:90vh;padding:1rem;text-align:start;background-color:var(--global-card-bg);border:1px solid var(--global-border-color);border-radius:var(--radius-lg);--animation-duration: .32s;--animation-easing: ease-out}
._title_1tfyf_17{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;gap:.5rem;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;margin:0 0 .25rem;font-size:1.15rem;color:var(--global-text)}
._formContainer_1tfyf_25,._section_1tfyf_26{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column}
._formContainer_1tfyf_25{gap:.75rem}
._section_1tfyf_26{gap:.375rem}
._label_1tfyf_36{margin:0;font-size:.9rem;font-weight:700;color:var(--global-text-muted)}
._providersGrid_1tfyf_42{display:grid;grid-template-columns:repeat(auto-fit,minmax(clamp(100px,25vw,120px),1fr))}
._quickActionsGrid_1tfyf_46{display:grid;grid-template-columns:repeat(auto-fit,minmax(clamp(150px,25vw,200px),1fr))}
._checkboxLabel_1tfyf_50{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;gap:.5rem;padding:.5rem;font-size:clamp(.75rem,.8vw + .6rem,.85rem);color:var(--global-text-muted);cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none;border-radius:var(--radius-sm)}
._checkboxLabel_1tfyf_50 input[type=checkbox],._checkboxLabel_1tfyf_50 input[type=radio]{width:clamp(.75rem,.8vw + .6rem,.85rem);height:clamp(.75rem,.8vw + .6rem,.85rem);accent-color:var(--global-text);cursor:pointer}
._checkboxLabel_1tfyf_50:hover{background-color:var(--global-secondary-bg)}
._textArea_1tfyf_71{min-height:5rem;padding:.6rem;font-size:.75rem;line-height:1.25rem;color:var(--global-text);resize:vertical;background-color:var(--global-secondary-bg);border:1px solid var(--global-border-color);border-radius:var(--radius-sm);outline:none;box-shadow:none}
._textArea_1tfyf_71::placeholder{font-size:.75rem;line-height:1.25rem;color:var(--global-text-muted)}
._textArea_1tfyf_71:focus{border-color:var(--primary-accent);box-shadow:0 0 0 4px var(--primary-accent-tr)}
._buttonContainer_1tfyf_93{display:block;width:100%;margin-top:.5rem}
._button_1tfyf_93{display:block;width:100%;padding:.85rem 1rem;font-size:1rem;font-weight:700;color:var(--global-text);text-align:center;cursor:pointer;background-color:var(--global-card-bg);border:1px solid var(--global-border-color);border-radius:var(--radius-sm)}
._button_1tfyf_93:not(:disabled):hover{background-color:var(--global-div)}
._button_1tfyf_93:disabled{color:var(--global-text-muted);cursor:not-allowed;transform:none}
/* iOS Safari auto-zooms the whole page when focusing a text field below
   16px — keep touch devices at the no-zoom floor. */
@media (pointer: coarse){._textArea_1tfyf_71,._textArea_1tfyf_71::placeholder{font-size:16px;line-height:1.4}}
`;if(typeof document<`u`&&!document.getElementById(`live-report-css`)){let e=document.createElement(`style`);e.id=`live-report-css`,e.textContent=ci,document.head.appendChild(e)}var li=[{type:`episodes-wrong`,label:`Missing servers or providers`},{type:`video-broken`,label:`Selected episode won't play`},{type:`download-missing`,label:`Missing download link`},{type:`metadata-wrong`,label:`Wrong show (title, synopsis, etc)`}],ui=6e4,di=C.div`
  position: fixed;
  inset: 0;
  z-index: var(--z-index-max);
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgb(0 0 0 / 62%);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  animation: fadeIn 0.2s ease-in-out;
`,fi=C.p`
  margin: 0;
  font-size: 0.85rem;
  color: ${({$tone:e})=>e===`error`?`#e06c6c`:e===`success`?`#7aa37a`:`var(--global-text-muted)`};
`,pi=`contact@animlive.cc`;function mi(e){let t=[e.refreshEpisodes?`refresh episodes`:null,e.refreshMetadata?`refresh metadata`:null].filter(e=>e!==null).join(`, `),n=[`Issue: ${e.type??`other`}`,`AniList ID: ${e.anilistId??`-`}`,e.episode===void 0?null:`Episode: ${e.episode}`,e.refreshProviders?.length?`Providers: ${e.refreshProviders.join(`, `)}`:null,t?`Requested: ${t}`:null,`Page: ${window.location.href}`,``,`Details:`,e.details??``,``,`--- Add any extra notes above, then press Send. ---`].filter(e=>e!==null),r=`[Aniraku Report] ${e.type??`issue`}${e.episode===void 0?``:` · ep ${e.episode}`}`;window.location.href=`mailto:${pi}?subject=${encodeURIComponent(r)}&body=${encodeURIComponent(n.join(`
`))}`}var hi=({isVisible:e,onClose:t,episode:n,providers:r=[],downloadProviders:i=[],anilistId:a})=>{let[o,s]=(0,U.useState)(null),[c,l]=(0,U.useState)([]),[u,d]=(0,U.useState)(``),[f,p]=(0,U.useState)(null),[m,g]=(0,U.useState)(0),[_,v]=(0,U.useState)(0);(0,U.useEffect)(()=>{if(!m)return;let e=()=>{let e=ui-(Date.now()-m);v(e>0?Math.ceil(e/1e3):0)};e();let t=window.setInterval(e,1e3);return()=>window.clearInterval(t)},[m]);let y=r.length>0,b=i.length>0,x=o===`video-broken`||o===`download-missing`,S=(0,U.useMemo)(()=>{let e=r.map(e=>({key:e,displayName:e}));return o===`download-missing`?e.filter(e=>i.includes(e.key)):e},[r,i,o]),C=li.filter(e=>e.type===`video-broken`?y:e.type!==`download-missing`||y&&b),w=e=>{if(o===e)s(null),l([]);else{if(s(e),e===`download-missing`){let e=i[0];l(e?[e]:[])}else l([]);p(null)}},T=e=>{l(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])};return e?(0,G.jsx)(di,{onClick:()=>{t(),p(null)},children:(0,G.jsxs)(`div`,{className:$.modalContent,onClick:e=>e.stopPropagation(),role:`dialog`,"aria-modal":`true`,children:[(0,G.jsxs)(`h2`,{className:$.title,children:[(0,G.jsx)(h,{"aria-hidden":`true`}),` `,n?`Report - Episode ${n}`:`Report`]}),(0,G.jsxs)(`form`,{className:$.formContainer,onSubmit:async e=>{e.preventDefault();let t=u.trim();if(_>0){p({tone:`error`,text:`Please wait ${_}s before reporting again`});return}if(!o&&!t){p({tone:`error`,text:`Select at least one option or add details.`});return}if(x&&c.length===0){p({tone:`error`,text:`Please select at least one provider for the issue.`});return}if(!a){p({tone:`error`,text:`Missing AniList ID`});return}let r={refreshEpisodes:o===`episodes-wrong`||void 0,refreshMetadata:o===`metadata-wrong`||void 0,refreshProviders:c.length>0?c:void 0,details:t||void 0,episode:n,type:o??void 0,anilistId:String(a)};g(Date.now()),p({tone:`loading`,text:`Opening your email app...`});try{mi(r),p({tone:`success`,text:`Report template ready — review it and press Send.`}),s(null),l([]),d(``)}catch{p({tone:`error`,text:`Couldn't open your email app. Email ${pi} directly.`})}},children:[(0,G.jsxs)(`div`,{className:$.section,children:[(0,G.jsx)(`p`,{className:$.label,children:`What’s the issue?`}),(0,G.jsx)(`div`,{className:$.quickActionsGrid,children:C.map(e=>(0,G.jsxs)(`label`,{className:$.checkboxLabel,children:[(0,G.jsx)(`input`,{type:`checkbox`,checked:o===e.type,onChange:()=>w(e.type)}),e.label]},e.type))})]}),x&&S.length>0&&(0,G.jsxs)(`div`,{className:$.section,children:[(0,G.jsx)(`p`,{className:$.label,children:`Which source(s) are affected?`}),(0,G.jsx)(`div`,{className:$.providersGrid,children:S.map(({key:e,displayName:t})=>(0,G.jsxs)(`label`,{className:$.checkboxLabel,children:[(0,G.jsx)(`input`,{type:`checkbox`,checked:c.includes(e),onChange:()=>T(e)}),t]},e))})]}),(0,G.jsxs)(`div`,{className:$.section,children:[(0,G.jsx)(`p`,{className:$.label,children:`Notes`}),(0,G.jsx)(`textarea`,{className:$.textArea,placeholder:`Brief description - up to 500 characters`,value:u,onChange:e=>d(e.target.value),maxLength:500})]}),f&&(0,G.jsx)(fi,{$tone:f.tone,children:f.text}),(0,G.jsx)(`div`,{className:$.buttonContainer,children:(0,G.jsx)(`button`,{className:$.button,type:`submit`,disabled:!o&&!u.trim()||_>0,children:`Send Report by Email`})})]})]})}):null},gi=C.div`
  position: fixed;
  inset: 0;
  z-index: var(--z-index-modal, 1000);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgb(0 0 0 / 62%);
  backdrop-filter: blur(4px);
`,_i=C.div`
  width: min(24rem, 100%);
  background-color: var(--global-secondary-bg);
  color: var(--global-text);
  border: 1px solid var(--global-border-color);
  border-radius: var(--radius-lg);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.45);
  overflow: hidden;
`,vi=C.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1rem;
  font-weight: 700;
  background-color: var(--global-div-tr);
  border-bottom: 1px solid var(--global-border-color);

  svg {
    color: var(--primary-accent);
  }
  span {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,yi=C.button`
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  color: var(--global-text);
  background: none;
  border: none;
  border-radius: var(--global-border-radius);
  cursor: pointer;
  &:hover {
    background-color: var(--global-button-hover-bg);
  }
`,bi=C.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1rem;
`,xi=C.span`
  font-size: 0.65rem;
  font-weight: 600;
  color: var(--global-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
`,Si=C.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`,Ci=C.button`
  display: inline-flex;
  gap: 0.3rem;
  align-items: center;
  padding: 0.45rem 0.65rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({$active:e})=>e?`var(--primary-accent)`:`var(--global-text)`};
  background-color: ${({$active:e})=>e?`var(--primary-accent-tr)`:`var(--global-primary-bg)`};
  border: 1px solid
    ${({$active:e})=>e?`var(--primary-accent)`:`var(--global-border-color)`};
  border-radius: 999px;
  cursor: pointer;
  &:hover {
    border-color: var(--primary-accent);
  }
`,wi=C.p`
  margin: 0;
  font-size: 0.76rem;
  line-height: 1.45;
  color: var(--global-text-muted);
`,Ti=C.div`
  display: flex;
  gap: 0.5rem;
  padding: 0 1rem 1rem;
`,Ei=C.button`
  display: inline-flex;
  flex: 1;
  gap: 0.45rem;
  align-items: center;
  justify-content: center;
  padding: 0.6rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--global-btn-text, #fff);
  background-color: var(--primary-accent);
  border: 1px solid var(--primary-accent);
  border-radius: var(--global-border-radius);
  cursor: pointer;
  &:hover {
    filter: brightness(1.08);
  }
`,Di=({isVisible:e,onClose:t,anilistId:n,episodeNumber:r,titleSlug:i,seriesTitle:a,currentLang:o,preferredSource:s,headers:c,subtitles:l,qualitySources:u})=>{let[d,f]=(0,U.useState)(o),[m,h]=(0,U.useState)(null),[g,_]=(0,U.useState)(null),[v,b]=(0,U.useState)([]);(0,U.useEffect)(()=>{e&&(f(o),h(null),_(null))},[e,o]);let x=s[d],S=u[d].length;if((0,U.useEffect)(()=>{if(b([]),h(null),_(null),!e||!x||S>0)return;let t=!0;return ue($e(x)).then(e=>{t&&b(e)}),()=>{t=!1}},[e,d,x,S]),!e)return null;let C=Math.max(1,Math.floor(Number(r)||1));return(0,G.jsx)(gi,{onClick:t,role:`presentation`,children:(0,G.jsxs)(_i,{role:`dialog`,"aria-modal":`true`,"aria-label":`Download episode`,onClick:e=>e.stopPropagation(),children:[(0,G.jsxs)(vi,{children:[(0,G.jsx)(y,{"aria-hidden":`true`}),(0,G.jsxs)(`span`,{children:[`Download Episode `,C]}),(0,G.jsx)(yi,{onClick:t,"aria-label":`Close`,children:(0,G.jsx)(De,{})})]}),(0,G.jsxs)(bi,{children:[(0,G.jsxs)(`div`,{children:[(0,G.jsx)(xi,{children:`Audio`}),(0,G.jsxs)(Si,{children:[(0,G.jsxs)(Ci,{$active:d===`sub`,onClick:()=>f(`sub`),"aria-pressed":d===`sub`,children:[(0,G.jsx)(be,{"aria-hidden":`true`}),` Sub`]}),(0,G.jsxs)(Ci,{$active:d===`dub`,onClick:()=>f(`dub`),"aria-pressed":d===`dub`,children:[(0,G.jsx)(O,{"aria-hidden":`true`}),` Dub`]})]})]}),(0,G.jsxs)(`div`,{children:[(0,G.jsx)(xi,{children:`Quality`}),(0,G.jsxs)(Si,{children:[!!s[d]&&(0,G.jsx)(Ci,{$active:!m&&!g,onClick:()=>{h(null),_(null)},title:`The server you're watching right now`,"aria-pressed":!m&&!g,children:`Current`}),u[d].map(e=>(0,G.jsx)(Ci,{$active:m===e.url,onClick:()=>{h(e.url),_(null)},"aria-pressed":m===e.url,children:e.label},e.url)),v.map(e=>(0,G.jsxs)(Ci,{$active:g===e.height,onClick:()=>{_(e.height),h(null)},"aria-pressed":g===e.height,children:[e.height,`P`]},e.height))]})]}),(0,G.jsxs)(wi,{children:[`Saves`,` `,(0,G.jsx)(`strong`,{children:`aniraku-${i||`anime`}-episode-${C}${d===`dub`?`-dub`:``}.mkv`}),` `,`— external subtitles are muxed in; the finished file appears in Chrome downloads.`]})]}),(0,G.jsx)(Ti,{children:(0,G.jsxs)(Ei,{onClick:()=>{n&&(Oe({anilistId:n,episode:C,lang:d,titleSlug:i||`anime`,label:`EP ${C}${a?` · ${a}`:``}${d===`dub`?` (dub)`:``}`,preferredSourceUrl:m??s[d]??null,headers:c[d],subtitles:l[d],qualityHeight:g,apiBase:H||p}),t())},children:[(0,G.jsx)(y,{"aria-hidden":`true`}),` Download`]})})]})})},Oi=C.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  width: 100%;
  @media (max-width: 1000px) {
    flex-direction: column;
  }
`,ki=C.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
  padding: 0.75rem;
  color: var(--global-text);
  background-color: var(--global-div-tr);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);
  --animation-duration: 0.4s;
  --animation-easing: ease-in-out;
`,Ai=C.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: flex-start;
  justify-content: space-between;
  margin: 0;
  font-size: 1.15rem;
  @media (max-width: 500px) {
    flex-direction: column;
    align-items: stretch;
    gap: 0.5rem;
  }
`,ji=C.div`
  display: inline;
  flex: 1;
  margin: auto 0;
  .ep-number {
    font-weight: 700;
  }
`,Mi=C.div`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  flex-wrap: wrap;
  @media (max-width: 500px) {
    flex-direction: column;
    flex-wrap: nowrap;
    align-items: stretch;
  }
`,Ni=C.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
  align-self: flex-start;
  @media (max-width: 500px) {
    align-self: stretch;
  }
`,Pi=C(Ni)`
  margin-left: auto;
  justify-content: flex-end;
  @media (max-width: 500px) {
    margin-left: 0;
    align-self: stretch;
    width: 100%;
    box-sizing: border-box;
    flex-wrap: nowrap;
    gap: 0.5rem;
    > button,
    > a {
      flex: 1 1 0;
      justify-content: center;
      min-width: 0;
      white-space: nowrap;
    }
  }
`,Fi=C.p`
  margin: 0;
  font-size: 0.8rem;
  color: var(--global-text-muted);
`,Ii=C.button`
  display: inline-flex;
  align-items: center;
  flex: 0;
  gap: 0.25rem;
  padding: 0.4rem;
  margin: 0;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--global-text);
  text-decoration: none;
  cursor: pointer;
  background-color: var(--global-primary-bg);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);
  svg {
    flex-shrink: 0;
    font-size: 0.85rem;
  }
  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
  &:hover:not(:disabled):not(.dateButton),
  &:active:not(:disabled):not(.dateButton) {
    color: var(--primary-accent);
    background-color: var(--primary-accent-tr);
    border-color: var(--primary-accent);
  }
  &:active:not(:disabled):not(.dateButton) {
    transform: scale(0.95);
  }
`,Li=C(Ii).attrs({className:`dateButton`})`
  flex: 1 0 max-content;
  max-width: max-content;
  pointer-events: none;
  cursor: default;
`,Ri=C.span`
  display: inline-flex;
  gap: 0.25rem;
  align-items: center;
  padding: 0.4rem;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--global-text);
  pointer-events: none;
  cursor: default;
  background-color: var(--global-primary-bg);
  border: 1px solid #b9986d;
  border-radius: var(--global-border-radius);
  svg {
    color: #b9986d;
  }
`,zi=C.span`
  display: inline-flex;
  flex-shrink: 0;
  gap: 0.5rem;
`,Bi=C.span`
  display: inline-flex;
  gap: 0.35rem;
  align-items: center;
  padding: 0.4rem 0.55rem;
  font-size: 0.8rem;
  font-weight: 500;
  color: ${({$unavailable:e})=>e?`var(--global-text-muted)`:`var(--global-text)`};
  opacity: ${({$unavailable:e})=>e?.6:1};
  background-color: var(--global-primary-bg);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);
  svg {
    flex-shrink: 0;
    font-size: 0.9rem;
  }
`,Vi=C.div`
  display: inline-grid;
  grid-template-columns: auto auto auto;
  grid-template-rows: auto auto;
  row-gap: 0.25rem;
  margin: 0 auto;
  @media (max-width: 500px) {
    width: 100%;
    box-sizing: border-box;
    margin: 0;
    /* AUDIO column hugs "Sub/Dub"; the SERVER column takes everything else
       so long provider names (FlixCloud, etc.) get room instead of being
       truncated to nothing in an even split. */
    grid-template-columns: minmax(4.5rem, auto) auto minmax(0, 1fr);
  }
`,Hi=C.div`
  display: contents;
  > :nth-child(1) {
    grid-area: 1 / 1;
    justify-self: start;
  }
  > :nth-child(2) {
    grid-area: 1 / 3;
    justify-self: start;
  }
`,Ui=C.span`
  display: inline-flex;
  gap: 0.3rem;
  align-items: center;
  font-size: 0.65rem;
  font-weight: 600;
  color: var(--global-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
`,Wi=C.span`
  display: inline-flex;
  align-items: center;
  font-size: 0.85rem;
`,Gi=C.div`
  position: relative;
  display: grid;
  grid-area: 2 / 1 / 3 / 4;
  grid-template-columns: subgrid;
  align-items: center;
  background-color: var(--global-primary-bg);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);
  --z-index-dropdown: 500;
`,Ki=C.span`
  width: 1px;
  height: 1.5rem;
  background-color: var(--global-border-color);
`,qi=C.p`
  margin: 0;
  overflow: hidden;
  font-size: 0.8rem;
  line-height: 1rem;
  color: var(--global-text-muted);
`,Ji=C.hr`
  width: 100%;
  margin: 0.5rem 0 0;
  color: var(--global-border-color);
  border: none;
  border-top: 1px solid var(--global-border-color);
`,Yi=C.div`
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  flex-grow: 0;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  font-size: 0.9rem;
`,Xi=C.div`
  display: inline-flex;
  align-items: center;
  height: 100%;
  @media (max-width: 500px) {
    justify-content: flex-start;
    min-width: 0;
    width: 100%;
  }
`,Zi=C.button`
  position: relative;
  display: inline-flex;
  gap: 0.25rem;
  align-items: center;
  height: 100%;
  min-height: 2.4rem;
  padding: 0.6rem 0.6rem 0.6rem 0.1rem;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--global-text);
  cursor: pointer;
  background: none;
  border: none;
  outline: none;
  @media (max-width: 500px) {
    width: 100%;
    min-width: 0;
    /* 44px tap target (mobile pass) */
    min-height: 2.75rem;
    padding: 0.65rem 0.5rem;
  }
`,Qi=C.span`
  display: inline-flex;
  align-items: center;
  margin-left: 0.5rem;
  font-size: 1.15rem;
  @media (max-width: 500px) {
    margin-left: 0;
  }
`,$i=C.span`
  display: inline-block;
  max-width: 9rem;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
  @media (max-width: 500px) {
    flex: 1 1 auto;
    min-width: 0;
    max-width: none;
    text-align: left;
  }
`,ea=C.span`
  display: inline-flex;
  font-size: 0.7rem;
  opacity: 0.65;
`,ta=C.div`
  position: absolute;
  top: calc(100% + 0.375rem);
  right: 0;
  left: 0;
  z-index: var(--z-index-dropdown);
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 0.25rem;
  max-height: min(60vh, 320px);
  overflow-y: auto;
  overscroll-behavior: contain;
  pointer-events: ${({$open:e})=>e?`auto`:`none`};
  background-color: var(--global-primary-bg);
  border: 1px solid var(--global-border-color);
  border-radius: 0.65rem;
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.2),
    0 10px 25px -5px rgba(0, 0, 0, 0.35);
  opacity: ${({$open:e})=>+!!e};
  transform: ${({$open:e})=>e?`translateY(0) scale(1)`:`translateY(-4px) scale(0.96)`};
  transform-origin: ${({$align:e})=>e===`left`?`top left`:`top right`};
  transition: ${({$open:e})=>e?`opacity .16s var(--ease-out), transform .16s var(--ease-out)`:`opacity .12s var(--ease-out), transform .12s var(--ease-out)`};
`,na=C.button`
  position: relative;
  display: flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 2.5rem;
  padding: 0.5rem 0.6rem;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--global-text);
  text-align: left;
  cursor: pointer;
  background: none;
  border: none;
  border-radius: 0.4rem;
  &:hover,
  &:focus-visible {
    color: var(--primary-accent);
    background-color: var(--primary-accent-tr);
    outline: none;
  }
  &[data-active='true'] {
    color: var(--primary-accent);
  }
`,ra=C.span`
  display: inline-flex;
  flex: 1 1 auto;
  gap: 0.4rem;
  align-items: center;
  min-width: 0;
`,ia=C.span`
  display: inline-flex;
  align-items: center;
  font-size: 1rem;
  color: var(--global-text-muted);
  button[data-active='true'] & {
    color: var(--primary-accent);
  }
`,aa=C.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,oa=C.span`
  display: inline-flex;
  gap: 0.25rem;
  align-items: center;
`,sa=C.span`
  padding: 0.1rem 0.35rem;
  font-size: 0.65rem;
  font-weight: 600;
  line-height: 1;
  text-transform: uppercase;
  border: 1px solid var(--global-border-color);
  border-radius: 999px;
  ${({$variant:e})=>e===`hsub`?`color:#b38476;background-color:#b3847614;border-color:#b3847640;`:e===`ssub`?`color:#8aa8c0;background-color:#8aa8c014;border-color:#8aa8c040;`:e===`dl`?`color:#7aa37a;background-color:#7aa37a14;border-color:#7aa37a40;`:`color:var(--global-text-muted);background-color:var(--global-div);`}
`,ca=C.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 0.9rem;
  height: 0.9rem;
  font-size: 0.7rem;
  color: var(--primary-accent);
`,la=C.span`
  align-self: center;
  padding: 0.1rem 0.35rem;
  font-size: 0.65rem;
  font-weight: 700;
  line-height: 1.4;
  text-transform: uppercase;
  color: var(--primary-accent);
  border: 1px solid var(--primary-accent);
  border-radius: 999px;
  white-space: nowrap;
`,ua=e=>(e?.sources??[]).some(e=>e?.type===`embed`),da=({value:e,options:t,onChange:n,triggerIcon:r,triggerWidth:i,menuAlign:a=`right`,ariaLabel:o})=>{let[s,c]=(0,U.useState)(!1),u=(0,U.useRef)(null),d=t.find(t=>t.value===e),f=r??d?.icon;return(0,U.useEffect)(()=>{c(!1)},[e]),(0,U.useEffect)(()=>{if(!s)return;let e=e=>{u.current&&!u.current.contains(e.target)&&c(!1)},t=e=>{e.key===`Escape`&&c(!1)};return document.addEventListener(`pointerdown`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`pointerdown`,e),document.removeEventListener(`keydown`,t)}},[s]),(0,G.jsxs)(Xi,{ref:u,children:[(0,G.jsxs)(Zi,{type:`button`,onClick:()=>c(e=>!e),"aria-haspopup":`listbox`,"aria-expanded":s,"aria-label":o,children:[f&&(0,G.jsx)(Qi,{children:f}),(0,G.jsx)($i,{style:i?{width:i}:void 0,children:d?.label??e.split(`:`)[0]}),(0,G.jsx)(ea,{children:(0,G.jsx)(l,{})})]}),(0,G.jsx)(ta,{$open:s,$align:a,role:`listbox`,"aria-label":o,children:t.map(t=>(0,G.jsxs)(na,{type:`button`,role:`option`,"aria-selected":t.value===e,"data-active":t.value===e?`true`:void 0,disabled:t.disabled,onClick:()=>{n(t.value),c(!1)},children:[(0,G.jsxs)(ra,{children:[t.icon&&(0,G.jsx)(ia,{children:t.icon}),(0,G.jsx)(aa,{children:t.label})]}),t.tags&&(0,G.jsx)(oa,{children:t.tags}),t.value===e&&(0,G.jsx)(ca,{children:(0,G.jsx)(Fe,{})})]},t.value))})]})},fa=({language:e,episodeId:t,episodeTitle:n,episodeAirDate:r,episodeDescription:i,airingTime:a,nextEpisodenumber:o,seriesTitle:s,serversSub:c=[],serversDub:l=[],selectedServer:u=``,onSelectServer:d,totalEpisodes:f=0,subEpisodeCount:p,dubEpisodeCount:m,episodeFiller:_=!1,anilistId:v,titleSlug:b,serversReady:x=!0,activeServerKey:S=null,autoPlaying:C=!1})=>{let[w,T]=(0,U.useState)(`idle`),[E,D]=(0,U.useState)(!1),[ee,te]=(0,U.useState)(!1),ne=c.filter(e=>!ua(e)),k=l.filter(e=>!ua(e)),re=c.filter(e=>ua(e)),A=l.filter(e=>ua(e)),j=c.length>0,M={sub:j,dub:l.length>0},ie=p??(j?f:0),ae=m??0,se=(e,t)=>`${e}:${t}`,N=e===`dub`?`dub`:`sub`,ce=N===`dub`?[...k,...A]:[...ne,...re],le=e=>{let t=[];ua(e)&&t.push((0,G.jsx)(sa,{children:`embed`},`embed`)),(e?.downloads??[]).length>0&&t.push((0,G.jsx)(sa,{$variant:`dl`,children:`dl`},`dl`));let n=(e?.sources??[]).map(e=>typeof e?.quality==`string`?e.quality:``).find(e=>/^\d{3,4}p?$/i.test(e));return n&&t.push((0,G.jsx)(sa,{$variant:`ssub`,children:n.toLowerCase()},`q`)),(e?.sources??[]).some(e=>(e?.subtitles??[]).length>0)?t.push((0,G.jsx)(sa,{$variant:`ssub`,children:`s-sub`},`ssub`)):ua(e)||t.push((0,G.jsx)(sa,{$variant:`hsub`,children:`h-sub`},`hsub`)),t},P=[{value:`sub`,label:`Sub`,icon:(0,G.jsx)(be,{}),disabled:!M.sub},{value:`dub`,label:`Dub`,icon:(0,G.jsx)(O,{}),disabled:!M.dub}],ue=(()=>{if(!x)return P;let e=P.filter(e=>M[e.value]);return e.length>0?e:P})(),de=ce.map(e=>({value:se(N,e.name),label:e.name??`?`,icon:(0,G.jsx)(g,{}),tags:le(e)})),fe=u&&u.startsWith(`${N}:`)?u:se(N,ce[0]?.name??``),pe=S??fe,me=e=>{let t=e===`dub`?l:c,n=t.filter(e=>!ua(e));return t.find(t=>se(e,t?.name)===pe)??n[0]},he=e=>(me(e)?.sources??[]).find(e=>e?.url&&e?.type!==`embed`)?.url??null,ge=e=>{let t=new Map;for(let n of me(e)?.sources??[]){if(!n?.url||n?.type===`embed`)continue;let e=String(n?.quality||``).toLowerCase();/^\d{3,4}p?$/.test(e)&&(t.has(e)||t.set(e,n.url))}return[...t.entries()].map(([e,t])=>({url:t,label:e}))},_e=e=>{let t=new Set,n=[];for(let r of me(e)?.sources??[])for(let e of r?.subtitles??[])e?.url&&!/thumbnail|preview/i.test(e.url)&&(t.has(e.url)||(t.add(e.url),n.push({label:e.label||e.lang||`Subtitles`,language:typeof e.lang==`string`&&e.lang.length<=3?e.lang:void 0,url:e.url})));return n},F=e=>me(e)?.headers??null,ve={sub:he(`sub`),dub:he(`dub`)},ye={sub:ge(`sub`),dub:ge(`dub`)},xe={sub:F(`sub`),dub:F(`dub`)},Se={sub:_e(`sub`),dub:_e(`dub`)},Ce=e=>{let t=e===`dub`?`dub`:`sub`;if(!M[t])return;let n=(t===`dub`?k:ne).find(e=>e?.name);n?.name&&d&&d(se(t,n.name),t)},Te=e=>{if(!e)return;let t=e.indexOf(`:`),n=t>0?e.slice(0,t):N;d?.(e,n)},Ee=async()=>{T(`copying`);try{await navigator.clipboard.writeText(window.location.href),T(`copied`)}catch{T(`error`)}setTimeout(()=>T(`idle`),2e3)},[De,Oe]=(0,U.useState)(()=>{try{let e=localStorage.getItem(`aniraku:settings`);return!!(e&&JSON.parse(e)?.settings?.hideSpoiler)}catch{return!1}});(0,U.useEffect)(()=>{let e=e=>{let t=e.detail;Oe(!!t?.value)};return window.addEventListener(`aniraku:hide-spoiler`,e),()=>window.removeEventListener(`aniraku:hide-spoiler`,e)},[]);let ke=!De&&i?i.replace(/<[^>]+>/g,``):``,Ae=Array.from(new Set([...c,...l].map(e=>e?.provider??e?.name).filter(Boolean))),je=Array.from(new Set([...c,...l].filter(e=>(e?.downloads??[]).length>0).map(e=>e?.provider??e?.name).filter(Boolean)));return(0,G.jsxs)(Oi,{children:[(0,G.jsx)(ki,{children:t?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(Ai,{children:[(0,G.jsxs)(ji,{children:[(0,G.jsx)(`span`,{className:`ep-number`,children:`${t}.\xA0`}),(0,G.jsx)(`span`,{className:`ep-title`,children:De?`Hidden spoiler`:n})]}),(0,G.jsxs)(Vi,{children:[(0,G.jsxs)(Hi,{children:[(0,G.jsxs)(Ui,{children:[(0,G.jsx)(Wi,{children:(0,G.jsx)(we,{"aria-hidden":`true`})}),`AUDIO`]}),(0,G.jsxs)(Ui,{children:[(0,G.jsx)(Wi,{children:(0,G.jsx)(g,{"aria-hidden":`true`})}),ce.length>0?`SERVER (${ce.length})`:`SERVER`]})]}),(0,G.jsxs)(Gi,{children:[(0,G.jsx)(da,{value:N,options:ue,onChange:Ce,ariaLabel:`Language`,menuAlign:`left`}),(0,G.jsx)(Ki,{}),(0,G.jsx)(da,{value:pe,options:de,onChange:Te,ariaLabel:`Server`}),C&&(0,G.jsx)(la,{title:S?`Playing via automatic fallback`:`Playing via automatic fallback (source not listed)`,children:`AUTO`})]})]})]}),(0,G.jsxs)(Mi,{children:[(0,G.jsxs)(Ni,{children:[r&&(0,G.jsx)(Li,{children:r}),(0,G.jsxs)(zi,{children:[(0,G.jsxs)(Bi,{$unavailable:ie<=0,"aria-label":`${ie} subbed episodes`,title:`${ie} episodes with sub`,children:[(0,G.jsx)(be,{"aria-hidden":`true`}),(0,G.jsx)(`span`,{children:ie})]}),(0,G.jsxs)(Bi,{$unavailable:ae<=0,"aria-label":`${ae} dubbed episodes`,title:`${ae} episodes with dub`,children:[(0,G.jsx)(O,{"aria-hidden":`true`}),(0,G.jsx)(`span`,{children:ae})]})]}),_&&(0,G.jsxs)(Ri,{children:[(0,G.jsx)(nt,{"aria-hidden":`true`}),`Filler`]})]}),(0,G.jsxs)(Pi,{children:[(w===`copying`||w===`copied`||w===`error`)&&(0,G.jsx)(Fi,{children:w===`copying`?`Copying link...`:w===`copied`?`Link copied to clipboard!`:`Failed to copy link`}),(0,G.jsxs)(Ii,{type:`button`,onClick:()=>D(!0),disabled:!v,title:`Report`,children:[(0,G.jsx)(h,{"aria-hidden":`true`}),`Report`]}),(0,G.jsxs)(Ii,{type:`button`,onClick:()=>te(!0),disabled:!v||!t,title:`Download this episode`,children:[(0,G.jsx)(y,{"aria-hidden":`true`}),`Download`]}),(0,G.jsxs)(Ii,{type:`button`,onClick:Ee,title:`Share`,children:[(0,G.jsx)(oe,{"aria-hidden":`true`}),`Share`]})]})]}),ke&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(qi,{children:ke}),(0,G.jsx)(Ji,{})]}),a&&(0,G.jsx)(Yi,{children:(0,G.jsxs)(`span`,{children:[(0,G.jsx)(h,{"aria-hidden":`true`}),` `,(0,G.jsx)(`strong`,{children:o?`Episode ${o}`:`Next episode`}),` `,`in `,(0,G.jsx)(`strong`,{children:a})]})})]}):(0,G.jsx)(Fi,{children:`Loading episode information...`})}),(0,G.jsx)(hi,{isVisible:E,onClose:()=>D(!1),episode:t?Number(t):void 0,providers:Ae,downloadProviders:je,anilistId:v}),(0,G.jsx)(Di,{isVisible:ee,onClose:()=>te(!1),anilistId:v,episodeNumber:t?Number(t):void 0,titleSlug:b||`anime`,seriesTitle:s,currentLang:N,preferredSource:ve,headers:xe,subtitles:Se,qualitySources:ye})]})},pa=e(n(),1);function ma(e,t=!1){let[n,r]=(0,U.useState)(()=>typeof window<`u`&&window.matchMedia?window.matchMedia(e).matches:t);return(0,U.useEffect)(()=>{if(typeof window>`u`||!window.matchMedia)return;let t=window.matchMedia(e),n=()=>r(t.matches);return n(),t.addEventListener?(t.addEventListener(`change`,n),()=>t.removeEventListener(`change`,n)):(t.addListener(n),()=>t.removeListener(n))},[e,t]),n}var ha=`anime-community-comment-section`,ga=`anime-community-script`,_a=`https://theanimecommunity.com/embed.js`,va=`https://theanimecommunity.com/api/v1/comments/count`,ya=768,ba=`color-mix(in srgb, var(--primary-accent) 65%, black)`,xa={commentButton:`_commentButton_qywzu_1`,commentButtonCompact:`_commentButtonCompact_qywzu_28`,commentButtonWrapper:`_commentButtonWrapper_qywzu_47`,commentButtonWrapperCompact:`_commentButtonWrapperCompact_qywzu_54`,commentSectionContainer:`_commentSectionContainer_qywzu_61`,titleContainer:`_titleContainer_qywzu_70`,titleWrapper:`_titleWrapper_qywzu_87`,label:`_label_qywzu_92`,framePad:`_framePad_qywzu_97`,frame:`_frame_qywzu_97`,hidden:`_hidden_qywzu_105`},Sa={commentsButton:`_commentsButton_7nuxx_1`,commentsButtonHeader:`_commentsButtonHeader_7nuxx_27`,commentsButtonIcon:`_commentsButtonIcon_7nuxx_32`,commentsButtonTitle:`_commentsButtonTitle_7nuxx_36`,commentsButtonSubtitle:`_commentsButtonSubtitle_7nuxx_40`,sheet:`_sheet_7nuxx_79`,sheetOpen:`_sheetOpen_7nuxx_102`,sheetExpanded:`_sheetExpanded_7nuxx_105`,dragging:`_dragging_7nuxx_117`,sheetHeader:`_sheetHeader_7nuxx_121`,handleBar:`_handleBar_7nuxx_133`,headerRow:`_headerRow_7nuxx_143`,closeBtn:`_closeBtn_7nuxx_150`,scroller:`_scroller_7nuxx_174`},Ca=`
._commentButton_qywzu_1{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;gap:.5rem;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;padding:.75rem 1rem;font-size:.75rem;color:var(--global-text);cursor:pointer;background-color:transparent;border:1px solid var(--global-border-color);border-radius:var(--global-border-radius)}
._commentButton_qywzu_1[data-active=true]{color:var(--primary-accent);background-color:var(--primary-accent-tr);border-color:var(--primary-accent)}
._commentButton_qywzu_1:hover{background-color:var(--global-div)}
._commentButton_qywzu_1[data-active=true]:hover{background-color:var(--primary-accent-tr)}
._commentButton_qywzu_1:active{-webkit-transform:scale(.95);-moz-transform:scale(.95);transform:scale(.95)}
._commentButtonCompact_qywzu_28{-webkit-box-flex:1;-webkit-flex:1 1 0;-moz-box-flex:1;flex:1 1 0;gap:.3rem;padding:.5rem .65rem;font-size:.75rem;background-color:var(--global-div-tr);transition:flex-grow .3s cubic-bezier(.2,.9,.25,1),background-color .2s ease,color .2s ease,border-color .2s ease}
._commentButtonCompact_qywzu_28[data-active=true]{-webkit-box-flex:3;-webkit-flex-grow:3;-moz-box-flex:3;flex-grow:3;background-color:var(--primary-accent-tr)}
._commentButtonCompact_qywzu_28 svg{font-size:.8rem}
._commentButtonWrapper_qywzu_47{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;gap:.5rem;margin-left:auto;overflow:hidden}
._commentButtonWrapperCompact_qywzu_54{-webkit-box-flex:1;-webkit-flex:1 1 0;-moz-box-flex:1;flex:1 1 0;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;gap:.4rem;margin-left:0;overflow:visible}
._commentSectionContainer_qywzu_61{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;overflow:hidden;color:var(--global-text);background-color:var(--global-div);border:1px solid var(--global-border-color);border-radius:var(--global-border-radius)}
._titleContainer_qywzu_70{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;gap:.5rem;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;background-color:var(--global-div-tr);-webkit-box-pack:justify;-webkit-justify-content:space-between;-moz-box-pack:justify;justify-content:space-between;padding:.75rem;font-size:1.25rem;font-weight:700;color:var(--global-text);cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none}
._titleContainer_qywzu_70:hover:not(:has(._commentButtonWrapper_qywzu_47:hover)){background-color:var(--global-div)}
._titleWrapper_qywzu_87{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;gap:.5rem;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center}
._label_qywzu_92{margin:0;font-size:.95rem;color:var(--global-text)}
._framePad_qywzu_97{padding:1.25rem}
._frame_qywzu_97{width:100%;overflow:hidden;border-radius:var(--global-border-radius)}
._hidden_qywzu_105{display:none}
@media(max-width:500px){._framePad_qywzu_97{padding:0 .5rem .5rem}}
._commentsButton_7nuxx_1{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;gap:.3rem;-webkit-box-align:stretch;-webkit-align-items:stretch;-moz-box-align:stretch;align-items:stretch;width:100%;padding:.65rem 1rem;font:inherit;color:var(--global-text);text-align:left;cursor:pointer;background-color:var(--global-div);border:1px solid var(--global-border-color);border-radius:var(--global-border-radius);transition:background-color .15s ease,transform .15s ease,box-shadow .15s ease}
._commentsButton_7nuxx_1:hover,._commentsButton_7nuxx_1:focus-visible{border-color:var(--global-text-muted)}
._commentsButton_7nuxx_1:active{-webkit-transform:scale(.99);-moz-transform:scale(.99);transform:scale(.99)}
._commentsButtonHeader_7nuxx_27{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;gap:.5rem;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center}
._commentsButtonIcon_7nuxx_32{font-size:1.1rem;color:var(--global-text)}
._commentsButtonTitle_7nuxx_36{font-size:1.1rem;font-weight:700}
._commentsButtonSubtitle_7nuxx_40{margin:0;font-size:.8rem;color:var(--global-text-muted)}
._sheet_7nuxx_79{position:fixed;right:.6rem;bottom:0;left:.6rem;z-index:var(--z-index-popup);display:grid;grid-template-rows:auto 1fr;overflow:hidden;color:var(--global-text);background-color:var(--global-div);border:1px solid var(--global-border-color);border-bottom:none;border-radius:var(--global-border-radius) var(--global-border-radius) 0 0;box-shadow:0 -8px 32px #0003;transition:height .22s cubic-bezier(.2,.9,.25,1),border-radius .22s cubic-bezier(.2,.9,.25,1),left .22s cubic-bezier(.2,.9,.25,1),right .22s cubic-bezier(.2,.9,.25,1),transform .22s cubic-bezier(.2,.9,.25,1);-webkit-transform:translateY(100%);-moz-transform:translateY(100%);transform:translateY(100%)}
._sheetOpen_7nuxx_102{-webkit-transform:translateY(0);-moz-transform:translateY(0);transform:translateY(0)}
._sheetExpanded_7nuxx_105{right:0;left:0;border:none;border-radius:0}
@media(max-width:500px){._sheet_7nuxx_79{right:.45rem;left:.45rem}}
._dragging_7nuxx_117{-webkit-transition:none;-moz-transition:none;transition:none}
._sheetHeader_7nuxx_121{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;gap:.5rem;padding:.6rem .75rem .75rem;touch-action:none;cursor:grab;-webkit-user-select:none;-moz-user-select:none;user-select:none}
._sheetHeader_7nuxx_121:active{cursor:grabbing}
._handleBar_7nuxx_133{display:block;width:2.75rem;height:.3rem;margin:0 auto;pointer-events:none;background-color:var(--global-text-muted);border-radius:999px;opacity:.6}
._headerRow_7nuxx_143{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;gap:.5rem;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;width:100%}
._closeBtn_7nuxx_150{display:-webkit-inline-box;display:-webkit-inline-flex;display:-moz-inline-box;display:inline-flex;-webkit-flex-shrink:0;flex-shrink:0;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;width:2.25rem;height:2.25rem;margin-left:auto;font-size:1.1rem;color:var(--global-text-muted);cursor:pointer;background-color:transparent;border:none;border-radius:var(--global-border-radius);transition:color .15s ease,background-color .15s ease}
._closeBtn_7nuxx_150:hover,._closeBtn_7nuxx_150:focus-visible{color:var(--global-text);background-color:var(--global-div-tr)}
._scroller_7nuxx_174{min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
html.overlay-open{overflow:hidden!important}
`;function wa(e){if(!e)return null;let t=Number(e.id);return!Number.isFinite(t)||t<=0?null:String(t)}function Ta(e){return e.overall||e.isMovie||e.isUnreleased?`0`:!Number.isFinite(e.episodeNumber)||e.episodeNumber<0?null:String(e.episodeNumber)}function Ea(e){if(!e||typeof e!=`object`)return null;let t=e;return typeof t.count==`number`&&Number.isFinite(t.count)?t.count:typeof t.data?.count==`number`&&Number.isFinite(t.data.count)?t.data.count:null}function Da(e){let t=document.createElement(`div`);t.style.color=e,t.style.display=`none`,document.documentElement.appendChild(t);let n=getComputedStyle(t).color;return t.remove(),n}var Oa={primaryColor:``,backgroundColor:``,strongTextColor:``,primaryTextColor:``,dropDownTextColor:``,secondaryTextColor:``,iconColor:``,accentColor:``};function ka(){if(typeof document>`u`)return Oa;let e=getComputedStyle(document.documentElement),t=t=>e.getPropertyValue(t).trim(),n=t(`--global-text`);return{primaryColor:Da(ba),backgroundColor:t(`--global-div`),strongTextColor:n,primaryTextColor:n,dropDownTextColor:n,secondaryTextColor:t(`--global-text-muted`),iconColor:t(`--global-text-muted-strong`),accentColor:t(`--global-border-color`)}}function Aa(e,t){return e.primaryColor===t.primaryColor&&e.backgroundColor===t.backgroundColor&&e.strongTextColor===t.strongTextColor&&e.primaryTextColor===t.primaryTextColor&&e.dropDownTextColor===t.dropDownTextColor&&e.secondaryTextColor===t.secondaryTextColor&&e.iconColor===t.iconColor&&e.accentColor===t.accentColor}var ja=null;function Ma(){return typeof document>`u`||window.theAnimeCommunity?.reload?Promise.resolve():ja||(ja=new Promise((e,t)=>{let n=document.getElementById(ga);if(n){n.addEventListener(`load`,()=>e(),{once:!0}),n.addEventListener(`error`,()=>{ja=null,t(Error(`TAC script load failed`))},{once:!0});return}let r=document.createElement(`script`);r.id=ga,r.src=_a,r.async=!0,r.onload=()=>e(),r.onerror=()=>{ja=null,t(Error(`TAC script load failed`))},document.head.appendChild(r)}),ja)}var Na=({animeActive:e,episodeActive:t,canShowEpisode:n,episodeNumber:r,onAnimeClick:i,onEpisodeClick:a,compact:o})=>{let s=[xa.commentButton,o&&xa.commentButtonCompact].filter(Boolean).join(` `),c=[xa.commentButtonWrapper,o&&xa.commentButtonWrapperCompact].filter(Boolean).join(` `);return(0,G.jsxs)(`div`,{className:c,children:[(0,G.jsxs)(`button`,{className:s,"data-active":e?`true`:void 0,onClick:e=>{e.stopPropagation(),i()},children:[(0,G.jsx)(ce,{"aria-hidden":`true`}),` ANIME`]}),n&&(0,G.jsxs)(`button`,{className:s,"data-active":t?`true`:void 0,onClick:e=>{e.stopPropagation(),a()},children:[(0,G.jsx)(j,{"aria-hidden":`true`}),` EP `,r]})]})},Pa=({onOpen:e,subtitle:t})=>(0,G.jsxs)(`button`,{id:`comments-button`,type:`button`,className:Sa.commentsButton,onClick:e,"aria-label":`Open comments`,children:[(0,G.jsxs)(`div`,{className:Sa.commentsButtonHeader,children:[(0,G.jsx)(ce,{className:Sa.commentsButtonIcon,"aria-hidden":`true`}),(0,G.jsx)(`span`,{className:Sa.commentsButtonTitle,children:`Comments`})]}),(0,G.jsx)(`p`,{className:Sa.commentsButtonSubtitle,children:t??`Tap to join the discussion`})]}),Fa=80,Ia=60,La=6,Ra=280;function za(){let e=document.getElementById(`player-container`)?.getBoundingClientRect(),t=window.innerHeight,n=e?Math.max(0,e.bottom):0;return{default:Math.max(Ra,t-n),expanded:t}}function Ba(){return typeof window>`u`?{default:Ra,expanded:Ra}:{default:Math.max(Ra,Math.round(window.innerHeight*.7)),expanded:window.innerHeight}}var Va=({opened:e,onClose:t,tabButtons:n,children:r})=>{let[i,o]=(0,U.useState)(0),[s,c]=(0,U.useState)(!1),l=(0,U.useRef)(null),u=(0,U.useRef)(!1),[d,f]=(0,U.useState)(`default`),p=(0,U.useRef)(`default`),[m,h]=(0,U.useState)(Ba),g=a(),_=(0,U.useRef)(null);(0,U.useEffect)(()=>{e&&h(za())},[e]),(0,U.useEffect)(()=>{p.current=d},[d]);let v=(0,U.useCallback)(()=>{o(0),c(!1),u.current=!1,l.current=null,f(`default`),t()},[t]);(0,U.useEffect)(()=>{e?_.current===null?_.current=g.pathname:g.pathname!==_.current&&v():_.current=null},[e,g.pathname,v]),(0,U.useEffect)(()=>{if(!e)return;let t=e=>{e.key===`Escape`&&v()};document.addEventListener(`keydown`,t),document.documentElement.classList.add(`overlay-open`);let n=window.scrollY,r=()=>{window.scrollY!==n&&window.scrollTo(0,n)};return window.addEventListener(`scroll`,r,{capture:!0,passive:!1}),()=>{document.removeEventListener(`keydown`,t),document.documentElement.classList.remove(`overlay-open`),window.removeEventListener(`scroll`,r,{capture:!0})}},[e,v]);let y=e=>{l.current=e.clientY},b=e=>{if(l.current===null)return;let t=e.clientY-l.current;if(!u.current){if(Math.abs(t)<=La)return;u.current=!0,c(!0);try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}}let n=m.expanded-m.default,r=p.current===`expanded`?0:-n;o(Math.max(r,t))},x=e=>{if(l.current===null)return;let t=i,n=u.current;if(u.current=!1,c(!1),l.current=null,!n)return;try{e.currentTarget.releasePointerCapture(e.pointerId)}catch{}let r=m.expanded-m.default;if(p.current==="default"){if(t>Fa){v();return}t<-60&&f(`expanded`),o(0)}else t-r>Fa?v():(t>Ia&&f(`default`),o(0))},S=m.expanded-m.default,C,w;d==="default"?i<0?(C=Math.min(m.expanded,m.default-i),w=0):(C=m.default,w=i):i<=0?(C=m.expanded,w=0):i<=S?(C=m.expanded-i,w=0):(C=m.default,w=i-S);let T=e?`translateY(${w}px)`:void 0,E=[Sa.sheet,e&&Sa.sheetOpen,d===`expanded`&&Sa.sheetExpanded,s&&Sa.dragging].filter(Boolean).join(` `);return(0,pa.createPortal)((0,G.jsxs)(`div`,{className:E,style:{height:`${C}px`,transform:T},role:`dialog`,"aria-modal":`true`,"aria-label":`Comments`,children:[(0,G.jsxs)(`header`,{className:Sa.sheetHeader,onPointerDown:y,onPointerMove:b,onPointerUp:x,onPointerCancel:x,children:[(0,G.jsx)(`span`,{className:Sa.handleBar,"aria-hidden":`true`}),(0,G.jsxs)(`div`,{className:Sa.headerRow,children:[n,(0,G.jsx)(`button`,{type:`button`,className:Sa.closeBtn,onClick:v,"aria-label":`Close comments`,children:(0,G.jsx)(De,{"aria-hidden":`true`})})]})]}),(0,G.jsx)(`div`,{className:Sa.scroller,children:r})]}),document.body)};function Ha(){try{let e=localStorage.getItem(`aniraku:settings`);if(e){let t=JSON.parse(e)?.settings?.comments;if(typeof t==`boolean`)return t}}catch{}return!0}var Ua=({loading:e=!1,mediaId:t,episodeNumber:n=0,mediaFormat:r,mediaStatus:i,episodeCount:a=0,mediaType:o=`anime`,forceInline:s=!1})=>{let c=ma(`(max-width: ${ya}px)`)&&!s,l={id:t,format:r,status:i},u=(r||``).toUpperCase()===`MOVIE`,d=i===`Not yet aired`&&!(a>0),f=n>0&&!u&&!d,[p,m]=(0,U.useState)(Ha),[h,g]=(0,U.useState)(!f),[_,v]=(0,U.useState)(()=>ka()),[y,b]=(0,U.useState)(!1),[x,S]=(0,U.useState)(null);(0,U.useEffect)(()=>{g(!f)},[f]),(0,U.useEffect)(()=>{let e=!1,t=requestAnimationFrame(()=>{if(e)return;let t=ka();v(e=>Aa(e,t)?e:t)}),n=new MutationObserver(()=>{let e=ka();v(t=>Aa(t,e)?t:e)});return n.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`data-theme`,`style`]}),()=>{e=!0,cancelAnimationFrame(t),n.disconnect()}},[c]);let C=wa(l),w=Ta({overall:h,isMovie:u,isUnreleased:d,episodeNumber:n}),T=C!==null&&w!==null,E=h||p&&(u||d),D=!h&&p,ee=!e&&T&&(c||p)?xa.framePad:`${xa.framePad} ${xa.hidden}`;(0,U.useEffect)(()=>{if(C===null||w===null||c&&!y)return;window.theAnimeCommunityConfig={AniList_ID:C,episodeChapterNumber:w,mediaType:(o||`anime`).toLowerCase(),colorScheme:_,removeBorder:`true`,removePadding:`true`};let e=!1;return Ma().then(()=>{e||window.theAnimeCommunity?.reload?.()}).catch(()=>{}),()=>{e=!0}},[C,w,o,_,c,y]),(0,U.useEffect)(()=>{if(!c||C===null||w===null)return;let e=new AbortController,t=`${va}?aniListID=${encodeURIComponent(C)}&episodeChapterNumber=${encodeURIComponent(w)}&mediaType=${encodeURIComponent((o||`anime`).toLowerCase())}`;return fetch(t,{signal:e.signal}).then(e=>e.ok?e.json():null).then(e=>{let t=Ea(e);t!==null&&S(t)}).catch(()=>{}),()=>e.abort()},[c,C,w,o]),(0,U.useEffect)(()=>{let e=e=>{e.origin===`https://theanimecommunity.com`&&e.data?.type===`TAC-TIMESTAMP-CLICK`&&typeof e.data?.time==`number`&&window.dispatchEvent(new CustomEvent(`comments:timestamp-click`,{detail:{time:e.data.time}}))};return window.addEventListener(`message`,e),()=>window.removeEventListener(`message`,e)},[]);let te=(0,U.useCallback)(()=>{window.scrollY>0?(window.scrollTo({top:0,behavior:`smooth`}),window.setTimeout(()=>b(!0),320)):b(!0)},[]),ne=(0,U.useCallback)(()=>b(!1),[]),O=(0,G.jsx)(Na,{animeActive:E,episodeActive:D,canShowEpisode:f,episodeNumber:n,onAnimeClick:()=>{m(!0),g(!0)},onEpisodeClick:()=>{m(!0),g(!1)},compact:c}),k=(0,G.jsx)(`div`,{className:ee,children:(0,G.jsx)(`div`,{id:ha,className:xa.frame})});if(C===null||w===null)return null;if(c){if(!p||!T)return null;let e=[];return!h&&!u&&!d&&n>0&&e.push(`EP ${n}`),x!==null&&e.push(`${x.toLocaleString()} ${x===1?`comment`:`comments`}`),e.push(`Tap to join the discussion`),(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(V,{}),(0,G.jsx)(Pa,{onOpen:te,subtitle:e.join(` · `)}),(0,G.jsx)(Va,{opened:y,onClose:ne,tabButtons:O,children:k})]})}return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(V,{}),(0,G.jsxs)(`div`,{className:xa.commentSectionContainer,children:[(0,G.jsxs)(`div`,{className:xa.titleContainer,onClick:()=>g(e=>!e),children:[(0,G.jsx)(`div`,{className:xa.titleWrapper,children:(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`p`,{className:xa.label,children:`The Anime Community`}),`Comments`]})}),O]}),k]})]})};if(typeof document<`u`&&!document.getElementById(`live-comments-css`)){let e=document.createElement(`style`);e.id=`live-comments-css`,e.textContent=Ca,document.head.appendChild(e)}var Wa=`Time travel still has not been invented—sorry, we cannot stream an episode from the future. It will appear here the moment it is officially released.`;function Ga(e){if(e==null)return!1;let t=String(e).trim().toUpperCase().replace(/[\s_]+/g,`_`);return t===`NOT_YET_RELEASED`||t===`NOT_YET_AIRED`}function Ka(e){return e!=null&&String(e).trim().toUpperCase()===`MOVIE`}function qa(e){try{let t=JSON.parse(localStorage.getItem(e)||`{}`);return t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{return{}}}function Ja(){try{let e=localStorage.getItem(`aniraku:watching`);if(e){let t=JSON.parse(e);if(t&&typeof t.historyPaused==`boolean`)return t.historyPaused}let t=localStorage.getItem(`aniraku:watching:history-paused`);if(t!==null)return JSON.parse(t)===!0}catch{}return!1}function Ya(e,t,n){return String(n??``).trim()||re(e,t)}function Xa(e,t,n={}){if(Ja())return!1;let r=String(e??``).trim(),i=Math.floor(Number(t?.number));if(!r||!t||typeof t!=`object`||!Number.isFinite(i)||i<=0)return!1;let a=Math.floor(Number(n.now??Date.now()))||Date.now(),s=Ya(r,i,t.id);try{let e=qa(xe.WATCHED_EPISODES),n=Array.isArray(e[r])?e[r]:[];n.some(e=>e&&typeof e==`object`&&(String(e.id??``)===s||Math.floor(Number(e.number))===i))||(n.push({...t,id:s,number:i}),e[r]=n,localStorage.setItem(xe.WATCHED_EPISODES,JSON.stringify(e)));let a=`${xe.WATCHED_EPISODES}-${r}`,o;try{let e=JSON.parse(localStorage.getItem(a)||`[]`);o=Array.isArray(e)?e:[]}catch{o=[]}o.some(e=>e&&typeof e==`object`&&(String(e.id??``)===s||Math.floor(Number(e.number))===i))||(o.push({...t,id:s,number:i}),localStorage.setItem(a,JSON.stringify(o)))}catch{return!1}M(r,i,a);try{let e=me(),t=e.find(e=>String(e.id)===r);if(t){let a=new Set;try{let e=qa(xe.WATCHED_EPISODES);for(let t of e[r]??[]){let e=Math.floor(Number(t?.number));Number.isFinite(e)&&e>0&&a.add(e)}}catch{a.add(i)}let s=Math.max(0,Math.floor(Number(n.totalEpisodes??0))||0),c=Math.max(0,Math.floor(Number(t.total_episodes??0))||0),l=Math.max(s,c),d=t.status??null,f=u({previous:d,watchedCount:a.size,total:l});if(f!==d||l>c){let n={...t,status:f,total_episodes:l>0?l:t.total_episodes??null},i=e.map(e=>String(e.id)===r?n:e);o(i),ke().then(e=>{if(e)return Le(e,n)}).catch(()=>{})}}}catch{}return b({type:`upsert`,keys:[`${r}:${i}`]}),!0}var Za=e=>`aniraku:anime:source:${e}`,Qa=e=>`aniraku:anime:language:${e}`,$a=e=>`source-[${e}]`,eo=e=>`subOrDub-[${e}]`,to=(e,t)=>localStorage.getItem(e)??localStorage.getItem(t),no=()=>{try{let e=localStorage.getItem(`aniraku:ui`),t=e?JSON.parse(e):null;if(t&&typeof t==`object`)return t}catch{}return{}},ro=()=>{try{let e=localStorage.getItem(`aniraku:ui:theater`);if(e!==null){let t=JSON.parse(e);if(typeof t==`boolean`)return t;if(typeof t==`string`)return t===`true`;if(typeof t==`number`)return t===1}}catch{if(localStorage.getItem(`aniraku:ui:theater`)===`true`)return!0}return no().theaterMode===!0},io=e=>(e?.sources??[]).some(e=>e?.type===`embed`),ao=e=>{let t=new Set;return(Array.isArray(e)?e:[]).filter(e=>{let n=e?.name;return!n||t.has(n)?!1:(t.add(n),(e?.sources??[]).some(e=>e?.url?ut(e)===`embed`?ht(e):!lt(e.url):!1))})},oo=e=>{let t=new URLSearchParams(e).get(`ep`);if(!t)return null;if(t===`latest`)return`latest`;let n=Number.parseFloat(t);return Number.isFinite(n)&&n>0?n:null},so=(e,t)=>{if(t===`latest`)return e[e.length-1];let n=e.find(e=>Number(e.number)===t);if(n)return n;let r=e.filter(e=>Number(e.number)<=t);return r[r.length-1]??e[0]},co=[],lo={},uo=C.div`
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
  padding-bottom: calc(4rem + env(safe-area-inset-bottom, 0px));
`,fo=v`
  @keyframes lightsVeilIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  @keyframes lightsHintIn {
    0% {
      opacity: 0;
    }
    8% {
      opacity: 1;
    }
    78% {
      opacity: 1;
    }
    100% {
      opacity: 0;
    }
  }
  .dimmed-background::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    z-index: var(--z-index-modal-backdrop);
    width: 100%;
    height: 100%;
    pointer-events: auto;
    background: #000000ec;
    animation: lightsVeilIn 0.3s ease both;
  }
  /* The live player root is .player-cc (the wrapper rendered by Player);
     .player was a stale Vidstack-era class, so the veil used to cover the
     video itself and made Lights feel broken. */
  .dimmed-background .player-cc {
    position: relative;
    z-index: var(--z-index-modal);
  }
  .dimmed-overlay {
    position: fixed;
    top: 0;
    left: 0;
    z-index: var(--z-index-modal-backdrop);
    width: 100%;
    height: 100%;
    animation: lightsVeilIn 0.3s ease both;
  }
  .dimmed-overlay .lights-dismiss-hint {
    position: fixed;
    top: calc(1rem + var(--shell-top, 0px));
    left: 50%;
    transform: translateX(-50%);
    max-width: 86vw;
    padding: 0.45rem 0.95rem;
    overflow: hidden;
    color: rgba(244, 241, 234, 0.85);
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    background: rgba(20, 20, 20, 0.66);
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 999px;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    pointer-events: none;
    animation: lightsHintIn 3.6s ease both;
  }
  @media (max-width: 760px) {
    .dimmed-overlay .lights-dismiss-hint {
      font-size: 0.72rem;
      white-space: normal;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .dimmed-background::before,
    .dimmed-overlay {
      animation-duration: 0.01s;
    }
    /* Reduced motion keeps the hint visible (static, no fade) — the
       dismiss affordance must never be the thing that disappears. */
    .dimmed-overlay .lights-dismiss-hint {
      animation: none;
      opacity: 0.9;
    }
  }
`,po=C.div`
  font-size: 0.9rem;
  gap: 1rem;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  background-color: var(--global-primary-bg);
  color: var(--global-text);
`,mo=C.div`
  display: grid;
  gap: 1.25rem;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  width: 100%;
  margin-top: 0.5rem;
  align-items: start;
  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
    max-width: 100%;
  }
`,ho=C.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 0;
  width: 100%;
`,go=C.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.25rem;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 1rem 0.2rem;
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--line-soft);
  border-radius: 0;
`,_o=C.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
`,vo=C.strong`
  overflow: hidden;
  font-size: clamp(1.15rem, 2vw, 1.45rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--global-text);
  text-overflow: ellipsis;
  white-space: nowrap;
`,yo=C.span`
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--global-text-muted);
  font-variant-numeric: tabular-nums;
`,bo=C.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.5rem;
  align-items: center;
`,xo=C.button`
  display: inline-flex;
  gap: 0.45rem;
  align-items: center;
  min-height: 2.5rem;
  padding: 0 1.1rem;
  font-size: 0.82rem;
  font-weight: 600;
  font-family: var(--app-font-family);
  color: var(--global-text);
  cursor: pointer;
  background: var(--surface-2);
  border: 1px solid var(--line-soft);
  border-radius: var(--radius-pill);
  white-space: nowrap;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.45;
  }
  @media (hover: hover) and (pointer: fine) {
    &:hover:not(:disabled) {
      color: var(--global-text);
      background-color: var(--global-button-hover-bg);
      border-color: var(--global-text-muted);
    }
  }
  &:active:not(:disabled) {
    transform: scale(0.97);
  }
`,So=C.div`
  position: relative;
  display: grid;
  width: 100%;
  overflow: hidden;
  background: #000;
  border-radius: 1rem;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.32);
  transition: opacity 0.2s ease-in-out;

  /* The persistent loading shell and the live player composition stack
     in ONE grid cell. Before the gate opens the shell is the only child
     and defines the height; after the gate opens the player renders
     underneath the shell (shell on top, pointer-events: none so every
     click reaches the player). Same cell, same width: no height is
     ever computed twice, and only ONE poster is ever on screen. */
  > .watchPlayerLoadingShell {
    grid-area: 1 / 1;
    z-index: 2;
    pointer-events: none;
  }
  > :not(.watchPlayerLoadingShell) {
    grid-area: 1 / 1;
    z-index: 1;
  }

  // Dim + block interaction while the episode is being swapped out.
  &[data-episode-changing='true'] {
    opacity: 0.55;
    pointer-events: none;
  }

  @media (min-width: 1000px) {
    flex: 0 0 auto;
    min-width: 0;
  }
`,Co=C.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  width: 100%;
  min-height: 0;
`,wo=C.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: min(46rem, 100%);
  min-height: 24rem;
  padding: 3rem 1.5rem;
  margin: 2rem auto 4rem;
  text-align: center;
  background: var(--global-card-bg);
  border: 1px solid var(--global-border-color);
  border-radius: var(--radius-lg);

  h2 {
    margin: 1.25rem 0 0;
    font-size: 1.6rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: var(--global-text);
  }
`,To=C.p`
  color: var(--global-text-muted);
  max-width: 34rem;
  margin: 0 auto 1.5rem;
  line-height: 1.6;
`,Eo=C.button`
  display: inline-flex;
  gap: 0.4rem;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0 1.5rem;
  margin: 1.25rem 0.5rem 0 0;
  font-size: 0.95rem;
  font-weight: 600;
  font-family: var(--app-font-family);
  color: var(--global-text);
  cursor: pointer;
  background: transparent;
  border: 1px solid var(--global-border-color);
  border-radius: var(--radius-sm);
  white-space: nowrap;
  transition:
    background-color 0.2s ease-in-out,
    border-color 0.2s ease-in-out;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--global-text);
      background-color: var(--global-div);
      border-color: var(--global-text-muted);
    }
  }
`,Do=C.div`
  position: relative;
  aspect-ratio: 16 / 9;
  width: 100%;
  overflow: hidden;
  background: #000;
`,Oo=C.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`,ko=C.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
`,Ao=C.div`
  position: absolute;
  inset: 0;
  z-index: 4;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 24px;
  img {
    width: 84px;
    height: 84px;
    margin-bottom: 16px;
    opacity: 0.9;
  }
`,jo=C.div`
  font-size: 15px;
  font-weight: 500;
  margin-bottom: 8px;
  max-width: 460px;
  color: var(--global-text);
`,Mo=C.div`
  font-size: 12px;
  opacity: 0.75;
  color: var(--global-text);
`,No=C.button`
  margin-top: 14px;
  padding: 0.5rem 1.1rem;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--global-text);
  cursor: pointer;
  background-color: var(--global-div);
  border: none;
  outline: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);

  &:hover {
    color: var(--primary-accent);
    background-color: var(--primary-accent-tr);
    outline: 1px solid var(--primary-accent);
  }
`,Po=C.div`
  max-width: min(20rem, 80%);

  img {
    border-radius: var(--radius-md);
    max-width: 100%;
  }
`,Fo=C.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  margin-top: 1.25rem;
  padding: 0 1.5rem;
  font-size: 0.95rem;
  font-weight: 700;
  font-family: var(--app-font-family);
  color: var(--primary-accent-contrast);
  background: var(--global-text);
  border: none;
  border-radius: var(--radius-sm);
  white-space: nowrap;
  transition: transform 0.15s ease-in-out;
  &:active {
    transform: scale(0.97);
  }
`,Io=C.iframe`
  position: relative;
  border-radius: var(--global-border-radius);
  border: none;
  top: 0;
  left: 0;
  width: 70%;
  height: 100%;
  text-items: center;
  @media (max-width: 1000px) {
    width: 100%;
    height: 100%;
  }
`,Lo=C.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  padding: 2rem;
  text-align: center;
  color: var(--global-text);
  background-color: var(--global-primary-bg);
`,Ro=C.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  justify-content: center;
`,zo=C.button`
  padding: 0.75rem 1.25rem;
  font-weight: 700;
  color: var(--global-text);
  cursor: pointer;
  background-color: var(--global-div-tr);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);
  &:hover {
    background-color: var(--global-div);
  }
`,Bo=class extends U.Component{constructor(...e){super(...e),et(this,`state`,{hasError:!1})}static getDerivedStateFromError(){return{hasError:!0}}componentDidUpdate(e){e.resetKey!==this.props.resetKey&&this.state.hasError&&this.setState({hasError:!1})}render(){return this.state.hasError?(0,G.jsxs)(Lo,{children:[(0,G.jsx)(`h2`,{children:`Playback unavailable`}),(0,G.jsxs)(Ro,{children:[(0,G.jsx)(zo,{onClick:()=>this.setState({hasError:!1}),children:`Retry`}),(0,G.jsx)(zo,{onClick:this.props.onGoHome,children:`Go Home`})]})]}):this.props.children}},Vo={LAST_WATCHED_EPISODE:`last-watched-`,WATCHED_EPISODES:`watched-episodes-`,LAST_ANIME_VISITED:`last-anime-visited`},Ho=()=>{try{let e=localStorage.getItem(`aniraku:watching`);if(e){let t=JSON.parse(e);if(t&&typeof t.historyPaused==`boolean`)return t.historyPaused}let t=localStorage.getItem(`aniraku:watching:history-paused`);if(t!==null)return JSON.parse(t)===!0}catch{}return!1},Uo=C.div`
  max-width: 400px;
  margin: 0 auto;
  padding: 40px;
  text-align: center;
  background: var(--global-div);
  border: 1px solid var(--global-border-color);
  border-radius: 16px;

  @media (max-width: 480px) {
    padding: 28px 20px;
    border-radius: 12px;
    margin: 0 12px;
  }
`,Wo=C.p`
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 700;
  color: var(--global-text);
`,Go=C.p`
  margin: 0 0 24px;
  font-size: 14px;
  color: var(--global-text-muted);
`,Ko=C.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
`,qo=C(D)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 10px 24px;
  background: var(--primary-accent);
  color: var(--global-primary-bg);
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
`,Jo=C(D)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 10px 24px;
  background: transparent;
  color: var(--global-text-muted);
  border: 1px solid var(--global-border-color);
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
`,Yo=C.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`,Xo=x`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,Zo=C(w)`
  animation: ${Xo} 1s linear infinite;
`,Qo=()=>{let e=(0,U.useRef)(null),[t,n]=(0,U.useState)(`100%`),r=(0,U.useCallback)(()=>{if(e.current){let t=`${e.current.offsetWidth}px`;n(t)}},[n,e]),[o,s]=(0,U.useState)(`100%`),{animeId:l,animeTitle:u,episodeNumber:m}=te(),h=Ie(),{search:g}=a(),{nsfwEnabled:v}=_e(),[y,b]=(0,U.useState)(``),[x,S]=(0,U.useState)([]),[C,w]=(0,U.useState)(!1),[ee,O]=(0,U.useState)(0),[k,re]=(0,U.useState)({id:`0`,number:1,title:``,image:``,description:``,imageHash:``,airDate:``}),[A,j]=(0,U.useState)(null),[M,oe]=(0,U.useState)(!0),[ce,le]=(0,U.useState)(!1),[P,ue]=(0,U.useState)(!1),fe=ct(A?.id?String(A.id):``),[me,ge]=(0,U.useState)(!1);(0,U.useEffect)(()=>{ge(!1)},[fe,A?.id]);let ve=k.id!==`0`,[ye,be]=(0,U.useState)(!1),[xe,Ce]=(0,U.useState)(!1),[we,Te]=(0,U.useState)(!1),[De,Oe]=(0,U.useState)(null);(0,U.useEffect)(()=>{if(!we||De)return;let e=!0;return Se(()=>import(`./404-CeK3HsWl.js`).then(t=>{e&&Oe(t.default)}),[]),()=>{e=!1}},[we,De]);let[je,Me]=(0,U.useState)(()=>to(Za(l),$a(l))||`default`),[Ne,Fe]=(0,U.useState)(``),[I,Le]=(0,U.useState)([]),[L,Re]=(0,U.useState)([]),ze=it(l??``),[R,z]=(0,U.useState)(``),[Be,Ve]=(0,U.useState)(null),[He,Ue]=(0,U.useState)(!1),[We,Ke]=(0,U.useState)(``),[V,Qe]=(0,U.useState)(!1),H=(0,U.useRef)(``),[$e,et]=(0,U.useState)(0),[tt,nt]=(0,U.useState)(0),[lt,ut]=(0,U.useState)(!1),[W,dt]=(0,U.useState)(()=>to(Qa(l),eo(l))||`sub`),ft=(0,U.useRef)(!1),[pt,mt]=(0,U.useState)(ro),[_t,vt]=(0,U.useState)(!1);(0,U.useEffect)(()=>{if(!_t)return;let e=e=>{e.key!==`Escape`||document.fullscreenElement||vt(!1)};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[_t]);let[yt,bt]=(0,U.useState)(()=>typeof window>`u`||!window.matchMedia(`(max-width: 900px)`).matches),xt=A&&A.nextAiringEpisode?A.nextAiringEpisode.airingTime*1e3:null,St=A?.nextAiringEpisode?.episode,K=c(xt),Ct=m!==void 0&&m!==``&&Number.isFinite(Number(m))?Number(m):null,q=(()=>{try{let e=oo(g);if(typeof e==`number`)return e}catch{}return Ct})(),J=Ga(A?.status),wt=J&&Ka(A?.type),Tt=x.reduce((e,t)=>Math.max(e,Number(t.number)||0),0),Et=A?.status===`Ongoing`||A?.status===`RELEASING`,Dt=!J&&q!==null&&(St==null?Et&&Tt>0&&q>Tt:q>=St),Ot=x.findIndex(e=>e.id===k.id),[kt,At]=(0,U.useState)(!1),[jt,Y]=(0,U.useState)({}),[Mt,Nt]=(0,U.useState)(!1),[Ft,It]=(0,U.useState)(!1),Lt=(0,U.useRef)(null),Rt=()=>{let e=Ie();return(0,G.jsx)(Fo,{onClick:()=>{e(`/home`)},children:`Go back Home`})},zt=U.useMemo(()=>Array.isArray(A?.genres)?A.genres.join(`,`):``,[A?.genres]),X=`${l}:${Number(k.number)||0}`;(0,U.useEffect)(()=>{if(!M&&V&&We===X){le(!1);return}let e=window.setTimeout(()=>le(!0),15e3);return()=>window.clearTimeout(e)},[M,V,We,X]);let Bt=We===X&&V&&I.length===0&&L.length===0;(0,U.useEffect)(()=>{if(!ye)return;let e=!1;if(H.current!==X&&(H.current=X,Le([]),Re([]),Qe(!1),Ke(``)),!l||!k.number||!ve)Ke(X),Qe(!0);else return(async()=>{let t=!1,n=!1;try{let r=Number(k.number),i=Number(l),a=l?rt(String(l),p,{priority:!0,force:$e>0&&Bt}).catch(()=>null):Promise.resolve(null),o=he(i,r,W,zt||void 0).catch(e=>(console.error(`Error fetching Aniraku servers:`,e),[]));await a;let s=W===`dub`?`sub`:`dub`,c=s===`dub`&&l&&at(String(l),r)?Promise.resolve([]):he(i,r,s,zt||void 0).catch(e=>(console.error(`Error fetching Aniraku servers:`,e),[])),u=await o;if(!e&&Array.isArray(u)){let e=ao(u);W===`dub`?(Re(e),n=e.length>0):(Le(e),t=e.length>0)}let d=await c;if(!e&&Array.isArray(d)){let e=ao(d);s===`dub`?(Re(e),n=e.length>0):(Le(e),t=e.length>0)}}catch(e){console.error(`Error fetching Aniraku servers:`,e)}e||(Ke(X),Qe(!0),l&&k.number&&ot(String(l),Number(k.number),t,n))})(),()=>{e=!0}},[l,k.number,zt,W,ye,$e]),(0,U.useEffect)(()=>{if(!Bt){ut(!1),nt(0);return}if(tt>=4){ut(!1);return}ut(!0);let e=Math.min(6e3+tt*3e3,12e3),t=window.setTimeout(()=>{ut(!1),nt(e=>e+1),et(e=>e+1)},e);return()=>window.clearTimeout(t)},[Bt,tt]);let Vt=W===`dub`?L:I,Ht=[...I,...L],Ut=(0,U.useMemo)(()=>{if(!R)return null;let e=R.indexOf(`:`),t=e>0?R.slice(0,e):W,n=e>0?R.slice(e+1):R;return(t===`dub`?L:I).find(e=>e?.name===n)??null},[R,I,L,W]),Wt=(()=>{let e=e=>gt(e?.sources??[],ht)?.url??``;if(Ut&&io(Ut)){let t=e(Ut);if(t)return t}for(let t of[...Vt,...Ht]){let n=e(t);if(n)return n}return``})();(0,U.useEffect)(()=>{let e=W===`dub`?L:I;if(e.length===0)return;let t=(e,t)=>`${e}:${t?.name}`,n=e.some(e=>t(W,e)===R);if(R&&n){let n=e.find(e=>t(W,e)===R);if(n){let e=io(n);e&&je!==`embed`?Me(`embed`):!e&&je===`embed`&&Me(`default`)}return}let r=e.find(e=>!io(e)&&e?.name)??e.find(e=>e?.name);r?.name&&(z(t(W,r)),Me(io(r)?`embed`:`default`))},[I,L,W,R,je]),(0,U.useEffect)(()=>{if(We!==X||!V)return;let e=W===`dub`?L.length===0:I.length===0,t=W===`dub`?I.length>0:L.length>0;e&&t&&(ft.current=!0,dt(W===`dub`?`sub`:`dub`))},[We,X,V,I,L,W]),(0,U.useEffect)(()=>{(je===`embed`||je===`vidstreaming`||je===`gogo`)&&Fe(Wt||``)},[je,Wt]);let Gt=(0,U.useMemo)(()=>{if(!Ut||io(Ut))return null;let e=Ut.sources??[],t=e.find(e=>e?.type===`hls`&&e?.url)??e.find(e=>e?.url);return t?.url?{url:t.url,type:typeof t.type==`string`?t.type:void 0,subs:Array.isArray(t.subtitles)?t.subtitles:co,headers:Ut.headers??lo}:null},[Ut]),Kt=(0,U.useCallback)((e,t)=>{if(!e)return;let n=e.indexOf(`:`),r=n>0?e.slice(n+1):e;if(!r)return;z(e),Ve(null),Ue(!1),dt(t);let i=(t===`dub`?L:I).find(e=>e?.name===r);i&&(io(i)?Me(`embed`):Me(`default`))},[I,L]),qt=(0,U.useCallback)(e=>{Ve(e.key),Ue(e.auto)},[]);(0,U.useEffect)(()=>{Ve(null),Ue(!1)},[l,k.number]);let Jt=e=>{if(!l)return;let t=A&&Number(A.totalEpisodes)>0?Math.floor(Number(A.totalEpisodes)):null;Xa(l,e,{totalEpisodes:t})},Yt=(0,U.useRef)(``),Xt=()=>{if(!l||!k.id)return;let e=`${l}:${k.id}`;Yt.current!==e&&(Yt.current=e,Jt(k),Ho()||Pe().catch(()=>{}))},Zt=(0,U.useCallback)(async e=>{Ce(!0),re({id:e.id,number:e.number,image:e.image,title:e.title,description:e.description,imageHash:e.imageHash,airDate:e.airDate}),localStorage.setItem(Vo.LAST_WATCHED_EPISODE+l,JSON.stringify({id:e.id,title:e.title,number:e.number})),h(d({id:l??``,title:A?.title},e.number),{replace:!0}),await new Promise(e=>setTimeout(e,100)),Ce(!1)},[l,A,h]),Qt=async()=>{let e=Ot+1;e>=x.length?console.log(`No more episodes.`):Zt(x[e])},$t=()=>{let e=Ot-1;e>=0&&Zt(x[e])},en=()=>{let e=Ot+1;e<x.length&&Zt(x[e])},Z=(0,U.useCallback)(()=>mt(e=>!e),[]),tn=(0,U.useCallback)(()=>vt(e=>!e),[]),nn=(0,U.useRef)({onPrevEpisode:$t,onNextEpisode:en,toggleTheater:Z,toggleLights:tn});(0,U.useEffect)(()=>{nn.current={onPrevEpisode:$t,onNextEpisode:en,toggleTheater:Z,toggleLights:tn}}),(0,U.useEffect)(()=>{let e=e=>{let t=e?.detail,n=nn.current;switch(t?.action){case`prev-ep`:n.onPrevEpisode();break;case`next-ep`:n.onNextEpisode();break;case`theater`:n.toggleTheater();break;case`lights`:n.toggleLights()}};return window.addEventListener(`aniraku:shortcut`,e),()=>window.removeEventListener(`aniraku:shortcut`,e)},[]),(0,U.useEffect)(()=>{if(!l)return;let e=!1;return Y({}),ke().then(t=>{e||(t?qe(l).then(t=>{e||Y(t||{})}).catch(()=>{Ze(l).then(t=>{e||Y(t||{})})}):e||Y(Xe(l)))}).catch(()=>{}),()=>{e=!0}},[l]),(0,U.useEffect)(()=>{localStorage.setItem(`aniraku:ui:theater`,JSON.stringify(pt));try{let e=no();e.theaterMode=pt,localStorage.setItem(`aniraku:ui`,JSON.stringify(e))}catch{}},[pt]),(0,U.useEffect)(()=>{let e=to(Za(l||``),$a(l||``))||`default`;Me(e===`vidstreaming`||e===`gogo`?`embed`:e),dt(to(Qa(l||``),eo(l||``))||`sub`)},[l]),(0,U.useEffect)(()=>{ft.current?ft.current=!1:(localStorage.setItem(Qa(l),W),localStorage.setItem(eo(l),W))},[W,l]),(0,U.useEffect)(()=>{let e=!0;return be(!1),(async()=>{if(!l)console.error(`Anime ID is null.`),oe(!1),be(!0);else{oe(!0);try{let t=await se(l);e&&j(t),N(l).then(t=>{e&&j(e=>e&&{...e,...t})}).catch(()=>{})}catch(t){console.error(`Failed to fetch anime data, trying fetchAnimeInfo as a fallback:`,t);try{let t=await T(l);e&&(j(t),N(l).then(t=>{e&&j(e=>e&&{...e,...t})}).catch(()=>{}))}catch(e){console.error(`Also failed to fetch anime info as a fallback:`,e)}finally{e&&oe(!1)}}finally{e&&be(!0)}}})(),()=>{e=!1}},[l]),(0,U.useEffect)(()=>{let e=!0;return l&&(()=>{if(Ho()||!A||!l)return;let e=localStorage.getItem(Vo.LAST_ANIME_VISITED),t=e?JSON.parse(e):{};t[l]={timestamp:Date.now(),titleEnglish:A.title.english,titleRomaji:A.title.romaji},localStorage.setItem(Vo.LAST_ANIME_VISITED,JSON.stringify(t))})(),(async()=>{if(oe(!0),!l)oe(!1);else try{let t=await ie(l);if(e&&w(!1),e&&t){let e=t.filter(e=>String(e.id).includes(`-episode-`)).map(e=>({...e,number:Number(e.number),id:String(e.id),title:e.title,image:e.image}));S(e);let n=oo(window.location.search),r=m!==void 0&&m!==``&&Number.isFinite(Number(m))?Number(m):null,i=n??r,a=(()=>{if(kt){let t=Number(m||k.number);return e.find(e=>Number(e.number)===t)||e[e.length-1]}if(i!==null)return so(e,i);{let t=localStorage.getItem(Vo.LAST_WATCHED_EPISODE+l),n=t?JSON.parse(t):null;return n&&e.find(e=>e.number===n.number)||e[0]}})();a&&(re({id:a.id,number:a.number,image:a.image,title:a.title,description:a.description,imageHash:a.imageHash,airDate:a.airDate}),h(d({id:l,title:A?.title},a.number),{replace:!0}),At(!1))}}catch(t){console.error(`Failed to fetch episodes:`,t),e&&w(!0)}finally{e&&oe(!1)}})(),()=>{e=!1}},[l,u,m,h,W,kt,k.number,A?.title,ee]),(0,U.useEffect)(()=>{A&&k.id!==`0`&&(()=>{let e=k.image,t=A.cover||A.bannerImage||A.artwork?.[3]?.img||A.image||``;if(e&&e!==A.image){let n=new Image;n.onload=()=>{n.width>500?b(e):b(t)},n.onerror=()=>{b(t)},n.src=e}else b(t)})()},[A,k]),(0,U.useEffect)(()=>{r();let e=()=>{r()};return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[r]),(0,U.useEffect)(()=>{let t=()=>{if(e.current){let t=e.current.offsetHeight;s(`${t}px`)}};return t(),window.addEventListener(`resize`,t),()=>window.removeEventListener(`resize`,t)},[]),(0,U.useEffect)(()=>{localStorage.setItem(Za(l),je),localStorage.setItem($a(l),je)},[je,l]);let{pathname:rn}=a(),an=_(A?.title)||`Unknown Anime`,Q=Number(k.number)||(typeof q==`number`?q:0)||Number(m)||1,on=`https://img.anili.st/media/${l}`,sn=A?de(l??0,A.title):`/info/${l}`,cn=A?d({id:l??0,title:A.title}):rn,ln=A?d({id:l??0,title:A.title},Q):rn;Ee({title:A?`Watch ${an} Episode ${Q} Online Free — Aniraku`:`Anime — Aniraku`,description:A?`Watch ${an} Episode ${Q} online for free on Aniraku. Stream in HD with subtitles and dub support.`:void 0,canonicalPath:cn,image:on,ogType:`video.episode`,jsonLd:A?[{"@context":`https://schema.org`,"@type":`VideoObject`,name:`${an} — Episode ${Q}`,description:`Watch ${an} Episode ${Q} online on Aniraku. Free anime streaming with subtitles and dub support.`,thumbnailUrl:on,embedUrl:`${Ae}${ln}`,...A.duration?{duration:`PT${A.duration}M`}:{},interactionStatistic:{"@type":`InteractionCounter`,interactionType:`https://schema.org/WatchAction`},provider:{"@type":`Organization`,name:`Aniraku`,url:Ae},isPartOf:{"@type":`TVSeries`,name:an,url:`${Ae}${sn}`}},{"@context":`https://schema.org`,"@type":`BreadcrumbList`,itemListElement:[{"@type":`ListItem`,position:1,name:`Home`,item:`${Ae}/`},{"@type":`ListItem`,position:2,name:an,item:`${Ae}${sn}`},{"@type":`ListItem`,position:3,name:`Episode ${Q}`,item:`${Ae}${ln}`}]}]:void 0}),(0,U.useEffect)(()=>{!M&&!C&&x.length===0?Te(!0):Te(!1)},[M,x,C]);let un=(0,U.useCallback)(async e=>{if(Mt||!l||!k.number)return;let t=Ge(e);if(t===null)return;let n=Number(k.number);Nt(!0),It(!1);let r={...jt,[n]:t};Y(r);let i=!1;if(await ke().catch(()=>null))i=await B(l,n,t);else try{Je(l,r),i=!0}catch{}if(i){let e=Ye(r);e!==null&&On(l,r).then(({synced:t})=>{t.length>0&&F(`Score ${e}/10 synced to ${t.map(e=>ae[e]??e).join(` & `)}`,{type:`success`})})}Nt(!1),It(!0),Lt.current!==null&&window.clearTimeout(Lt.current),Lt.current=window.setTimeout(()=>It(!1),2e3)},[Mt,jt,l,k.number]),dn=We===X&&V&&(!!Ut||!(W===`dub`?L:I).some(e=>e?.name)),fn=Bt,pn=!M&&ye&&dn&&!lt,mn=k.image||y,hn=(0,U.useRef)([]),gn=(0,U.useCallback)(()=>{let e=window.requestAnimationFrame(()=>{let e=window.requestAnimationFrame(()=>ue(!0));hn.current.push(e)});hn.current.push(e)},[]);(0,U.useEffect)(()=>()=>{hn.current.forEach(e=>window.cancelAnimationFrame(e)),hn.current=[]},[]),(0,U.useEffect)(()=>{if(!mn)return;let e=new Image;e.decoding=`async`,e.onload=()=>Yr(mn),e.src=mn,e.complete&&e.naturalWidth>0&&Yr(mn)},[mn]);let[_n,vn]=(0,U.useState)(!0);(0,U.useEffect)(()=>{ue(!1),vn(!0)},[l,k.id,W,R]),(0,U.useEffect)(()=>{if(!P)return;let e=window.setTimeout(()=>vn(!1),700);return()=>window.clearTimeout(e)},[P]);let yn=(0,U.useCallback)(e=>{P&&e.target instanceof Element&&e.target.classList.contains(`watchPlayerLoadingShell`)&&vn(!1)},[P]),bn=(0,U.useCallback)(()=>{ue(!0)},[]);if((0,U.useEffect)(()=>{if(!pn||P)return;let e=window.setTimeout(()=>ue(!0),12e3);return()=>window.clearTimeout(e)},[pn,P]),A&&pe(A)&&!v)return(0,G.jsx)(uo,{className:`nsfw-gate`,style:{padding:`80px 20px`},children:(0,G.jsxs)(Uo,{children:[(0,G.jsx)(`div`,{style:{fontSize:48,marginBottom:16},children:`18+`}),(0,G.jsx)(Wo,{children:`Mature Content`}),(0,G.jsx)(Go,{children:`This anime contains adult content. Enable NSFW content in your settings to view it.`}),(0,G.jsxs)(Ko,{children:[(0,G.jsx)(qo,{to:`/profile/settings`,children:`Open Settings`}),(0,G.jsx)(Jo,{to:`/`,children:`Go Back`})]})]})});let xn=(()=>{let e=Math.floor(Number(A?.totalEpisodes)||0),t=A?.nextAiringEpisode;return t&&(t.airingAt??0)>Math.floor(Date.now()/1e3)?Math.max((t.episode??1)-1,0):e})(),Sn=Number(k.number)||0,Cn=A?_(A.title):void 0,wn=Math.max(ze.missing?0:ze.sub,I.length>0?Math.max(xn,Sn):0),Tn=Math.max(ze.missing?0:ze.dub,L.length>0?Sn:0),En=A&&A.status!==`Not yet aired`?(0,G.jsx)(fa,{sourceType:je,setSourceType:Me,language:W,setLanguage:dt,episodeId:Q.toString(),episodeTitle:k.title,episodeAirDate:k.airDate,episodeDescription:k.description,serversSub:I,serversDub:L,selectedServer:R,onSelectServer:Kt,airingTime:A&&A.status===`Ongoing`?K:void 0,nextEpisodenumber:St,totalEpisodes:x.length,subEpisodeCount:wn,dubEpisodeCount:Tn,episodeFiller:k?.filler===!0,anilistId:A?.id,titleSlug:ne(A?.title,`anime`),seriesTitle:A?_(A.title):void 0,serversReady:We===X&&V,activeServerKey:Be,autoPlaying:He}):null,Dn=A?(0,G.jsxs)(Yo,{children:[(0,G.jsx)(`span`,{style:{fontSize:13,color:`var(--global-text-muted)`},children:jt[Q]?`Rated ${jt[Q]}/10`:`Rate this episode`}),(0,G.jsx)(`span`,{role:`group`,"aria-label":`Episode rating`,style:{display:`inline-flex`,gap:3},children:Array.from({length:10},(e,t)=>t+1).map(e=>(0,G.jsx)(`button`,{type:`button`,disabled:Mt,"aria-label":`Rate ${e} out of 10`,title:`Rate ${e} out of 10`,onClick:()=>un(e),style:{background:`none`,border:`none`,padding:2,minWidth:22,minHeight:28,display:`inline-flex`,alignItems:`center`,justifyContent:`center`,cursor:`pointer`,color:(jt[Q]||0)>=e?`#fbbf24`:`var(--global-text-muted)`,opacity:(jt[Q]||0)>=e?1:.35,fontSize:14},children:(0,G.jsx)(i,{size:14})},e))}),Mt&&(0,G.jsx)(Zo,{size:12}),Ft&&(0,G.jsx)(`span`,{style:{fontSize:12,color:`#86efac`},children:`Saved`})]}):null,kn=A?(0,G.jsx)(Ua,{loading:M,mediaId:A.id,episodeNumber:Q,mediaFormat:A.type,mediaStatus:A.status,episodeCount:x.length,mediaType:`anime`}):null,An=(0,G.jsx)(Co,{className:`episodeListFill`,style:{"--ep-list-max":o},children:M?(0,G.jsx)(st,{}):(0,G.jsx)(Pt,{animeId:l,episodes:x,selectedEpisodeId:k.id,seriesTotalEpisodes:A&&Number(A.totalEpisodes)>0?Math.floor(Number(A.totalEpisodes)):null,dubEpisodeCount:Tn,onEpisodeSelect:e=>{let t=x.find(t=>t.id===e);t&&Zt(t)},maxListHeight:`100%`})}),jn=!we&&!M&&x.length>0?(0,G.jsxs)(go,{children:[(0,G.jsxs)(_o,{children:[fe&&!me?(0,G.jsx)(`img`,{className:`watchNowLogo`,src:fe,alt:_(A?.title),onError:()=>ge(!0)}):(0,G.jsx)(vo,{children:an}),(0,G.jsxs)(yo,{children:[`Episode ${Q} of ${x.length}`,A?.type?` · ${A.type}`:``]})]}),(0,G.jsxs)(bo,{children:[(0,G.jsx)(D,{to:`/info/${l}`,className:`ghostButton watchDetailsButton`,"aria-label":`Open series details`,children:`Details`}),(0,G.jsx)(xo,{type:`button`,onClick:$t,disabled:Ot<=0,"aria-label":`Previous episode`,children:`‹ Previous`}),(0,G.jsx)(xo,{type:`button`,onClick:en,disabled:Ot>=x.length-1,"aria-label":`Next episode`,children:`Next ›`})]})]}):null,Mn=(0,G.jsxs)(So,{id:`player-container`,ref:e,"data-episode-changing":xe,children:[_n&&(0,G.jsxs)(`div`,{className:`watchPlayerLoadingShell${P?` is-fading`:``}`,style:{transitionDelay:P?`0s`:void 0},onTransitionEnd:yn,"aria-hidden":P||void 0,children:[(0,G.jsx)(Xr,{poster:mn,title:Cn,aspectRatio:pt?`21 / 9`:`16 / 9`,phase:P?`playback`:!ve||M?`episodes`:`sources`}),(0,G.jsx)(`div`,{className:`watchPlayerLoadingMenuSpacer`,"aria-hidden":`true`})]}),pn?Dt?(0,G.jsxs)(Do,{role:`status`,children:[y?(0,G.jsx)(Oo,{src:y,alt:``,"aria-hidden":`true`}):null,(0,G.jsx)(ko,{}),(0,G.jsxs)(Ao,{children:[(0,G.jsx)(`img`,{src:`/no-source.svg`,alt:``,"aria-hidden":`true`}),(0,G.jsx)(jo,{children:Wa}),K&&K!==`Airing now or aired`?(0,G.jsxs)(Mo,{children:[`Next episode airs in `,K,`.`]}):null]})]}):fn?(0,G.jsxs)(`section`,{className:`watchErrorStage`,"aria-label":`Playback unavailable`,children:[y?(0,G.jsx)(`img`,{className:`watchErrorArt`,src:y,alt:``}):null,(0,G.jsx)(`div`,{className:`watchErrorShade`}),(0,G.jsxs)(`div`,{className:`watchErrorContent`,children:[(0,G.jsxs)(`p`,{className:`watchErrorKicker`,children:[A?.type||`Episode`,` · Episode`,` `,Q]}),(0,G.jsx)(`h1`,{children:A?_(A.title):`Playback unavailable`}),(0,G.jsx)(`p`,{className:`watchErrorCopy`,children:`This episode’s source is still being prepared. Check again in a moment — the episode list is already loaded.`}),(0,G.jsxs)(`div`,{className:`watchErrorActions`,children:[(0,G.jsx)(No,{type:`button`,onClick:()=>et(e=>e+1),children:`Check again`}),(0,G.jsx)(D,{to:`/info/${l}`,className:`ghostButton`,children:`View series details`})]})]})]}):(0,G.jsx)(G.Fragment,{children:(0,G.jsx)(Kr,{animeId:Number(l),episode:ve?Number(k.number):0,lang:W||`sub`,malId:A?.malId,banner:y,poster:mn,onReady:gn,suppressPoster:_n&&!P,onPosterHidden:bn,srcOverride:Gt?.url??null,srcOverrideType:Gt?.type??null,subsOverride:Gt?.subs??null,headersOverride:Gt?.headers??null,onEpisodeEnd:Qt,onPrevEpisode:$t,onNextEpisode:en,onPlaybackStart:Xt,animeTitle:_(A?.title),animeTitleInfo:A?.title,hasPrev:Ot>0,hasNext:Ot>=0&&Ot<x.length-1,lightsOn:_t,embedded:je!=="default",embeddedUrl:Ne,aspectRatio:pt?`21/9`:`16/9`,serversSub:I,serversDub:L,selectedServer:R,onSelectServer:Kt,onPlayingSource:qt})}):ce?(0,G.jsxs)(`section`,{className:`watchErrorStage`,"aria-label":`Playback starting slowly`,children:[y?(0,G.jsx)(`img`,{className:`watchErrorArt`,src:y,alt:``}):null,(0,G.jsx)(`div`,{className:`watchErrorShade`}),(0,G.jsxs)(`div`,{className:`watchErrorContent`,children:[(0,G.jsx)(`p`,{className:`watchErrorKicker`,children:`Player`}),(0,G.jsx)(`h1`,{children:A?_(A.title):`Playback is taking too long`}),(0,G.jsx)(`p`,{className:`watchErrorCopy`,children:`The source list has not answered yet. Check the backend connection or try again.`}),(0,G.jsxs)(`div`,{className:`watchErrorActions`,children:[(0,G.jsxs)(Eo,{type:`button`,onClick:()=>{le(!1),et(e=>e+1)},children:[(0,G.jsx)(f,{"aria-hidden":`true`}),` Try again`]}),(0,G.jsx)(D,{to:`/info/${l}`,className:`ghostButton`,children:`View series details`})]})]})]}):null]});return(0,G.jsxs)(uo,{className:_t?`dimmed-background`:void 0,children:[(0,G.jsx)(fo,{}),_t&&(0,G.jsx)(`div`,{className:`dimmed-overlay`,role:`presentation`,onClick:()=>vt(!1),children:(0,G.jsx)(`span`,{className:`lights-dismiss-hint`,"aria-hidden":`true`,children:`Click anywhere or press Esc to turn the lights off`})}),A&&A.status===`Not yet aired`&&A.trailer?(0,G.jsxs)(`div`,{style:{textAlign:`center`},children:[(0,G.jsx)(`strong`,{children:(0,G.jsx)(`h2`,{children:`Time Remaining:`})}),A&&A.nextAiringEpisode&&K!==`Airing now or aired`?(0,G.jsxs)(`p`,{children:[(0,G.jsx)(E,{}),` `,K]}):(0,G.jsx)(`p`,{children:`Unknown`}),A.trailer&&(0,G.jsx)(Io,{src:`https://www.youtube.com/embed/${A.trailer.id}`,allow:`accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture`,allowFullScreen:!0})]}):C?(0,G.jsxs)(`section`,{className:`watchErrorStage`,"aria-label":`Playback unavailable`,children:[(0,G.jsx)(`img`,{className:`watchErrorArt`,src:y||A?.bannerImage||A?.cover||A?.image||``,alt:``}),(0,G.jsx)(`div`,{className:`watchErrorShade`}),(0,G.jsxs)(`div`,{className:`watchErrorContent`,children:[(0,G.jsxs)(`p`,{className:`watchErrorKicker`,children:[A?.type||`Episode`,` · Episode`,` `,Q]}),(0,G.jsx)(`h1`,{children:A?_(A.title):`Playback unavailable`}),(0,G.jsx)(`p`,{className:`watchErrorCopy`,children:`The player is waiting for a streaming source. This is a backend connection issue, not a problem with the episode itself.`}),(0,G.jsxs)(`div`,{className:`watchErrorActions`,children:[(0,G.jsxs)(Eo,{type:`button`,onClick:()=>{w(!1),O(e=>e+1)},children:[(0,G.jsx)(f,{"aria-hidden":`true`}),` Try again`]}),(0,G.jsx)(D,{to:`/info/${l}`,className:`ghostButton`,children:`View series details`}),(0,G.jsx)(D,{to:`/`,className:`ghostButton`,children:`Home`})]})]})]}):we?(0,G.jsxs)(wo,{children:[(0,G.jsx)(`h2`,{children:wt?`This movie has not premiered yet`:J?`This anime has not started airing yet`:Dt?`That episode is not out yet`:(0,G.jsxs)(G.Fragment,{children:[`No episodes found `,`:(`]})}),(wt||J||Dt)&&(0,G.jsx)(To,{children:wt?`Time travel still has not been invented—sorry, we cannot screen a movie that has not premiered. It will appear here the moment it is officially released.`:J?`Time travel still has not been invented—sorry, we cannot stream an anime that has not started airing. It will appear here the moment it officially premieres.`:`Time travel still has not been invented—sorry, we cannot stream an episode from the future. It will appear here the moment it is officially released.`}),(0,G.jsx)(Po,{children:De&&(0,G.jsx)(`img`,{src:De,alt:`404 Error`})}),(0,G.jsx)(Rt,{})]}):(0,G.jsxs)(`div`,{className:`watchShell`,children:[!we&&(0,G.jsxs)(`aside`,{className:`watchEpisodeRail`,"aria-label":`Episodes`,"data-open":yt?`true`:`false`,children:[(0,G.jsxs)(`div`,{className:`watchEpisodeRailHead`,children:[(0,G.jsx)(`h2`,{children:`Episodes`}),(0,G.jsx)(`span`,{children:x.length}),(0,G.jsx)(`button`,{type:`button`,className:`watchEpisodeToggle`,"aria-expanded":yt,"aria-controls":`watch-episode-list`,"aria-label":yt?`Collapse episodes`:`Expand episodes`,onClick:()=>bt(e=>!e),children:(0,G.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,G.jsx)(`path`,{d:`m6 9 6 6 6-6`})})})]}),(0,G.jsx)(`div`,{id:`watch-episode-list`,className:`watchEpisodeRailBody`,children:An})]}),(0,G.jsxs)(`div`,{className:`watchMain`,children:[(0,G.jsxs)(`div`,{className:`watchStage`,children:[(0,G.jsx)(po,{"data-theater-mode":pt?`true`:`false`,children:!we&&Mn}),!we&&jn]}),(0,G.jsxs)(`div`,{className:`watchBelow`,children:[(0,G.jsxs)(mo,{children:[(0,G.jsxs)(ho,{$videoPlayerWidth:t,children:[En,Dn]}),A&&(0,G.jsxs)(`aside`,{className:`watchAbout`,children:[(0,G.jsx)(`img`,{className:`watchAboutPoster`,src:A.image||A.cover,alt:``,loading:`lazy`}),(0,G.jsxs)(`div`,{className:`watchAboutContent`,children:[(0,G.jsx)(`p`,{className:`watchAboutKicker`,children:`About this title`}),(0,G.jsx)(`h2`,{children:_(A.title)}),(0,G.jsx)(`p`,{className:`watchAboutCopy`,children:(A.description||``).replace(/<[^>]+>/g,` `).replace(/\s+/g,` `).trim().slice(0,360)}),(0,G.jsxs)(`div`,{className:`watchAboutMeta`,children:[A.type?(0,G.jsx)(`span`,{children:A.type}):null,A.releaseDate?(0,G.jsx)(`span`,{children:A.releaseDate}):null,A.totalEpisodes?(0,G.jsxs)(`span`,{children:[A.totalEpisodes,` episodes`]}):null,A.rating?(0,G.jsxs)(`span`,{children:[Math.round(A.rating*10),` / 100`]}):null]})]})]})]}),A&&(0,G.jsx)(`div`,{className:`watchRelated`,children:(0,G.jsx)(si,{animeData:A})}),kn]})]})]})]})},$o=()=>{let e=a(),t=Ie();return(0,G.jsx)(Bo,{resetKey:e.pathname,onGoHome:()=>t(`/home`),children:(0,G.jsx)(Qo,{})})};export{$o as default};