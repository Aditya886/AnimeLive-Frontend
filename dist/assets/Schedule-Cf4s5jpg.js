import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{i as t,t as n}from"./vendor-D0RUMPTR.js";import{F as r,Jt as i,L as a,N as o,P as s,Sr as c,W as l,dr as u,f as ee,n as te,r as ne,u as re}from"./index-DKS3h29T.js";import{i as ie,o as ae}from"./io5-Dyhf62gr.js";import{n as oe,t as se}from"./edgeFade-BE_12LgD.js";import{t as ce}from"./PageHero-CYIr7vqW.js";var d=e(t(),1),f=n(),le=s.div`
  --animation-duration: 0.4s;
  --animation-timing: ease-in-out;
  --animation-easing: ease-in-out;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  max-width: 125rem;
  margin: 0 auto;
`,ue=s.h1`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
`,de=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
  justify-content: flex-end;
  margin-top: -0.75rem;
  padding-top: 0;
`,fe=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
`,pe=s.div`
  display: flex;
  gap: 0.375rem;
  align-items: center;
`,me=s.span`
  min-width: 9.5rem;
  font-size: 1rem;
  font-weight: 700;
  color: var(--global-text);
  text-align: center;
`,p=s.button`
  display: inline-flex;
  gap: 0.4rem;
  align-items: center;
  justify-content: center;
  height: 2.25rem;
  padding: 0 0.65rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--global-text);
  cursor: pointer;
  background: var(--global-div);
  border: 1px solid var(--global-border-color);
  border-radius: var(--radius-sm);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      border-color: var(--global-text-muted);
    }
  }
  &:active {
    transform: scale(0.97);
  }
  &:disabled {
    cursor: default;
    opacity: 0.5;
    transform: none;
  }
`,he=s.div`
  display: flex;
  gap: 0.25rem;
  padding: 0.25rem;
  background: var(--global-div);
  border: 1px solid var(--global-border-color);
  border-radius: var(--radius-pill);
`,ge=s.button`
  display: inline-flex;
  gap: 0.4rem;
  align-items: center;
  padding: 0.4rem 0.85rem;
  font-size: 0.85rem;
  font-weight: 600;
  font-family: var(--app-font-family);
  color: ${({$active:e})=>e?`var(--primary-accent-contrast)`:`var(--global-text-muted)`};
  cursor: pointer;
  background: ${({$active:e})=>e?`var(--global-text)`:`transparent`};
  border: none;
  border-radius: var(--radius-pill);

  @media (max-width: 500px) {
    span {
      /* icons only on tight screens */
      display: none;
    }
  }
`,_e=s.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
  width: 100%;
`,ve=s.div`
  padding: 0.25rem 0 0.5rem;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--global-text-muted);
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,ye=s.button`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-height: 7rem;
  padding: 0.45rem;
  overflow: hidden;
  font-family: var(--app-font-family);
  text-align: left;
  cursor: pointer;
  background: ${({$selected:e})=>e?`var(--global-tertiary-bg)`:`var(--global-div)`};
  border: 1px solid
    ${({$selected:e,$isToday:t})=>e?`var(--primary-accent)`:t?`var(--global-text-muted)`:`transparent`};
  border-radius: var(--radius-sm);
  opacity: ${({$dim:e})=>e?.45:1};
  transition:
    background-color 0.2s ease-in-out,
    border-color 0.2s ease-in-out,
    opacity 0.2s ease-in-out;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      border-color: var(--global-text-muted);
    }
  }
  &:active {
    transform: scale(0.98);
  }

  @media (max-width: 500px) {
    min-height: 4.5rem;
    padding: 0.3rem;
  }
`,be=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.5rem;
  height: 1.5rem;
  padding: 0 0.3rem;
  font-size: 0.78rem;
  font-weight: 700;
  color: ${({$isToday:e})=>e?`var(--primary-accent-contrast)`:`var(--global-text-muted)`};
  background: ${({$isToday:e})=>e?`var(--global-text)`:`transparent`};
  border-radius: var(--radius-sm);
