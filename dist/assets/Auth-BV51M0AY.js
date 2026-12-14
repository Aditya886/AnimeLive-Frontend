import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{i as t,t as n}from"./vendor-D0RUMPTR.js";import{B as r,Cr as i,P as a,Sr as o,mn as ee,pn as te,r as ne,wr as re}from"./index-VPuQ7Yq0.js";import{n as s,t as c}from"./supabase-CEjhk6Jr.js";import{a as ie,d as l,i as u,m as d,n as ae,o as oe,r as se,s as ce,t as f}from"./free-solid-svg-icons-BHHi87qB.js";var p=e(t(),1),m=/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/,h=[`gmail.com`,`googlemail.com`,`outlook.com`,`hotmail.com`,`hotmail.co.uk`,`live.com`,`yahoo.com`,`ymail.com`,`icloud.com`,`me.com`,`proton.me`,`protonmail.com`,`aol.com`,`zoho.com`,`gmx.com`,`mail.com`,`fastmail.com`];function le(e){let t=String(e??``).trim();return t?t.length>254?`That email address is too long.`:/\s/.test(t)?`Email addresses cannot contain spaces.`:t.includes(`..`)?`Email addresses cannot have consecutive dots.`:m.test(t)?null:`That email address doesn't look valid. Check it and try again.`:`Enter your email address.`}function g(e,t){let n=Array.from({length:e.length+1},(e,n)=>[n,...Array(t.length).fill(0)]);for(let e=0;e<=t.length;e+=1)n[0][e]=e;for(let r=1;r<=e.length;r+=1)for(let i=1;i<=t.length;i+=1){let a=n[r-1][i-1]+(e[r-1]===t[i-1]?0:1);n[r][i]=Math.min(n[r-1][i]+1,n[r][i-1]+1,a)}return n[e.length][t.length]}function ue(e){let t=String(e??``).trim(),n=t.lastIndexOf(`@`);if(n<1)return null;let r=t.slice(n+1).toLowerCase();if(!r||h.includes(r))return null;let i=h.map(e=>({candidate:e,distance:g(r,e)})).filter(e=>e.distance>0&&e.distance<=2).sort((e,t)=>e.distance-t.distance)[0];return i?`${t.slice(0,n)}@${i.candidate}`:null}function de(e){let t=le(e);if(t)return t;let n=ue(e);return n?`Did you mean ${n}? Update the address and try again.`:null}function fe(e){let t=String(e??``),n=t.length>=8,r=/[A-Za-z]/.test(t)&&/\d/.test(t),i=/[^A-Za-z0-9]/.test(t)||t.length>=12,a=n?1+Number(r)+Number(i):0;return{score:a,label:n?a===1?`Weak`:a===2?`Good`:`Strong`:`Too short`,checks:{length:n,mixed:r,strong:i}}}function pe(e){let t=String(e??``);return t?t.length<8?`Use at least 8 characters for your password.`:t.length>72?`Passwords can be at most 72 characters.`:null:`Create a password.`}function _(e){let t=e,n=String(t?.code??``).toLowerCase(),r=String(t?.message??e??``).trim(),i=r.toLowerCase();return n===`over_email_send_rate_limit`||/email rate limit|too many emails/.test(i)?`Too many confirmation emails were requested. Wait a few minutes, then try again.`:n===`over_request_rate_limit`||/too many requests|rate limit/.test(i)?`Too many attempts from this device. Wait a minute, then try again.`:n===`user_already_exists`||/already registered|already exists/.test(i)?`This email already has an account. Sign in instead — if it is unconfirmed, we’ll show the verification steps.`:n===`weak_password`||/password should be at least|weak password/.test(i)?`That password is too weak. Use at least 8 characters and mix letters, numbers, or symbols.`:n===`email_address_invalid`||/invalid email|email address.*invalid/.test(i)?`That email address was rejected. Check it and try another address.`:n===`signup_disabled`||/signups? (are )?(disabled|paused)/.test(i)?`New sign-ups are temporarily paused. Try again later.`:/legacy api keys are disabled/i.test(r)?`Sign-in is not available in this environment yet. The Supabase project still has a legacy key; replace VITE_SUPABASE_ANON_KEY with the project’s current publishable key.`:/failed to fetch|networkerror|load failed/i.test(i)?`Unable to reach the authentication server (Failed to fetch). Check your internet connection, Supabase URL configuration, or restart the dev server if .env.local was recently updated.`:r||`Authentication could not be completed.`}var v=n(),me=a.main`
  box-sizing: border-box;
  min-height: 100dvh;
  background: var(--global-primary-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(4.5rem + 24px) 1.5rem max(24px, env(safe-area-inset-bottom));

  @media (max-width: 768px) {
    align-items: flex-start;
    padding: calc(4.5rem + 18px) 1rem max(20px, env(safe-area-inset-bottom));
  }
`,he=a.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 400px;
  gap: clamp(2.5rem, 5vw, 4.5rem);
  align-items: start;

  @media (max-width: 959px) {
    display: flex;
    flex-direction: column;
    gap: 0;
    width: min(100%, 420px);
    margin: 0 auto;
  }
