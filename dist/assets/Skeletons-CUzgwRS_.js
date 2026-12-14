import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{F as t,N as n,P as r}from"./index-GOoQLbOh.js";import{i,t as a}from"./vendor-D0RUMPTR.js";var o=e(i(),1),s=`aniraku:track-counts`,c=864e5,l=216e5,u=new Set,d=new Map,f=null;function p(){u.forEach(e=>e())}function m(){try{let e=localStorage.getItem(s);if(!e)return{};let t=JSON.parse(e);return t&&typeof t==`object`?t:{}}catch{return{}}}function h(e){f=e;try{localStorage.setItem(s,JSON.stringify(e))}catch{}p()}function g(){return f===null&&(f=m()),f}function _(e){let t=String(e||``);return t?g()[t]??null:null}function v(e){let t=e.missing?l:c;return!e.ts||Date.now()-e.ts>t}var y=3,b=[],x=0;function S(e){return new Promise((t,n)=>{let r=()=>{x+=1,e().then(t,n).finally(()=>{--x;let e=b.shift();e&&e()})};x<y?r():b.push(r)})}function C(e,t,n={}){let r=String(e||``);if(!r||typeof window>`u`)return Promise.resolve(null);let i=g(),a=i[r],o=d.get(r);if(o)return o;if(!n.force&&a&&!v(a))return Promise.resolve(a);let s=(async()=>{try{let e=await(n.priority?w(t,r):S(()=>w(t,r)));if(e.status===404)return i[r]={sub:0,dub:0,ts:Date.now(),missing:!0},i[r];if(e.status!==200)throw Error(`track fetch ${e.status}`);let a=e.data,o=Math.max(0,Math.floor(Number(a?.sub)||0)),s=Math.max(0,Math.floor(Number(a?.dub)||0));return i[r]={sub:o,dub:s,ts:Date.now()},i[r]}catch{return a??null}finally{d.delete(r),h(i)}})();return d.set(r,s),s}async function w(e,t){let n=await fetch(`${e.replace(/\/+$/,``)}/api/v1/anime/${encodeURIComponent(t)}/track`,{headers:{Accept:`application/json`},cache:`default`}),r=null;try{r=await n.json()}catch{}return{status:n.status,data:r}}function T(e,t,n,r){let i=String(e||``),a=Math.floor(Number(t)||0);if(!i||a<=0||!n&&!r)return;let o=g(),s=o[i],c=s?{...s,missing:!1}:{sub:0,dub:0,ts:Date.now()};o[i]={...c,sub:n?Math.max(c.sub,a):c.sub,dub:r?Math.max(c.dub,a):c.dub,ts:Date.now()},h(o)}function E(e){return u.add(e),u.size===1&&typeof window<`u`&&window.addEventListener(`storage`,D),()=>{u.delete(e),u.size===0&&typeof window<`u`&&window.removeEventListener(`storage`,D)}}function D(e){e.key===s&&(f=null,p())}var O=6048e5;function k(e,t){let n=String(e||``),r=Math.floor(Number(t)||0);if(!n||r<=0)return!1;let i=_(n);return!i||i.missing?!1:i.dub>0?i.dub<r:Date.now()-i.ts<=O}var A={sub:0,dub:0,ts:0,missing:!0};function j(e){let t=String(e||``);return(0,o.useSyncExternalStore)(E,()=>t?g()[t]??null:null,()=>null)}function M(e){let t=String(e||``);return(0,o.useSyncExternalStore)(E,()=>t?g()[t]??A:A,()=>A)}var N=a(),P=n`
  0% {
    opacity: 0;
    transform: scale(0.96);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`,F=n`
  0% {
    transform: translateX(-120%);
  }
  100% {
    transform: translateX(220%);
  }
`,I=t`
  position: relative;
  overflow: hidden;
  background-color: var(--global-primary-skeleton);

  &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 45%;
    background: linear-gradient(
      100deg,
      transparent 0%,
      var(--global-secondary-skeleton) 45%,
      var(--global-secondary-skeleton) 55%,
      transparent 100%
    );
    transform: translateX(-120%);
    animation: ${F} 1.6s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
      opacity: 0;
    }
    background-color: var(--global-secondary-skeleton);
  }
`,L=r.div`
  ${I}
  border-radius: var(--radius-md);
`;r(L)`
  width: 100%;
  aspect-ratio: 133 / 184;
`;var R=r(L)`
  width: ${e=>e.width??`100%`};
  height: ${e=>e.height??`1rem`};
  border-radius: var(--radius-pill);
`,z=r.div`
  /* One-shot entrance — the sweep belongs to the box surfaces (status),
     not the whole card. */
  @media (prefers-reduced-motion: no-preference) {
    animation: ${P} 0.2s ease-out 1;
  }
  display: flex;
  flex-direction: column;
  width: 100%;
`,B=r.div`
  ${I}
  width: 100%;
  aspect-ratio: 133 / 184;
  border-radius: var(--radius-md);
`,V=r.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding: 0.5rem 0;
  height: 3.75rem;
