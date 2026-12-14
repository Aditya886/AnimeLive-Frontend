import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{i as t,t as n}from"./vendor-D0RUMPTR.js";import{$ as r,Dt as i,Hn as a,Nt as o,P as s,Q as c,Sr as l,Y as u,_n as d,at as ee,bn as te,br as f,ct as ne,dt as p,fn as m,ft as re,gn as ie,hn as ae,hr as oe,ht as se,lt as ce,mt as le,nt as h,ot as ue,pn as de,pt as fe,r as pe,vn as me,wr as he,yn as ge}from"./index-VPuQ7Yq0.js";import{s as _e}from"./io5-BgW2TLqy.js";import{n as ve,r as ye,t as be}from"./providerTokenHealth-CqdyTgrx.js";import{n as g}from"./supabase-CEjhk6Jr.js";import{t as xe}from"./ProviderIcon-DB__jqWB.js";var _=e(t(),1);function Se(e){return f({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`},child:[{tag:`path`,attr:{fillRule:`evenodd`,clipRule:`evenodd`,d:`M16 9C16 11.2091 14.2091 13 12 13C9.79086 13 8 11.2091 8 9C8 6.79086 9.79086 5 12 5C14.2091 5 16 6.79086 16 9ZM14 9C14 10.1046 13.1046 11 12 11C10.8954 11 10 10.1046 10 9C10 7.89543 10.8954 7 12 7C13.1046 7 14 7.89543 14 9Z`,fill:`currentColor`},child:[]},{tag:`path`,attr:{fillRule:`evenodd`,clipRule:`evenodd`,d:`M12 1C5.92487 1 1 5.92487 1 12C1 18.0751 5.92487 23 12 23C18.0751 23 23 18.0751 23 12C23 5.92487 18.0751 1 12 1ZM3 12C3 14.0902 3.71255 16.014 4.90798 17.5417C6.55245 15.3889 9.14627 14 12.0645 14C14.9448 14 17.5092 15.3531 19.1565 17.4583C20.313 15.9443 21 14.0524 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12ZM12 21C9.84977 21 7.87565 20.2459 6.32767 18.9878C7.59352 17.1812 9.69106 16 12.0645 16C14.4084 16 16.4833 17.1521 17.7538 18.9209C16.1939 20.2191 14.1881 21 12 21Z`,fill:`currentColor`},child:[]}]})(e)}function v(){let e={};try{for(let t=0;t<localStorage.length;t+=1){let n=localStorage.key(t);if(!n||!n.toLowerCase().startsWith(`aniraku`))continue;let r=localStorage.getItem(n);if(r!=null)try{e[n]=JSON.parse(r)}catch{e[n]=r}}}catch{}return e}async function Ce(){let{data:e}=await g.auth.getUser(),t=e?.user??null,n=[],r=[];if(t){try{let{data:e}=await g.from(`bookmarks`).select(`id,anime_id,title,image,score,type,added_at,status,total_episodes`).eq(`user_id`,t.id);n=Array.isArray(e)?e:[]}catch{}try{r=await h(t.id)}catch{}}return{app:`Aniraku`,exportedAt:new Date().toISOString(),account:t?{id:t.id,email:t.email??null,createdAt:t.created_at??null,lastSignInAt:t.last_sign_in_at??null,emailConfirmedAt:t.email_confirmed_at??null}:null,bookmarks:{server:n,local:p()},watchHistory:{server:r,local:o()},preferences:v(),notes:[`Session tokens are excluded — this file never contains credentials.`,`Episode ratings are not included (they are stored per-title on the server).`]}}function we(e){let t=new Date().toISOString().slice(0,10),n=new Blob([JSON.stringify(e,null,2)],{type:`application/json`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`aniraku-data-${t}.json`,document.body.appendChild(i),i.click(),i.remove(),window.setTimeout(()=>URL.revokeObjectURL(r),4e3)}var y=n(),Te=s.h1`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,Ee=s.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 1.5rem;
  width: 100%;
  text-align: left;
`,De=s.header`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  padding: clamp(2rem, 5vw, 4.5rem) 0 clamp(1.25rem, 3vw, 2rem);
  border-bottom: 1px solid var(--line-soft);

  @media (max-width: 560px) {
    align-items: flex-start;
  }
`,Oe=s.div`
  display: flex;
  flex: 1 1 24rem;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.85rem;
  min-width: 0;

  .pageTitle {
    max-width: 16ch;
  }

  .pageLede {
    max-width: 52ch;
  }
`,ke=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
`,Ae=s.button`
  display: inline-flex;
  gap: 0.45rem;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0 1.05rem;
  color: var(--global-text);
  font-family: var(--app-font-family);
  font-size: 0.82rem;
  font-weight: 650;
  cursor: pointer;
  background: rgba(244, 241, 234, 0.06);
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-pill);
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    transform 160ms ease;

  &:hover {
    background: rgba(244, 241, 234, 0.11);
    border-color: rgba(244, 241, 234, 0.3);
  }
  &:active {
    transform: scale(0.97);
  }
`,je=s.div`
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: start;
  width: 100%;
  gap: 1rem;

  > * {
    min-width: 0;
  }

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,Me=s.div`
  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  gap: 0.6rem;
  padding: clamp(1.4rem, 2.5vw, 2rem);
  background:
    radial-gradient(
      130% 130% at 100% 0%,
      var(--primary-accent-dk-tr),
      transparent 58%
    ),
    var(--surface-1);
  border: 1px solid var(--line-soft);
  border-radius: 1.1rem;
  text-align: left;
  font-size: 0.9rem;

`,Ne=s.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
  width: 100%;
  margin-top: 0.85rem;
`,b=s.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 0.75rem 0.9rem;
  background: var(--global-div-tr);
  border: 1px solid var(--line-soft);
  border-radius: 0.75rem;

  strong {
    color: var(--global-text);
    font-size: 1.15rem;
    font-weight: 720;
    letter-spacing: -0.035em;
  }

  span {
    color: var(--global-text-muted);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
`,Pe=s.h2`
  margin: 0;
  color: var(--global-text);
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 760;
  letter-spacing: -0.045em;
  line-height: 1.05;
`,x=s.p`
  margin: 0;
  overflow-wrap: anywhere;
  color: var(--global-text-muted);
  font-size: 0.85rem;
`,Fe=s.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  flex-wrap: wrap;
`,Ie=s.span`
  display: inline-flex;
  align-items: center;
  padding: 3px 9px;
  color: var(--primary-accent-contrast);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.08em;
  background: var(--primary-accent);
  border-radius: var(--radius-pill);
`,Le=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: center;
  width: 100%;
  margin-top: 0.75rem;
`,Re=s.div`
  width: 100%;
  max-width: var(--page-max);
  margin: 0 auto;
  padding-bottom: 5rem;
`,ze=s.div`
  display: inline-flex;
  gap: 0.4rem;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0 1.15rem;
  color: var(--global-text);
  font-size: 0.82rem;
  font-weight: 650;
  cursor: pointer;
  background: rgba(244, 241, 234, 0.06);
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-pill);
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    transform 160ms ease;
  width: auto;

  &:hover,
  &:focus-visible {
    color: var(--global-text);
    background-color: rgba(244, 241, 234, 0.11);
    border-color: rgba(244, 241, 234, 0.3);
  }
  &:active {
    transform: scale(0.97);
  }

  .svg-wrapper {
    display: inline-flex;
    margin: 0;
    font-size: 1.05rem;
  }
`,Be=s.section`
  box-sizing: border-box;
  width: 100%;
  padding: clamp(1.35rem, 2.5vw, 2rem);
  text-align: left;
  background: var(--surface-1);
  border: 1px solid var(--line-soft);
  border-radius: 1.1rem;

  h3 {
    margin: 0 0 1.15rem;
    color: var(--global-text);
    font-size: 1.05rem;
    font-weight: 700;
    letter-spacing: -0.025em;
  }

  @media (max-width: 768px) {
    padding: 1.1rem;
  }
`,S=s.section`
  box-sizing: border-box;
  width: 100%;
  margin-top: 0.25rem;
  padding: clamp(1.35rem, 2.5vw, 2rem);
  text-align: left;
  background: var(--surface-1);
  border: 1px solid var(--line-soft);
  border-radius: 1.1rem;

  h3 {
    margin: 0 0 1rem;
    color: var(--global-text);
    font-size: 1.05rem;
    font-weight: 700;
    letter-spacing: -0.025em;
  }

  @media (max-width: 768px) {
    padding: 1.1rem;
  }
`,Ve=s.nav`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  width: 100%;
  padding: 0.35rem;
  overflow-x: auto;
  background: var(--global-div-tr);
  border: 1px solid var(--line-soft);
  border-radius: var(--radius-pill);
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`,He=s.button`
  flex: 0 0 auto;
  min-height: 2.75rem;
  padding: 0.45rem 1.15rem;
  color: var(--global-text-muted);
  font-family: var(--app-font-family);
  font-size: 0.84rem;
  font-weight: 650;
  white-space: nowrap;
  cursor: pointer;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  transition:
    color 160ms ease,
    background-color 160ms ease,
    border-color 160ms ease;

  &:hover,
  &:focus-visible {
    color: var(--global-text);
    background: rgba(244, 241, 234, 0.06);
  }

  &[data-active='true'] {
    color: var(--global-primary-bg);
    background: var(--global-text);
    border-color: var(--global-text);
  }
`,Ue=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin-bottom: 16px;

  .uploadPreview {
    width: 44px;
    height: 44px;
    object-fit: cover;
    border: 2px solid var(--primary-accent);
    border-radius: 10px;
  }

  .uploadHint {
    color: var(--global-text-muted);
    font-size: 12.5px;
    line-height: 1.45;
  }
`,We=s.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
  gap: 12px;
  max-height: 320px;
  overflow-y: auto;
  padding: 2px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(56px, 1fr));
    gap: 8px;
  }
`,Ge=s.button`
  width: 100%;
  aspect-ratio: 1 / 1;
  padding: 0;
  overflow: hidden;
  cursor: pointer;
  background: var(--global-secondary-bg);
  border: ${e=>e.$selected?`3px solid var(--primary-accent)`:`3px solid var(--global-border-color)`};
  border-radius: 12px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`,C=s.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1rem 1.1rem;
  margin-bottom: 0.65rem;
  background: var(--global-div-tr);
  border: 1px solid var(--line-soft);
  border-radius: 0.9rem;

  &:last-child {
    margin-bottom: 0;
  }
`,w=s.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  flex-wrap: wrap;
`,T=s.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.6rem;
  height: 2.6rem;
  background: ${e=>e.$connected?`var(--primary-accent)`:`var(--global-secondary-bg)`};
  border: 1px solid
    ${e=>e.$connected?`transparent`:`var(--line-soft)`};
  border-radius: 0.7rem;
`,E=s.div`
  flex: 1;
  min-width: 140px;
`,D=s.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
`,O=s.span`
  color: var(--global-text);
  font-size: 0.92rem;
  font-weight: 650;
  letter-spacing: -0.015em;
`,Ke=s.span`
  padding: 0.15rem 0.55rem;
  color: ${e=>e.$connected?`var(--ongoing)`:`var(--global-text-muted)`};
  font-size: 0.64rem;
  font-weight: 750;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  background: var(--global-secondary-bg);
  border: 1px solid
    ${e=>e.$connected?`var(--ongoing)`:`var(--line-soft)`};
  border-radius: var(--radius-pill);
`,k=s.div`
  margin-top: 0.2rem;
  color: var(--global-text-muted);
  font-size: 0.74rem;
`,qe=s.span`
  display: block;
  margin-top: 0.15rem;
  color: ${e=>e.$stale?`#fca5a5`:`var(--global-text-muted)`};
  font-size: 0.74rem;
`,A=s.div`
  display: flex;
  gap: 0.45rem;
  flex-wrap: wrap;
`,j=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0 1rem;
  color: ${e=>e.$primary?`#0b0d0b`:`var(--global-text)`};
  font-family: inherit;
  font-size: 0.78rem;
  font-weight: 650;
  cursor: pointer;
  background: ${e=>e.$primary?`var(--global-text)`:`rgba(244, 241, 234, 0.06)`};
  border: 1px solid
    ${e=>e.$primary?`transparent`:`var(--line-strong)`};
  border-radius: var(--radius-pill);
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    transform 160ms ease;

  &:hover:not(:disabled) {
    background: ${e=>e.$primary?`#fffdf8`:`rgba(244, 241, 234, 0.11)`};
    border-color: ${e=>e.$primary?`transparent`:`rgba(244, 241, 234, 0.3)`};
  }
  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:disabled {
    opacity: 0.6;
    cursor: wait;
  }
`,Je=s(l)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0 1rem;
  color: var(--global-text-muted-strong);
  font-size: 0.78rem;
  font-weight: 650;
  text-decoration: none;
  background: rgba(244, 241, 234, 0.06);
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-pill);
  transition:
    color 160ms ease,
    background-color 160ms ease;

  &:hover {
    color: var(--global-text);
    background: rgba(244, 241, 234, 0.11);
  }
`,M=s.div`
  margin-top: 0.65rem;
  padding: 0.55rem 0.8rem;
  color: ${e=>e.$tone===`error`?`var(--cancelled-indicator-color)`:`var(--ongoing)`};
  font-size: 0.78rem;
  line-height: 1.5;
  background: var(--global-secondary-bg);
  border: 1px solid
    ${e=>e.$tone===`error`?`var(--cancelled-indicator-color)`:`var(--ongoing)`};
  border-radius: 0.7rem;
`,Ye=s.div`
  margin-top: 0.65rem;
  padding: 0.8rem 0.9rem;
  font-size: 0.78rem;
  line-height: 1.5;
  background: var(--global-secondary-bg);
  border: 1px solid var(--not-yet-aired-indicator-color);
  border-radius: 0.7rem;

  p {
    margin: 0 0 0.65rem;
    color: var(--global-text);
  }
`,Xe=s.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 0.9rem 1rem;
  margin-top: 0.5rem;
  background: var(--global-div-tr);
  border: 1px solid var(--line-soft);
  border-radius: 0.8rem;

  h4 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin: 0 0 0.25rem;
    color: var(--global-text);
    font-size: 0.85rem;
  }

  p {
    margin: 0;
    color: var(--global-text-muted);
    font-size: 0.78rem;
  }
