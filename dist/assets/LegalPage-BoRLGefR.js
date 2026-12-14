import{P as e,Sr as t,Xn as n,xn as r}from"./index-GOoQLbOh.js";import{t as i}from"./vendor-D0RUMPTR.js";var a=i(),o=e.main`
  min-height: 100dvh;
  padding: 1.5rem 0 5rem;
  background: var(--global-primary-bg);

  @media (max-width: 768px) {
    padding: calc(4.5rem + 14px) 1rem 2rem;
  }
`,s=e.div`
  width: min(100%, 940px);
  margin: 0 auto;
`,c=e.header`
  padding: clamp(18px, 3vw, 30px) 0 0;

  h1 { margin: 16px 0 10px; color: var(--global-text); font-size: clamp(30px, 5vw, 44px); letter-spacing: -0.03em; line-height: 1.02; font-weight: 800; }
  p { max-width: 66ch; margin: 0; color: var(--global-text-muted-strong); font-size: 13.5px; line-height: 1.65; }

  @media (max-width: 480px) {
    padding: 16px 0 0;
    h1 { font-size: clamp(28px, 9vw, 36px); line-height: 1.05; letter-spacing: -0.03em; }
    p { font-size: 12.5px; line-height: 1.6; }
  }
`,l=e(t)`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--global-text-muted-strong);
  font-size: 12px;
  font-weight: 750;
  text-decoration: none;
  &:hover { color: var(--primary-accent); }
`,u=e.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--primary-accent);
  font-size: 12px;
  font-weight: 700;
  svg { color: var(--primary-accent); }
`,d=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
  color: var(--global-text-muted);
  font-size: 11px;
  span { display: inline-flex; min-height: 24px; align-items: center; padding: 0 8px; border: 1px solid var(--global-border-color); border-radius: 9999px; background: var(--global-primary-bg); }
`,f=e.div`
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: 24px;
  align-items: start;
  margin-top: 18px;

  @media (max-width: 760px) { grid-template-columns: 1fr; }
`,p=e.nav`
  position: sticky;
  top: calc(4.5rem + 16px);
  padding: 14px;
  border: 1px solid var(--line-soft);
  border-radius: 0.9rem;
  background: var(--surface-1);
  h2 { margin: 0 0 10px; color: var(--global-text); font-size: 12px; }
  a { display: block; padding: 5px 0; color: var(--global-text-muted-strong); font-size: 11px; text-decoration: none; }
  a:hover { color: var(--primary-accent); }

  @media (max-width: 760px) {
    position: static;
    display: flex;
    align-items: center;
    gap: 8px;
    overflow-x: auto;
    overscroll-behavior-inline: contain;
    padding: 10px;
    scrollbar-width: none;
    h2 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
    a { flex: 0 0 auto; padding: 8px 10px; border: 1px solid var(--global-border-color); border-radius: 9999px; background: var(--global-secondary-bg); white-space: nowrap; }
    &::-webkit-scrollbar { display: none; }
  }
`,m=e.article`
  padding: clamp(1.4rem, 4vw, 2.4rem);
  border: 1px solid var(--line-soft);
  border-radius: 1rem;
  background: var(--surface-1);
  color: var(--global-text-muted-strong);
  font-size: 14px;
  line-height: 1.75;

  h2 { margin: 30px 0 8px; color: var(--global-text); font-size: 20px; letter-spacing: -0.025em; scroll-margin-top: 80px; }
  h2:first-child { margin-top: 0; }
  h3 { margin: 22px 0 7px; color: var(--global-text); font-size: 15px; }
  p { margin: 10px 0; }
  ul, ol { margin: 10px 0; padding-left: 22px; }
  li { margin: 5px 0; }
  strong { color: var(--global-text); }
  a { color: var(--primary-accent); }
  code { padding: 2px 5px; border-radius: 4px; background: var(--global-secondary-bg); color: var(--primary-accent); font-size: 0.92em; }

  @media (max-width: 480px) {
    padding: 20px 16px;
    border-radius: var(--global-border-radius);
    font-size: 13px;
    line-height: 1.7;
    h2 { font-size: 18px; scroll-margin-top: 16px; }
    h3 { font-size: 14px; }
  }
`,h=e.aside`
  display: flex;
  gap: 10px;
  margin: 0 0 24px;
  padding: 13px 14px;
  border: 1px solid var(--global-border-color);
  border-radius: 10px;
  background: var(--global-primary-bg);
  color: var(--global-text-muted-strong);
  font-size: 12px;
  line-height: 1.55;
  svg { flex: 0 0 auto; margin-top: 2px; color: var(--primary-accent); }
`,g=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--global-border-color);
  a { display: inline-flex; min-height: 40px; align-items: center; gap: 7px; padding: 0 10px; border: 1px solid var(--global-border-color); border-radius: 8px; color: var(--global-text-muted-strong); font-size: 11px; font-weight: 750; text-decoration: none; }
  a:hover { border-color: var(--primary-accent); color: var(--global-text); }

  @media (max-width: 480px) {
    display: grid;
    grid-template-columns: 1fr;
    a { justify-content: center; text-align: center; }
  }
`,_=({title:e,eyebrow:i=`Trust & transparency`,revision:_=`August 29, 2026`,intro:v,sections:y=[],children:b})=>(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(o,{children:(0,a.jsxs)(s,{children:[(0,a.jsxs)(c,{children:[(0,a.jsxs)(u,{children:[(0,a.jsx)(n,{size:10}),` `,i]}),(0,a.jsxs)(l,{to:`/`,children:[(0,a.jsx)(r,{size:11}),` Back to Aniraku`]}),(0,a.jsx)(`h1`,{children:e}),(0,a.jsx)(`p`,{children:v}),(0,a.jsxs)(d,{children:[(0,a.jsx)(`span`,{children:_}),(0,a.jsx)(`span`,{children:`Plain-language working draft`}),(0,a.jsx)(`span`,{children:`Open-source project`})]})]}),(0,a.jsxs)(f,{children:[(0,a.jsxs)(p,{"aria-label":`Page contents`,children:[(0,a.jsx)(`h2`,{children:`On this page`}),y.map(e=>(0,a.jsx)(`a`,{href:`#${e.id}`,children:e.label},e.id))]}),(0,a.jsxs)(m,{children:[(0,a.jsxs)(h,{children:[(0,a.jsx)(n,{size:14}),` `,(0,a.jsx)(`span`,{children:`Aniraku is an open-source client and community service. We aim to describe what the product actually does, what third parties control, and how users can ask for help or removal.`})]}),b,(0,a.jsxs)(g,{children:[(0,a.jsx)(t,{to:`/privacy`,children:`Privacy`}),(0,a.jsx)(t,{to:`/terms`,children:`Terms`}),(0,a.jsx)(t,{to:`/dmca`,children:`DMCA & content reports`}),(0,a.jsx)(t,{to:`/license`,children:`AGPL-3.0 license`})]})]})]})]})})});export{_ as t};