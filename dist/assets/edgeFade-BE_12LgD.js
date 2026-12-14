import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{F as t}from"./index-DKS3h29T.js";import{i as n}from"./vendor-D0RUMPTR.js";var r=e(n(),1);function i(e){if(!e||e.scrollWidth-e.clientWidth<=1)return`none`;let t=e.scrollLeft<1,n=e.scrollLeft+e.clientWidth>=e.scrollWidth-1;return t&&n?`none`:t?`right`:n?`left`:`both`}function a(e){let[t,n]=(0,r.useState)(`none`);return(0,r.useEffect)(()=>{let t=e.current;if(!t)return;let r=()=>n(i(t)),a=new ResizeObserver(r);return a.observe(t),t.addEventListener(`scroll`,r,{passive:!0}),r(),()=>{a.disconnect(),t.removeEventListener(`scroll`,r)}},[e]),t}var o=t`
  &[data-fade='right'] {
    -webkit-mask-image: linear-gradient(to right, #000 0, #000 calc(100% - 28px), transparent 100%);
    mask-image: linear-gradient(to right, #000 0, #000 calc(100% - 28px), transparent 100%);
  }
  &[data-fade='left'] {
    -webkit-mask-image: linear-gradient(to right, transparent 0, #000 28px);
    mask-image: linear-gradient(to right, transparent 0, #000 28px);
  }
  &[data-fade='both'] {
    -webkit-mask-image: linear-gradient(
      to right,
      transparent 0,
      #000 28px,
      #000 calc(100% - 28px),
      transparent 100%
    );
    mask-image: linear-gradient(
      to right,
      transparent 0,
      #000 28px,
      #000 calc(100% - 28px),
      transparent 100%
    );
  }
`;export{a as n,o as t};