`,Ze=s.div`
  padding: 0.65rem 0.9rem;
  color: ${e=>e.$tone===`ok`?`var(--ongoing)`:`var(--cancelled-indicator-color)`};
  font-size: 0.82rem;
  line-height: 1.55;
  background: var(--global-div-tr);
  border: 1px solid
    ${e=>e.$tone===`ok`?`var(--ongoing)`:`var(--cancelled-indicator-color)`};
  border-radius: 0.7rem;
`,Qe=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.85rem;
  padding: 0 1.4rem;
  color: var(--global-primary-bg);
  font-family: var(--app-font-family);
  font-size: 0.86rem;
  font-weight: 700;
  cursor: pointer;
  background: var(--global-text);
  border: 0;
  border-radius: var(--radius-pill);
  transition:
    background-color 160ms ease,
    transform 160ms ease;

  &:hover:not(:disabled) {
    background: #fffdf8;
  }
  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:disabled {
    opacity: 0.65;
    cursor: wait;
  }
`,$e=s.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
  padding: clamp(2rem, 6vw, 3.5rem) 1rem;
  color: var(--global-text-muted);
  text-align: center;
  background: var(--global-div-tr);
  border: 1px solid var(--line-soft);
  border-radius: 1rem;

  p {
    margin: 0;
    line-height: 1.6;
  }

  .emptyActions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    justify-content: center;
  }