`;r.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 2rem;
`,r.div`
  width: 2rem;
  height: 2rem;
  border: 3px solid var(--global-border-color);
  border-top-color: var(--primary-accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 2.4s;
  }
`,r.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  padding: 1rem;
  color: var(--global-text-muted);
  font-size: 0.875rem;
`;var H=()=>(0,N.jsxs)(z,{children:[(0,N.jsx)(B,{}),(0,N.jsxs)(V,{children:[(0,N.jsx)(R,{height:`1.25rem`}),(0,N.jsx)(R,{width:`55%`,height:`0.75rem`})]})]}),U=()=>(0,N.jsx)(L,{style:{width:`100%`,height:`100%`,minHeight:`20rem`}});r.div`
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #050706;
  border: 1px solid var(--line-soft);
  border-radius: 1rem;
`,r.span`
  display: grid;
  place-items: center;
  width: 4.2rem;
  height: 4.2rem;
  border: 1px solid rgba(244, 241, 234, 0.24);
  border-radius: 50%;
  background: rgba(244, 241, 234, 0.08);

  &::before {
    content: '';
    width: 0;
    height: 0;
    margin-left: 0.25rem;
    border-top: 0.62rem solid transparent;
    border-bottom: 0.62rem solid transparent;
    border-left: 0.95rem solid rgba(244, 241, 234, 0.9);
  }

  @media (prefers-reduced-motion: no-preference) {
    animation: ${P} 0.4s ease-out 1;
  }
`,r.div`
  position: absolute;
  right: 0.9rem;
  bottom: 0.9rem;
  left: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`,r(L)`
  height: 0.3rem;
  border-radius: 999px;
  background: rgba(244, 241, 234, 0.14);
`,r.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
`,r(L)`
  height: 2.2rem;
  border-radius: 999px;
  background: rgba(244, 241, 234, 0.1);
`;var W=r.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.75rem;
`,G=r.div`
  display: flex;
  gap: 0.6rem;
  align-items: center;
  padding: 0.55rem 0.7rem;
  background: var(--global-tertiary-bg);
  border-radius: var(--radius-sm);
`,K=r(L)`
  flex: 0 0 auto;
  width: 3.4rem;
  height: 2rem;
  border-radius: 0.4rem;
`,q=r.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.4rem;
  min-width: 0;
`,J=({rows:e=8})=>(0,N.jsx)(W,{role:`status`,"aria-label":`Loading episodes`,children:Array.from({length:e},(e,t)=>(0,N.jsxs)(G,{children:[(0,N.jsx)(K,{}),(0,N.jsxs)(q,{children:[(0,N.jsx)(R,{width:`72%`,height:`0.68rem`}),(0,N.jsx)(R,{width:`42%`,height:`0.52rem`})]})]},t))}),Y=r.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
`,X=r(L)`
  width: 100%;
  height: 16rem;
  border-radius: 1rem;
`,Z=r.div`
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;

  @media (max-width: 640px) {
    flex-direction: column;
  }
`,Q=r(L)`
  flex: 0 0 auto;
  width: 11rem;
  aspect-ratio: 2 / 3;
  border-radius: 0.75rem;
`,$=r.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.7rem;
  min-width: 0;
  padding-top: 0.5rem;
`,ee=()=>(0,N.jsxs)(Y,{role:`status`,"aria-label":`Loading title`,children:[(0,N.jsx)(X,{}),(0,N.jsxs)(Z,{children:[(0,N.jsx)(Q,{}),(0,N.jsxs)($,{children:[(0,N.jsx)(R,{width:`60%`,height:`2rem`}),(0,N.jsx)(R,{width:`40%`,height:`0.9rem`}),(0,N.jsx)(R,{width:`80%`,height:`0.8rem`}),(0,N.jsx)(R,{width:`100%`,height:`0.8rem`}),(0,N.jsx)(R,{width:`90%`,height:`0.8rem`}),(0,N.jsx)(R,{width:`30%`,height:`2.4rem`})]})]})]});export{C as a,j as c,U as i,M as l,ee as n,k as o,H as r,T as s,J as t};