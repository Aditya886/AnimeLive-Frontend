import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{i as t,t as n}from"./vendor-D0RUMPTR.js";import{$n as r,L as i,P as a,Sr as o,W as s,dr as c,f as l,n as ee,qt as te,r as ne,u as re,ur as u}from"./index-GOoQLbOh.js";import{t as ie}from"./io-DhEMo7nL.js";import{t as ae}from"./CardItem-DjrdlItM.js";import{r as oe}from"./Skeletons-CUzgwRS_.js";import{n as d,t as f}from"./edgeFade-BKetHkDb.js";var p=e(t(),1),m=n(),h=[`WINTER`,`SPRING`,`SUMMER`,`FALL`],g=21,_=new Date().getFullYear(),se=Array.from({length:_-1979+1},(e,t)=>_-t),v=()=>{let e=new Date().getMonth()+1;return e>=1&&e<=3?`WINTER`:e>=4&&e<=6?`SPRING`:e>=7&&e<=9?`SUMMER`:`FALL`},ce=e=>e.replace(/<[^>]+>/g,` `).replace(/\s+/g,` `).trim(),y=e=>e.charAt(0)+e.slice(1).toLowerCase(),b=(e,t)=>{if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();e.scrollTo({left:e.scrollLeft+(r.left-n.left)-e.clientWidth/2+r.width/2,behavior:`smooth`})},le=()=>{let e=new URLSearchParams(window.location.search),t=e.get(`season`)?.toUpperCase();return{season:t&&h.includes(t)?t:v(),year:Number(e.get(`year`))||_,page:Math.max(1,Number(e.get(`page`))||1)}},ue=a.div`
  display: flex;
  flex-direction: column;
  gap: clamp(1.35rem, 2.5vw, 2rem);
  width: 100%;
`,de=a.header`
  &.pageIntro {
    gap: 0.75rem;
    padding-top: clamp(1.5rem, 4.5vw, 3.5rem);
    padding-bottom: clamp(0.75rem, 2vw, 1.25rem);
  }

  .pageTitle {
    max-width: 30ch;
  }

  .pageTitle span {
    display: block;
    margin-top: 0.55rem;
    color: var(--global-text-muted);
    font-size: clamp(0.95rem, 1.6vw, 1.15rem);
    font-weight: 600;
    letter-spacing: 0.01em;
  }
`,fe=a.section`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding: 0.9rem 0 1rem;
  border-block: 1px solid var(--line-soft);

  .filterPill {
    min-height: 2.75rem;
    padding: 0 1rem;
    font-size: 0.8rem;
    white-space: nowrap;
  }

  .filterPill[aria-pressed='true'] {
    color: var(--global-primary-bg);
    background: var(--global-text);
    border-color: var(--global-text);
  }
`,x=a.div`
  display: flex;
  align-items: center;
  gap: 0.85rem;
  min-width: 0;

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: stretch;
    gap: 0.35rem;
  }
`,S=a.span`
  flex: 0 0 auto;
  min-width: 3.4rem;
  color: var(--global-text-muted);
  font-size: 0.66rem;
  font-weight: 750;
  letter-spacing: 0.14em;
  text-transform: uppercase;

  @media (max-width: 640px) {
    min-width: 0;
  }
`,C=a.div`
  display: flex;
  flex: 1 1 auto;
  gap: 0.4rem;
  min-width: 0;
  padding: 0.15rem 0;
  overflow-x: auto;
  scroll-padding-inline: 0.4rem;
  scrollbar-width: none;

  ${f}

  &::-webkit-scrollbar {
    display: none;
  }
`,pe=a(o)`
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: clamp(21rem, 42vw, 33rem);
  overflow: hidden;
  color: var(--global-text);
  text-decoration: none;
  isolation: isolate;
  background:
    radial-gradient(
      120% 160% at 85% 0%,
      var(--primary-accent-tr),
      transparent 60%
    ),
    var(--surface-2);
  border: 1px solid var(--line-soft);
  border-radius: clamp(0.9rem, 1.6vw, 1.4rem);

  img {
    position: absolute;
    inset: 0;
    z-index: -3;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 28%;
    filter: saturate(0.92);
    transition: transform 600ms var(--ease-out);
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -2;
    background:
      linear-gradient(
        0deg,
        var(--global-primary-bg) 0%,
        color-mix(in srgb, var(--global-primary-bg) 84%, transparent) 30%,
        color-mix(in srgb, var(--global-primary-bg) 12%, transparent) 72%,
        transparent 100%
      ),
      linear-gradient(
        90deg,
        color-mix(in srgb, var(--global-primary-bg) 74%, transparent) 0%,
        transparent 70%
      );
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover img {
      transform: scale(1.035);
    }
    &:hover {
      border-color: var(--line-strong);
    }
  }

  &:active img {
    transform: scale(1.02);
  }

  @media (max-width: 600px) {
    min-height: 23rem;
  }
`,me=a.span`
  position: absolute;
  top: clamp(0.9rem, 2.4vw, 1.75rem);
  right: clamp(1rem, 2.4vw, 2rem);
  color: color-mix(in srgb, var(--global-text) 16%, transparent);
  font-size: clamp(4.5rem, 11vw, 9.5rem);
  font-weight: 800;
  font-style: italic;
  letter-spacing: -0.07em;
  line-height: 0.8;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
`,he=a.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.6rem;
  width: min(48rem, 100%);
  padding: clamp(1.25rem, 3.5vw, 2.75rem);
