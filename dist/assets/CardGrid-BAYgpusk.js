import"./rolldown-runtime-BLXQ4ufn.js";import{i as e,t}from"./vendor-D0RUMPTR.js";import{P as n}from"./index-DKS3h29T.js";import{t as r}from"./CardItem-ClXaMdDN.js";e();var i=t(),a=n.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 1.25rem 0.95rem;
  width: 100%;
  padding: 0 0 2rem;
  margin-inline: auto;

  @media (min-width: 1680px) {
    grid-template-columns: repeat(7, minmax(0, 1fr));
  }

  @media (max-width: 1200px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.1rem 0.85rem;
  }

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.9rem 0.65rem;
  }
`,o=({animeData:e,animeList:t,children:n,posterOnly:o=!1,showSummary:s=!1,showRank:c=!1})=>(0,i.jsxs)(a,{children:[(e??t??[]).map((e,t)=>(0,i.jsx)(r,{anime:e,posterOnly:o,showSummary:s,rank:c?t+1:void 0},`${e.id}-${t}`)),n]});export{a as n,o as t};