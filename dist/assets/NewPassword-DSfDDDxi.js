import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{i as t,t as n}from"./vendor-D0RUMPTR.js";import{P as r,Sr as i,r as a,wr as o}from"./index-VPuQ7Yq0.js";import{n as s,t as c}from"./supabase-CEjhk6Jr.js";var l=e(t(),1),u=n(),d=r.main`
  min-height: 100vh;
  min-height: 100dvh; /* mobile pass: dynamic viewport — no URL-bar jump */
  background: var(--global-primary-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,f=r.div`
  width: 100%;
  max-width: 440px;
`,p=r(i)`
  color: var(--primary-accent);
  text-decoration: none;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-bottom: 16px;
  &:hover { text-decoration: underline; }
`,m=r.section`
  background: var(--global-div);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);
  padding: 40px 32px;
  box-shadow: 0 8px 16px 0 rgb(0 0 0 / 30%);
  @media (max-width: 480px) {
    padding: 28px 20px;
    border-radius: var(--global-border-radius);
  }
`,h=r.div`
  width: 46px;
  height: 46px;
  margin: 0 auto 16px;
  border-radius: 12px;
  background: var(--global-secondary-bg);
  border: 1px solid var(--global-border-color);
  display: grid;
  place-items: center;
  color: var(--primary-accent);
  font-size: 25px;
  font-weight: 700;
  line-height: 1;
`,g=r.h1`
  color: var(--global-text);
  font-size: 28px;
  margin: 0 0 8px;
  text-align: center;
`,_=r.p`
  color: var(--global-text-muted);
  font-size: 14px;
  line-height: 1.6;
  margin: 0 0 28px;
  text-align: center;
`,v=r.div`
  margin-bottom: 16px;
`,y=r.label`
  color: var(--global-text);
  display: block;
  font-size: 13px;
  margin-bottom: 6px;
`,b=r.input`
  box-sizing: border-box;
  width: 100%;
  min-height: 46px;
  padding: 12px 14px;
  background: var(--global-secondary-bg);
  border: 1px solid var(--global-border-color);
  border-radius: 8px;
  color: var(--global-text);
  font-size: 16px;
  outline: none;
  &:focus { border-color: var(--primary-accent); }
`,x=r.button`
  width: 100%;
  min-height: 46px;
  padding: 12px 16px;
  border: 0;
  border-radius: 8px;
  background: var(--primary-accent);
  color: var(--global-primary-bg);
  font-size: 15px;
  font-weight: 700;
  cursor: ${e=>e.$loading?`wait`:`pointer`};
  opacity: ${e=>e.$loading?.7:1};
`,S=r.div`
  margin-bottom: 16px;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid ${e=>e.$tone===`error`?`rgba(229,9,20,0.45)`:`rgba(34,197,94,0.35)`};
  background: ${e=>e.$tone===`error`?`rgba(229,9,20,0.1)`:`rgba(34,197,94,0.1)`};
  color: ${e=>e.$tone===`error`?`#f87171`:`#4ade80`};
  font-size: 13px;
  line-height: 1.55;
`,C=r.p`
  margin: -6px 0 18px;
  color: var(--global-text-muted);
  font-size: 12px;
  line-height: 1.5;
