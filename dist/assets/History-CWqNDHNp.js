import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{i as t,t as n}from"./vendor-D0RUMPTR.js";import{At as r,Mt as i,P as a,Sr as o,Wn as s,r as c,rt as l,st as u,ut as ee}from"./index-GOoQLbOh.js";import{a as d,n as te,r as ne}from"./io5-5H6hnqZG.js";import{n as f,t as p}from"./useWatchHistory-FYirEJPE.js";import{t as m}from"./ThemedSelect-B6Fw9bmo.js";import{t as re}from"./PageHero-DqK_hFeI.js";var h=e(t(),1),g=n(),_=20,v=36e5,y=864e5,ie=[{label:`Last watched`,value:`last-watched`},{label:`A-Z`,value:`a-z`},{label:`Progress`,value:`episode`},{label:`Air date`,value:`air-date`}];function b(e){let t=new Date(e);return new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime()}function ae(e,t=Date.now()){if(!e)return``;let n=Math.max(0,t-e);if(n<v)return`Just now`;let r=Math.round((b(t)-b(e))/y);return r===0?`Today`:r===1?`Yesterday`:n<7*y?`This week`:n<30*y?`Last 30 days`:n<182.5*y?`Over 1 month ago`:n<365*y?`Over 6 months ago`:`Over 1 year ago`}function x(e){let t=new Date,n=new Date(e),r=new Date(t.getFullYear(),t.getMonth(),t.getDate()),i=new Date(r.getTime()-y),a=new Date(n.getFullYear(),n.getMonth(),n.getDate());return a.getTime()===r.getTime()?`Today`:a.getTime()===i.getTime()?`Yesterday`:n.toLocaleDateString(void 0,{dateStyle:`long`})}function oe(e){let t=new Map;for(let n of e){let e=n.lastWatched?x(n.lastWatched):`Unknown date`,r=t.get(e);r?r.push(n):t.set(e,[n])}return t}function se(e){return{title:e.displayTitle,episode:e.episode.number??0,airTime:e.airTime,lastWatched:e.lastWatched}}function ce(e,t,n,r){let i=r===`asc`?1:-1;switch(n){case`a-z`:return i*e.title.localeCompare(t.title);case`episode`:return i*(e.episode-t.episode);case`air-date`:return i*(e.airTime-t.airTime);default:return i*(e.lastWatched-t.lastWatched)}}function le(e,t){if(!t)return!0;let n=t.toLowerCase();return e.titleEnglish.toLowerCase().includes(n)||e.titleRomaji.toLowerCase().includes(n)||e.displayTitle.toLowerCase().includes(n)}var ue=8e3,de=4e3,fe=1500;function S(e,t){try{let n=localStorage.getItem(e);return n===null?t:JSON.parse(n)??t}catch{return t}}var pe=a.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,me=a.h1`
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
`,he=a.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
`,ge=a.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 0;
`,_e=a.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  height: 100%;
`,C=a.div`
  display: flex;
  flex: 0 1 calc(50% - 0.25rem);
  min-width: 0;

  @media (max-width: 1000px) {
    flex-basis: 100%;
  }
`,w=a(C)`
  flex-basis: 100%;
`,ve=a(w)`
  flex: 0 1 15rem;
  gap: 0.5rem;
`,ye=a.button`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  padding: 0.5rem 0.75rem;
  font-family: inherit;
  color: var(--global-text);
  cursor: pointer;
  background-color: var(--global-div-tr);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);

  &:hover {
    border-color: var(--global-text);
  }

  &:active {
    transform: scale(0.9);
  }
`,be=a(w)`
  flex: 0 0 auto;
  box-sizing: border-box;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.55rem 0.8rem;
  font-size: 0.8rem;
  color: var(--global-text);
  background: var(--global-div-tr);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);
`,xe=a.span`
  text-align: start;
