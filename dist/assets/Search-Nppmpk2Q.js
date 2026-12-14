import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{i as t,t as n}from"./vendor-D0RUMPTR.js";import{A as r,Er as i,O as a,P as o,f as ee,j as s,k as c,mr as l,n as u,qt as d,r as f,u as p,vr as m}from"./index-DKS3h29T.js";import{t as h}from"./CardItem-ClXaMdDN.js";import{r as g}from"./Skeletons-Bys1i1PC.js";var _=e(t(),1),v=n(),te=o.div`
  display: flex;
  flex-direction: column;
  gap: clamp(1.25rem, 2.4vw, 1.9rem);
  width: 100%;

  @media (max-width: 380px) {
    gap: 0.9rem;
  }
`,ne=o.header`
  &.pageIntro {
    gap: 0.85rem;
    padding-top: clamp(1.75rem, 4.5vw, 3.75rem);
    padding-bottom: clamp(0.75rem, 2vw, 1.35rem);
  }

  .pageTitle {
    max-width: 26ch;
    overflow-wrap: anywhere;
  }

  @media (max-width: 560px) {
    .pageTitle {
      font-size: clamp(1.9rem, 10vw, 2.85rem);
    }
  }

  @media (max-width: 380px) {
    &.pageIntro {
      gap: 0.6rem;
      padding-top: 1rem;
      padding-bottom: 0.45rem;
    }
  }
`,re=o.div`
  position: relative;
  display: flex;
  align-items: center;
  width: min(42rem, 100%);
  margin-top: 0.35rem;

  .searchGlyph {
    position: absolute;
    left: 1.1rem;
    z-index: 1;
    color: var(--global-text-muted);
    font-size: 1.1rem;
    pointer-events: none;
  }

  input {
    width: 100%;
    height: 3.5rem;
    padding: 0 3.5rem 0 3rem;
    color: var(--global-text);
    background: var(--global-div);
    border: 1px solid var(--line-soft);
    border-radius: var(--radius-pill);
    outline: none;
    font-family: var(--app-font-family);
    font-size: 1rem;
    transition:
      border-color 160ms ease,
      background-color 160ms ease,
      box-shadow 160ms ease;
  }

  input::placeholder {
    color: var(--global-text-muted);
  }

  input:hover {
    border-color: var(--line-strong);
  }

  input:focus {
    background: var(--surface-1);
    border-color: var(--primary-accent);
    box-shadow: 0 0 0 4px var(--primary-accent-dk-tr);
  }

  input::-webkit-search-cancel-button {
    -webkit-appearance: none;
    appearance: none;
  }

  @media (max-width: 500px) {
    input {
      height: 3.25rem;
      font-size: 0.95rem;
    }
  }
`,y=o.button`
  position: absolute;
  right: 0.42rem;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  color: var(--global-text-muted);
  cursor: pointer;
  background: transparent;
  border: 0;
  border-radius: 50%;
  transition:
    color 160ms ease,
    background-color 160ms ease;

  &:hover {
    color: var(--global-text);
    background: var(--surface-3);
  }
  &:active {
    transform: scale(0.94);
  }
`,ie=o.div`
  &.collectionBar {
    gap: 0.75rem;
    padding-top: 0.65rem;
    padding-bottom: 0.85rem;
  }
`,b=o.p`
  margin: 0;
  color: var(--global-text-muted);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.01em;
`,x=o.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`,S=o.p`
  margin: 0;
  padding: 1rem 0 0.25rem;
  color: var(--global-text-muted);
  font-size: 0.8rem;
  text-align: center;
`,C=o.div`
  width: 100%;
`,w=o.div`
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
  border-radius: 0.75rem;
  box-shadow: var(--global-card-shadow);
  animation: fadeIn 0.3s ease-in-out;
