import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{i as t,t as n}from"./vendor-D0RUMPTR.js";import{Dn as r,Er as i,Nn as a,P as o,Qn as s,Sr as c,Tn as l,X as u,Y as d,r as f}from"./index-GOoQLbOh.js";import{t as p}from"./ProviderIcon-BoBIj8Qa.js";var m=e(t(),1),h=n(),g=o.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  width: 100%;
  padding: 40px 20px;
  text-align: center;
`,_=o.section`
  max-width: 420px;
  width: 100%;
  padding: 32px 24px;
  text-align: center;
  background: var(--global-div);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);
`,v=o.div`
  margin-top: 16px;
  font-size: 15px;
  font-weight: 600;
  color: var(--global-text);
`,y=o.p`
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--global-text-muted);
`,b=o(c)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
  padding: 12px 20px;
  background: var(--primary-accent);
  color: var(--global-primary-bg);
  border-radius: var(--global-border-radius);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
`,x=`aniraku-sync-connected`,S=()=>{f({title:`Connecting… — Aniraku`,noindex:!0});let[e]=i(),t=e.get(`code`),n=e.get(`state`),[o,c]=(0,m.useState)(!1),[S,C]=(0,m.useState)(``),[w,T]=(0,m.useState)(``);return(0,m.useEffect)(()=>{document.title=`Library Sync — Aniraku`},[]),(0,m.useEffect)(()=>{if(!t&&!n&&!o){let e=sessionStorage.getItem(x);e&&(C(e),c(!0))}},[t,n,o]),(0,m.useEffect)(()=>{if(o)return;if(!t||!n){T(`This link is incomplete or has expired. Open it from Settings instead.`);return}let e=!1;return u(``,t,n).then(t=>{e||(!t.error&&t.connected?(C(String(t.provider||``)),c(!0),sessionStorage.setItem(x,String(t.provider||``)),window.history.replaceState({},``,`/sync/callback`)):T(String(t.error||`The provider rejected the connection. Try again.`)))}).catch(()=>{e||T(`Could not reach the server. Try again from Settings.`)}),()=>{e=!0}},[t,n,o]),(0,h.jsxs)(g,{id:`main`,children:[(0,h.jsxs)(_,{role:`status`,"aria-live":`polite`,children:[!o&&!w&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(s,{size:40,color:`var(--primary-accent)`,className:`sync-spin`}),(0,h.jsx)(v,{children:`Connecting your library…`}),(0,h.jsx)(y,{children:`Finishing the handshake. This only takes a moment.`})]}),o&&(0,h.jsxs)(h.Fragment,{children:[S?(0,h.jsx)(`div`,{style:{display:`flex`,justifyContent:`center`},children:(0,h.jsx)(p,{provider:S,size:46})}):(0,h.jsx)(l,{size:44,color:`#34d399`}),(0,h.jsxs)(v,{children:[`Connected to`,` `,S?d[S]||S:`your library`]}),(0,h.jsxs)(y,{children:[`From now on, finishing episodes on Aniraku updates your`,` `,S?d[S]||S:`external`,` `,`library.`]})]}),w&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(a,{size:44,color:`#fbbf24`}),(0,h.jsx)(v,{children:`Connection failed`}),(0,h.jsx)(y,{children:w})]}),(0,h.jsxs)(b,{to:`/profile/settings`,children:[(0,h.jsx)(r,{size:13}),` Back to Settings`]})]}),(0,h.jsx)(`style`,{children:`
        @keyframes sync-cb-spin { to { transform: rotate(360deg); } }
        .sync-spin { animation: sync-cb-spin 1s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .sync-spin { animation: none; } }
      `})]})};export{S as default};