`,Se=a.span`
  position: relative;
  flex-shrink: 0;
  width: 2.25rem;
  height: 1.25rem;
  background: ${({$checked:e})=>e?`var(--primary-accent)`:`var(--global-div)`};
  border: 1px solid
    ${({$checked:e})=>e?`var(--primary-accent-bg)`:`var(--global-border-color)`};
  border-radius: 1rem;
  transition: background-color 0.2s ease;
`,Ce=a.span`
  position: absolute;
  top: 0.125rem;
  left: 0.125rem;
  width: 1rem;
  height: 1rem;
  background-color: ${({$checked:e})=>e?`var(--primary-accent-bg)`:`var(--global-text)`};
  border-radius: 50%;
  transition: 0.2s ease;
  transform: ${({$checked:e})=>e?`translate(0.975rem)`:`translate(0)`};
`,we=a.button`
  display: inline-flex;
  justify-content: center;
  padding: 0.5rem;
  font-family: inherit;
  cursor: pointer;
  background: transparent;
  border: none;
  border-radius: var(--global-border-radius);

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  &:active ${Se} {
    transform: scale(0.95);
  }
`,Te=a.input`
  box-sizing: border-box;
  flex: 1 1 16rem;
  width: auto;
  min-height: 2.8rem;
  padding: 0.7rem 0.9rem;
  font-family: inherit;
  font-size: 0.85rem;
  color: var(--global-text);
  background-color: var(--global-div-tr);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);

  &:focus,
  &:hover,
  &:active {
    background-color: var(--global-secondary-bg);
    border: 1px solid var(--global-text);
    outline: none;
  }
`,Ee=a.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
`,De=a.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(17.5rem, 1fr));
  gap: 1rem;
  align-items: start;

  @media (max-width: 600px) {
    grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr));
  }
`,Oe=a.section`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`,ke=a.div`
  position: sticky;
  top: 3.5rem;
  z-index: 1;
  display: flex;
  flex-direction: row;
  gap: 0.5rem;
  align-items: center;
  width: max-content;
  padding: 0.5rem 0.5rem 0.5rem 1rem;
  margin-bottom: -2.75rem;
  margin-left: 0.5rem;
  background-color: var(--global-div);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);
`,Ae=a.h2`
  display: flex;
  align-items: center;
  max-width: max-content;
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: var(--global-text);
`,je=a.span`
  display: inline-block;
  width: 100%;
  max-width: max-content;
  padding: 0.25rem 0.5rem;
  margin: 0;
  font-size: 0.85rem;
  font-weight: 400;
  color: var(--global-text-muted);
  background-color: var(--global-div-tr);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);
`,Me=a.span`
  font-size: 0.8rem;
  opacity: 0.5;
`,Ne=a.div`
  height: 1px;
`,T=a.div`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  border: 1px solid
    ${({$selected:e})=>e?`var(--primary-accent)`:`transparent`};
  border-radius: var(--radius-md);
  overflow: hidden;
  background-color: var(--global-card-bg);
  transition: border-color 0.15s ease-in-out;
`,E=a(o)`
  --card-overlay-inline-inset: 0.25rem;
  --card-overlay-top-inset: 0.25rem;
  --card-overlay-bottom-inset: 0.5rem;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: inherit;
  text-decoration: none;
  border-top-left-radius: var(--global-border-radius);
  border-top-right-radius: var(--global-border-radius);
`,D=a.img`
  width: 100%;
  height: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  transition:
    transform 0.35s ease,
    filter 0.25s ease;
`,O=a.div`
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: var(--z-index-above);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  font-size: 1.1rem;
  color: var(--primary-accent-contrast);
  background: var(--primary-accent);
  border-radius: var(--radius-pill);
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.9);
  transition:
    opacity 0.2s ease-in-out,
    transform 0.2s ease-in-out;
`,k=a.div`
  position: absolute;
  bottom: -0.05rem;
  left: 0;
  display: flex;
  align-items: center;
  width: 100%;
  height: 0.2rem;
`,A=a.div`
  width: 100%;
  height: 100%;
  background-color: #ffffff4d;
