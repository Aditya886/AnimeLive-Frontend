import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{i as t,t as n}from"./vendor-D0RUMPTR.js";import{En as r,P as i,wn as a}from"./index-GOoQLbOh.js";var o=e(t(),1),s=n(),c=i.div`
  position: relative;
  display: ${({$fullWidth:e})=>e?`flex`:`inline-flex`};
  ${({$fullWidth:e})=>e?`flex: 1; min-width: 0;`:``}
`,l=i.button`
  display: inline-flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 2.25rem;
  padding: 0.4rem 0.85rem;
  font-family: var(--app-font-family);
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--global-text);
  text-align: left;
  cursor: pointer;
  background-color: var(--global-div);
  border: 1px solid var(--global-border-color);
  border-radius: var(--radius-pill);
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;

  @media (hover: hover) and (pointer: fine) {
    &:hover:not(:disabled) {
      color: var(--global-text);
      border-color: var(--global-text-muted);
    }
  }
  &:active:not(:disabled) {
    transform: scale(0.98);
  }
  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`,u=i.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,d=i.span`
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.65rem;
  opacity: 0.7;
  transition: transform 0.18s var(--ease-out, cubic-bezier(0.16, 1, 0.3, 1));
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});
`,f=i.div`
  position: absolute;
  top: calc(100% + 0.375rem);
  ${({$align:e})=>e===`left`?`left: 0;`:`right: 0;`}
  z-index: var(--z-index-dropdown, 40);
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 100%;
  padding: 0.25rem;
  max-height: min(60vh, 320px);
  overflow-y: auto;
  overscroll-behavior: contain;
  pointer-events: ${({$open:e})=>e?`auto`:`none`};
  background-color: var(--global-card-bg);
  border: 1px solid var(--global-border-color);
  border-radius: var(--radius-lg);
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.2),
    0 18px 44px -8px rgba(0, 0, 0, 0.5);
  opacity: ${({$open:e})=>+!!e};
  transform: ${({$open:e})=>e?`translateY(0) scale(1)`:`translateY(-4px) scale(0.96)`};
  transform-origin: ${({$align:e})=>e===`left`?`top left`:`top right`};
  transition: ${({$open:e})=>e?`opacity .16s var(--ease-out), transform .16s var(--ease-out)`:`opacity .12s var(--ease-out), transform .12s var(--ease-out)`};
`,p=i.button`
  position: relative;
  display: flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 2.4rem;
  padding: 0.5rem 0.6rem;
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--global-text);
  text-align: left;
  cursor: pointer;
  background: none;
  border: none;
  border-radius: var(--radius-sm);

  @media (hover: hover) and (pointer: fine) {
    &:hover:not(:disabled) {
      background-color: var(--global-button-hover-bg);
    }
  }
  &:active:not(:disabled) {
    background-color: var(--primary-accent-dk-tr);
  }
  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`,m=i.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,h=i.span`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  font-size: 0.85rem;
  color: var(--primary-accent);
`,g=({value:e,options:t,onChange:n,ariaLabel:i,disabled:g=!1,fullWidth:_=!1,align:v=`left`,className:y})=>{let[b,x]=(0,o.useState)(!1),S=(0,o.useRef)(null),C=t.find(t=>t.value===e);return(0,o.useEffect)(()=>{x(!1)},[e]),(0,o.useEffect)(()=>{if(!b)return;let e=e=>{S.current&&!S.current.contains(e.target)&&x(!1)},t=e=>{e.key===`Escape`&&x(!1)};return document.addEventListener(`pointerdown`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`pointerdown`,e),document.removeEventListener(`keydown`,t)}},[b]),(0,s.jsxs)(c,{ref:S,$fullWidth:_,className:y,children:[(0,s.jsxs)(l,{type:`button`,onClick:()=>x(e=>!e),disabled:g,"aria-haspopup":`listbox`,"aria-expanded":b,"aria-label":i,children:[(0,s.jsx)(u,{children:C?.label??e}),(0,s.jsx)(d,{$open:b,children:(0,s.jsx)(r,{})})]}),(0,s.jsx)(f,{$open:b,$align:v,role:`listbox`,"aria-label":i,children:t.map(t=>(0,s.jsxs)(p,{type:`button`,role:`option`,"aria-selected":t.value===e,disabled:t.disabled,onClick:()=>{n(t.value),x(!1)},children:[(0,s.jsx)(m,{children:t.label}),t.value===e&&(0,s.jsx)(h,{children:(0,s.jsx)(a,{})})]},t.value))})]})};export{g as t};