`,xe=s.span`
  position: absolute;
  top: 0.375rem;
  right: 0.375rem;
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--global-text-muted-strong);
`,Se=s.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  min-height: 0;
  flex: 1;
  overflow: hidden;
`,Ce=s.img`
  width: 100%;
  height: 1.9rem;
  object-fit: cover;
  background: var(--global-primary-skeleton);
  border-radius: var(--radius-xs);
  transition: transform 0.25s ease-in-out;

  /* Backward reference is safe: DayCell is declared above. */
  ${ye}:hover & {
    transform: scale(1.04);
  }

  @media (max-width: 500px) {
    height: 1.3rem;
  }
`,we=s.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  align-items: center;
  justify-content: space-between;
  padding: 0.7rem 0;
  margin: 0;
  border-bottom: 1px solid var(--line-soft);
`,Te=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
`,m=s.button`
  display: inline-flex;
  gap: 0.4rem;
  align-items: center;
  justify-content: center;
  min-height: 2.15rem;
  padding: 0 0.75rem;
  font-size: 0.72rem;
  font-weight: 620;
  color: var(--global-text);
  cursor: pointer;
  white-space: nowrap;
  background: transparent;
  border: 1px solid var(--line-soft);
  border-radius: 999px;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      border-color: var(--global-text-muted);
    }
  }
  &:active {
    transform: scale(0.98);
  }
  &:disabled {
    cursor: default;
    opacity: 0.6;
  }
`,Ee=s.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: stretch;
  justify-content: center;
  width: 100%;
  overflow: auto hidden;
  text-align: center;
  scrollbar-width: none;

  ${se}

  &::-webkit-scrollbar {
    display: none;
  }
`,De=s.div`
  display: flex;
  gap: 0.45rem;
  align-items: center;
  justify-content: center;
  width: max-content;
  min-width: 100%;
  margin: 0 auto;
  text-align: center;
  user-select: none;

  @media (max-width: 720px) {
    justify-content: flex-start;
  }
`,Oe=s.button`
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 0.1rem;
  align-items: center;
  justify-content: center;
  min-width: 3.9rem;
  min-height: 3.2rem;
  padding: 0.4rem 0.65rem;
  font-family: var(--app-font-family);
  color: ${({$selected:e})=>e?`var(--primary-accent-contrast)`:`var(--global-text-muted)`};
  cursor: pointer;
  background: ${({$selected:e})=>e?`var(--global-text)`:`var(--surface-1)`};
  border: 1px solid
    ${({$selected:e})=>e?`var(--global-text)`:`var(--line-soft)`};
  border-radius: 0.8rem;
  transition:
    color 160ms ease,
    background-color 160ms ease,
    border-color 160ms ease,
    transform 160ms ease;

  span {
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  b {
    font-size: 1rem;
    font-weight: 700;
    line-height: 1;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: ${({$selected:e})=>e?`var(--primary-accent-contrast)`:`var(--global-text)`};
      border-color: var(--line-strong);
    }
  }

  &:active {
    transform: scale(0.96);
  }
`,h=s.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  border-radius: var(--radius-md);
`,ke=s.h3`
  margin: 0;
  font-size: clamp(1.15rem, 2vw, 1.5rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  color: var(--global-text);
`,g=s.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`,_=s.div`
  display: flex;
  gap: 0.45rem;
  align-items: center;
  font-size: 0.78rem;
  font-weight: 720;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--global-text-muted);

  svg {
    color: var(--schedule-airing-color);
  }
`,v=s.div`
  display: flex;
  flex-direction: row;
  gap: 1rem;
`,y=s.div`
  position: relative;
  flex-shrink: 0;
  width: 0.15rem;
  margin-left: 0.375rem;
  background-color: var(--schedule-airing-color);
  border-radius: 0.1rem;
