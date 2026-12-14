import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{An as t,P as n,dn as r,pn as i,rr as a}from"./index-GOoQLbOh.js";import{i as o,t as s}from"./vendor-D0RUMPTR.js";import{n as c,t as l}from"./client-CDfHraBL.js";var u=e(o(),1),d=s(),f=`aniraku:tac-login-notice-dismissed`,p=n.div`
  position: fixed;
  inset: 0;
  z-index: 1400;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.65);
`,m=n.div`
  position: relative;
  width: min(26rem, 100%);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);
  background: var(--global-card-bg);
  color: var(--global-text);
  padding: 1.25rem 1.25rem 1rem;
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.55);
`,h=n.button`
  position: absolute;
  top: 0.6rem;
  right: 0.6rem;
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--global-text-muted);
  cursor: pointer;
  &:hover {
    color: var(--global-text);
  }
`,g=n.h2`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 2rem 0.6rem 0;
  font-size: 1.05rem;
  line-height: 1.3;
`,_=n.p`
  margin: 0 0 1rem;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--global-text-muted);
  & strong {
    color: var(--global-text);
    font-weight: 600;
  }
`,v=n.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.6rem;
`,y=n.button`
  border: 0;
  border-radius: var(--global-border-radius);
  background: var(--primary-accent);
  color: #fff;
  font-size: 0.9rem;
  font-weight: 600;
  padding: 0.55rem 1.2rem;
  cursor: pointer;
`;function b(){try{return window.localStorage.getItem(f)===`1`}catch{return!0}}function x(){try{window.localStorage.setItem(f,`1`)}catch{}}function S(){let e=i()?.user!=null,[n,o]=(0,u.useState)(!1);if((0,u.useEffect)(()=>{if(!e||b())return;let t=window.setTimeout(()=>o(!0),1200);return()=>window.clearTimeout(t)},[e]),(0,u.useEffect)(()=>{if(n)return r(()=>o(!1))},[n]),!n)return null;let s=()=>{x(),o(!1)};return(0,d.jsx)(p,{onClick:()=>o(!1),children:(0,d.jsxs)(m,{role:`dialog`,"aria-modal":`true`,"aria-label":`Comments sign-in notice`,onClick:e=>e.stopPropagation(),children:[(0,d.jsx)(h,{type:`button`,onClick:s,"aria-label":`Dismiss`,children:(0,d.jsx)(a,{})}),(0,d.jsxs)(g,{children:[(0,d.jsx)(t,{"aria-hidden":`true`}),` Comments need a separate sign-in`]}),(0,d.jsxs)(_,{children:[`You're logged in to `,(0,d.jsx)(`strong`,{children:`Aniraku`}),`, but comments are powered by `,(0,d.jsx)(`strong`,{children:`The Anime Community`}),` — sign in there once on `,(0,d.jsx)(`strong`,{children:`this device`}),` to post and get your comment history back. You'll need to do it again on any new device.`]}),(0,d.jsx)(v,{children:(0,d.jsx)(y,{type:`button`,onClick:s,children:`Got it`})})]})})}async function C(e,t){let n=await c(`/api/v1/anime/${encodeURIComponent(String(e))}/ratings`,{method:`GET`,signal:t}),r=Array.isArray(n?.ratings)?n.ratings:[];return Object.fromEntries(r.map(e=>[Number(e.episode_number),Number(e.score)]))}async function w(e,t,n){await c(`/api/v1/anime/${encodeURIComponent(String(e))}/episode/${Math.floor(t)}/rating`,{method:`POST`,body:{score:n}})}var T=`aniraku-episode-ratings`;function E(e){return`${T}-${String(e)}`}function D(e){let t=Math.round(Number(e));return!Number.isInteger(t)||t<1||t>10?null:t}function O(e){let t=Object.values(e).map(e=>Math.round(Number(e))).filter(e=>Number.isInteger(e)&&e>=1&&e<=10);return t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):null}function k(e){try{let t=localStorage.getItem(E(e));if(!t)return{};let n=JSON.parse(t);if(!n||typeof n!=`object`)return{};let r={};for(let[e,t]of Object.entries(n)){let n=Math.floor(Number(e)),i=D(t);Number.isFinite(n)&&n>0&&i!==null&&(r[n]=i)}return r}catch{return{}}}function A(e,t){try{localStorage.setItem(E(e),JSON.stringify(t))}catch{}}async function j(e){let t=k(e),n=await M(e);if(!n)return t;let r={...t,...n},i=Object.entries(t).filter(([e])=>!(e in n));for(let[t,n]of i)await N(e,Number(t),n);if(i.length)try{localStorage.removeItem(E(e))}catch{}return r}async function M(e){try{return await C(e)}catch{return null}}async function N(e,t,n){try{return await w(e,t,n),!0}catch{return!1}}async function P({provider:e,animeId:t,score:n}){try{return await c(`/api/v1/sync/score`,{method:`PUT`,body:{provider:e,animeId:t,score:n}}),{ok:!0}}catch(e){return e instanceof l?{ok:!1,error:e.message}:{ok:!1,error:e?.message||`network error`}}}export{D as a,P as c,j as i,A as l,O as n,k as o,M as r,N as s,T as t,S as u};