`,ge=a.div`
  width: min(100%, 980px);
  display: flex;
  flex-direction: column;

  @media (max-width: 959px) {
    width: min(100%, 420px);
  }
`,_e=a.aside`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-width: 0;
  background: var(--global-secondary-bg);
  border: 1px solid var(--global-border-color);
  border-radius: calc(var(--global-border-radius) + 6px);
  padding: 2.25rem;

  @media (max-width: 959px) {
    flex-direction: row;
    align-items: center;
    gap: 0.875rem;
    background: none;
    border: none;
    border-radius: 0;
    padding: 0.25rem 0 1rem;
  }
`,ve=a.div`
  display: flex;
  flex-direction: column;
  gap: 0.9rem;

  @media (max-width: 959px) {
    flex-direction: row;
    align-items: center;
    gap: 0.75rem;
  }
`,ye=a.img`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  object-fit: cover;
  align-self: flex-start;

  @media (max-width: 959px) {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    align-self: center;
  }
`,be=a.span`
  font-size: 1.375rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--global-text);

  @media (max-width: 959px) {
    font-size: 1.15rem;
  }
`,xe=a.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;

  @media (max-width: 959px) {
    gap: 0;
  }
`,Se=a.p`
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--global-text-muted-strong);
  max-width: 34ch;

  @media (max-width: 959px) {
    display: none;
  }
`,Ce=a.ul`
  list-style: none;
  margin: 0.25rem 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;

  @media (max-width: 959px) {
    display: none;
  }
`,we=a.li`
  display: flex;
  align-items: center;
  gap: 0.875rem;
  font-size: 0.925rem;
  line-height: 1.4;
  color: var(--global-text);
`,Te=a.span`
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: var(--primary-accent-tr);
  color: var(--primary-accent);
  font-size: 0.95rem;
`,Ee=a.p`
  margin: 0.5rem 0 0;
  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--global-text-muted);

  @media (max-width: 959px) {
    display: none;
  }
`,De=a.div`
  width: 100%;
  min-width: 0;
`,Oe=a.section`
  background: var(--global-div);
  border-radius: calc(var(--global-border-radius) + 6px);
  padding: clamp(1.625rem, 4vw, 2.5rem);
  border: 1px solid var(--global-border-color);
  box-shadow: 0 8px 16px 0 rgb(0 0 0 / 30%);
`,ke=a.h1`
  font-size: clamp(1.625rem, 6.5vw, 1.875rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0 0 6px;
  color: var(--global-text);
  line-height: 1.12;
`,Ae=a.p`
  color: var(--global-text-muted-strong);
  font-size: 0.925rem;
  line-height: 1.55;
  margin: 0 0 1.75rem;
`,y=a.div`
  display: flex;
  gap: 0.625rem;
  align-items: flex-start;
  background: ${e=>e.$tone===`error`?`rgba(229,9,20,0.1)`:`rgba(34,197,94,0.1)`};
  border: 1px solid ${e=>e.$tone===`error`?`rgba(229,9,20,0.35)`:`rgba(34,197,94,0.35)`};
  border-radius: 10px;
  padding: 12px 14px;
  margin-bottom: 16px;
  color: ${e=>e.$tone===`error`?`#f87171`:`#4ade80`};
  font-size: 13px;
  line-height: 1.55;

  svg {
    flex-shrink: 0;
    margin-top: 2px;
    font-size: 14px;
  }
