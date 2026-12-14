import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{i as t,t as n}from"./vendor-D0RUMPTR.js";import{At as r,Bn as ee,Bt as i,Cn as te,Ct as ne,D as re,Hn as ie,J as ae,K as oe,Ln as se,Mt as ce,Nt as le,P as a,R as o,St as ue,Vn as de,Y as s,Zn as fe,_r as c,ct as pe,dt as me,f as he,fn as l,fr as u,gr as d,hr as f,ir as p,kt as m,pn as ge,q as _e,sr as ve,tr as ye,vt as be,wn as xe,wr as Se,yr as Ce,yt as we,z as Te}from"./index-GOoQLbOh.js";import{t as Ee}from"./io5-5H6hnqZG.js";import{n as De,t as Oe}from"./providerTokenHealth-CqdyTgrx.js";import{a as h,i as ke,t as g}from"./fa6-DnY7yuKg.js";import{t as Ae}from"./ThemedSelect-B6Fw9bmo.js";import{n as _}from"./supabase-CEjhk6Jr.js";import{t as je}from"./ProviderIcon-BoBIj8Qa.js";var v=e(t(),1),y=n(),Me=a.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  color: var(--global-text);
  font-size: 1.1rem;
  cursor: pointer;
  background: rgba(244, 241, 234, 0.06);
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    transform 160ms ease;

  &:hover {
    background-color: rgba(244, 241, 234, 0.12);
    border-color: rgba(244, 241, 234, 0.3);
  }
  &:active {
    transform: scale(0.95);
  }
`,Ne=a.div`
  display: grid;
  grid-template-columns: 15rem minmax(0, 1fr);
  gap: clamp(1.25rem, 3vw, 2.5rem);
  align-items: start;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`,Pe=a.nav`
  position: sticky;
  top: 1rem;
  z-index: var(--z-index-above);
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  padding: 1rem;
  background: var(--surface-1);
  border: 1px solid var(--line-soft);
  border-radius: 1rem;

  /* Mobile + modal: one horizontal, scrollable chip strip that stays
     reachable while the panes scroll under it. */
  @media (max-width: 860px) {
    position: static;
    flex-direction: row;
    align-items: center;
    gap: 1rem;
    overflow-x: auto;
    padding: 0.5rem;
    background-color: var(--global-primary-bg);
    border-right: none;
    border-left: none;
    border-radius: 0;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`,Fe=a.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  @media (max-width: 860px) {
    flex-direction: row;
    align-items: center;
    gap: 0.35rem;
  }
`,Ie=a.span`
  padding: 0 0.55rem 0.4rem;
  color: var(--global-text-muted);
  font-size: 0.66rem;
  font-weight: 750;
  letter-spacing: 0.12em;
  text-transform: uppercase;

  @media (max-width: 860px) {
    display: none;
  }
`,Le=a.span`
  display: inline-flex;
  align-items: center;
  font-size: 1rem;
  color: ${({$active:e})=>e?`var(--primary-accent)`:`var(--global-text-muted)`};
  transition: color 160ms ease;
`,Re=a.button`
  position: relative;
  display: flex;
  gap: 0.6rem;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.55rem 0.75rem;
  color: ${({$active:e})=>e?`var(--global-text)`:`var(--global-text-muted-strong)`};
  font-family: var(--app-font-family);
  font-size: 0.86rem;
  font-weight: ${({$active:e})=>e?650:500};
  text-align: left;
  cursor: pointer;
  background-color: ${({$active:e})=>e?`rgba(244, 241, 234, 0.07)`:`transparent`};
  border: 1px solid
    ${({$active:e})=>e?`var(--line-soft)`:`transparent`};
  border-radius: 0.7rem;
  transition:
    background-color 160ms ease,
    color 160ms ease,
    border-color 160ms ease;

  @media (min-width: 861px) {
    &::before {
      content: '';
      position: absolute;
      top: 25%;
      bottom: 25%;
      left: 0;
      width: 2px;
      background-color: var(--primary-accent);
      border-radius: var(--radius-pill);
      opacity: ${({$active:e})=>+!!e};
      transition: opacity 160ms ease;
    }
  }

  @media (max-width: 860px) {
    padding: 0.5rem 0.9rem;
    white-space: nowrap;
    background-color: ${({$active:e})=>e?`var(--global-text)`:`var(--global-div)`};
    color: ${({$active:e})=>e?`#0b0d0b`:`var(--global-text-muted)`};
    border: 1px solid
      ${({$active:e})=>e?`var(--global-text)`:`var(--line-soft)`};
    border-radius: var(--radius-pill);
  }

  &:hover {
    color: var(--global-text);
    background-color: rgba(244, 241, 234, 0.1);
  }

  @media (max-width: 860px) {
    &:hover {
      color: ${({$active:e})=>e?`#0b0d0b`:`var(--global-text)`};
    }
  }
`,ze=a.span`
  margin-top: auto;
  padding: 0 0.55rem;
  color: var(--global-text-muted);
  font-size: 0.68rem;

  @media (max-width: 860px) {
    display: none;
  }
`,Be=a.div`
  display: flex;
  flex-direction: column;