`,et=s.div`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
  width: min(38rem, 100%);
  margin: 0 auto;
  padding: clamp(2.5rem, 7vw, 5rem) 1.5rem;
  color: var(--global-text);
  text-align: center;
  background:
    radial-gradient(
      120% 130% at 50% 0%,
      var(--primary-accent-dk-tr),
      transparent 60%
    ),
    var(--surface-1);
  border: 1px solid var(--line-soft);
  border-radius: 1.25rem;

  > svg {
    color: var(--primary-accent);
  }

  h2 {
    margin: 0.5rem 0 0;
    font-size: clamp(1.5rem, 4vw, 2.1rem);
    font-weight: 760;
    letter-spacing: -0.04em;
  }

  p {
    max-width: 36ch;
    margin: 0;
    color: var(--global-text-muted);
    font-size: 0.9rem;
    line-height: 1.6;
  }

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 2.85rem;
    margin-top: 0.9rem;
    padding: 0 1.75rem;
    color: var(--global-primary-bg);
    font-size: 0.88rem;
    font-weight: 700;
    text-decoration: none;
    background: var(--global-text);
    border-radius: var(--radius-pill);
    transition: transform 160ms ease, background-color 160ms ease;
  }

  a:hover {
    background: #fffdf8;
  }

  a:active {
    transform: scale(0.97);
  }