`,j=a.div`
  position: absolute;
  left: 0;
  height: 100%;
  background-color: var(--primary-accent);
`,M=a.div`
  position: absolute;
  top: var(--card-overlay-top-inset);
  right: var(--card-overlay-inline-inset);
  left: var(--card-overlay-inline-inset);
  display: flex;
  gap: 0.5rem;
  align-items: center;
`,N=a.div`
  position: absolute;
  right: var(--card-overlay-inline-inset);
  bottom: var(--card-overlay-bottom-inset);
  left: var(--card-overlay-inline-inset);
  display: flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: space-between;
`,P=a.span`
  padding: 0.2rem 0.45rem;
  font-size: 0.7rem;
  font-weight: 700;
  color: #fff;
  background-color: rgb(0 0 0 / 62%);
  border-radius: var(--radius-xs);
`,F=a(d)`
  display: block;
  padding: 0.15rem;
  font-size: 1rem;
  color: #000;
  background-color: #fff;
  border-radius: var(--global-border-radius);
  box-shadow: 1px 1px 5px #000;
  transition: transform 0.2s ease-in-out;
`,I=a.button`
  padding: 0.5rem;
  margin-top: -0.25rem;
  margin-right: -0.25rem;
  margin-left: auto;
  color: #fff;
  cursor: pointer;
  background: transparent;
  border: none;
  border-radius: var(--global-border-radius);
  opacity: 0.2;
  transform: scale(0.95);
  transition:
    opacity 0.2s ease-in-out,
    transform 0.2s ease-in-out;

  &:hover ${F} {
    color: #fff;
    background-color: #000;
    border: 1px solid white;
    transform: scale(0.95);
  }
`,L=a.input`
  position: absolute;
  top: 0.25rem;
  left: 0.25rem;
  z-index: 2;
  box-sizing: border-box;
  width: 1.25rem;
  height: 1.25rem;
  margin: 0;
  cursor: pointer;
  accent-color: var(--primary-accent);
  box-shadow: 0 1px 3px #000000a6;
`,R=a.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
  padding: 0.35rem;
  overflow: hidden;
  font-size: 0.8rem;
  font-weight: 500;
  text-overflow: ellipsis;
  white-space: nowrap;
  background-color: var(--global-div-tr);
  border-bottom-right-radius: var(--global-border-radius);
  border-bottom-left-radius: var(--global-border-radius);

  @media (max-width: 500px) {
    font-size: 0.75rem;
  }
`,z=a.p`
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,B=a(E)`
  &:hover {
    ${O} {
      box-shadow: 0 4px 8px #0000004d;
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }

    ${D} {
      filter: brightness(0.5);
      transform: scale(1.1);
    }

    ${I} {
      opacity: 1;
      transform: scale(1);
    }
  }
`,Pe=a.div`
  position: fixed;
  bottom: 1.5rem;
  left: 50%;
  z-index: var(--z-index-modal);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1.1rem;
  font-size: 0.85rem;
  color: var(--global-text);
  background-color: var(--global-div);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);
  box-shadow: 0 4px 8px #0000004d;
  transform: translateX(-50%);
`,Fe=a.div`
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.8rem;
  color: var(--global-text);
  background-color: var(--global-div);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);
`,Ie=a.label`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  user-select: none;
`,Le=a.input`
  box-sizing: border-box;
  width: 1rem;
  height: 1rem;
  margin: 0;
  cursor: pointer;
  accent-color: var(--primary-accent);