`,Ve=a.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
  padding: 0.65rem 0.25rem;
  border-bottom: 1px solid var(--global-border-color);

  &:last-child {
    border-bottom: none;
  }

  span {
    font-size: 0.9rem;
  }
`,He=a.span`
  display: inline-flex;
  gap: 0.3rem;
  align-items: center;
  font-size: 0.7rem;
  color: var(--global-text-muted);
`,Ue=a.kbd`
  padding: 0.2rem 0.45rem;
  font-family: var(--app-font-family);
  font-size: 0.72rem;
  color: var(--global-text);
  background-color: var(--global-div);
  border: 1px solid var(--global-border-color);
  border-radius: 0.35rem;
`,We=a.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  align-items: stretch;
  justify-content: flex-start;
  width: min(100%, 74rem);
  min-height: calc(100dvh - var(--shell-top) - 3rem);
  margin: 0 auto;
  padding-bottom: 5rem;
  text-align: left;
`,Ge=a.div`
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: visible;
`,Ke=a.h1`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0;
  color: var(--global-text);
  font-size: clamp(2rem, 4.5vw, 3.4rem);
  font-weight: 760;
  letter-spacing: -0.055em;
  line-height: 1;
`,b=a.section`
  box-sizing: border-box;
  width: 100%;
  padding: 0.4rem 1.15rem 1.1rem;
  margin-bottom: 0.9rem;
  background: var(--surface-1);
  border: 1px solid var(--line-soft);
  border-radius: 1rem;

  &:last-child {
    margin-bottom: 0;
  }
`,x=a.h3`
  display: flex;
  gap: 0.55rem;
  align-items: center;
  margin: 0.95rem 0 0.45rem;
  color: var(--global-text-muted);
  font-size: 0.68rem;
  font-weight: 750;
  letter-spacing: 0.12em;
  text-transform: uppercase;

  &::before {
    content: '';
    width: 0.35rem;
    height: 0.35rem;
    background: var(--primary-accent);
    border-radius: 50%;
  }
`,S=a.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
  min-height: 3.4rem;
  padding: 0.7rem 0;
  border-bottom: 1px solid var(--line-soft);

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.6rem;
  }
`,C=a.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.22rem;
  min-width: 0;
`,w=a.span`
  display: flex;
  gap: 0.45rem;
  align-items: center;
  color: var(--global-text);
  font-size: 0.88rem;
  font-weight: 620;
  letter-spacing: -0.01em;
  line-height: 1.35;
`,T=a.span`
  max-width: 62ch;
  color: var(--global-text-muted);
  font-size: 0.76rem;
  font-weight: 400;
  line-height: 1.5;
`,qe=a.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(6.5rem, 1fr));
  gap: 0.55rem;
  padding: 0.5rem 0 0.35rem;
`,Je=a.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;
  min-height: 4.5rem;
  padding: 0.85rem 0.4rem;
  color: ${({$active:e})=>e?`var(--global-text)`:`var(--global-text-muted)`};
  font-family: var(--app-font-family);
  font-size: 0.76rem;
  font-weight: 650;
  cursor: pointer;
  background: ${({$active:e})=>e?`rgba(244, 241, 234, 0.08)`:`var(--global-div-tr)`};
  border: 1px solid
    ${({$active:e})=>e?`var(--primary-accent)`:`var(--line-soft)`};
  border-radius: 0.8rem;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    transform 160ms ease;

  svg {
    font-size: 1.2rem;
  }

  &:hover {
    color: var(--global-text);
    background: rgba(244, 241, 234, 0.09);
    border-color: var(--line-strong);
  }
  &:active {
    transform: scale(0.97);
  }