`,T=4e3,E=()=>{let[e,t]=i(),n=e.get(`query`)||``,[o,E]=(0,_.useState)(n),D=(0,_.useRef)(n);D.current=n;let O=(0,_.useRef)(e);O.current=e;let k=(0,_.useRef)(!1);(0,_.useEffect)(()=>{k.current?k.current=!1:E(n)},[n]),(0,_.useEffect)(()=>{let e=window.setTimeout(()=>{let e=o.trim();if(e===D.current)return;k.current=!0;let n=new URLSearchParams(O.current);e?n.set(`query`,e):n.delete(`query`),t(n,{replace:!0})},350);return()=>window.clearTimeout(e)},[o,t]);let A=(0,_.useMemo)(()=>r(e),[e]),j=JSON.stringify(A),[M,N]=(0,_.useState)([]),[P,F]=(0,_.useState)(null),[I,L]=(0,_.useState)(!0),[R,z]=(0,_.useState)(!1),[B,V]=(0,_.useState)(null),[H,U]=(0,_.useState)(1),W=(0,_.useRef)(0),G=(0,_.useRef)(!1),{nsfwEnabled:K}=ee(),q=(0,_.useMemo)(()=>p(M,K),[M,K]);f({title:n?`Search: ${n} — Anime Results | Aniraku`:`Search Anime — Browse the Catalog | Aniraku`,description:n?`Search results for "${n}" on Aniraku. Find and watch anime online for free with subtitles and dubs.`:`Search the Aniraku anime catalog by title, genre, season, and year. Watch anime online for free in HD with subtitles and dubs.`,canonicalPath:`/search`,noindex:!!n,jsonLd:u(`Search`,`/search`)}),(0,_.useEffect)(()=>{U(1);let e=window.setTimeout(()=>{window.scrollTo({top:0,behavior:`smooth`})},350);return()=>window.clearTimeout(e)},[n,j]);let J=(0,_.useCallback)(async()=>{let e=++W.current;H===1?L(!0):z(!0);try{let t=await d(n,H,15,{genres:A.genres,tags:A.tags,year:A.startDate_like?String(A.startDate_like).replace(/[^0-9]/g,``):``,season:A.season,format:A.format,status:A.status,source:A.source,countryOfOrigin:A.countryOfOrigin,isAdult:A.isAdult,averageScoreMin:A.averageScore.min,averageScoreMax:A.averageScore.max,sort:A.sort.length?A.sort:[`POPULARITY_DESC`]});if(e!==W.current)return;N(e=>H===1?t.results:[...e,...t.results]),F({currentPage:t.currentPage,hasNextPage:t.hasNextPage,totalPages:t.totalPages,totalResults:t.totalResults,results:t.results}),V(null)}catch(t){if(e!==W.current)return;console.error(`Error fetching data:`,t),V(`Failed to load search results`)}finally{e===W.current&&(L(!1),z(!1))}},[n,H,A]);(0,_.useEffect)(()=>{if(!B)return;let e=window.setTimeout(()=>V(null),T);return()=>window.clearTimeout(e)},[B]),(0,_.useEffect)(()=>{J()},[J]);let Y=(0,_.useCallback)(()=>{P?.hasNextPage&&(I||R||G.current||(G.current=!0,U(e=>e+1)))},[P?.hasNextPage,I,R]);(0,_.useEffect)(()=>{G.current=!1},[H]),(0,_.useEffect)(()=>{let e=new IntersectionObserver(e=>{e[0]?.isIntersecting&&Y()},{root:null,rootMargin:`20px`,threshold:1}),t=document.getElementById(`load-more`);return t&&e.observe(t),()=>{t&&e.unobserve(t),e.disconnect()}},[Y]);let ae=(0,_.useCallback)(e=>{t(s(n,e),{replace:!0})},[n,t]),oe=(0,_.useCallback)(()=>{E(``),t(s(``,c()),{replace:!0})},[t]),[X,se]=(0,_.useState)(()=>{try{let e=localStorage.getItem(`aniraku:recent-searches`),t=e?JSON.parse(e):[];return Array.isArray(t)?t.slice(0,6):[]}catch{return[]}});(0,_.useEffect)(()=>{let e=n.trim();e.length<2||se(t=>{let n=[e,...t.filter(t=>t.toLowerCase()!==e.toLowerCase())].slice(0,6);try{localStorage.setItem(`aniraku:recent-searches`,JSON.stringify(n))}catch{}return n})},[n]);let ce=!!P?.hasNextPage,Z=I&&H===1,Q=!!B&&M.length===0,le=!Z&&!Q&&q.length===0,$=P?.totalResults,ue=Z?`Searching the catalog…`:$==null?``:`${$.toLocaleString()} ${$===1?`title`:`titles`} found`;return(0,v.jsxs)(te,{className:`pageShell animFadeIn`,children:[(0,v.jsxs)(ne,{className:`pageIntro`,children:[(0,v.jsx)(`p`,{className:`pageKicker`,children:n?`Search results`:`Search Aniraku`}),(0,v.jsx)(`h1`,{className:`pageTitle`,children:n?`“${n}”`:`Discover something new`}),(0,v.jsx)(`p`,{className:`pageLede`,children:n?`Refine the list below, or start a new search.`:`Search the full catalog by title, then narrow it by genre, year, or format.`}),(0,v.jsxs)(re,{children:[(0,v.jsx)(l,{className:`searchGlyph`,"aria-hidden":`true`}),(0,v.jsx)(`input`,{type:`search`,value:o,onChange:e=>E(e.target.value),placeholder:`Search anime…`,"aria-label":`Search anime`}),o&&(0,v.jsx)(y,{type:`button`,onClick:()=>E(``),"aria-label":`Clear search text`,children:(0,v.jsx)(m,{size:18,"aria-hidden":`true`})})]}),!n&&(0,v.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`0.45rem`,alignItems:`center`,marginTop:`0.35rem`},children:[X.length>0&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(`span`,{style:{fontSize:`0.75rem`,color:`var(--global-text-muted)`,fontWeight:600},children:`Recent:`}),X.map(e=>(0,v.jsx)(`button`,{type:`button`,onClick:()=>E(e),style:{padding:`0.28rem 0.65rem`,borderRadius:`999px`,border:`1px solid var(--global-border-color)`,background:`var(--global-card-bg)`,color:`var(--global-text)`,fontSize:`0.78rem`,cursor:`pointer`},children:e},`recent-${e}`))]}),(0,v.jsx)(`span`,{style:{fontSize:`0.75rem`,color:`var(--global-text-muted)`,fontWeight:600,marginLeft:X.length?`0.5rem`:0},children:`Popular:`}),[`Solo Leveling`,`Jujutsu Kaisen`,`One Piece`,`Demon Slayer`,`Naruto`].map(e=>(0,v.jsx)(`button`,{type:`button`,onClick:()=>E(e),style:{padding:`0.28rem 0.65rem`,borderRadius:`999px`,border:`1px solid rgba(56, 189, 248, 0.3)`,background:`rgba(56, 189, 248, 0.1)`,color:`var(--global-text)`,fontSize:`0.78rem`,cursor:`pointer`},children:e},`pop-${e}`))]})]}),(0,v.jsxs)(ie,{className:`collectionBar`,children:[(0,v.jsx)(`h2`,{children:n?`Refine results`:`Browse the catalog`}),(0,v.jsx)(b,{"aria-live":`polite`,children:ue})]}),(0,v.jsx)(a,{currentFilters:A,onFiltersChange:ae}),(0,v.jsxs)(x,{children:[Z?(0,v.jsx)(`div`,{className:`cinemaGrid`,"aria-label":`Loading search results`,children:Array.from({length:15}).map((e,t)=>(0,v.jsx)(g,{},t))}):Q?(0,v.jsxs)(`div`,{className:`emptyState`,children:[(0,v.jsx)(`h2`,{children:`Search is taking a break`}),(0,v.jsx)(`p`,{children:`Please refresh, or try again in a moment.`})]}):le?(0,v.jsxs)(`div`,{className:`emptyState`,children:[(0,v.jsx)(`h2`,{children:`No titles found`}),(0,v.jsx)(`p`,{children:n?`Nothing matched “${n}” with these filters. Try another spelling or a broader search.`:`No titles match these filters. Try loosening them to widen the catalog.`}),(0,v.jsx)(`button`,{type:`button`,className:`ghostButton`,onClick:oe,children:`Reset search and filters`})]}):(0,v.jsx)(`div`,{className:`cinemaGrid`,children:q.map(e=>(0,v.jsx)(h,{anime:e,posterOnly:!0,showSummary:!0},e.id))}),ce&&(0,v.jsx)(C,{id:`load-more`}),R&&(0,v.jsx)(S,{"aria-live":`polite`,children:`Loading more titles…`})]}),B&&(0,v.jsxs)(w,{role:`alert`,children:[(0,v.jsx)(`strong`,{children:B}),(0,v.jsx)(`span`,{children:`Please try again later.`})]})]})};export{E as default};