`,Re=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-left: auto;
`,ze=a.button`
  box-sizing: border-box;
  padding: 0.5rem 0.75rem;
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({$danger:e})=>e?`#ef4444`:`var(--global-text)`};
  cursor: pointer;
  background-color: ${({$danger:e,$armed:t})=>e?t?`rgba(239, 68, 68, 0.2)`:`rgba(239, 68, 68, 0.12)`:`var(--global-div-tr)`};
  border: 1px solid
    ${({$danger:e,$armed:t})=>e?t?`#ef4444`:`rgba(239, 68, 68, 0.4)`:`var(--global-border-color)`};
  border-radius: var(--global-border-radius);

  &:hover {
    background-color: ${({$danger:e})=>e?`rgba(239, 68, 68, 0.2)`:`var(--global-div-tr)`};
    border-color: ${({$danger:e})=>e?`#ef4444`:`var(--global-text)`};
  }

  &:active {
    transform: scale(0.97);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`,Be=a.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.6rem 0.75rem;
  font-size: 0.85rem;
  color: var(--global-text);
  background-color: var(--global-div);
  border: 1px solid var(--primary-accent);
  border-radius: var(--global-border-radius);
  box-shadow: 0 4px 8px #0000004d;
`,Ve=a.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,He=a.button`
  flex-shrink: 0;
  padding: 0.4rem 0.9rem;
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--primary-accent);
  cursor: pointer;
  background-color: var(--primary-accent-bg);
  border: 1px solid var(--primary-accent);
  border-radius: var(--global-border-radius);

  &:hover {
    color: var(--global-div);
    background-color: var(--primary-accent);
  }

  &:active {
    transform: scale(0.95);
  }
`,Ue=({entry:e,episodes:t,onRemove:n,onRemoveEpisode:r,selected:i,onToggleSelect:a})=>{c({title:`Watch History — Aniraku`,noindex:!0});let[l,u]=(0,h.useState)(!1),ee=t=>{t.preventDefault(),t.stopPropagation(),n(e.animeId)},te=e=>{e.preventDefault(),e.stopPropagation(),u(e=>!e)},ne=e.episode.number??0,f=ae(e.lastWatched),p=`min(100%, max(${Math.max(e.playback.percentage,5)}%, 3%))`,m=[...t??[]].sort((e,t)=>(Number(e?.number)||0)-(Number(t?.number)||0));return(0,g.jsxs)(T,{$selected:i,children:[(0,g.jsxs)(B,{to:e.watchPath,title:e.displayTitle,children:[(0,g.jsx)(D,{src:e.poster,alt:`Cover for ${e.displayTitle}`}),(0,g.jsx)(O,{"aria-label":`Play Episode`,children:(0,g.jsx)(s,{})}),(0,g.jsxs)(k,{children:[(0,g.jsx)(A,{}),(0,g.jsx)(j,{style:{width:p}})]}),(0,g.jsx)(M,{children:(0,g.jsx)(I,{type:`button`,onClick:ee,title:`Remove anime from history`,"aria-label":`Remove anime from history`,children:(0,g.jsx)(F,{"aria-hidden":!0})})}),(0,g.jsxs)(N,{children:[(0,g.jsxs)(P,{children:[`EP `,ne]}),f?(0,g.jsx)(P,{children:f}):null]})]}),(0,g.jsx)(L,{type:`checkbox`,checked:i,onChange:()=>a(e.animeId),"aria-label":`Select ${e.displayTitle}`}),(0,g.jsxs)(R,{children:[(0,g.jsx)(z,{children:e.displayTitle}),m.length>1&&(0,g.jsx)(`button`,{type:`button`,onClick:te,"aria-expanded":l,"aria-label":l?`Hide episodes`:`Show all ${m.length} episodes`,style:{marginTop:4,fontSize:12,color:`var(--global-text-muted)`,background:`none`,border:`none`,cursor:`pointer`,padding:0},children:l?`Hide episodes`:`${m.length} episodes ▾`})]}),l&&m.length>1&&(0,g.jsx)(`div`,{style:{padding:`0 8px 8px`,display:`flex`,flexDirection:`column`,gap:4},children:m.map(t=>{let n=Math.floor(Number(t?.number)||0);return n?(0,g.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:8,fontSize:12,color:`var(--global-text-muted)`},children:[(0,g.jsxs)(o,{to:e.watchPath.replace(/ep=\d+/,`ep=${n}`),style:{flex:1,overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`},title:String(t?.title??`Episode ${n}`),children:[`EP `,n,` — `,String(t?.title??`Episode ${n}`)]}),(0,g.jsx)(`button`,{type:`button`,onClick:t=>{t.preventDefault(),t.stopPropagation(),r(e.animeId,n)},title:`Remove episode ${n}`,"aria-label":`Remove episode ${n} of ${e.displayTitle}`,style:{background:`none`,border:`none`,cursor:`pointer`,color:`var(--global-text-muted)`,padding:2,display:`inline-flex`},children:(0,g.jsx)(d,{size:14,"aria-hidden":!0})})]},`${e.animeId}:${n}`):null})})]})},V=()=>{let{entries:e,episodesByAnime:t,removeEntry:n,removeEpisode:a,refresh:s,historyPaused:c,setHistoryPaused:d,order:v,setOrder:y}=f(),[b,ae]=(0,h.useState)(``),[x,C]=(0,h.useState)(`desc`),[w,T]=(0,h.useState)(_),[E,D]=(0,h.useState)(null),O=(0,h.useRef)(null),k=(0,h.useRef)(!1),[A,j]=(0,h.useState)(()=>new Set),[M,N]=(0,h.useState)(!1),[P,F]=(0,h.useState)(!1),[I,L]=(0,h.useState)(!1),[R,z]=(0,h.useState)(null),B=(0,h.useRef)(null),V=(0,h.useRef)(null),H=(0,h.useRef)(null),U=(0,h.useRef)(null),W=(0,h.useRef)(null);(0,h.useEffect)(()=>{let e=document.title;return document.title=`History · Aniraku`,()=>{document.title=e}},[]);let G=(0,h.useMemo)(()=>e.filter(e=>le(e,b)).map(e=>({entry:e,fields:se(e)})).sort((e,t)=>ce(e.fields,t.fields,v,x)).map(({entry:e})=>e),[e,b,v,x]);(0,h.useEffect)(()=>{T(_)},[b,v,x]);let K=w<G.length,q=(0,h.useMemo)(()=>G.slice(0,w),[G,w]),We=(0,h.useMemo)(()=>v===`last-watched`?oe(q):null,[v,q]),J=(0,h.useMemo)(()=>new Set(e.map(e=>e.animeId)),[e]);(0,h.useEffect)(()=>{j(e=>{let t=new Set;for(let n of e)J.has(n)&&t.add(n);return t.size===e.size?e:t})},[J]);let Y=(0,h.useMemo)(()=>[...A].filter(e=>J.has(e)),[A,J]),X=Y.length,Z=G.length>0&&G.every(e=>A.has(e.animeId)),Ge=G.some(e=>A.has(e.animeId));(0,h.useEffect)(()=>{let e=B.current;e&&(e.indeterminate=Ge&&!Z)},[Ge,Z]),(0,h.useEffect)(()=>()=>{V.current!==null&&window.clearTimeout(V.current),H.current!==null&&window.clearTimeout(H.current),U.current!==null&&window.clearTimeout(U.current)},[]),(0,h.useEffect)(()=>{let e=O.current;if(!e||typeof IntersectionObserver>`u`)return;let t=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&K&&!k.current&&(k.current=!0,T(e=>Math.min(e+_,G.length)),requestAnimationFrame(()=>{k.current=!1}))},{threshold:0});return t.observe(e),()=>t.disconnect()},[K,G.length]),(0,h.useEffect)(()=>{if(!E)return;let e=window.setTimeout(()=>D(null),3e3);return()=>window.clearTimeout(e)},[E]);let Ke=(0,h.useCallback)(e=>{ae(e.target.value.toLowerCase())},[]),qe=(0,h.useCallback)(()=>{C(e=>e===`asc`?`desc`:`asc`)},[]),Je=(0,h.useCallback)(()=>{let e=!c;d(e),D({id:Date.now(),message:e?`Watch history paused`:`Watch history resumed`})},[c,d]),Ye=(0,h.useCallback)(e=>{n(e)},[n]),Xe=(0,h.useCallback)((e,t)=>{a(e,t),D({id:Date.now(),message:`Removed episode ${t}`})},[a]),Ze=(0,h.useCallback)(()=>{V.current!==null&&window.clearTimeout(V.current),N(!0),V.current=window.setTimeout(()=>{V.current=null,N(!1)},de)},[]),Qe=(0,h.useCallback)(()=>{V.current!==null&&(window.clearTimeout(V.current),V.current=null),N(!1)},[]),$e=(0,h.useCallback)(()=>{H.current!==null&&window.clearTimeout(H.current),F(!0),H.current=window.setTimeout(()=>{H.current=null,F(!1)},de)},[]),et=(0,h.useCallback)(()=>{H.current!==null&&(window.clearTimeout(H.current),H.current=null),F(!1)},[]),Q=(0,h.useCallback)(e=>{z(e),U.current!==null&&window.clearTimeout(U.current),U.current=window.setTimeout(()=>{U.current=null,z(null)},ue)},[]),$=(0,h.useCallback)(e=>{e.length&&(W.current!==null&&window.clearTimeout(W.current),W.current=window.setTimeout(()=>{W.current=null;for(let t of e)l(t);u().then(e=>e?ee(e):void 0).catch(()=>{})},fe))},[]),tt=(0,h.useCallback)(()=>{j(Z?new Set:new Set(G.map(e=>e.animeId)))},[Z,G]),nt=(0,h.useCallback)(e=>{j(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},[]),rt=(0,h.useCallback)(()=>{if(Y.length===0)return;if(!M){Ze();return}Qe();let e=S(p.WATCHED_EPISODES,{}),t={};for(let n of Y){let r=e[n];r&&(t[n]=r)}for(let e of Y)n(e);j(new Set),Q({kind:`bulk`,count:Y.length,watched:t})},[Y,M,Ze,Qe,n,Q]),it=(0,h.useCallback)(async()=>{if(!I){if(!P)$e();else{et(),L(!0);try{let t={kind:`clear`,count:e.length,raw:{watched:localStorage.getItem(p.WATCHED_EPISODES),visited:localStorage.getItem(p.LAST_ANIME_VISITED),playback:localStorage.getItem(p.EPISODE_PLAYBACK)}},n=await u();await r({userId:n}),s(),j(new Set),t.count>0&&Q(t)}catch{}finally{L(!1)}}}},[P,I,$e,et,e.length,s,Q]),at=(0,h.useCallback)(()=>{if(!R)return;if(U.current!==null&&(window.clearTimeout(U.current),U.current=null),z(null),R.kind===`bulk`){let e=S(p.WATCHED_EPISODES,{});for(let[t,n]of Object.entries(R.watched))e[t]=n;try{localStorage.setItem(p.WATCHED_EPISODES,JSON.stringify(e))}catch{}s(),i({type:`upsert`,keys:[]}),$(Object.keys(R.watched));return}let{raw:e}=R;try{e.watched===null?localStorage.removeItem(p.WATCHED_EPISODES):localStorage.setItem(p.WATCHED_EPISODES,e.watched),e.visited===null?localStorage.removeItem(p.LAST_ANIME_VISITED):localStorage.setItem(p.LAST_ANIME_VISITED,e.visited),e.playback===null?localStorage.removeItem(p.EPISODE_PLAYBACK):localStorage.setItem(p.EPISODE_PLAYBACK,e.playback)}catch{}s(),i({type:`upsert`,keys:[]});let t=S(p.WATCHED_EPISODES,{});$(Object.keys(t))},[R,s,$]);return(0,g.jsxs)(pe,{children:[(0,g.jsx)(me,{children:`Watch History`}),(0,g.jsx)(re,{title:`Watch History`,sub:`Pick up where you left off — progress is saved on this device the moment an episode plays.`}),(0,g.jsxs)(he,{children:[(0,g.jsxs)(`div`,{className:`historyToolbar`,children:[(0,g.jsxs)(ve,{children:[(0,g.jsx)(m,{fullWidth:!0,value:v,onChange:e=>y(e),ariaLabel:`Sort`,options:ie}),(0,g.jsx)(ye,{type:`button`,onClick:qe,title:x===`asc`?`Ascending`:`Descending`,"aria-label":x===`asc`?`Ascending`:`Descending`,children:x===`asc`?(0,g.jsx)(ne,{}):(0,g.jsx)(te,{})})]}),(0,g.jsxs)(be,{children:[(0,g.jsx)(xe,{children:`Pause history`}),(0,g.jsx)(we,{type:`button`,role:`switch`,"aria-checked":c,"aria-label":`Pause history`,onClick:Je,children:(0,g.jsx)(Se,{$checked:c,children:(0,g.jsx)(Ce,{$checked:c})})})]}),(0,g.jsx)(Te,{type:`text`,placeholder:`Search history`,value:b,onChange:Ke})]}),(0,g.jsx)(`p`,{className:`historyHint`,children:`Watch history is saved on this device as episodes play. Sign in to sync it across devices.`}),(0,g.jsxs)(ge,{children:[(0,g.jsxs)(_e,{children:[R?(0,g.jsxs)(Be,{role:`status`,"aria-live":`polite`,children:[(0,g.jsxs)(Ve,{children:[`Removed `,R.count,` items —`]}),(0,g.jsx)(He,{type:`button`,onClick:at,"aria-label":`Undo: restore ${R.count} removed history items`,children:`Undo`})]}):null,G.length>0?(0,g.jsxs)(Fe,{children:[(0,g.jsxs)(Ie,{children:[(0,g.jsx)(Le,{ref:B,type:`checkbox`,checked:Z,onChange:tt,"aria-label":`Select all Watch History entries`}),(0,g.jsx)(`span`,{children:`Select all`})]}),(0,g.jsxs)(Re,{children:[X>0?(0,g.jsx)(ze,{type:`button`,$danger:!0,$armed:M,onClick:rt,disabled:I,"aria-label":`Remove selected (${X}) history entries`,children:M?`Yes, remove ${X} — click again`:`Remove selected (${X})`}):null,(0,g.jsx)(ze,{type:`button`,$danger:!0,$armed:P,onClick:it,disabled:I,"aria-label":`Clear History`,children:P?`Yes, clear everything — click again`:`Clear History`})]})]}):null,G.length===0?(0,g.jsxs)(`div`,{className:`emptyState`,children:[(0,g.jsx)(`h2`,{children:`No watch history yet`}),(0,g.jsx)(`p`,{children:`Start an episode and it will appear here with your progress.`}),(0,g.jsx)(o,{to:`/`,className:`primaryButton`,children:`Browse anime`})]}):We?(0,g.jsx)(Ee,{children:Array.from(We.entries()).map(([e,n])=>(0,g.jsxs)(Oe,{children:[(0,g.jsxs)(ke,{children:[(0,g.jsx)(Ae,{children:e}),(0,g.jsx)(je,{children:n.length})]}),(0,g.jsx)(De,{children:n.map(e=>(0,g.jsx)(Ue,{entry:e,episodes:t[e.animeId]??[],onRemove:Ye,onRemoveEpisode:Xe,selected:A.has(e.animeId),onToggleSelect:nt},e.id))})]},e))}):(0,g.jsx)(De,{children:q.map(e=>(0,g.jsx)(Ue,{entry:e,episodes:t[e.animeId]??[],onRemove:Ye,onRemoveEpisode:Xe,selected:A.has(e.animeId),onToggleSelect:nt},e.id))})]}),K?(0,g.jsx)(Ne,{ref:O}):null,G.length>0?(0,g.jsxs)(Me,{children:[`Showing `,Math.min(w,G.length),` of`,` `,G.length]}):null]})]}),E?(0,g.jsx)(Pe,{role:`status`,children:E.message},E.id):null]})};export{V as default};