`,tt=s.div`
  display: flex;
  gap: 0.4rem;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 3rem 0;
  color: var(--global-text-muted);
  font-size: 0.85rem;

  span {
    width: 0.5rem;
    height: 0.5rem;
    background-color: var(--primary-accent);
    border-radius: 50%;
    animation: profileDotPulse 1.2s ease-in-out infinite;
  }
  span:nth-child(2) {
    animation-delay: 0.2s;
  }
  span:nth-child(3) {
    animation-delay: 0.4s;
  }

  @keyframes profileDotPulse {
    0%,
    100% {
      opacity: 0.4;
      transform: scale(0.8);
    }
    50% {
      opacity: 1;
      transform: scale(1);
    }
  }
`,nt={color:`var(--global-text-muted)`,fontSize:13,marginBottom:20,lineHeight:1.6},rt={color:`var(--global-text-muted)`,fontSize:13,marginBottom:16,lineHeight:1.6},N=[{id:`profile`,label:`Profile`},{id:`avatars`,label:`Avatars`,authedOnly:!0},{id:`library`,label:`Library`}],P=()=>{pe({title:`Profile — Aniraku`,noindex:!0});let e=he(),t=de(),n=t?.user??null,o=t?.profile??null,s=t?.loading??!0,f=t?.signOut,p=t?.updateProfile,[h,v]=(0,_.useState)(``),[P,it]=(0,_.useState)(``),[at,ot]=(0,_.useState)(``),[st,ct]=(0,_.useState)(!1),[lt,F]=(0,_.useState)(``),[ut,I]=(0,_.useState)(`ok`),[dt,L]=(0,_.useState)([]),[ft,R]=(0,_.useState)(d),z=t?.refreshAvatar,B=t?.uploadedAvatarUrl??null,[V,H]=(0,_.useState)(!1),pt=(0,_.useRef)(null),mt=(0,_.useRef)(null),U=()=>{let e=B;e&&mt.current!==e&&(mt.current=e,z?.())},[W,G]=(0,_.useState)(()=>{let e=new URLSearchParams(window.location.search).get(`tab`);return N.some(t=>t.id===e)?e:`profile`}),[K,ht]=(0,_.useState)(null),[gt,q]=(0,_.useState)({}),[_t,J]=(0,_.useState)(``),[vt,yt]=(0,_.useState)(!1),[bt,xt]=(0,_.useState)(()=>ee()),St=(0,_.useRef)({}),[Ct,wt]=(0,_.useState)(()=>ue()),Tt=(0,_.useRef)({});(0,_.useEffect)(()=>le(e=>{xt({...e});for(let[t,n]of Object.entries(e)){let e=St.current[t];if(St.current[t]=n.status,e===`running`){if(n.status===`done`){let e=n.message??c({exported:n.exported,scores:n.scores,skipped:n.skipped,failed:n.failed,limited:!1});q(n=>({...n,[t]:{type:`ok`,text:e}})),m(e,{type:`success`})}else if(n.status===`error`){let e=n.message??`Export failed`;q(n=>({...n,[t]:{type:`error`,text:e}})),m(e,{type:`error`})}}}}),[]),(0,_.useEffect)(()=>se(e=>{wt({...e});for(let[t,n]of Object.entries(e)){let e=Tt.current[t];if(Tt.current[t]=n.status,e===`running`){if(n.status===`done`){let e=n.message??r({imported:n.imported,already:n.already,episodes:n.episodes,scores:n.scores,unmapped:n.unmapped,limited:!1});q(n=>({...n,[t]:{type:`ok`,text:e}})),m(e,{type:`success`}),Q(),Z()}else if(n.status===`error`){let e=n.message??`Import failed`;q(n=>({...n,[t]:{type:`error`,text:e}})),m(e,{type:`error`})}}}}),[]);let Y=!n;(0,_.useEffect)(()=>{!s&&Y&&N.find(e=>e.id===W)?.authedOnly&&G(`profile`)},[s,Y,W]);let Et=o?.username||h||``,X=o?.display_name||o?.username||`User`;(0,_.useEffect)(()=>{document.title=Y?`Profile · Aniraku`:`${X} · Profile · Aniraku`},[Y,X]),(0,_.useEffect)(()=>{o&&(v(o.username||``),it(o.display_name||``),ot(o.bio||``))},[o]);let Z=(0,_.useCallback)(()=>{n?g.from(`bookmarks`).select(`anime_id,title,image,status,total_episodes`).eq(`user_id`,n.id).then(({data:e,error:t})=>{if(t&&/column .* does not exist/i.test(t.message??``)){g.from(`bookmarks`).select(`anime_id,title,image`).eq(`user_id`,n.id).then(e=>{let t=(e.data||[]).map(e=>({id:Number(e.anime_id),title:String(e.title??``),image:String(e.image??``)}));L(t)},e=>console.error(`bookmarks fetch error:`,e));return}let r=(e||[]).map(e=>({id:Number(e.anime_id),title:String(e.title??``),image:String(e.image??``),status:i(e.status),total_episodes:e.total_episodes===null||e.total_episodes===void 0?null:Math.max(0,Math.floor(Number(e.total_episodes)))}));L(r)},e=>console.error(`bookmarks fetch error:`,e)):L([])},[n]);(0,_.useEffect)(()=>{Z()},[Z]),(0,_.useEffect)(()=>{if(!n)return;let e=!1;return te().then(t=>{!e&&t.length&&R(t)}).catch(()=>{}),()=>{e=!0}},[n?.id]),(0,_.useEffect)(()=>{if(W!==`avatars`||!n)return;let e=!1;return(async()=>{try{let t=await te();e||(R(t.length?t:d),yt(!0))}catch(t){console.error(`avatar library fetch error:`,t),e||(R(d),yt(!0))}})(),z?.(),()=>{e=!0}},[W,n?.id,z]);let Dt=async()=>{if(p){ct(!0),F(``);try{await p({username:h.trim().toLowerCase(),display_name:P.trim()||h.trim(),bio:at.trim()||null}),I(`ok`),F(`Profile updated`)}catch(e){I(`error`),F(e.message||`Failed to update`)}ct(!1)}},Ot=async e=>{if(p)try{await p({avatar_url:e.url}),I(`ok`),F(`Avatar updated`)}catch(e){I(`error`),F(e.message||`Failed to set avatar`)}},kt=async e=>{let t=e.target.files?.[0];if(e.target.value=``,t&&n){H(!0),F(``);try{await ie(n.id,t),await z?.(),I(`ok`),F(`Avatar uploaded`)}catch(e){I(`error`),F(e.message||`Failed to upload avatar`)}finally{H(!1)}}},At=async()=>{if(n){H(!0),F(``);try{await ae(n.id),await z?.(),I(`ok`),F(`Uploaded avatar removed`)}catch(e){I(`error`),F(e.message||`Failed to remove avatar`)}finally{H(!1)}}},[jt,Mt]=(0,_.useState)(!1),Nt=async()=>{if(!n)m(`Sign in to download your data.`,{type:`warning`});else{Mt(!0);try{we(await Ce()),m(`Data export downloaded.`,{type:`success`})}catch(e){m(e.message||`The export could not be built.`,{type:`error`})}finally{Mt(!1)}}},Q=(0,_.useCallback)(()=>{n&&ne().then(e=>{e&&ht(e)})},[n]);(0,_.useEffect)(()=>{W===`library`&&n&&Q(),W===`library`&&ce().then(e=>{e.fixed>0&&(Z(),Q())}).catch(()=>{})},[W,n,Q]);let Pt=e=>!!K?.[e]?.connected,Ft=e=>K?.[e]?.username||``,It=e=>{ue()[e]?.status===`running`?m(`Import from ${u[e]} is already running in the background`,{type:`warning`}):(q(t=>({...t,[e]:null})),fe(e))},Lt=e=>{J(``),ee()[e]?.status===`running`?m(`Export to ${u[e]} is already running in the background`,{type:`warning`}):(q(t=>({...t,[e]:null})),re(e))},Rt=async()=>{f&&(await f(),e(`/`))},zt=()=>e(`/settings`),$=B||me(o?.avatar_url)||ge((Et||`u`).charCodeAt(0)).url||void 0,Bt=n?.created_at?new Date(n.created_at).toLocaleDateString(void 0,{month:`short`,year:`numeric`}):null;return(0,y.jsxs)(Re,{children:[(0,y.jsx)(Te,{children:`Profile`}),(0,y.jsxs)(Ee,{children:[(0,y.jsxs)(De,{children:[(0,y.jsxs)(Oe,{children:[(0,y.jsx)(`p`,{className:`pageKicker`,children:`Account`}),(0,y.jsx)(`h2`,{className:`pageTitle`,children:`Your profile`}),(0,y.jsx)(`p`,{className:`pageLede`,children:Y?`Sign in to keep your list, watch history and ratings in sync on every device. Your shelves stay yours.`:`Your identity, avatars and connected services. Saved titles live on their own shelf in My List.`})]}),(0,y.jsxs)(ke,{children:[(0,y.jsx)(l,{to:`/lists`,className:`ghostButton`,children:`My List`}),(0,y.jsxs)(Ae,{type:`button`,onClick:zt,"aria-label":`Open settings`,children:[(0,y.jsx)(oe,{size:16,"aria-hidden":`true`}),`Settings`]})]})]}),(0,y.jsx)(Ve,{role:`tablist`,"aria-label":`Profile sections`,children:N.filter(e=>!e.authedOnly||!Y).map(e=>(0,y.jsx)(He,{type:`button`,role:`tab`,"data-active":String(W===e.id),"aria-current":W===e.id?`page`:void 0,onClick:()=>G(e.id),children:e.label},e.id))}),lt&&(0,y.jsx)(Ze,{$tone:ut,role:`status`,children:lt}),W===`profile`&&(s?(0,y.jsxs)(tt,{"aria-label":`Loading profile`,children:[(0,y.jsx)(`span`,{}),(0,y.jsx)(`span`,{}),(0,y.jsx)(`span`,{})]}):Y?(0,y.jsxs)(et,{children:[(0,y.jsx)(Se,{size:`3rem`,"aria-hidden":`true`}),(0,y.jsx)(`h2`,{children:`You are not logged in`}),(0,y.jsx)(`p`,{children:`Sign in to keep your library, history, and ratings in sync on every device.`}),(0,y.jsx)(l,{to:`/login`,children:`Log In`})]}):(0,y.jsxs)(je,{children:[(0,y.jsxs)(Me,{children:[(0,y.jsxs)(`div`,{className:`profileIdentity`,children:[(0,y.jsx)(`img`,{src:$,alt:`${X}'s avatar`,onError:U}),(0,y.jsxs)(`div`,{className:`profileIdentityCopy`,children:[(0,y.jsxs)(Fe,{children:[(0,y.jsx)(Pe,{children:X}),n.email_confirmed_at&&(0,y.jsx)(Ie,{children:`Verified`})]}),(0,y.jsxs)(x,{children:[`@`,Et]}),(0,y.jsx)(x,{children:n.email})]})]}),(0,y.jsxs)(Ne,{children:[(0,y.jsxs)(b,{children:[(0,y.jsx)(`strong`,{children:dt.length}),(0,y.jsx)(`span`,{children:`Saved titles`})]}),(0,y.jsxs)(b,{children:[(0,y.jsx)(`strong`,{children:Bt??`—`}),(0,y.jsx)(`span`,{children:`Member since`})]})]}),(0,y.jsxs)(Le,{children:[(0,y.jsx)(l,{to:`/lists`,className:`primaryButton profileActionPrimary`,children:`Open My List`}),(0,y.jsxs)(ze,{onClick:Rt,role:`button`,children:[`Sign Out`,(0,y.jsx)(`span`,{className:`svg-wrapper`,children:(0,y.jsx)(_e,{})})]})]})]}),(0,y.jsxs)(Be,{children:[(0,y.jsx)(`h3`,{children:`Edit profile`}),(0,y.jsx)(`p`,{className:`profileFormHint`,children:`This is how your name and bio appear across Aniraku.`}),(0,y.jsxs)(`div`,{className:`profileAvatarRow`,children:[(0,y.jsx)(`img`,{src:$,alt:``,onError:U}),(0,y.jsxs)(`div`,{className:`profileAvatarCopy`,children:[(0,y.jsx)(`strong`,{children:`Avatar`}),(0,y.jsx)(`span`,{children:`Upload your own photo or pick a preset from the avatar library.`})]}),(0,y.jsx)(`button`,{type:`button`,className:`ghostButton`,onClick:()=>G(`avatars`),children:`Change avatar`})]}),(0,y.jsxs)(`div`,{className:`profileFormGrid`,children:[(0,y.jsxs)(`label`,{className:`profileField`,htmlFor:`profile-username`,children:[(0,y.jsx)(`span`,{children:`Username`}),(0,y.jsx)(`input`,{id:`profile-username`,type:`text`,value:h,onChange:e=>v(e.target.value),maxLength:20})]}),(0,y.jsxs)(`label`,{className:`profileField`,htmlFor:`profile-display-name`,children:[(0,y.jsx)(`span`,{children:`Display name`}),(0,y.jsx)(`input`,{id:`profile-display-name`,type:`text`,value:P,onChange:e=>it(e.target.value)})]}),(0,y.jsxs)(`label`,{className:`profileField profileField--wide`,htmlFor:`profile-bio`,children:[(0,y.jsx)(`span`,{children:`Bio`}),(0,y.jsx)(`textarea`,{id:`profile-bio`,value:at,onChange:e=>ot(e.target.value),rows:3})]})]}),(0,y.jsx)(`div`,{className:`profileFormActions`,children:(0,y.jsx)(Qe,{onClick:Dt,disabled:st,children:st?`Saving…`:`Save Changes`})})]})]})),W===`avatars`&&!Y&&(0,y.jsxs)(S,{children:[(0,y.jsx)(`h3`,{children:`Choose an avatar`}),(0,y.jsx)(`p`,{style:rt,children:`Community presets from the Aniraku avatar library — or upload your own photo, visible only to your account.`}),(0,y.jsxs)(Ue,{children:[(0,y.jsx)(`input`,{ref:pt,type:`file`,accept:`image/jpeg,image/png,image/webp`,style:{display:`none`},onChange:kt}),(0,y.jsx)(`button`,{type:`button`,className:`ghostButton`,disabled:V,onClick:()=>pt.current?.click(),children:V?`Working…`:`Upload your own photo`}),B?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(`img`,{className:`uploadPreview`,src:B,alt:`Your uploaded avatar`,decoding:`async`,onError:U}),(0,y.jsx)(`button`,{type:`button`,className:`ghostButton`,disabled:V,onClick:At,children:`Remove uploaded photo`})]}):(0,y.jsx)(`span`,{className:`uploadHint`,children:`Square crop · JPG, PNG or WebP · private to your account`})]}),vt&&ft.length===0?(0,y.jsx)($e,{children:(0,y.jsx)(`p`,{children:`No avatars are currently available.`})}):(0,y.jsx)(We,{children:ft.map(e=>{let t=!B&&(o?.avatar_url===e.url||!!o?.avatar_url?.endsWith(e.name));return(0,y.jsx)(Ge,{type:`button`,$selected:t,title:e.name,"aria-label":`Use avatar ${e.name}`,"aria-pressed":t,onClick:()=>Ot(e),children:(0,y.jsx)(`img`,{src:e.url??void 0,alt:``,loading:`lazy`,decoding:`async`,onError:t=>{let n=ge(e.id).url;n&&(t.currentTarget.src=n)}})},e.name)})})]}),W===`library`&&(Y?(0,y.jsxs)(S,{children:[(0,y.jsx)(`h3`,{children:`Library`}),(0,y.jsx)(`p`,{style:{...nt,marginBottom:8},children:`Keep Aniraku in step with your MyAnimeList and AniList libraries. When you finish an episode here, your progress is pushed to every connected service.`}),(0,y.jsxs)(Xe,{children:[(0,y.jsxs)(`div`,{children:[(0,y.jsxs)(`h4`,{children:[(0,y.jsx)(a,{size:13,"aria-hidden":`true`}),` Sync needs an account`]}),(0,y.jsx)(`p`,{children:`Log in to connect your library and push watch progress automatically.`})]}),(0,y.jsx)(Je,{to:`/login`,children:`Log in`})]})]}):(0,y.jsxs)(S,{children:[(0,y.jsx)(`h3`,{children:`Library`}),(0,y.jsxs)(`p`,{style:nt,children:[`Move your list between Aniraku and your streaming accounts. Import pulls a provider's library into Aniraku — favorites with their list statuses (Watching, Plan to Watch, Completed, …), episode progress and scores (progress only advances, existing ratings are kept). Export writes each title's current status, watch progress and average score there, skipping titles that already match. Both use the connection from`,` `,(0,y.jsx)(l,{to:`/profile/settings`,style:{color:`var(--primary-accent)`},children:`Settings → Library Sync`}),`.`]}),[`mal`,`anilist`].map(e=>{let t=Pt(e),n=be(K?.[e]),r=gt[e],i=bt[e],a=Ct[e],o=i?.status===`running`,s=a?.status===`running`,c=o||s,l=_t===e;return(0,y.jsxs)(C,{children:[(0,y.jsxs)(w,{children:[(0,y.jsx)(T,{$connected:t,children:(0,y.jsx)(xe,{provider:e,size:22,color:t?`#fff`:`var(--global-text-muted)`})}),(0,y.jsxs)(E,{children:[(0,y.jsxs)(D,{children:[(0,y.jsx)(O,{children:u[e]}),(0,y.jsx)(Ke,{$connected:t,children:t?`Connected`:`Off`})]}),(0,y.jsx)(k,{children:t?`Ready as ${Ft(e)||`your account`}`:`Connect this account in Settings to import or export`}),t&&n.expiresAt?(0,y.jsx)(qe,{$stale:ye(n.expiresAt),children:ve(n.expiresAt)}):null]}),t?(0,y.jsxs)(A,{children:[(0,y.jsx)(j,{$primary:!0,type:`button`,disabled:c,onClick:()=>void It(e),children:s?`Importing…`:`Import list`}),(0,y.jsx)(j,{$primary:!1,type:`button`,disabled:c,onClick:()=>J(e),children:o?`Exporting…`:`Export`})]}):(0,y.jsx)(Je,{to:`/profile/settings`,children:`Connect in Settings`})]}),r&&(0,y.jsxs)(M,{$tone:r.type,role:`status`,children:[r.type===`error`?`⚠ `:`✓ `,r.text]}),s&&(0,y.jsxs)(M,{$tone:`ok`,role:`status`,children:[`Importing from `,u[e],` in the background… `,a.imported,` titles so far (chunk`,` `,a.chunks,`) — you can leave this page, the bell will notify you when it finishes.`,a.note?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(`br`,{}),a.note]}):null]}),o&&(0,y.jsxs)(M,{$tone:`ok`,role:`status`,children:[`Exporting to `,u[e],` in the background… `,i.exported,` titles so far (chunk`,` `,i.chunks,`) — you can leave this page, the bell will notify you when it finishes.`,i.note?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(`br`,{}),i.note]}):null]}),l&&(0,y.jsxs)(Ye,{children:[(0,y.jsxs)(`p`,{children:[`Add your Aniraku favorites to your`,` `,u[e],` library, preserving list status, watch progress and scores? Titles that already match are skipped.`]}),(0,y.jsxs)(A,{children:[(0,y.jsx)(j,{$primary:!0,type:`button`,disabled:c,onClick:()=>void Lt(e),children:o?`Exporting…`:`Yes, export`}),(0,y.jsx)(j,{$primary:!1,type:`button`,disabled:c,onClick:()=>J(``),children:`Cancel`})]})]})]},e)}),(0,y.jsx)(C,{children:(0,y.jsxs)(w,{children:[(0,y.jsx)(T,{$connected:!1,children:(0,y.jsx)(a,{size:18,"aria-hidden":`true`})}),(0,y.jsxs)(E,{children:[(0,y.jsx)(D,{children:(0,y.jsx)(O,{children:`Download my data`})}),(0,y.jsx)(k,{children:`One JSON file with your bookmarks, watch history and preferences — the same export the Aniraku app offers. Never contains credentials.`})]}),(0,y.jsx)(A,{children:(0,y.jsx)(j,{$primary:!0,type:`button`,disabled:jt,onClick:()=>void Nt(),children:jt?`Preparing…`:`Download JSON`})})]})})]}))]})]})};export{P as Profile,P as default};