`,b=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  width: 100%;
`,x=s.div`
  color: var(--global-text);
`,S=s.div`
  position: relative;
  display: grid;
  flex-grow: 1;
  grid-template-columns: 3.8rem minmax(0, 1fr);
  gap: 0.65rem;
  align-items: stretch;
  overflow: hidden;
  min-height: 5rem;
  padding: 0.45rem;
  color: var(--global-text);
  background-color: var(--surface-1);
  border-radius: 0.85rem;
  outline: 1px solid var(--line-soft);
  transition:
    color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    transform 0.15s ease-in-out;
  --animation-duration: 0.6s;
  --animation-timing: ease-in-out;
  --animation-easing: ease-in-out;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--schedule-card-hover-color, var(--primary-accent));
      outline: 1px solid
        var(
          --schedule-card-hover-outline-color,
          var(--schedule-card-hover-color, var(--line-strong))
        );
      transform: translateY(-2px);
    }
  }
`,Ae=s.div`
  position: relative;
  z-index: var(--z-index-above);
  align-self: stretch;
  width: 3.8rem;
  min-width: 3.8rem;
  height: 4.1rem;
  min-height: 4.1rem;
  overflow: hidden;
  border-radius: 0.55rem;
  background: var(--surface-3);
`,C=s.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,w=s.div`
  position: relative;
  z-index: var(--z-index-above);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  align-content: flex-start;
  align-items: flex-start;
  justify-content: center;
  width: 100%;
  min-width: 0;
  min-height: 100%;
  padding: 0.15rem 0.3rem 0.15rem 0;
`,je=s.strong`
  display: -webkit-box;
  width: 100%;
  overflow: hidden;
  font-size: 0.84rem;
  font-weight: 620;
  line-height: 1.35;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`,Me=s(c)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  text-decoration: none;
`,T=s.div`
  flex: 0 1 22rem;
  min-width: 18rem;
  max-width: 22rem;
  transition: width 0.4s ease-in-out;

  @media (max-width: 1000px) {
    width: 50%;
  }
  @media (max-width: 800px) {
    width: 100%;
    min-width: 0;
    max-width: unset;
  }
`,Ne=({entry:e,index:t=0})=>{let n=e.anime,r=String(n?.id??``),i=n?.title,o=n?.color&&n.color!==`#999999`?{"--schedule-card-hover-color":n.color,"--schedule-card-hover-outline-color":n.color}:void 0,s=l({id:r,title:i}),c=a(i),u=[i?.english,i?.romaji,i?.native].filter((e,t,n)=>e&&n.indexOf(e)===t).join(` — `);return(0,f.jsx)(T,{children:(0,f.jsx)(Me,{to:s,children:(0,f.jsxs)(S,{className:`animFadeIn`,style:{...o,"--animation-delay":`${Math.min(t,8)*30}ms`},children:[(0,f.jsx)(Ae,{children:n?.image?(0,f.jsx)(C,{src:n.image,alt:a(i)}):null}),(0,f.jsxs)(w,{children:[(0,f.jsxs)(`span`,{className:`scheduleEpisodeLabel`,children:[`Episode `,e.episode]}),(0,f.jsx)(je,{title:u,children:c})]})]})})})},E=o`
  0%,
  100% {
    background-color: var(--global-primary-skeleton);
  }
  25%,
  75% {
    background-color: var(--global-secondary-skeleton);
  }
  50% {
    background-color: var(--global-primary-skeleton);
  }
`,D=r`
  background-color: var(--global-primary-skeleton);
  animation: ${E} 2.5s ease-in-out infinite;
  @media (prefers-reduced-motion: reduce) {
    animation: none;
    background-color: var(--global-secondary-skeleton);
  }
`,Pe=s.div`
  min-height: 7rem;
  border-radius: var(--radius-sm);
  ${D}

  @media (max-width: 500px) {
    min-height: 4.5rem;
  }
`,O=s.div`
  flex: 1;
  min-width: 20rem;
  max-width: 50%;
  /* Gated + transform-based: no layout animation, no phantom hover on touch. */
  @media (hover: hover) and (pointer: fine) {
    &:hover {
      transform: translateX(0.25rem);
    }
  }

  @media (max-width: 1000px) {
    width: 50%;
  }
  @media (max-width: 800px) {
    width: 100%;
    max-width: unset;
  }
`,k=s.div`
  position: relative;
  display: flex;
  gap: 0.5rem;
  min-height: 4.5rem;
  overflow: hidden;
  background-color: var(--global-div);
  border-radius: var(--radius-md);
  outline: 1px solid var(--global-border-color);
`,Fe=s.div`
  position: absolute;
  top: 0;
  right: 0;
  width: 80%;
  height: 100%;
  opacity: 0.9;
  ${D}