`,E=a.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  min-height: 2.75rem;
  padding: 0 1rem;
  color: ${({$danger:e})=>e?`var(--cancelled-indicator-color)`:`var(--global-text)`};
  font-family: var(--app-font-family);
  font-size: 0.78rem;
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
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`,D=a.input`
  min-height: 2.75rem;
  padding: 0 0.85rem;
  color: var(--global-text);
  font-family: var(--app-font-family);
  font-size: 0.84rem;
  background: var(--global-secondary-bg);
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-pill);
  transition:
    background-color 160ms ease,
    border-color 160ms ease;

  &::placeholder {
    color: var(--global-text-muted);
  }

  &:focus {
    border-color: var(--primary-accent);
    outline: none;
  }
`,Ye=a.span`
  display: inline-flex;
  align-items: center;
  padding: 0.12rem 0.55rem;
  color: ${({$ok:e})=>e?`var(--ongoing)`:`var(--global-text-muted)`};
  font-size: 0.62rem;
  font-weight: 750;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  background: var(--global-secondary-bg);
  border: 1px solid
    ${({$ok:e})=>e?`var(--ongoing)`:`var(--line-soft)`};
  border-radius: var(--radius-pill);
`,Xe=a(b)`
  border-color: var(--cancelled-indicator-color);
`,Ze=a(x)`
  color: var(--cancelled-indicator-color);

  &::before {
    background: var(--cancelled-indicator-color);
  }
`,O=a.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  min-height: 2.75rem;
  padding: 0 1rem;
  color: var(--cancelled-indicator-color);
  font-family: var(--app-font-family);
  font-size: 0.78rem;
  font-weight: 650;
  cursor: pointer;
  background: var(--global-secondary-bg);
  border: 1px solid var(--cancelled-indicator-color);
  border-radius: var(--radius-pill);
  transition:
    background-color 160ms ease,
    transform 160ms ease;

  &:hover {
    background: var(--primary-accent-dk-tr);
  }
  &:active {
    transform: scale(0.97);
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`,Qe=a(D)`
  max-width: 15rem;

  &:focus {
    border-color: var(--cancelled-indicator-color);
  }
`,$e=a.span`
  margin-top: 0.5rem;
  color: var(--cancelled-indicator-color);
  font-size: 0.75rem;
  line-height: 1.35;
`,et=a.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-top: 0.75rem;
  padding: 0.65rem 0.85rem;
  background: var(--global-secondary-bg);
  border: 1px solid var(--primary-accent);
  border-radius: 0.8rem;
`,tt=a.span`
  color: var(--global-text);
  font-size: 0.8rem;
`,nt=[{mode:`dark`,icon:(0,y.jsx)(h,{}),label:`Dark`},{mode:`anilist`,icon:(0,y.jsx)(ke,{}),label:`AniList`},{mode:`catppuccin`,icon:(0,y.jsx)(g,{}),label:`Catppuccin`}],k=[{value:`Disabled`,label:`No`},{value:`Enabled`,label:`Yes`}],rt=[{key:`titleLanguage`,label:`Title Language`,description:`Choose the language format for titles.`,options:[{value:`English (Attack on Titan)`,label:`English (Attack on Titan)`},{value:`Romaji (Shingeki no Kyojin)`,label:`Romaji (Shingeki no Kyojin)`},{value:`Native (進撃の巨人)`,label:`Native (進撃の巨人)`}]},{key:`characterNameLanguage`,label:`Character Name Language`,description:`Select the language format for character names.`,options:[{value:`Romaji (Zoldyck Killua)`,label:`Romaji (Zoldyck Killua)`},{value:`Native (キルア=ゾルディック)`,label:`Native (キルア=ゾルディック)`}]}],it=[{key:`defaultLanguage`,label:`Default audio`,description:`Preferred audio when both sub and dub exist.`,options:[{value:`sub`,label:`Sub`},{value:`dub`,label:`Dub`}]},{key:`spoilerProtection`,label:`Spoiler protection`,description:`Replace episode thumbnails with anime covers and hide episode titles and descriptions.`,options:k},{key:`comments`,label:`Comments`,description:`Show TheAnimeCommunity comments on watch pages.`,options:k},{key:`autoSync`,label:`Auto Sync with AniList`,description:`Automatically sync progress for Watching entries. Embedded players are not supported.`,options:k},{key:`syncThreshold`,label:`Sync threshold`,description:`Minimum episode progress to update AniList. Default: 80%.`,options:[{value:`50`,label:`50%`},{value:`60`,label:`60%`},{value:`70`,label:`70%`},{value:`80`,label:`80%`},{value:`90`,label:`90%`},{value:`100`,label:`100%`}]},{key:`autoskipIntroOutro`,label:`Auto-skip intro & outro`,description:`Skip intros and outros when timestamps are available.`,options:k},{key:`autoPlay`,label:`Autoplay`,description:`Start playing as soon as an episode opens.`,options:k},{key:`autoNext`,label:`Autoplay next`,description:`Continue to the next episode when one ends.`,options:k}],at=4e3,ot=8e3,st=[{group:`Preferences`,items:[{id:`general`,label:`General`,icon:(0,y.jsx)(f,{})},{id:`watch`,label:`Watch`,icon:(0,y.jsx)(Ce,{})}]},{group:`Shortcuts`,items:[{id:`shortcuts-general`,label:`General`,icon:(0,y.jsx)(o,{})},{id:`shortcuts-watching`,label:`Watching`,icon:(0,y.jsx)(u,{})},{id:`shortcuts-player`,label:`Player`,icon:(0,y.jsx)(d,{})}]},{group:`Account`,items:[{id:`account`,label:`Account & Data`,icon:(0,y.jsx)(c,{})}]}],A=a.h2`
  margin: 0 0 1rem;
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--global-text);
`,ct=[{label:`Open Shortcuts`,keys:[`Shift+?`]},{label:`Open Settings`,keys:[`Shift+,`,`Ctrl+,`]},{label:`Search`,keys:[`/`]},{label:`Toggle Theme`,keys:[`Shift+D`]},{label:`Toggle Notifications`,keys:[`Shift+M`]}],lt=[{label:`Previous Episode`,keys:[`Shift+P or B`]},{label:`Next Episode`,keys:[`Shift+N`]}],ut=[{label:`Play/Pause Toggle`,keys:[`K`,`Space`]},{label:`Seek Backward 10s / 5s`,keys:[`J`,`←`]},{label:`Seek Forward 10s / 5s`,keys:[`L`,`→`]},{label:`Toggle Fullscreen`,keys:[`F`]},{label:`Toggle Theater Mode`,keys:[`T`]},{label:`Toggle Mute`,keys:[`M`]},{label:`Screenshot Player`,keys:[`Shift+S`]},{label:`Skip Intro/Outro`,keys:[`Shift+Enter`]},{label:`Volume Up`,keys:[`↑`]},{label:`Volume Down`,keys:[`↓`]}],dt=`2.1.0`,j=()=>{let e=Se(),[t,n]=(0,v.useState)(`general`),{settings:a,setSettings:o}=re(),{theme:c,setTheme:u}=Te(),d=ge(),f=d?.user??null,Ce=d?.profile??null,{nsfwEnabled:h,updateNsfw:ke}=he(),[g,j]=(0,v.useState)(!1),[M,ft]=(0,v.useState)(null),[N,P]=(0,v.useState)({}),[pt,mt]=(0,v.useState)(0),[ht,gt]=(0,v.useState)(null);(0,v.useEffect)(()=>{if(!f)return;let e=!1;return pe().then(t=>{e||(t&&ft(t),gt(Date.now()))}),()=>{e=!0}},[f,pt]);let F=M?Object.keys(s).filter(e=>Oe(M[e]).connected):[],_t=async e=>{if(!N[e]){P(t=>({...t,[e]:!0}));try{let t=await be(e);if(!t){l(`Sync is not set up on the server yet`,{type:`warning`});return}window.location.href=t}finally{P(t=>({...t,[e]:!1}))}}},vt=async e=>{if(N[e])return;P(t=>({...t,[e]:!0}));let t=await we(e);P(t=>({...t,[e]:!1})),t?(mt(e=>e+1),l(`${s[e]} disconnected`,{type:`success`})):l(`Could not disconnect — try again`,{type:`error`})},yt=!!f?.email,[bt,xt]=(0,v.useState)(!1),[I,L]=(0,v.useState)(``),[R,z]=(0,v.useState)(``),[St,Ct]=(0,v.useState)(!1),[wt,B]=(0,v.useState)(``),Tt=async()=>{if(I.length<6)B(`Password must be at least 6 characters`);else if(I!==R)B(`Passwords do not match`);else{Ct(!0),B(``);try{let{error:e}=await _.auth.updateUser({password:I});if(e)throw e;xt(!1),L(``),z(``),l(`Password updated`,{type:`success`})}catch(e){console.error(`Update password:`,e),B(e instanceof Error&&e.message?e.message:`Could not update password`)}finally{Ct(!1)}}},Et=async e=>{if(!g){j(!0);try{await ke(e),l(e?`NSFW content enabled`:`NSFW content hidden`,{type:`success`})}catch(e){console.error(`Save NSFW setting:`,e),l(`Could not save — check your connection and try again`,{type:`error`})}finally{j(!1)}}},[Dt,V]=(0,v.useState)({defaultLanguage:a.defaultLanguage,titleLanguage:kt(a.titleLanguage),characterNameLanguage:At(a.characterNameLanguage),openKeyboardShortcuts:`Open`,spoilerProtection:a.hideSpoiler?`Enabled`:`Disabled`,comments:a.comments?`Enabled`:`Disabled`,autoSync:a.autoSync?`Enabled`:`Disabled`,syncThreshold:String(a.syncThreshold??80),autoskipIntroOutro:a.autoSkip?`Enabled`:`Disabled`,autoPlay:a.autoPlay?`Enabled`:`Disabled`,autoNext:a.autoNext?`Enabled`:`Disabled`,restoreDefaultPreferences:`Restore`,clearContinueWatching:`Clear`,openButton:`Open`});(0,v.useEffect)(()=>{V(e=>({...e,defaultLanguage:a.defaultLanguage,titleLanguage:kt(a.titleLanguage),characterNameLanguage:At(a.characterNameLanguage),spoilerProtection:a.hideSpoiler?`Enabled`:`Disabled`,comments:a.comments?`Enabled`:`Disabled`,autoSync:a.autoSync?`Enabled`:`Disabled`,syncThreshold:String(a.syncThreshold??80),autoskipIntroOutro:a.autoSkip?`Enabled`:`Disabled`,autoPlay:a.autoPlay?`Enabled`:`Disabled`,autoNext:a.autoNext?`Enabled`:`Disabled`}))},[a]);let Ot=(e,t)=>{switch(V(n=>({...n,[e]:t})),e){case`spoilerProtection`:o({hideSpoiler:t===`Enabled`});break;case`comments`:o({comments:t===`Enabled`});break;case`autoSync`:o({autoSync:t===`Enabled`});break;case`syncThreshold`:o({syncThreshold:Math.max(0,Math.min(100,Number(t)||80))});break;case`autoskipIntroOutro`:o({autoSkip:t===`Enabled`});break;case`autoPlay`:o({autoPlay:t===`Enabled`});break;case`autoNext`:o({autoNext:t===`Enabled`});break;case`defaultLanguage`:o({defaultLanguage:t});break;case`titleLanguage`:o({titleLanguage:t});break;case`characterNameLanguage`:o({characterNameLanguage:t})}};function kt(e){let t=String(e??``);return/native/i.test(t)?`Native (進撃の巨人)`:/romaji/i.test(t)?`Romaji (Shingeki no Kyojin)`:`English (Attack on Titan)`}function At(e){let t=String(e??``);return/native/i.test(t)?`Native (キルア=ゾルディック)`:`Romaji (Zoldyck Killua)`}let jt=()=>{o({autoSkip:!0,autoPlay:!1,autoNext:!0,defaultLanguage:`sub`,titleLanguage:`English (Attack on Titan)`,characterNameLanguage:`Romaji (Zoldyck Killua)`}),u(`dark`),V({defaultLanguage:`sub`,titleLanguage:`English (Attack on Titan)`,characterNameLanguage:`Romaji (Zoldyck Killua)`,openKeyboardShortcuts:`Open`,spoilerProtection:`Disabled`,comments:`Enabled`,autoSync:`Enabled`,syncThreshold:`80`,autoskipIntroOutro:`Enabled`,autoPlay:`Disabled`,autoNext:`Enabled`,restoreDefaultPreferences:`Restore`,clearContinueWatching:`Clear`,openButton:`Open`})},Mt=()=>{e(`/profile`)},Nt=async()=>{if(d)try{await d.signOut(),l(`Signed out`,{type:`success`}),e(`/`)}catch(e){console.error(`Sign out:`,e),l(`Could not sign out — try again`,{type:`error`})}},[Pt,Ft]=(0,v.useState)(!1),[H,It]=(0,v.useState)(!1),Lt=async()=>{if(!H){It(!0);try{await _.auth.signOut({scope:`global`});try{for(let e of[`aniraku:bookmarks`,`aniraku:watching`,`aniraku:episode-track`,`aniraku:notifications-read`,`aniraku-bookmarks`,`aniraku-watch-history`,`aniraku-episode-track`,`aniraku-nsfw-enabled`])localStorage.removeItem(e)}catch{}l(`Signed out on all devices`,{type:`success`}),e(`/login`)}catch(e){console.error(`Sign out everywhere:`,e),l(`Could not sign out everywhere — try again`,{type:`error`})}finally{It(!1),Ft(!1)}}},[U,W]=(0,v.useState)(``),[Rt,G]=(0,v.useState)(``),K=(0,v.useRef)(null),[q,J]=(0,v.useState)(null);(0,v.useEffect)(()=>{if(!q)return;let e=setTimeout(()=>J(null),ot);return()=>clearTimeout(e)},[q]),(0,v.useEffect)(()=>()=>{K.current&&clearTimeout(K.current)},[]);let zt=()=>{G(``),K.current&&=(clearTimeout(K.current),null)},Bt=e=>{U||(K.current&&clearTimeout(K.current),G(e),K.current=setTimeout(()=>{G(``),K.current=null},at))},Vt=()=>{try{window.dispatchEvent(new StorageEvent(`storage`,{key:_e}))}catch{}},Ht=async()=>{if(!U){W(`history`);try{let e=[...Object.values(m),ae,`aniraku-episode-track`,i];try{for(let t=0;t<localStorage.length;t+=1){let n=localStorage.key(t);n&&n.startsWith(`${m.WATCHED_EPISODES}-`)&&n!==m.WATCHED_EPISODES&&!e.includes(n)&&e.push(n)}}catch{}let t={};for(let n of e)try{t[n]=localStorage.getItem(n)}catch{t[n]=null}let n=le();await r({userId:f?.id??null});try{localStorage.removeItem(ae),localStorage.removeItem(`aniraku-episode-track`)}catch{}zt(),n.length>0&&J({kind:`history`,rows:n,raw:t,count:n.length}),l(`Watch history cleared (Undo available)`,{type:`success`})}catch(e){console.error(`Clear watch history:`,e),l(`Could not clear history — try again`,{type:`error`})}finally{W(``)}}},Ut=async()=>{if(!U){W(`bookmarks`);try{let e=me(),t=f?.id??null;if(t){let{error:e}=await _.from(`bookmarks`).delete().eq(`user_id`,t);if(e)throw e}ne([]);try{localStorage.removeItem(oe)}catch{}Vt(),zt(),e.length>0&&J({kind:`bookmarks`,entries:e,count:e.length}),l(`Bookmarks cleared (Undo available)`,{type:`success`})}catch(e){console.error(`Clear bookmarks:`,e),l(`Could not clear bookmarks — try again`,{type:`error`})}finally{W(``)}}},Wt=async()=>{if(!q)return;let e=q;if(J(null),e.kind===`bookmarks`){try{ne(e.entries),Vt();let t=f?.id??null;if(t){let{error:n}=await _.from(`bookmarks`).upsert(e.entries.map(e=>({user_id:t,anime_id:e.id,title:e.title||``,image:e.image||``,added_at:e.added_at??Date.now(),status:e.status??`PLANNING`,total_episodes:e.total_episodes??null})),{onConflict:`user_id,anime_id`});if(n)throw n}l(`Bookmarks restored`,{type:`success`})}catch(e){console.error(`Undo bookmarks:`,e),l(`Bookmarks restored on this device only`,{type:`warning`})}return}for(let[t,n]of Object.entries(e.raw))try{n===null?localStorage.removeItem(t):localStorage.setItem(t,n)}catch{}ce({type:`sync`,keys:[]});let t=f?.id??null;if(t&&e.rows.length>0)try{await ue(t,e.rows)}catch{}l(`Watch history restored`,{type:`success`})},[Gt,Kt]=(0,v.useState)(!1),[Y,qt]=(0,v.useState)(``),[X,Jt]=(0,v.useState)(!1),[Z,Yt]=(0,v.useState)(``),Xt=()=>{try{let e=Object.values(m),t=[];for(let n=0;n<localStorage.length;n+=1){let r=localStorage.key(n);r&&(r.startsWith(`aniraku-`)||r.startsWith(`aniraku:`)||r.startsWith(`miruro:`)||r.startsWith(`sb-`)||e.includes(r))&&t.push(r)}t.forEach(e=>localStorage.removeItem(e))}catch{}},Zt=async()=>{if(d&&f&&Y===`DELETE`&&!X){Jt(!0),Yt(``);try{let t=!1;try{let{error:e}=await _.rpc(`delete_my_account`);t=!e}catch(e){console.error(`delete_my_account rpc:`,e),t=!1}let n=!0;if(!t){let e=f.id,t=async e=>{try{let{error:t}=await e;return t?t.message:null}catch(e){return e instanceof Error?e.message:`request failed`}},r=[];[await t(_.from(`profiles`).delete().eq(`id`,e)),await t(_.from(`watch_history`).delete().eq(`user_id`,e)),await t(_.from(`bookmarks`).delete().eq(`user_id`,e)),await t(_.from(`user_settings`).delete().eq(`user_id`,e)),await t(_.from(`notifications`).delete().eq(`user_id`,e))].forEach(e=>{e&&r.push(e)}),n=r.length===0,r.length&&console.error(`Delete account fallback:`,r)}Xt(),await d.signOut(),!t&&!n?l(`Signed out — some account data could not be removed. Please contact support to finish deleting the account.`,{type:`warning`,duration:8e3}):l(t?`Account deleted`:`Account data removed — you have been signed out`,{type:`success`}),e(`/`)}catch(e){console.error(`Delete account:`,e),Yt(e instanceof Error&&e.message?e.message:`We could not delete your account. Please try again.`),Jt(!1)}}},Qt=Ce?.created_at??f?.created_at??null,Q=!!(f&&(f.email_confirmed_at||f.confirmed_at)),$t=e=>(0,y.jsxs)(S,{children:[(0,y.jsxs)(C,{children:[(0,y.jsx)(w,{children:e.label}),e.description&&(0,y.jsx)(T,{children:e.description})]}),e.action===`shortcuts`?(0,y.jsx)(E,{onClick:()=>window.dispatchEvent(new KeyboardEvent(`keydown`,{key:`?`,shiftKey:!0})),children:e.options?.[0]?.label??`Open`}):(0,y.jsx)(Ae,{value:Dt[e.key],onChange:t=>Ot(e.key,t),options:e.options??[]})]},e.key),en=()=>(0,y.jsxs)(b,{children:[(0,y.jsx)(x,{children:`Content`}),(0,y.jsxs)(S,{children:[(0,y.jsxs)(C,{children:[(0,y.jsx)(w,{children:h?`NSFW content shown`:`NSFW content hidden`}),(0,y.jsx)(T,{children:`Show adult-rated titles in browsing, search and recommendations.`}),(0,y.jsx)(T,{children:`When disabled, adult titles are filtered from lists and their pages show a block screen. You can change this at any time.`})]}),(0,y.jsx)(Ae,{value:h?`Enabled`:`Disabled`,disabled:g,onChange:e=>Et(e===`Enabled`),ariaLabel:`NSFW content`,options:k})]}),g&&(0,y.jsx)(S,{children:(0,y.jsx)(C,{children:(0,y.jsx)(T,{children:`Saving to your account…`})})})]}),tn=()=>(0,y.jsxs)(b,{children:[(0,y.jsx)(x,{children:`Library Sync`}),(0,y.jsx)(S,{children:(0,y.jsx)(C,{children:(0,y.jsx)(T,{children:`Keep AnimeLive in step with your MyAnimeList and AniList libraries. When you finish an episode here, your progress is pushed to every connected service automatically.`})})}),f?(0,y.jsxs)(y.Fragment,{children:[[`mal`,`anilist`].map(e=>{let{connected:t,username:n,reason:r,expiresAt:ee}=Oe(M?.[e]),i=!!N[e];return(0,y.jsxs)(S,{children:[(0,y.jsxs)(C,{children:[(0,y.jsxs)(w,{style:{display:`flex`,alignItems:`center`,gap:`0.5rem`},children:[(0,y.jsx)(je,{provider:e,size:16}),(0,y.jsx)(`span`,{children:s[e]}),(0,y.jsx)(Ye,{$ok:t,children:t?`Connected`:`Off`})]}),t&&n&&(0,y.jsxs)(T,{children:[`Syncing as `,n]}),t&&(0,y.jsx)(T,{children:De(ee)}),!t&&r&&(0,y.jsx)(T,{style:{color:`#fca5a5`},children:r})]}),t?(0,y.jsxs)(E,{disabled:i,onClick:()=>vt(e),children:[(0,y.jsx)(ve,{size:11,"aria-hidden":`true`}),` `,i?`Disconnecting…`:`Disconnect`]}):(0,y.jsxs)(E,{disabled:i,onClick:()=>_t(e),children:[(0,y.jsx)(de,{size:11,"aria-hidden":`true`}),` Connect`]})]},e)}),(0,y.jsxs)(S,{children:[(0,y.jsxs)(C,{children:[(0,y.jsx)(w,{children:F.length?`${F.length} service${F.length>1?`s`:``} connected`:`No services connected yet`}),(0,y.jsx)(T,{children:ht?`Checked ${new Date(ht).toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`})}`:`Checking status…`})]}),(0,y.jsxs)(E,{onClick:()=>mt(e=>e+1),children:[(0,y.jsx)(ye,{size:11,"aria-hidden":`true`}),` Refresh`]})]})]}):(0,y.jsxs)(S,{children:[(0,y.jsxs)(C,{children:[(0,y.jsxs)(w,{children:[(0,y.jsx)(ie,{size:12,"aria-hidden":`true`}),` Sync needs an account`]}),(0,y.jsx)(T,{children:`Log in to connect your library and push watch progress automatically.`})]}),(0,y.jsx)(E,{onClick:()=>e(`/login`),children:`Log in`})]}),(0,y.jsx)(S,{children:(0,y.jsx)(C,{children:(0,y.jsxs)(T,{children:[`Connecting opens `,s.mal,` / `,s.anilist,` `,`and asks only for permission to update your library list — no password is ever shared with AnimeLive.`]})})})]}),nn=()=>f?(0,y.jsxs)(b,{children:[(0,y.jsx)(x,{children:`Account`}),(0,y.jsxs)(S,{children:[(0,y.jsxs)(C,{children:[(0,y.jsx)(w,{children:`Email`}),(0,y.jsx)(T,{children:f.email||`No email on this account`})]}),(0,y.jsx)(Ye,{$ok:Q,children:Q?`Verified`:`Unverified`})]}),(0,y.jsx)(S,{children:(0,y.jsxs)(C,{children:[(0,y.jsx)(w,{children:`Email verified`}),(0,y.jsx)(T,{children:Q?`Yes`:`No`})]})}),Qt&&(0,y.jsx)(S,{children:(0,y.jsxs)(C,{children:[(0,y.jsx)(w,{children:`Member since`}),(0,y.jsx)(T,{children:new Date(Qt).toLocaleDateString(void 0,{year:`numeric`,month:`long`,day:`numeric`})})]})}),yt&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)(S,{children:[(0,y.jsxs)(C,{children:[(0,y.jsx)(w,{children:`Password`}),(0,y.jsx)(T,{children:`Update the password you use to sign in.`})]}),(0,y.jsxs)(E,{onClick:()=>xt(e=>!e),children:[(0,y.jsx)(ee,{size:11,"aria-hidden":`true`}),` `,bt?`Cancel`:`Change`]})]}),bt&&(0,y.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:8,paddingTop:`0.6rem`},children:[(0,y.jsx)(D,{type:`password`,"aria-label":`New password`,placeholder:`New password`,value:I,onChange:e=>L(e.target.value),autoComplete:`new-password`}),(0,y.jsx)(D,{type:`password`,"aria-label":`Confirm new password`,placeholder:`Confirm new password`,value:R,onChange:e=>z(e.target.value),autoComplete:`new-password`}),wt&&(0,y.jsx)($e,{children:wt}),(0,y.jsx)(`div`,{children:(0,y.jsxs)(E,{disabled:St,onClick:Tt,children:[(0,y.jsx)(xe,{size:11,"aria-hidden":`true`}),` `,St?`Saving…`:`Update Password`]})})]})]}),(0,y.jsxs)(S,{children:[(0,y.jsxs)(C,{children:[(0,y.jsx)(w,{children:`Sign out`}),(0,y.jsx)(T,{children:`End this session on this device.`})]}),(0,y.jsxs)(E,{onClick:Nt,children:[(0,y.jsx)(fe,{size:11,"aria-hidden":`true`}),` Sign Out`]})]})]}):(0,y.jsxs)(b,{children:[(0,y.jsx)(x,{children:`Account`}),(0,y.jsxs)(S,{children:[(0,y.jsxs)(C,{children:[(0,y.jsxs)(w,{children:[(0,y.jsx)(ie,{size:12,"aria-hidden":`true`}),` Account details need a session`]}),(0,y.jsx)(T,{children:`Log in to see your email, verification status and member date.`})]}),(0,y.jsx)(E,{onClick:()=>e(`/login`),children:`Log in`})]})]}),rn=()=>(0,y.jsxs)(b,{children:[(0,y.jsx)(x,{children:`Data`}),(0,y.jsx)(S,{children:(0,y.jsx)(C,{children:(0,y.jsx)(T,{children:f?`Clearing removes this data from your account everywhere you are signed in.`:`Clearing removes this data from this device only. Log in to manage account-wide data.`})})}),(0,y.jsxs)(S,{children:[(0,y.jsxs)(C,{children:[(0,y.jsxs)(w,{children:[(0,y.jsx)(se,{size:11,"aria-hidden":`true`}),` Watch history`]}),(0,y.jsx)(T,{children:`Episodes you have watched, and where you left off.`})]}),Rt===`history`?(0,y.jsxs)(O,{disabled:!!U,onClick:()=>void Ht(),children:[(0,y.jsx)(p,{size:11,"aria-hidden":`true`}),U===`history`?`Clearing…`:`Yes, clear everything — click again`]}):(0,y.jsx)(E,{disabled:!!U,onClick:()=>Bt(`history`),children:`Clear watch history`})]}),(0,y.jsxs)(S,{children:[(0,y.jsxs)(C,{children:[(0,y.jsxs)(w,{children:[(0,y.jsx)(te,{size:11,"aria-hidden":`true`}),` Bookmarks`]}),(0,y.jsx)(T,{children:`Anime you have saved to your library.`})]}),Rt===`bookmarks`?(0,y.jsxs)(O,{disabled:!!U,onClick:()=>void Ut(),children:[(0,y.jsx)(p,{size:11,"aria-hidden":`true`}),U===`bookmarks`?`Clearing…`:`Yes, clear bookmarks — click again`]}):(0,y.jsx)(E,{disabled:!!U,onClick:()=>Bt(`bookmarks`),children:`Clear Bookmarks`})]}),(0,y.jsx)(S,{children:(0,y.jsx)(C,{children:(0,y.jsxs)(T,{children:[`Clearing takes effect immediately. An inline Undo appears below for`,` `,ot/1e3,` seconds afterwards; after that the removal is final.`]})})}),q&&(0,y.jsxs)(et,{role:`status`,"aria-live":`polite`,children:[(0,y.jsxs)(tt,{children:[q.kind===`bookmarks`?`Bookmarks`:`Watch history`,` cleared — `,q.count,` item`,q.count===1?``:`s`,` removed. Changed your mind?`]}),(0,y.jsxs)(E,{onClick:()=>void Wt(),children:[`Undo — restore `,q.count,` item`,q.count===1?``:`s`]})]})]}),an=()=>f?(0,y.jsxs)(Xe,{children:[(0,y.jsx)(Ze,{children:`Danger Zone`}),(0,y.jsxs)(S,{children:[(0,y.jsxs)(C,{children:[(0,y.jsx)(w,{children:`Sign out everywhere`}),(0,y.jsx)(T,{children:`Ends this account's sessions on every device and browser — phones, tablets, computers — not just this one. You stay signed in on this device only until you click; then you'll sign in again everywhere.`})]}),Pt?(0,y.jsx)(O,{disabled:H,onClick:()=>void Lt(),children:H?`Signing out…`:`Yes, sign out on all devices — click again`}):(0,y.jsx)(E,{onClick:()=>Ft(!0),children:`Sign out everywhere`})]}),(0,y.jsxs)(S,{children:[(0,y.jsxs)(C,{children:[(0,y.jsx)(w,{children:`Delete account`}),(0,y.jsx)(T,{children:`Permanently removes your profile, watch history, bookmarks, settings and notifications, clears this device's copy of them, and signs you out. This cannot be undone.`}),(0,y.jsx)(T,{children:`Deleting runs from your browser: if the server's account-deletion function is unavailable, every row this app can write is removed and you are signed out — the login record itself, and any uploaded avatars, may then need to be removed by support.`})]}),Gt?(0,y.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.5rem`,alignItems:`flex-end`},children:[(0,y.jsx)(Qe,{type:`text`,"aria-label":`Type DELETE to confirm`,placeholder:`Type "DELETE" to confirm`,value:Y,onChange:e=>qt(e.target.value),autoFocus:!0}),(0,y.jsx)(O,{disabled:X||Y!==`DELETE`,onClick:()=>void Zt(),children:X?`Deleting…`:`Permanently Delete`})]}):(0,y.jsxs)(O,{onClick:()=>Kt(!0),children:[(0,y.jsx)(p,{size:11,"aria-hidden":`true`}),` Delete Account`]})]}),Z&&(0,y.jsx)($e,{children:Z})]}):null,$=(e,t)=>(0,y.jsxs)(b,{children:[(0,y.jsx)(x,{children:t}),(0,y.jsx)(Be,{children:e.map(e=>(0,y.jsxs)(Ve,{children:[(0,y.jsx)(`span`,{children:e.label}),(0,y.jsx)(He,{children:e.keys.map((e,t)=>(0,y.jsxs)(v.Fragment,{children:[t>0&&(0,y.jsx)(`span`,{children:`or`}),(0,y.jsx)(Ue,{children:e})]},e))})]},e.label))})]});return(0,y.jsxs)(We,{children:[(0,y.jsxs)(Ke,{children:[(0,y.jsx)(Me,{onClick:Mt,children:(0,y.jsx)(Ee,{})}),`Settings`]}),(0,y.jsx)(Ge,{children:(0,y.jsxs)(Ne,{children:[(0,y.jsxs)(Pe,{"aria-label":`Settings sections`,children:[st.map(e=>(0,y.jsxs)(Fe,{children:[(0,y.jsx)(Ie,{children:e.group}),e.items.map(e=>(0,y.jsxs)(Re,{$active:t===e.id,onClick:()=>n(e.id),"aria-current":t===e.id?`page`:void 0,children:[(0,y.jsx)(Le,{$active:t===e.id,children:e.icon}),e.label]},e.id))]},e.group)),(0,y.jsxs)(ze,{children:[`v`,dt]})]}),(0,y.jsxs)(`div`,{children:[t===`general`&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(A,{children:`General`}),(0,y.jsxs)(b,{children:[(0,y.jsx)(x,{children:`Appearance`}),(0,y.jsx)(S,{children:(0,y.jsxs)(C,{children:[(0,y.jsx)(w,{children:`Theme`}),(0,y.jsx)(T,{children:`Choose your preferred color scheme.`})]})}),(0,y.jsx)(qe,{children:nt.map(({mode:e,icon:t,label:n})=>(0,y.jsxs)(Je,{$active:c===e,onClick:()=>u(e),"aria-pressed":c===e,children:[t,n]},e))})]}),(0,y.jsxs)(b,{children:[(0,y.jsx)(x,{children:`Display Language`}),rt.map($t)]}),(0,y.jsxs)(b,{children:[(0,y.jsx)(x,{children:`Other Settings`}),(0,y.jsxs)(S,{children:[(0,y.jsxs)(C,{children:[(0,y.jsx)(w,{children:`Restore Default Settings`}),(0,y.jsx)(T,{children:`Restore all settings to their default values.`})]}),(0,y.jsx)(E,{$danger:!0,onClick:jt,children:`Restore`})]})]})]}),t===`watch`&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(A,{children:`Watch`}),(0,y.jsxs)(b,{children:[(0,y.jsx)(x,{children:`Watch`}),it.map($t)]})]}),t===`shortcuts-general`&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(A,{children:`Shortcuts`}),$(ct,`Shortcuts`)]}),t===`shortcuts-watching`&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(A,{children:`Shortcuts`}),$(lt,`Shortcuts`)]}),t===`shortcuts-player`&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(A,{children:`Shortcuts`}),$(ut,`Shortcuts`)]}),t===`account`&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(A,{children:`Account & Data`}),en(),tn(),nn(),rn(),an()]})]})]})})]})};export{j as Settings,j as default};