`;function w(e,t){return e.length<8?`Use at least 8 characters.`:!/[A-Z]/.test(e)||!/[0-9]/.test(e)?`Include at least one uppercase letter and one number.`:e===t?``:`The two passwords do not match.`}var T=()=>{a({title:`Reset Password — Aniraku`,noindex:!0});let e=o(),[t,n]=(0,l.useState)(`verifying`),[r,i]=(0,l.useState)(``),[T,E]=(0,l.useState)(``),[D,O]=(0,l.useState)(``),[k,A]=(0,l.useState)(!1),j=(0,l.useMemo)(()=>{let e=new URLSearchParams(window.location.hash.replace(/^#/,``)),t=new URLSearchParams(window.location.search);return e.get(`type`)===`recovery`||t.get(`type`)===`recovery`},[]);(0,l.useEffect)(()=>{let e=document.title;return document.title=`Choose a New Password · Aniraku`,()=>{document.title=e}},[]),(0,l.useEffect)(()=>{if(!c){O(`Account recovery is unavailable because Supabase is not configured.`),n(`invalid`);return}let e=!0,t=!1,r=()=>{e&&!t&&(t=!0,O(``),n(`ready`),window.history.replaceState({},document.title,`/auth/new-password`))},{data:{subscription:i}}=s.auth.onAuthStateChange((e,t)=>{e===`PASSWORD_RECOVERY`&&t&&r()});if(j)s.auth.getSession().then(({data:i,error:a})=>{e&&!t&&(i?.session?r():a&&(O(`This recovery link could not be verified. Please request a new link.`),n(`invalid`)))}).catch(()=>{e&&!t&&(t=!0,O(`This recovery link could not be verified. Please request a new link.`),n(`invalid`))});else{let r=window.setTimeout(()=>{e&&!t&&(t=!0,O(`This password-reset link is missing or has already been used. Please request a new one.`),n(`invalid`))},1600);return()=>{e=!1,window.clearTimeout(r),i.unsubscribe()}}return()=>{e=!1,i.unsubscribe()}},[j]);let M=async t=>{t.preventDefault();let i=w(r,T);if(i)O(i);else{A(!0),O(``);try{let{error:t}=await s.auth.updateUser({password:r});if(t)throw t;await s.auth.signOut({scope:`local`}),n(`complete`),window.setTimeout(()=>e(`/login?password=updated`,{replace:!0}),1800)}catch(e){O(e?.message||`We could not update your password. Request a new recovery link and try again.`)}finally{A(!1)}}},N=t===`ready`,P=t===`complete`;return(0,u.jsx)(u.Fragment,{children:(0,u.jsx)(d,{id:`main`,children:(0,u.jsxs)(f,{children:[(0,u.jsx)(p,{to:P?`/login`:`/auth/forgot-password`,children:`← Back to sign in`}),(0,u.jsxs)(m,{"aria-live":`polite`,children:[(0,u.jsx)(h,{"aria-hidden":`true`,children:`A`}),(0,u.jsx)(g,{children:P?`Password updated`:t===`verifying`?`Verifying reset link`:N?`Choose a new password`:`Reset link unavailable`}),(0,u.jsx)(_,{children:P?`Your password has been changed. Redirecting you to sign in securely.`:t===`verifying`?`We are securely verifying your recovery link.`:N?`Create a strong password you have not used elsewhere.`:`Recovery links expire and can only be used once.`}),D&&(0,u.jsx)(S,{$tone:`error`,role:`alert`,children:D}),P&&(0,u.jsx)(S,{$tone:`success`,children:`You can now sign in with your new password.`}),N&&(0,u.jsxs)(`form`,{onSubmit:M,noValidate:!0,children:[(0,u.jsxs)(v,{children:[(0,u.jsx)(y,{htmlFor:`new-password`,children:`New password`}),(0,u.jsx)(b,{id:`new-password`,type:`password`,autoComplete:`new-password`,value:r,onChange:e=>i(e.target.value),autoFocus:!0,required:!0})]}),(0,u.jsxs)(v,{children:[(0,u.jsx)(y,{htmlFor:`confirm-new-password`,children:`Confirm new password`}),(0,u.jsx)(b,{id:`confirm-new-password`,type:`password`,autoComplete:`new-password`,value:T,onChange:e=>E(e.target.value),required:!0})]}),(0,u.jsx)(C,{children:`Use at least 8 characters, including one uppercase letter and one number.`}),(0,u.jsx)(x,{type:`submit`,$loading:k,disabled:k,children:k?`Updating password…`:`Set new password`})]}),t===`invalid`&&(0,u.jsx)(x,{type:`button`,$loading:!1,onClick:()=>e(`/auth/forgot-password`,{replace:!0}),children:`Request a new link`})]})]})})})};export{T as default};