`,ge=a.p`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin: 0;
  color: var(--primary-accent);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`,_e=a.h2`
  margin: 0;
  color: var(--global-text);
  font-size: clamp(1.9rem, 4.5vw, 3.7rem);
  font-weight: 780;
  letter-spacing: -0.05em;
  line-height: 0.95;
  text-wrap: balance;
  text-shadow: 0 2px 30px var(--global-card-shadow);
`,ve=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 0.9rem;
  align-items: center;
  color: var(--global-text-muted-strong);
  font-size: 0.82rem;
  font-weight: 550;

  span {
    display: inline-flex;
    align-items: center;
    gap: 0.32rem;
  }

  svg {
    color: var(--primary-accent);
  }
`,ye=a.p`
  display: -webkit-box;
  max-width: 56ch;
  margin: 0;
  overflow: hidden;
  color: var(--ink-soft);
  font-size: clamp(0.86rem, 1.2vw, 0.98rem);
  line-height: 1.55;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
`,be=a.span`
  margin-top: 0.5rem;
`,xe=a.section`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,Se=a.span`
  color: var(--global-text-muted);
  font-size: 0.68rem;
  font-weight: 650;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  white-space: nowrap;
`,Ce=a.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`,we=a(o)`
  display: grid;
  grid-template-columns: 2rem 4.6rem minmax(0, 1fr) 1.35rem;
  gap: 0.85rem;
  align-items: center;
  min-height: 6.9rem;
  padding: 0.7rem;
  color: var(--global-text);
  text-decoration: none;
  background: var(--surface-1);
  border: 1px solid var(--line-soft);
  border-radius: var(--radius-md);
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    transform 160ms ease;

  &:hover {
    background: var(--surface-2);
    border-color: var(--line-strong);
  }

  &:active {
    transform: scale(0.995);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1.5rem 3.9rem minmax(0, 1fr);
    gap: 0.6rem;
    padding: 0.6rem;
  }
`,Te=a.span`
  color: var(--global-text);
  font-size: 1.6rem;
  font-weight: 800;
  font-style: italic;
  letter-spacing: -0.06em;
  line-height: 1;
  opacity: 0.85;
  font-variant-numeric: tabular-nums;
`,Ee=a.span`
  display: block;
  aspect-ratio: 2 / 3;
  overflow: hidden;
  background: var(--surface-3);
  border-radius: 0.45rem;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`,De=a.span`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
`,Oe=a.strong`
  display: -webkit-box;
  overflow: hidden;
  color: var(--global-text);
  font-size: 0.9rem;
  font-weight: 650;
  letter-spacing: -0.015em;
  line-height: 1.3;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
`,ke=a.span`
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.65rem;
  align-items: center;
  color: var(--global-text-muted);
  font-size: 0.72rem;
  font-weight: 550;

  svg {
    color: var(--primary-accent);
  }
`,w=a.span`
  overflow: hidden;
  color: var(--global-text-muted);
  font-size: 0.7rem;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (max-width: 480px) {
    display: none;
  }
`,Ae=a.span`
  display: grid;
  place-items: center;
  color: var(--global-text-muted);

  @media (max-width: 480px) {
    display: none;
  }
`,je=a.div`
  &.collectionBar {
    gap: 0.75rem;
    padding-top: 0.4rem;
    padding-bottom: 0.85rem;
  }
`,Me=a.p`
  margin: 0;
  color: var(--global-text-muted);
  font-size: 0.78rem;
  font-weight: 600;
`,T=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem 1rem;
  align-items: center;
  justify-content: space-between;
  padding-top: 0.5rem;