`,Ie=s.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(-70deg, transparent -200%, var(--global-div) 80%);
`,A=s.div`
  position: absolute;
  right: 0.25rem;
  bottom: 0.25rem;
  z-index: var(--z-index-sticky);
  width: 3.1rem;
  height: 1.25rem;
  border-radius: var(--radius-xs);
  ${D}
`,j=s.div`
  position: relative;
  z-index: var(--z-index-above);
  width: 3.5rem;
  min-width: 3.5rem;
  height: 4.5rem;
  min-height: 4.5rem;
  border-radius: var(--radius-sm);
  box-shadow: 0 0 10px var(--global-shadow, rgba(0, 0, 0, 0.35));
  ${D}
`,M=s.div`
  position: relative;
  z-index: var(--z-index-above);
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.45rem;
  justify-content: center;
`,N=s.div`
  width: 72%;
  height: 0.95rem;
  border-radius: var(--radius-xs);
  ${D}
`,P=s.div`
  width: 50%;
  height: 0.75rem;
  border-radius: var(--radius-xs);
  ${D}
`,F=()=>(0,f.jsx)(O,{children:(0,f.jsxs)(k,{children:[(0,f.jsx)(Fe,{}),(0,f.jsx)(Ie,{}),(0,f.jsx)(A,{}),(0,f.jsx)(j,{}),(0,f.jsxs)(M,{children:[(0,f.jsx)(N,{}),(0,f.jsx)(P,{})]})]})}),Le=s.div`
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  z-index: var(--z-index-modal);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  max-width: 20rem;
  padding: 0.75rem 1rem;
  font-size: 0.9rem;
  color: var(--global-text);
  background-color: var(--global-card-bg);
  border: 1px solid var(--global-border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--global-card-shadow);
  animation: fadeIn 0.3s ease-in-out;
`,Re=4e3,ze=`HOME_TAB_STATE`,Be=`schedule view`,Ve=()=>{try{let e=sessionStorage.getItem(ze);if(!e)return null;let t=JSON.parse(e);return t&&typeof t==`object`?t:null}catch{return null}},He=e=>{let t=e?.selectedDay;if(typeof t!=`string`)return new Date;let n=new Date(t);return Number.isNaN(n.getTime())?new Date:n},I=e=>{let t=e.match(/(\d{1,2})[:\s](\d{2})/);if(!t)return null;let n=parseInt(t[1],10),r=parseInt(t[2],10),i=/PM/i.test(e);return i&&n!==12&&(n+=12),!i&&n===12&&(n=0),n*60+r},Ue=e=>[...e].sort((e,t)=>{let n=I(e),r=I(t);return n===null||r===null?e.localeCompare(t):n-r}),We=(e,t)=>{let[n,r]=e.split(` `),[i,a]=(n??``).split(`:`),o=Number(i),s=Number(a);if(Number.isNaN(o)||Number.isNaN(s))return new Date(t);r===`PM`&&o!==12&&(o+=12),r===`AM`&&o===12&&(o=0);let c=new Date(t);return c.setHours(o,s,0,0),c},Ge=e=>Array.from({length:e},()=>{let e=Math.floor(Math.random()*12)+1,t=Math.floor(Math.random()*60),n=Math.random()<.5?`AM`:`PM`;return`${e}:${String(t).padStart(2,`0`)} ${n}`}),L=e=>({"--schedule-airing-color":e}),R=e=>{let t=new Date(e.getFullYear(),e.getMonth(),1);return t.setHours(0,0,0,0),t},Ke=e=>{let t=new Date(e);return t.setDate(t.getDate()-t.getDay()),t.setHours(0,0,0,0),Array.from({length:42},(e,n)=>{let r=new Date(t);return r.setDate(r.getDate()+n),r})},qe=[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],Je=3,Ye=4,Xe=5,z=()=>{let[e]=(0,d.useState)(Ve),[t,n]=(0,d.useState)(()=>He(e)),[r,a]=(0,d.useState)(`list`),[o,s]=(0,d.useState)(()=>R(new Date)),[c,l]=(0,d.useState)(null),[se,S]=(0,d.useState)(!0),[Ae,C]=(0,d.useState)(!1),[w,je]=(0,d.useState)(null),[Me,T]=(0,d.useState)(!0),[E,D]=(0,d.useState)(null),[O,k]=(0,d.useState)(!1),[Fe,Ie]=(0,d.useState)(()=>new Date),[A,j]=(0,d.useState)([]),M=(0,d.useRef)(0),N=(0,d.useRef)([]),P=(0,d.useRef)(null),I=(0,d.useRef)(!1),z=(0,d.useRef)(null),Ze=oe(z),{nsfwEnabled:Qe}=ee();ne({title:`Anime Schedule — Airing Calendar | Aniraku`,description:`Check the latest anime airing schedule on Aniraku. Find out what anime episodes are airing today and this season.`,canonicalPath:`/schedule`,jsonLd:te(`Schedule`,`/schedule`)});let $e=e=>{let t=Ve(),n={activeTab:t?.activeTab??`newest`,pages:t?.pages,selectedDay:t?.selectedDay??null,timestamp:Date.now(),...e};try{sessionStorage.setItem(ze,JSON.stringify(n))}catch{}},B=e=>{n(e),$e({selectedDay:e.toISOString()}),R(e).toDateString()!==o.toDateString()&&s(R(e))},et=e=>{a(e);try{localStorage.setItem(Be,e)}catch{}};(0,d.useEffect)(()=>{let t=e?.selectedDay;typeof t==`string`&&Number.isNaN(new Date(t).getTime())&&$e({selectedDay:null})},[]),(0,d.useEffect)(()=>{let e=new Date,r=new Date(e.getFullYear(),e.getMonth(),e.getDate()+1).getTime()-e.getTime(),i=new Date;i.setHours(0,0,0,0);let a=new Date(t);a.setHours(0,0,0,0);let o=window.setTimeout(()=>{a.getTime()===i.getTime()&&n(new Date)},Math.max(0,r+50));return()=>window.clearTimeout(o)},[t]),(0,d.useEffect)(()=>{let e=window.setInterval(()=>Ie(new Date),6e4);return()=>window.clearInterval(e)},[]);let V=R(o).toDateString();(0,d.useEffect)(()=>{if(r!==`calendar`||c&&c.key===V)return;let e=++M.current,t=Math.floor(o.getTime()/1e3),n=new Date(o.getFullYear(),o.getMonth()+1,1),a=Math.floor(n.getTime()/1e3),s=Math.ceil((a-t)/Ye);S(!0),(async()=>{try{let n=Array.from({length:Ye},(e,n)=>({greater:t+n*s,lesser:Math.min(t+(n+1)*s,a)})),r=await Promise.all(n.map(async e=>{let t=[];for(let n=1;n<=Xe;n++){let{entries:r,hasNextPage:a}=await i(e.greater,e.lesser,n,50);if(t.push(...r),!a||r.length===0)break}return t}));if(e!==M.current)return;l({key:V,entries:r.flat()}),C(!1)}catch(t){if(e!==M.current)return;console.error(`Schedule calendar failed:`,t),C(!0),D(`Failed to load airing schedule`),k(!0)}finally{e===M.current&&S(!1)}})()},[V]);let tt=e=>{let t=new Date(e);return t.setDate(t.getDate()-t.getDay()),t.setHours(0,0,0,0),t},H=tt(t).toDateString();(0,d.useEffect)(()=>{if(r!==`list`||w&&w.key===H)return;let e=++M.current,n=tt(t),a=Math.floor(n.getTime()/1e3),o=a+604800;T(!0),(async()=>{try{let t=[];for(let n=1;n<=40;n++){let{entries:r,hasNextPage:s}=await i(a,o,n,50);if(e!==M.current)return;if(t.push(...r),!s||r.length===0)break}if(e!==M.current)return;je({key:H,entries:t}),D(null)}catch(t){if(e!==M.current)return;console.error(`Schedule failed:`,t),D(`Failed to load airing schedule`),k(!0)}finally{e===M.current&&T(!1)}})()},[H,t,w,r]),(0,d.useEffect)(()=>{if(!O)return;let e=window.setTimeout(()=>k(!1),Re);return()=>window.clearTimeout(e)},[O]);let U=(0,d.useMemo)(()=>{let e=r===`calendar`?c?.key===V?c.entries:[]:w?.key===H?w.entries:[];return new Set(re(e.map(e=>e.anime),Qe).map(e=>e?.id))},[r,c,V,w,H,Qe]),W=!!c&&c.key===V,G=(0,d.useMemo)(()=>{let e=new Map;if(!W||!c)return e;for(let t of c.entries){if(!U.has(t.anime?.id))continue;let n=new Date(t.airingAt*1e3).toDateString(),r=e.get(n);r?r.push(t):e.set(n,[t])}return e},[W,c,U]),K=!!w&&w.key===H,q=(0,d.useMemo)(()=>!K||!w?[]:w.entries.filter(e=>U.has(e.anime?.id)&&new Date(e.airingAt*1e3).toDateString()===t.toDateString()),[K,w,t,U]),nt=(0,d.useMemo)(()=>G.get(t.toDateString())??[],[G,t]),J=(E||!K||Me)&&q.length===0;(0,d.useEffect)(()=>{r===`list`&&J&&A.length===0&&j(Ge(5))},[r,J,A.length]);let Y=(0,d.useMemo)(()=>{let e={};for(let t of q){let n=new Date(t.airingAt*1e3),r=new Date(n);r.setMinutes(0,0,0);let i=r.toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`});e[i]||(e[i]=[]),e[i].push(t)}return e},[q]),rt=(0,d.useMemo)(()=>Ue(Object.keys(Y)),[Y]),it=e=>{let n=Y[e]?.[0]?.airingAt;return(n==null?We(e,t):new Date(n*1e3))<=Fe?`var(--primary-accent)`:`var(--global-text-muted)`},X=(0,d.useMemo)(()=>{let e=new Date,n=new Date(e);n.setDate(n.getDate()-1);let r=new Date(e);r.setDate(r.getDate()+1);let i=e.getDay(),a=new Date(e),o=(6-i+7)%7,s=i===6||i===0;a.setDate(a.getDate()+o+(s?7:0));let c=new Date(e),l=(i+6)%7;c.setDate(c.getDate()-l-7);let u=t.toDateString();return{nextWeekend:a,isYesterday:u===n.toDateString(),isToday:u===e.toDateString(),isTomorrow:u===r.toDateString(),isNextWeekend:u===a.toDateString(),isPreviousWeek:u===c.toDateString()}},[t]),at=()=>{let e=new Date;e.setDate(e.getDate()-1),B(e)},ot=()=>{let e=new Date;e.setDate(e.getDate()+1),B(e)},st=()=>{let e=new Date,t=(e.getDay()+6)%7;e.setDate(e.getDate()-t-7),B(e)},ct=()=>B(new Date(X.nextWeekend)),lt=e=>{let n=new Date(t);n.setDate(n.getDate()+e),B(n)},ut=e=>{let t=new Date(o);t.setMonth(t.getMonth()+e),s(R(t))},dt=e=>{if(e.touches.length!==1)return;let t=e.touches[0];P.current={x:t.clientX,y:t.clientY},I.current=!0},ft=e=>{if(!I.current||!P.current)return;let t=e.touches[0],n=t.clientX-P.current.x,r=t.clientY-P.current.y;Math.abs(r)>Math.abs(n)*1.2&&(I.current=!1)},pt=e=>{let t=P.current;if(!I.current||!t){I.current=!1,P.current=null;return}let n=e.changedTouches[0];if(I.current=!1,P.current=null,!n)return;let r=n.clientX-t.x,i=n.clientY-t.y;Math.abs(r)>Math.abs(i)&&Math.abs(r)>60&&lt(r<0?1:-1)},Z=(0,d.useMemo)(()=>{let e=new Date(t);return e.setDate(e.getDate()-e.getDay()),e.setHours(0,0,0,0),Array.from({length:7},(t,n)=>{let r=new Date(e);return r.setDate(r.getDate()+n),r})},[t]);(0,d.useEffect)(()=>{if(r!==`list`)return;let e=Z.findIndex(e=>e.toDateString()===t.toDateString());N.current[e]?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`center`})},[Z,t,r]);let mt=new Date().toDateString(),ht=t.toDateString(),gt=(0,d.useMemo)(()=>Ke(o),[o]),_t=!W&&!Ae,vt=r===`calendar`?nt:q,Q=(0,d.useMemo)(()=>{if(r!==`calendar`)return null;let e={};for(let t of vt){let n=new Date(t.airingAt*1e3),r=new Date(n);r.setMinutes(0,0,0);let i=r.toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`});e[i]||(e[i]=[]),e[i].push(t)}return e},[r,vt]),$=(0,d.useMemo)(()=>Q?Ue(Object.keys(Q)):[],[Q]);return(0,f.jsxs)(le,{className:`animFadeIn`,children:[(0,f.jsx)(ue,{children:`Anime Airing Schedule`}),(0,f.jsx)(ce,{title:`Airing Schedule`,sub:`This week’s episodes, sorted by the hour they land. Pick a day, then a time.`}),(0,f.jsx)(de,{style:{display:`none`},children:(0,f.jsxs)(fe,{children:[r===`calendar`&&(0,f.jsxs)(pe,{"aria-label":`Month navigation`,children:[(0,f.jsx)(p,{onClick:()=>ut(-1),"aria-label":`Previous month`,title:`Previous month`,children:`‹`}),(0,f.jsx)(me,{"aria-live":`polite`,children:o.toLocaleDateString(`en-US`,{month:`long`,year:`numeric`})}),(0,f.jsx)(p,{onClick:()=>ut(1),"aria-label":`Next month`,title:`Next month`,children:`›`}),(0,f.jsx)(p,{onClick:()=>{s(R(new Date)),B(new Date)},"aria-label":`Jump to today`,title:`Today`,children:`Today`})]}),(0,f.jsxs)(he,{role:`group`,"aria-label":`Schedule view`,children:[(0,f.jsxs)(ge,{$active:r===`calendar`,onClick:()=>et(`calendar`),"aria-pressed":r===`calendar`,children:[(0,f.jsx)(ie,{"aria-hidden":`true`}),(0,f.jsx)(`span`,{children:`Calendar`})]}),(0,f.jsxs)(ge,{$active:r===`list`,onClick:()=>et(`list`),"aria-pressed":r===`list`,children:[(0,f.jsx)(ae,{"aria-hidden":`true`}),(0,f.jsx)(`span`,{children:`List`})]})]})]})}),r===`calendar`?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(_e,{role:`grid`,"aria-label":`Monthly airing calendar`,children:[qe.map(e=>(0,f.jsx)(ve,{role:`columnheader`,children:e},e)),_t?Array.from({length:35},(e,t)=>(0,f.jsx)(Pe,{"aria-hidden":`true`},t)):gt.map(e=>{let t=e.toDateString(),n=G.get(t)??[],r=e.getMonth()===o.getMonth(),i=t===mt,a=t===ht,s=n.slice(0,Je).map(e=>e.anime?.cover||e.anime?.image).filter(Boolean),c=Math.max(0,n.length-Je);return(0,f.jsxs)(ye,{role:`gridcell`,$selected:a,$isToday:i,$dim:!r,onClick:()=>B(e),"aria-label":`${e.toLocaleDateString(`en-US`,{weekday:`long`,month:`long`,day:`numeric`})}${n.length?`, ${n.length} episodes`:``}${a?`, selected`:``}`,"aria-pressed":a,children:[(0,f.jsx)(be,{$isToday:i,children:e.getDate()}),c>0&&(0,f.jsxs)(xe,{children:[`+`,c]}),s.length>0&&(0,f.jsx)(Se,{"aria-hidden":`true`,children:s.map((e,t)=>(0,f.jsx)(Ce,{src:e,alt:``,loading:`lazy`,decoding:`async`},t))})]},t)})]}),(0,f.jsxs)(`section`,{"aria-label":`Selected day airings`,children:[(0,f.jsx)(ke,{"aria-live":`polite`,children:t.toLocaleDateString(`en-US`,{weekday:`long`,month:`long`,day:`numeric`})}),se&&nt.length===0?(0,f.jsx)(h,{children:Array.from({length:2},(e,t)=>(0,f.jsx)(F,{},t))}):$.length>0?(0,f.jsx)(h,{children:$.map(e=>{let t=it(e);return(0,f.jsxs)(g,{children:[(0,f.jsxs)(_,{style:L(t),children:[(0,f.jsx)(u,{}),e]}),(0,f.jsxs)(v,{children:[(0,f.jsx)(y,{style:L(t)}),(0,f.jsx)(b,{children:Q?.[e].map((e,t)=>(0,f.jsx)(Ne,{entry:e,index:t},`${e.anime.id}-${e.episode}-${e.airingAt}`))})]})]},e)})}):(0,f.jsx)(x,{children:`No anime airing on this day.`})]})]}):(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(we,{"aria-label":`Schedule navigation`,children:[(0,f.jsxs)(Te,{children:[(0,f.jsx)(m,{onClick:at,disabled:X.isYesterday,title:`Yesterday`,children:`Yesterday`}),(0,f.jsx)(m,{onClick:()=>B(new Date),disabled:X.isToday,title:`Today`,children:`Today`}),(0,f.jsx)(m,{onClick:ot,disabled:X.isTomorrow,title:`Tomorrow`,children:`Tomorrow`})]}),(0,f.jsxs)(Te,{children:[(0,f.jsx)(m,{onClick:st,disabled:X.isPreviousWeek,title:`Previous week (Monday)`,children:`Previous week`}),(0,f.jsx)(m,{onClick:ct,disabled:X.isNextWeekend,title:`Next weekend (Saturday)`,children:`Next weekend`})]})]}),(0,f.jsx)(Ee,{ref:z,"data-fade":Ze,children:(0,f.jsx)(De,{children:Z.map((e,n)=>{let r=e.toDateString()===t.toDateString();return(0,f.jsxs)(Oe,{type:`button`,ref:e=>{N.current[n]=e},$selected:r,onClick:()=>B(e),"aria-pressed":r,"aria-label":e.toLocaleDateString(`en-US`,{weekday:`long`,month:`long`,day:`numeric`}),children:[(0,f.jsx)(`span`,{children:e.toLocaleDateString(`en-US`,{weekday:`short`})}),(0,f.jsx)(`b`,{children:e.getDate()})]},e.toISOString())})})}),(0,f.jsxs)(`div`,{className:`railHeader`,style:{marginTop:`0.4rem`},children:[(0,f.jsx)(ke,{"aria-live":`polite`,children:t.toLocaleDateString(`en-US`,{weekday:`long`,month:`long`,day:`numeric`})}),(0,f.jsxs)(`span`,{className:`scheduleCount`,children:[Object.values(Y).flat().length,` episode`,Object.values(Y).flat().length===1?``:`s`]})]}),(0,f.jsx)(h,{onTouchStart:dt,onTouchMove:ft,onTouchEnd:pt,children:J?A.map((e,t)=>(0,f.jsxs)(g,{children:[(0,f.jsxs)(_,{style:L(`var(--global-text-muted)`),children:[(0,f.jsx)(u,{}),e]}),(0,f.jsxs)(v,{children:[(0,f.jsx)(y,{style:L(`var(--global-text-muted)`)}),(0,f.jsx)(b,{children:Array.from({length:3}).map((e,t)=>(0,f.jsx)(F,{},t))})]})]},`${e}-${t}`)):rt.length>0?rt.map(e=>{let t=it(e);return(0,f.jsxs)(g,{children:[(0,f.jsxs)(_,{style:L(t),children:[(0,f.jsx)(u,{}),e]}),(0,f.jsxs)(v,{children:[(0,f.jsx)(y,{style:L(t)}),(0,f.jsx)(b,{children:Y[e].map((e,t)=>(0,f.jsx)(Ne,{entry:e,index:t},`${e.anime.id}-${e.episode}-${e.airingAt}`))})]})]},e)}):(0,f.jsx)(x,{children:`No anime airing on this day.`})})]}),O&&E&&(0,f.jsxs)(Le,{role:`alert`,children:[(0,f.jsx)(`strong`,{children:E}),(0,f.jsx)(`span`,{children:`Please try again later.`})]})]})};export{z as default};