`,je=a.div`
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  background: rgba(34,197,94,0.1);
  border: 1px solid rgba(34,197,94,0.3);
  border-radius: 12px;
  padding: 20px 18px;
  margin-bottom: 16px;
  text-align: left;
  color: var(--global-text-muted-strong);
  font-size: 14px;
  line-height: 1.6;
  strong { color: #4ade80; overflow-wrap: anywhere; }

  svg {
    flex-shrink: 0;
    margin-top: 3px;
    color: #4ade80;
    font-size: 18px;
  }
`,b=a.div`
  margin-bottom: 16px;
`,x=a.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
`,S=a.label`
  display: block;
  color: var(--global-text);
  font-size: 13px;
  font-weight: 500;
`,Me=a(o)`
  color: var(--primary-accent);
  text-decoration: none;
  font-size: 13px;
  display: inline-flex;
  min-height: 38px;
  align-items: center;
  &:hover { text-decoration: underline; }
`,C=a.div`
  position: relative;
`,w=a.input`
  width: 100%;
  min-height: 50px;
  padding: 12px 46px 12px 14px;
  background: var(--global-secondary-bg);
  border: 1px solid ${e=>e.$state===`available`?`rgba(34,197,94,0.8)`:e.$state===`taken`?`rgba(229,9,20,0.8)`:`var(--global-border-color)`};
  border-radius: 10px;
  color: var(--global-text);
  font-size: 16px;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.15s ease;
  &:focus { border-color: var(--primary-accent); }
`,Ne=a(w)`
  padding-right: 52px;
`,Pe=a.button`
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  display: grid;
  place-items: center;
  width: 40px;
  height: 38px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--global-text-muted);
  font-size: 15px;
  cursor: pointer;
  &:hover { color: var(--global-text); }
`,T=a.span`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: ${e=>e.$state===`available`?`#4ade80`:e.$state===`taken`?`#f87171`:`var(--global-text-muted)`};
  font-size: ${e=>e.$state===`checking`?`12px`:`17px`};
  line-height: 1;
  pointer-events: none;
`,Fe=a.p`
  min-height: 17px;
  margin: 6px 0 0;
  color: ${e=>e.$state===`available`?`#4ade80`:e.$state===`taken`?`#f87171`:`var(--global-text-muted)`};
  font-size: 12px;
  line-height: 1.4;
`,E=a.button`
  width: 100%;
  min-height: 50px;
  padding: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.625rem;
  background: var(--primary-accent);
  color: var(--global-primary-bg);
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 700;
  cursor: ${e=>e.$loading?`wait`:`pointer`};
  opacity: ${e=>e.$loading?.7:1};
`,D=a.span`
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: auth-spin 0.7s linear infinite;

  @keyframes auth-spin {
    to { transform: rotate(360deg); }
  }
`,Ie=a.p`
  text-align: center;
  margin: 20px 0 0;
  color: var(--global-text-muted-strong);
  font-size: 13px;
  line-height: 1.5;
  a {
    color: var(--primary-accent);
    text-decoration: none;
    font-weight: 600;
    &:hover { text-decoration: underline; }
  }
`,Le=a(o)`
  color: var(--global-text-muted-strong);
  text-decoration: none;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 44px;
  margin-bottom: 10px;
  align-self: flex-start;

  @media (min-width: 960px) {
    align-self: flex-end;
  }

  &:hover { color: var(--global-text); }
`,Re=a.div`
  min-width: 0;

  @media (prefers-reduced-motion: no-preference) {
    animation: auth-rise 0.26s cubic-bezier(0.23, 1, 0.32, 1) both;
    animation-delay: ${e=>e.$delay||`0s`};
  }

  @keyframes auth-rise {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`,ze=a.div`
  display: flex;
  gap: 4px;
  margin-top: 8px;
`,Be=a.span`
  flex: 1;
  height: 3px;
  border-radius: 2px;
  background: ${e=>e.$tone===`weak`?`#f87171`:e.$tone===`good`?`rgba(74, 222, 128, 0.6)`:e.$tone===`strong`?`#4ade80`:`var(--global-border-color)`};
  transition: background-color 0.2s ease;
`,Ve=a.p`
  margin: 6px 0 0;
  color: ${e=>e.$tone===`weak`?`#f87171`:e.$tone===`good`||e.$tone===`strong`?`#4ade80`:`var(--global-text-muted)`};
  font-size: 12px;
  line-height: 1.4;
`,O=a.p`
  margin: 6px 0 0;
  color: ${e=>e.$tone===`error`?`#f87171`:e.$tone===`ok`?`#4ade80`:`var(--global-text-muted)`};
  font-size: 12px;
  line-height: 1.4;
`,He=a.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  flex-wrap: wrap;
`,Ue=a.button`
  padding: 0;
  background: none;
  border: none;
  color: var(--primary-accent);
  font-size: 12px;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
  &:hover {
    color: var(--global-text);
  }
`,We=a(Ue)`
  font-weight: 700;
`,Ge=a.label`
  display: flex;
  gap: 10px;
  align-items: flex-start;
  margin: 4px 0 0;
  cursor: pointer;
  user-select: none;
`,Ke=a.span`
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  margin-top: 1px;
  color: var(--global-primary-bg);
  background: ${e=>e.$checked?`var(--primary-accent)`:`transparent`};
  border: 1.5px solid ${e=>e.$checked?`var(--primary-accent)`:`var(--global-border-color)`};
  border-radius: 5px;
  font-size: 12px;
  line-height: 1;
  transition: background-color 0.15s ease, border-color 0.15s ease;
`,qe=a.span`
  color: var(--global-text-muted-strong);
  font-size: 12.5px;
  line-height: 1.5;
  a {
    color: var(--global-text-muted-strong);
    text-decoration: underline;
    text-underline-offset: 2px;
    &:hover {
      color: var(--global-text);
    }
  }
`,Je=a.div`
  margin-bottom: 16px;
  padding: 20px 18px;
  background: rgba(34, 197, 94, 0.08);
  border: 1px solid rgba(34, 197, 94, 0.3);
  border-radius: 12px;
`,Ye=a.p`
  margin: 0 0 10px;
  color: var(--global-text);
  font-size: 14px;
  font-weight: 700;
`,Xe=a.p`
  margin: 0 0 12px;
  padding: 10px 14px;
  color: var(--global-text);
  font-size: 13px;
  font-weight: 600;
  overflow-wrap: anywhere;
  background: var(--global-secondary-bg);
  border: 1px solid var(--global-border-color);
  border-radius: 8px;
`,Ze=a.ol`
  margin: 0 0 12px;
  padding: 0 0 0 18px;
  color: var(--global-text-muted-strong);
  font-size: 13px;
  line-height: 1.6;
`,Qe=a.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,$e=a.button`
  padding: 10px;
  background: none;
  border: none;
  color: var(--primary-accent);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`,k=e=>e.toLowerCase().replace(/[^a-z0-9_]/g,`_`).replace(/_+/g,`_`).replace(/^_|_$/g,``).slice(0,20),et=`aniraku.verification-resend.v1`,tt=60,nt=[{icon:u,text:`Watch history that follows you to every device`},{icon:f,text:`Bookmarks kept in sync, everywhere you sign in`},{icon:l,text:`Rate and track everything you have seen`}],A=({mode:e})=>{let[t,n]=(0,p.useState)(``),[a,l]=(0,p.useState)(``),[u,f]=(0,p.useState)(``),[m,h]=(0,p.useState)(!1),[g,ue]=(0,p.useState)(``),[A,rt]=(0,p.useState)(!1),[j,M]=(0,p.useState)(``),[N,P]=(0,p.useState)(!1),[it,F]=(0,p.useState)(``),[I,L]=(0,p.useState)(`idle`),[R,z]=(0,p.useState)(null),[B,V]=(0,p.useState)(null),[H,U]=(0,p.useState)(0),[W,at]=(0,p.useState)(!1),[G,ot]=(0,p.useState)(!1),K=(0,p.useRef)(0),{signIn:st,signUp:ct,resendVerification:lt}=te()??{},q=re(),J=i(),Y=e===`login`,X=e===`forgot`,Z=!Y&&!X;ne({title:X?`Reset Password · AnimeLive`:Y?`Sign In · AnimeLive`:`Create Account · AnimeLive`,description:X?`Reset your AnimeLive account password. A secure reset link is sent to your email so you can choose a new one.`:Y?`Sign in to AnimeLive to sync bookmarks, watch history, ratings, and community activity across devices.`:`Create a free AnimeLive account to sync bookmarks, watch history, ratings, and community activity across devices.`,canonicalPath:X?`/auth/forgot-password`:Y?`/login`:`/signup`,noindex:!0}),(0,p.useEffect)(()=>{let e=document.title;return document.title=X?`Reset Password · AnimeLive`:Y?`Sign In · AnimeLive`:`Create Account · AnimeLive`,()=>{document.title=e}},[X,Y]),(0,p.useEffect)(()=>{if(!Z||!g){L(`idle`);return}let e=k(g);if(e.length<3){L(`short`);return}if(!c){L(`unavailable`);return}let t=++K.current;L(`checking`);let n=window.setTimeout(async()=>{try{let{data:n,error:r}=await s.rpc(`check_username_available`,{username:e});if(K.current!==t)return;if(r||typeof n!=`boolean`){console.warn(`Username availability check failed:`,r),L(`unavailable`);return}L(n?`available`:`taken`)}catch(e){K.current===t&&(console.warn(`Username availability check failed:`,e),L(`unavailable`))}},350);return()=>{window.clearTimeout(n),K.current+=1}},[Z,g]),(0,p.useEffect)(()=>{Y&&new URLSearchParams(J.search).get(`password`)===`updated`&&F(`passwordUpdated`)},[Y,J.search]),(0,p.useEffect)(()=>{if(!Z||!c||t.length<6||!t.includes(`@`)||de(t)){z(null);return}let e=window.setTimeout(()=>{z({state:`checking`,hint:``}),(async()=>{try{let e=``.replace(/\/+$/,``),n=await fetch(`${e}/functions/v1/verify-email`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({email:t.trim()})});if(!n.ok){z(null);return}let r=await n.json();r.exists?z({state:`exists`,hint:`This email is already registered.`}):r.valid===!1&&r.reason===`format`?z({state:`invalid`,hint:`That email address doesn't look right.`}):r.valid===!1?z({state:`no-mx`,hint:`This email domain can't receive mail — check for typos.`}):r.deliverable===!1?z({state:`no-mailbox`,hint:`This mailbox doesn't exist — the address can't receive mail. Check for typos.`}):r.suggestion?z({state:`invalid`,hint:`Did you mean`,suggestion:String(r.suggestion)}):z({state:`ok`,hint:``})}catch{z(null)}})()},700);return()=>window.clearTimeout(e)},[Z,t]),(0,p.useEffect)(()=>{if(B){try{let e=localStorage.getItem(et);if(e){let t=JSON.parse(e);if(String(t.email??``)===B.email){let e=Math.ceil((Number(t.until)-Date.now())/1e3);U(Number.isFinite(e)&&e>0?e:0)}}}catch{}if(H>0){let e=window.setInterval(()=>U(e=>Math.max(0,e-1)),1e3);return()=>window.clearInterval(e)}}},[B,H]);let ut=e=>{U(tt);try{localStorage.setItem(et,JSON.stringify({email:e,until:Date.now()+tt*1e3}))}catch{}},dt=async()=>{if(!(!B?.email||H>0||W)){at(!0),M(``);try{await lt?.(B.email),ut(B.email),M(``)}catch(e){M(_(e))}finally{at(!1)}}},ft=async()=>{if(B?.email&&!G){if(!a)V(null),F(``),M(`Enter your password to finish signing in.`);else{ot(!0),M(``);try{await st?.(B.email,a),V(null),q(`/`)}catch(e){e instanceof ee?M(`Still not confirmed. Open the newest email and select “Confirm email address”, then try again.`):M(_(e))}finally{ot(!1)}}}},pt=e=>{V(null),M(``),q(e===`signup`?`/signup`:`/login`,{replace:!0})},mt=async e=>{if(e.preventDefault(),M(``),Z){let e=de(t);if(e){M(e);return}if(R?.state===`exists`){M(`This email is already registered. Switch to sign in instead.`);return}if(R?.state===`no-mx`){M(`This email domain can't receive mail — double-check the address.`);return}if(R?.state===`no-mailbox`){M(`This mailbox doesn't exist — the address can't receive the verification email. Double-check it.`);return}let n=pe(a);if(n){M(n);return}if(a!==u){M(`The two passwords don’t match. Re-enter them.`);return}if(I===`taken`){M(`That username is already taken. Choose another one.`);return}if(I===`checking`){M(`Please wait while we check your username.`);return}if(!A){M(`Accept the Terms and Privacy policy to continue.`);return}}if(!c)M(`Authentication is not configured in this environment. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY and restart the dev server.`);else{P(!0);try{Y?(await st?.(t,a),q(`/`)):(await ct?.(t,a,k(g),new Date().toISOString()))?.requiresEmailConfirmation?(V({email:t.trim()}),l(``),f(``)):q(`/`)}catch(e){e instanceof ee?V({email:e.email||t.trim()}):M(_(e))}finally{P(!1)}}},ht=async e=>{e.preventDefault(),M(``);let n=le(t);if(n)M(n);else if(!c)M(`Password recovery is not configured yet. Please try again later.`);else{P(!0);try{let{error:e}=await s.auth.resetPasswordForEmail(t,{redirectTo:`${window.location.origin}/auth/new-password`});if(e)throw e;F(`recovery`)}catch(e){M(_(e)||`We could not send the recovery email. Please try again.`)}finally{P(!1)}}},Q=!!B&&!X,$=fe(a),gt=Q?`Check your inbox`:X?`Reset your password`:Y?`Welcome back`:`Create account`,_t=Q?`One click on the confirmation link finishes setting up your account.`:X?`Enter your email and we’ll send you a secure recovery link.`:Y?`Sign in to continue watching on AnimeLive.`:`Join AnimeLive to keep your watch history, ratings, and bookmarks in sync.`;return(0,v.jsx)(me,{id:`main`,children:(0,v.jsxs)(ge,{children:[(0,v.jsxs)(Le,{to:X?`/login`:`/`,children:[`← `,X?`Back to sign in`:`Back to Home`]}),(0,v.jsxs)(he,{children:[(0,v.jsx)(Re,{children:(0,v.jsxs)(_e,{"aria-label":`About AnimeLive accounts`,children:[(0,v.jsxs)(ve,{children:[(0,v.jsx)(ye,{src:r,alt:`AnimeLive logo`,width:`52`,height:`52`}),(0,v.jsxs)(xe,{children:[(0,v.jsx)(be,{children:`AnimeLive`}),(0,v.jsx)(Se,{children:`One account keeps your anime life in sync — history, bookmarks, and ratings travel with you.`})]})]}),(0,v.jsx)(Ce,{children:nt.map(e=>(0,v.jsxs)(we,{children:[(0,v.jsx)(Te,{children:(0,v.jsx)(d,{icon:e.icon,"aria-hidden":`true`})}),e.text]},e.text))}),(0,v.jsx)(Ee,{children:`Free and open source. An account is optional — you can browse and watch without one.`})]})}),(0,v.jsx)(Re,{$delay:`0.06s`,children:(0,v.jsx)(De,{children:(0,v.jsxs)(Oe,{children:[(0,v.jsx)(ke,{children:gt}),(0,v.jsx)(Ae,{children:_t}),j&&(0,v.jsxs)(y,{$tone:`error`,role:`alert`,children:[(0,v.jsx)(d,{icon:se,"aria-hidden":`true`}),(0,v.jsx)(`span`,{children:j})]}),it===`passwordUpdated`&&(0,v.jsxs)(y,{$tone:`success`,children:[(0,v.jsx)(d,{icon:ae,"aria-hidden":`true`}),(0,v.jsx)(`span`,{children:`Your password was updated. Sign in with your new password.`})]}),Q&&B?(0,v.jsxs)(Je,{children:[(0,v.jsxs)(Ye,{children:[(0,v.jsx)(d,{icon:ie,"aria-hidden":`true`}),` `,`Email not confirmed yet`]}),(0,v.jsx)(Xe,{children:B.email}),(0,v.jsxs)(Ze,{children:[(0,v.jsx)(`li`,{children:`Open that inbox — the AnimeLive mail usually arrives within a minute.`}),(0,v.jsx)(`li`,{children:`Select “Confirm email address” inside the email.`}),(0,v.jsx)(`li`,{children:`Nothing there? Check Spam/Junk and the Promotions or Updates tabs.`}),(0,v.jsx)(`li`,{children:`Come back here and sign in below. Newer links replace older ones; links expire after 24 hours.`})]}),j&&(0,v.jsxs)(y,{$tone:`error`,role:`alert`,children:[(0,v.jsx)(d,{icon:se,"aria-hidden":`true`}),(0,v.jsx)(`span`,{children:j})]}),(0,v.jsxs)(Qe,{children:[(0,v.jsxs)(E,{type:`button`,$loading:G,disabled:G,onClick:ft,children:[G&&(0,v.jsx)(D,{"aria-hidden":`true`}),G?`Checking…`:a?`I’ve confirmed — sign in`:`I’ve confirmed — continue`]}),(0,v.jsxs)(E,{type:`button`,$loading:W,disabled:W||G||H>0,onClick:dt,children:[W&&(0,v.jsx)(D,{"aria-hidden":`true`}),W?`Sending…`:H>0?`Resend available in ${H}s`:`Send another email`]}),(0,v.jsx)($e,{type:`button`,onClick:()=>pt(Y?`login`:`signup`),children:Y?`Back to sign in`:`Use a different email`})]})]}):it===`recovery`?(0,v.jsxs)(je,{children:[(0,v.jsx)(d,{icon:ie,"aria-hidden":`true`}),(0,v.jsxs)(`span`,{children:[(0,v.jsx)(`strong`,{children:`Recovery link sent`}),(0,v.jsx)(`br`,{}),`If an AnimeLive account exists for `,(0,v.jsx)(`strong`,{children:t}),`, a secure password-reset link is on its way.`,(0,v.jsx)(`br`,{}),`The link opens the dedicated new-password screen and can be used once.`]})]}):X?(0,v.jsxs)(`form`,{onSubmit:ht,noValidate:!0,children:[(0,v.jsxs)(b,{children:[(0,v.jsx)(S,{htmlFor:`recovery-email`,children:`Email address`}),(0,v.jsx)(C,{children:(0,v.jsx)(w,{id:`recovery-email`,type:`email`,autoComplete:`email`,value:t,onChange:e=>n(e.target.value),placeholder:`you@example.com`,required:!0})})]}),(0,v.jsxs)(E,{type:`submit`,$loading:N,disabled:N,children:[N&&(0,v.jsx)(D,{"aria-hidden":`true`}),N?`Sending recovery link…`:`Send recovery link`]})]}):(0,v.jsxs)(`form`,{onSubmit:mt,noValidate:!0,children:[Z&&(0,v.jsxs)(b,{children:[(0,v.jsx)(x,{children:(0,v.jsx)(S,{htmlFor:`signup-username`,children:`Username`})}),(0,v.jsxs)(C,{children:[(0,v.jsx)(w,{id:`signup-username`,type:`text`,value:g,onChange:e=>ue(e.target.value),required:!0,placeholder:`Choose a username`,autoComplete:`username`,autoCapitalize:`none`,autoCorrect:`off`,spellCheck:!1,$state:I,"aria-describedby":`username-status`}),I===`checking`&&(0,v.jsx)(T,{$state:`checking`,children:`checking…`}),I===`available`&&(0,v.jsx)(T,{$state:`available`,children:`✓`}),I===`taken`&&(0,v.jsx)(T,{$state:`taken`,children:`×`})]}),(0,v.jsxs)(Fe,{id:`username-status`,$state:I,"aria-live":`polite`,children:[I===`short`?`Use 3–20 letters, numbers, or underscores.`:``,I===`available`?`@${k(g)} is available.`:``,I===`taken`?`@${k(g)} is already taken.`:``,I===`unavailable`?`Availability check is unavailable. You can still continue; we will verify on signup.`:``]})]}),(0,v.jsxs)(b,{children:[(0,v.jsx)(S,{htmlFor:`auth-email`,children:`Email address`}),(0,v.jsx)(C,{children:(0,v.jsx)(w,{id:`auth-email`,type:`email`,autoComplete:`email`,value:t,onChange:e=>n(e.target.value),required:!0,placeholder:`you@example.com`})}),Z&&R&&R.state!==`ok`&&R.state!==`checking`?R.state===`exists`?(0,v.jsxs)(He,{children:[(0,v.jsx)(O,{$tone:`error`,role:`alert`,children:`This email is already registered.`}),(0,v.jsx)(Ue,{type:`button`,onClick:()=>q(`/login`,{replace:!0}),children:`Sign in instead`})]}):R.suggestion?(0,v.jsxs)(He,{children:[(0,v.jsx)(O,{$tone:`muted`,children:`Did you mean`}),(0,v.jsx)(We,{type:`button`,onClick:()=>{R.suggestion&&n(R.suggestion)},children:R.suggestion}),(0,v.jsx)(O,{$tone:`muted`,children:`?`})]}):(0,v.jsx)(O,{$tone:`error`,role:`alert`,children:R.hint}):null]}),(0,v.jsxs)(b,{children:[(0,v.jsxs)(x,{children:[(0,v.jsx)(S,{htmlFor:`auth-password`,children:`Password`}),Y&&(0,v.jsx)(Me,{to:`/auth/forgot-password`,children:`Forgot password?`})]}),(0,v.jsxs)(C,{children:[(0,v.jsx)(Ne,{id:`auth-password`,type:m?`text`:`password`,autoComplete:Y?`current-password`:`new-password`,value:a,onChange:e=>l(e.target.value),required:!0,placeholder:Z?`Create a password`:`Your password`}),(0,v.jsx)(Pe,{type:`button`,onClick:()=>h(e=>!e),"aria-label":m?`Hide password`:`Show password`,"aria-pressed":m,children:(0,v.jsx)(d,{icon:m?ce:oe,"aria-hidden":`true`})})]}),Z&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(ze,{"aria-hidden":`true`,children:[0,1,2].map(e=>(0,v.jsx)(Be,{$tone:$.score>e?$.score===1?`weak`:$.score===2?`good`:`strong`:`off`},e))}),(0,v.jsx)(Ve,{$tone:$.score===0?`idle`:$.score===1?`weak`:$.score===2?`good`:`strong`,"aria-live":`polite`,children:a?`Password strength: ${$.label}`:`Use 8+ characters — mix letters, numbers, and a symbol for a stronger password.`})]})]}),Z&&(0,v.jsxs)(b,{children:[(0,v.jsx)(x,{children:(0,v.jsx)(S,{htmlFor:`auth-confirm-password`,children:`Confirm password`})}),(0,v.jsx)(C,{children:(0,v.jsx)(Ne,{id:`auth-confirm-password`,type:m?`text`:`password`,autoComplete:`new-password`,value:u,onChange:e=>f(e.target.value),required:!0,placeholder:`Repeat the password`})}),u?u===a?(0,v.jsx)(O,{$tone:`ok`,children:`Passwords match.`}):(0,v.jsx)(O,{$tone:`error`,role:`alert`,children:`Passwords don’t match yet.`}):null]}),Z&&(0,v.jsxs)(Ge,{children:[(0,v.jsx)(`input`,{type:`checkbox`,checked:A,onChange:e=>rt(e.target.checked),style:{position:`absolute`,width:1,height:1,margin:-1,overflow:`hidden`,clip:`rect(0 0 0 0)`,whiteSpace:`nowrap`}}),(0,v.jsx)(Ke,{$checked:A,"aria-hidden":`true`,children:A?`✓`:``}),(0,v.jsxs)(qe,{children:[`I agree to the`,` `,(0,v.jsx)(o,{to:`/terms`,target:`_blank`,rel:`noopener noreferrer`,children:`Terms`}),` `,`and the`,` `,(0,v.jsx)(o,{to:`/privacy`,target:`_blank`,rel:`noopener noreferrer`,children:`Privacy Policy`}),`.`]})]}),(0,v.jsxs)(E,{type:`submit`,$loading:N,disabled:N,children:[N&&(0,v.jsx)(D,{"aria-hidden":`true`}),N?`Please wait…`:Y?`Sign in`:`Create account`]})]}),(0,v.jsxs)(Ie,{children:[X?`Remember your password? `:Y?`Don’t have an account? `:`Already have an account? `,(0,v.jsx)(o,{to:X?`/login`:Y?`/signup`:`/login`,children:X?`Sign in`:Y?`Sign up`:`Sign in`})]})]})})})]})]})})};export{A as default};