`,E=a.div`
  color: var(--global-text-muted);
  font-size: 0.78rem;

  strong {
    color: var(--global-text);
    font-weight: 700;
  }
`,Ne=a.div`
  margin-left: auto;
`,D=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  align-items: center;
  justify-content: flex-end;
`,O=a.button`
  display: grid;
  place-items: center;
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0 0.8rem;
  color: var(--global-text-muted);
  cursor: pointer;
  background: transparent;
  border: 1px solid var(--line-soft);
  border-radius: var(--radius-pill);
  font-family: var(--app-font-family);
  font-size: 0.82rem;
  font-weight: 600;
  transition:
    color 160ms ease,
    background-color 160ms ease,
    border-color 160ms ease;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.4;
  }

  @media (hover: hover) and (pointer: fine) {
    &:not(:disabled):hover {
      color: var(--global-text);
      background: var(--surface-2);
      border-color: var(--line-strong);
    }
  }

  &:active:not(:disabled) {
    transform: scale(0.96);
  }
`,k=a.input`
  width: 2.9rem;
  min-height: 2.75rem;
  padding: 0;
  color: var(--global-primary-bg);
  text-align: center;
  background: var(--global-text);
  border: 1px solid var(--global-text);
  border-radius: var(--radius-pill);
  outline: none;
  font-family: var(--app-font-family);
  font-size: 0.82rem;
  font-weight: 750;

  &::placeholder {
    color: var(--global-text-muted);
  }

  &:focus {
    box-shadow: 0 0 0 4px var(--primary-accent-dk-tr);
  }
`,A=a.span`
  padding: 0 0.15rem;
  color: var(--global-text-muted);
  font-size: 0.82rem;
`,Pe=a.div`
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
`,Fe=4e3,Ie=({currentPage:e,totalPages:t,onPageChange:n})=>{let[r,i]=(0,p.useState)(e.toString());(0,p.useEffect)(()=>{i(e.toString())},[e]);let a=e=>{e>=1&&e<=t&&(n(e),i(e.toString()))},o=e=>{i(e.target.value.replace(/[^0-9]/g,``))},s=()=>{let t=parseInt(r,10);Number.isNaN(t)?i(e.toString()):a(t)},l=[];return l.push(1),e>2&&l.push(-1),e>1&&e<t&&l.push(e),e<t-1&&l.push(-1),t>1&&l.push(t),(0,m.jsxs)(D,{children:[(0,m.jsx)(O,{type:`button`,onClick:()=>a(e-1),disabled:e===1,title:`Previous Page`,"aria-label":`Previous Page`,children:(0,m.jsx)(u,{})}),l.map((t,n)=>{let i=`${t}-${n}`;return t===-1?(0,m.jsx)(A,{children:`...`},i):t===e?(0,m.jsx)(k,{type:`text`,inputMode:`numeric`,value:r,onChange:o,onBlur:s,onKeyDown:e=>{if(e.key===`Enter`){if(e.nativeEvent.isComposing||e.keyCode===229)return;s()}},title:`Go to page`,"aria-label":`Go to page`},i):(0,m.jsx)(O,{type:`button`,onClick:()=>a(t),disabled:t===e,children:t},i)}),(0,m.jsx)(O,{type:`button`,onClick:()=>a(e+1),disabled:e===t,title:`Next Page`,"aria-label":`Next Page`,children:(0,m.jsx)(c,{})})]})},j=()=>{let[e]=(0,p.useState)(le),[t,n]=(0,p.useState)(e.season),[a,o]=(0,p.useState)(e.year),[u,f]=(0,p.useState)(e.page),[D,O]=(0,p.useState)([]),[k,A]=(0,p.useState)({totalPages:1,totalResults:0,hasNextPage:!1}),[j,M]=(0,p.useState)(!0),[N,P]=(0,p.useState)(null),F=(0,p.useRef)({}),I=(0,p.useRef)({}),L=(0,p.useRef)(null),R=(0,p.useRef)(null),Le=(0,p.useRef)(!0),z=(0,p.useRef)(0),Re=d(L),ze=d(R),{nsfwEnabled:B}=l(),V=(0,p.useMemo)(()=>re(D,B),[D,B]),H=(0,p.useMemo)(()=>u===1?V.slice(0,5):[],[V,u]),U=(0,p.useMemo)(()=>u===1?V.slice(5):V,[V,u]),W=H[0],G=(0,p.useMemo)(()=>H.slice(1),[H]);ne({title:`Trending Anime — Most Popular This Season | Aniraku`,description:`Browse the top trending anime by season and year on Aniraku. Discover the most popular airing, upcoming, and classic titles — watch online free in HD with subtitles and dubs.`,canonicalPath:`/trending`,jsonLd:ee(`Trending`,`/trending`)}),(0,p.useEffect)(()=>{let e=new URLSearchParams;t!==v()&&e.set(`season`,t),a!==_&&e.set(`year`,String(a)),u!==1&&e.set(`page`,String(u));let n=e.toString();window.history.replaceState(null,``,n?`?${n}`:window.location.pathname)},[t,a,u]),(0,p.useEffect)(()=>{let e=++z.current;M(!0),(async()=>{try{let n=await te(``,u,g,{season:t,year:String(a),sort:[`TRENDING_DESC`]});if(e!==z.current)return;O(n.results),A({totalPages:n.totalPages,totalResults:n.totalResults,hasNextPage:n.hasNextPage}),P(null)}catch(t){if(e!==z.current)return;console.error(`Trending failed:`,t),P(`Failed to load trending anime`)}finally{e===z.current&&M(!1)}})()},[t,a,u]),(0,p.useEffect)(()=>{if(!N)return;let e=window.setTimeout(()=>P(null),Fe);return()=>window.clearTimeout(e)},[N]),(0,p.useEffect)(()=>{Le.current&&=(b(L.current,F.current[t]),!1)},[t]),(0,p.useEffect)(()=>{b(R.current,I.current[a])},[a]);let Be=(0,p.useCallback)(e=>{e!==t&&(f(1),n(e))},[t]),Ve=(0,p.useCallback)(e=>{e!==a&&(f(1),o(e))},[a]),He=(0,p.useCallback)(e=>{window.scrollTo({top:0,behavior:`smooth`}),f(e)},[]),K=j&&D.length===0,q=k.totalPages||(k.hasNextPage?u+1:u)||1,J=k.totalResults||0,Y=J?(u-1)*g+1:0,X=J?Math.min(u*g,J):D.length,Z=W?i(W.title):``,Q=W?.rating==null?null:Math.round(W.rating*10)/10,$=W?.releaseDate||W?.startDate?.year,Ue=!K&&!W&&U.length===0;return(0,m.jsxs)(ue,{className:`pageShell animFadeIn`,children:[(0,m.jsxs)(de,{className:`pageIntro`,children:[(0,m.jsx)(`p`,{className:`pageKicker`,children:`Aniraku chart`}),(0,m.jsxs)(`h1`,{className:`pageTitle`,children:[`Trending`,(0,m.jsxs)(`span`,{children:[y(t),` `,a]})]}),(0,m.jsx)(`p`,{className:`pageLede`,children:`What the community is watching most this season — the chart, ranked by momentum.`})]}),(0,m.jsxs)(fe,{"aria-label":`Chart filters`,children:[(0,m.jsxs)(x,{children:[(0,m.jsx)(S,{children:`Season`}),(0,m.jsx)(C,{ref:L,"data-fade":Re,role:`group`,"aria-label":`Choose season`,children:h.map(e=>(0,m.jsx)(`button`,{type:`button`,className:`filterPill`,ref:t=>{F.current[e]=t},"aria-pressed":t===e,onClick:()=>Be(e),children:y(e)},e))})]}),(0,m.jsxs)(x,{children:[(0,m.jsx)(S,{children:`Year`}),(0,m.jsx)(C,{ref:R,"data-fade":ze,role:`group`,"aria-label":`Choose year`,children:se.map(e=>(0,m.jsx)(`button`,{type:`button`,className:`filterPill`,ref:t=>{I.current[e]=t},"aria-pressed":a===e,onClick:()=>Ve(e),children:e},e))})]})]}),K?(0,m.jsx)(`div`,{className:`cinemaGrid`,"aria-label":`Loading trending titles`,children:Array.from({length:g}).map((e,t)=>(0,m.jsx)(oe,{},t))}):Ue?(0,m.jsxs)(`div`,{className:`emptyState`,children:[(0,m.jsx)(`h2`,{children:N?`Couldn’t load the chart`:`Nothing trending here yet`}),(0,m.jsx)(`p`,{children:N?`Please refresh, or try another season in a moment.`:`Try another season or year to see what was popular then.`})]}):(0,m.jsxs)(m.Fragment,{children:[W&&(0,m.jsxs)(pe,{to:s(W),"aria-label":`${Z}, ranked number one this season`,children:[(0,m.jsx)(`img`,{src:W.bannerImage||W.cover||W.image,alt:``,fetchPriority:`high`,decoding:`async`}),(0,m.jsx)(me,{"aria-hidden":`true`,children:`01`}),(0,m.jsxs)(he,{children:[(0,m.jsxs)(ge,{children:[(0,m.jsx)(ie,{"aria-hidden":`true`}),`#1 this season`]}),(0,m.jsx)(_e,{children:Z}),(0,m.jsxs)(ve,{children:[Q!=null&&(0,m.jsxs)(`span`,{children:[(0,m.jsx)(r,{"aria-hidden":`true`}),Q]}),W.type&&(0,m.jsx)(`span`,{children:W.type}),!!W.totalEpisodes&&(0,m.jsxs)(`span`,{children:[W.totalEpisodes,` eps`]}),$?(0,m.jsx)(`span`,{children:$}):null,W.genres?.length?(0,m.jsx)(`span`,{children:W.genres.slice(0,3).join(` · `)}):null]}),W.description&&(0,m.jsx)(ye,{children:ce(W.description)}),(0,m.jsxs)(be,{className:`primaryButton`,children:[`View details`,(0,m.jsx)(c,{"aria-hidden":`true`})]})]})]}),G.length>0&&(0,m.jsxs)(xe,{"aria-label":`Ranks two through five`,children:[(0,m.jsxs)(`div`,{className:`railHeader`,children:[(0,m.jsx)(`h2`,{className:`railTitle`,children:`The rest of the top five`}),(0,m.jsx)(Se,{children:`Ranks 2–5`})]}),(0,m.jsx)(Ce,{children:G.map((e,t)=>{let n=i(e.title);return(0,m.jsxs)(we,{to:s(e),children:[(0,m.jsx)(Te,{"aria-hidden":`true`,children:String(t+2).padStart(2,`0`)}),(0,m.jsx)(Ee,{children:(0,m.jsx)(`img`,{src:e.cover||e.image,alt:``,loading:`lazy`,decoding:`async`})}),(0,m.jsxs)(De,{children:[(0,m.jsx)(Oe,{children:n}),(0,m.jsxs)(ke,{children:[e.rating?(0,m.jsxs)(`span`,{children:[(0,m.jsx)(r,{"aria-hidden":`true`}),` `,Math.round(e.rating*10)/10]}):null,e.type&&(0,m.jsx)(`span`,{children:e.type}),!!e.totalEpisodes&&(0,m.jsxs)(`span`,{children:[e.totalEpisodes,` eps`]})]}),e.genres?.length?(0,m.jsx)(w,{children:e.genres.slice(0,2).join(` · `)}):null]}),(0,m.jsx)(Ae,{"aria-hidden":`true`,children:(0,m.jsx)(c,{})})]},e.id)})})]}),U.length>0&&(0,m.jsxs)(`section`,{"aria-label":`All trending titles`,children:[(0,m.jsxs)(je,{className:`collectionBar`,children:[(0,m.jsx)(`h2`,{children:u===1?`The full chart`:`Chart page ${u}`}),J>0&&(0,m.jsxs)(Me,{children:[Y,`–`,X,` of `,J.toLocaleString(),` `,J===1?`title`:`titles`]})]}),(0,m.jsx)(`div`,{className:`cinemaGrid`,children:U.map(e=>(0,m.jsx)(ae,{anime:e,posterOnly:!0,showSummary:!0},e.id))})]})]}),(0,m.jsxs)(T,{children:[J>0?(0,m.jsxs)(E,{children:[`Showing `,(0,m.jsx)(`strong`,{children:Y}),` to `,(0,m.jsx)(`strong`,{children:X}),` `,`out of `,(0,m.jsx)(`strong`,{children:J.toLocaleString()}),` results`]}):(0,m.jsx)(E,{children:`\xA0`}),q>1&&(0,m.jsx)(Ne,{children:(0,m.jsx)(Ie,{currentPage:u,totalPages:q,onPageChange:He})})]}),N&&(0,m.jsxs)(Pe,{role:`alert`,children:[(0,m.jsx)(`strong`,{children:N}),(0,m.jsx)(`span`,{children:`Please try again later.`})]})]})};export{j as default};