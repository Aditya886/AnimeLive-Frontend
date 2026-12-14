import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{i as t,t as n}from"./vendor-D0RUMPTR.js";import{$n as r,An as i,C as a,Cn as o,Dn as s,En as c,F as l,Fn as ee,G as te,Gt as ne,I as re,Kn as ie,Kt as ae,L as u,On as oe,P as d,Pn as se,Rn as ce,Sr as f,Tr as le,Tt as ue,Un as de,W as fe,Wn as pe,Xt as me,Yt as he,Zt as ge,_t as _e,cn as ve,cr as ye,d as be,dn as xe,f as Se,fn as p,nr as Ce,or as we,qn as Te,r as Ee,st as De,t as m,u as Oe,wn as ke,wr as Ae,wt as je,y as Me,z as Ne,zn as Pe}from"./index-DKS3h29T.js";import{n as Fe,t as Ie}from"./si-B7etw_ik.js";import{n as Le}from"./client-CDfHraBL.js";import{n as Re}from"./useWatchHistory-DTlAi48j.js";import{a as ze,c as Be,n as Ve,r as He}from"./Skeletons-Bys1i1PC.js";import{n as Ue}from"./CardGrid-BAYgpusk.js";import{t as We}from"./CardItem-ClXaMdDN.js";import{r as Ge,u as h}from"./episodeRatings-DjQ7r0Uj.js";import{t as Ke}from"./ThemedSelect-BqAgpc-G.js";import{t as qe}from"./useBookmarks-BDEI6N9E.js";import{t as Je}from"./titleLogo-CnUReMEK.js";var g=e(t(),1);async function Ye(e){let t=await Le(`/api/v1/favorites`,{method:`GET`,signal:e});return Array.isArray(t)?t:Array.isArray(t?.favorites)?t.favorites:Array.isArray(t?.data)?t.data:[]}async function Xe(e,t=`anime`){await Le(`/api/v1/favorites`,{method:`POST`,body:{mediaId:e,mediaType:t}})}async function _(e){await Le(`/api/v1/favorites/${encodeURIComponent(String(e))}`,{method:`DELETE`})}function Ze(){let[e,t]=(0,g.useState)(null),[n,r]=(0,g.useState)([]),[i,a]=(0,g.useState)(!1),[o,s]=(0,g.useState)(null);(0,g.useEffect)(()=>_e(e=>{t(e),e||(r([]),s(null))}),[]);let c=(0,g.useCallback)(async()=>{if(!e)r([]);else{a(!0),s(null);try{let e=await Ye();r(e)}catch(e){s(e?.message||`Failed to load favorites`)}finally{a(!1)}}},[e]);return(0,g.useEffect)(()=>{e&&c()},[e,c]),{favorites:n,loading:i,error:o,isFavorite:(0,g.useCallback)(e=>{let t=Number(e);return n.some(e=>Number(e.mediaId)===t)},[n]),toggleFavorite:(0,g.useCallback)(async(t,i=`anime`)=>{let a=Number(t);if(!e||!Number.isFinite(a)||a<=0)return!1;let o=n.some(e=>Number(e.mediaId)===a);s(null),r(o?e=>e.filter(e=>Number(e.mediaId)!==a):e=>[...e,{mediaId:a,mediaType:i}]);try{return o?(await _(a),!1):(await Xe(a,i),!0)}catch(e){throw r(e=>o?[...e,{mediaId:a,mediaType:i}]:e.filter(e=>Number(e.mediaId)!==a)),s(e?.message||`Failed to update favorite`),e}},[e,n]),refresh:c}}var v=n(),Qe=`anime-community-comment-section`,$e=`anime-community-script`,et=`https://theanimecommunity.com/embed.js`,y=`color-mix(in srgb, var(--primary-accent) 65%, black)`,b={primaryColor:``,backgroundColor:``,dropDownTextColor:``,strongTextColor:``,primaryTextColor:``,secondaryTextColor:``,iconColor:``,accentColor:``},tt=Object.keys(b),nt=(e,t)=>tt.every(n=>e[n]===t[n]),x=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim(),rt=e=>{let t=document.createElement(`div`);t.style.color=e,t.style.display=`none`,document.documentElement.appendChild(t);let n=getComputedStyle(t).color;return t.remove(),n},it=()=>{if(typeof document>`u`)return b;let e=x(`--global-text`);return{primaryColor:rt(y),backgroundColor:x(`--global-div`),strongTextColor:e,primaryTextColor:e,dropDownTextColor:e,secondaryTextColor:x(`--global-text-muted`),iconColor:x(`--global-text-muted-strong`),accentColor:x(`--global-border-color`)}},S=()=>{try{let e=localStorage.getItem(`aniraku:settings`);if(!e)return!0;let t=JSON.parse(e)?.settings?.comments;return typeof t==`boolean`?t:typeof t!=`string`||t===`Enabled`||t===`true`}catch{return!0}},C=null,w=()=>typeof document>`u`||window.theAnimeCommunity?.reload?Promise.resolve():C||(C=new Promise((e,t)=>{let n=document.getElementById($e);if(n){n.addEventListener(`load`,()=>e(),{once:!0}),n.addEventListener(`error`,()=>{C=null,t(Error(`TAC script load failed`))},{once:!0});return}let r=document.createElement(`script`);r.id=$e,r.src=et,r.async=!0,r.onload=()=>e(),r.onerror=()=>{C=null,t(Error(`TAC script load failed`))},document.head.appendChild(r)}),C),at=d.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-left: auto;
  overflow: hidden;
`,ot=d.button`
  display: flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1rem;
  font-size: 0.75rem;
  color: var(--global-text);
  cursor: pointer;
  background-color: transparent;
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);

  &[data-active='true'] {
    color: var(--primary-accent);
    background-color: var(--primary-accent-tr);
    border-color: var(--primary-accent);
  }
  &:hover {
    background-color: var(--global-div);
  }
  &[data-active='true']:hover {
    background-color: var(--primary-accent-tr);
  }
  &:active {
    transform: scale(0.95);
  }
  svg {
    font-size: 1rem;
  }
`,st=d.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
  background-color: var(--global-div-tr);
  justify-content: space-between;
  padding: 0.75rem;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--global-text);
  cursor: pointer;
  user-select: none;

  &:hover:not(:has(${at}:hover)) {
    background-color: var(--global-div);
  }
`,ct=d.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
`,lt=d.p`
  margin: 0;
  font-size: 0.95rem;
  color: var(--global-text);
`,ut=d.div`
  padding: 1.25rem;
  @media (max-width: 500px) {
    padding: 0 0.5rem 0.5rem;
  }
  ${({$hidden:e})=>e?`display: none;`:``}
`,dt=d.div`
  width: 100%;
  overflow: hidden;
  border-radius: var(--global-border-radius);
`,ft=d.div`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: var(--global-text);
  background-color: var(--global-div);
  border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);
`,pt=d.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 0.5rem;
  margin-left: 2rem;
  @media (max-width: 950px) {
    margin-left: 0;
  }
`,mt=({media:e,loading:t=!1})=>{let{theme:n}=Ne(),[r,a]=(0,g.useState)(()=>S()),[o,s]=(0,g.useState)(()=>it()),c=Number(e?.id),l=e?.id!=null&&Number.isFinite(c)&&c>0?String(c):null,ee=!t&&l!==null&&r;return(0,g.useEffect)(()=>{let e=requestAnimationFrame(()=>{s(e=>{let t=it();return nt(e,t)?e:t})});return()=>cancelAnimationFrame(e)},[n]),(0,g.useEffect)(()=>{if(l===null)return;let e=window;e.theAnimeCommunityConfig={AniList_ID:l,episodeChapterNumber:`0`,mediaType:`anime`,colorScheme:o,removeBorder:`true`,removePadding:`true`};let t=!1;return w().then(()=>{t||e.theAnimeCommunity?.reload?.()}).catch(()=>{}),()=>{t=!0}},[l,`0`,o]),(0,g.useEffect)(()=>{let e=e=>{e.origin===`https://theanimecommunity.com`&&e.data?.type===`TAC-TIMESTAMP-CLICK`&&typeof e.data?.time==`number`&&window.dispatchEvent(new CustomEvent(`comments:timestamp-click`,{detail:{time:e.data.time}}))};return window.addEventListener(`message`,e),()=>window.removeEventListener(`message`,e)},[]),(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(h,{}),(0,v.jsx)(pt,{children:(0,v.jsxs)(ft,{children:[(0,v.jsx)(st,{onClick:()=>a(e=>!e),children:(0,v.jsxs)(ct,{children:[(0,v.jsxs)(`div`,{children:[(0,v.jsx)(lt,{children:`The Anime Community`}),`Comments`]}),(0,v.jsx)(at,{children:(0,v.jsxs)(ot,{type:`button`,"data-active":`true`,onClick:e=>{e.stopPropagation(),a(!0)},children:[(0,v.jsx)(i,{}),` ANIME`]})})]})}),(0,v.jsx)(ut,{$hidden:!ee,children:(0,v.jsx)(dt,{id:Qe})})]})})]})},ht=e=>encodeURIComponent(e).replace(/%20/g,`+`),gt=e=>typeof e==`string`?e.replace(/<[^>]+>/g,``).replace(/\([^)]*\)/g,``):``,_t=e=>{let t=gt(e).replace(/\s+/g,` `).trim();return t.length>154?`${t.slice(0,154)}…`:t},vt=e=>u(e.title)||`No Title`,T=e=>e?e.charAt(0).toUpperCase()+e.slice(1).toLowerCase():``,yt=e=>{switch(e){case`Ongoing`:return`Airing`;case`Completed`:return`Finished`;case`Not yet aired`:return`Not Yet Released`;case`Cancelled`:return`Cancelled`;default:return e||`Unknown`}},bt={Ongoing:`RELEASING`,Completed:`FINISHED`,"Not yet aired":`NOT_YET_RELEASED`,Cancelled:`CANCELLED`,Hiatus:`HIATUS`},xt={JP:`Japan`,KR:`South Korea`,CN:`China`,TW:`Taiwan`,HK:`Hong Kong`,SG:`Singapore`,TH:`Thailand`,VN:`Vietnam`,PH:`Philippines`,MY:`Malaysia`,ID:`Indonesia`,IN:`India`,FR:`France`,DE:`Germany`,IT:`Italy`,ES:`Spain`,GB:`United Kingdom`,RU:`Russia`,US:`United States`,CA:`Canada`,BR:`Brazil`,AU:`Australia`},St=e=>xt[e]||e,E=e=>({"--genre-tag-bg":e||`grey`,"--genre-tag-color":`color-mix(in srgb, ${e||`grey`}, black 55%)`,"--genre-tag-hover-color":`color-mix(in srgb, ${e||`grey`}, black 70%)`}),Ct=e=>u(e)||`No Title`,wt=e=>({...e,totalEpisodes:e.episodes??0}),Tt=e=>{let t=u(e.title);return t?`https://www.youtube.com/results?search_query=${encodeURIComponent(`${t} ${e.startDate?.year||``} anime trailer`)}`:null},Et=[`Overview`,`Characters`,`Artwork`,`Episodes`],D=`aniraku:navigation`,O=`aniraku:navigation:info-section`,k=e=>typeof e==`string`&&Et.includes(e),Dt=e=>{try{let t=localStorage.getItem(D);if(t){let n=JSON.parse(t)?.infoSection?.[e];if(k(n))return n}let n=localStorage.getItem(O);if(n){let t=JSON.parse(n)?.[e];if(k(t))return t}}catch{}return`Overview`},Ot=(e,t)=>{try{let n={};try{n=JSON.parse(localStorage.getItem(D)||`{}`)||{}}catch{n={}}let r=n.infoSection&&typeof n.infoSection==`object`?n.infoSection:{};n.infoSection={...r,[e]:t},localStorage.setItem(D,JSON.stringify(n))}catch{}},kt=()=>{try{let e=localStorage.getItem(`aniraku:settings`);if(!e)return`English`;let t=JSON.parse(e)?.settings?.langTitle;return typeof t==`string`&&t?t:`English`}catch{return`English`}},At=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],jt=e=>{if(!e)return null;let t=[];if(e.month){let n=At[e.month-1];n&&t.push(n)}return e.day&&t.push(`${e.day},`),e.year&&t.push(String(e.year)),t.join(` `)||null},Mt=e=>`/search?startDate_like=${encodeURIComponent(String(e))}%25&sort=POPULARITY_DESC&type=ANIME`,Nt=(e,t)=>{if(!e)return[];let n=t===`Romaji`?`romaji`:t===`Native`?`native`:`english`;return[{key:`english`,label:`English`,value:e.english},{key:`romaji`,label:`Romaji`,value:e.romaji},{key:`native`,label:`Native`,value:e.native}].filter(e=>e.key!==n&&!!e.value).map(e=>({label:e.label,value:e.value}))},Pt=e=>{if(!e)return null;try{return new Date(e*1e3).toISOString().replace(`T`,` `).split(`.`)[0]}catch{return null}},Ft={all:`All`,background:`Backgrounds`,banner:`Banners`,cinemagraph:`Cinemagraphs`,clearart:`Clear Arts`,clearlogo:`Clear Logos`,icon:`Icons`,poster:`Posters`,other:`Others`},It=(e,t)=>{let n=[],r=new Set,i=(e,t)=>{e&&!r.has(e)&&(r.add(e),n.push({img:e,type:Ft[t]?t:`other`}))};for(let t of e.artwork||[])i(t.img,t.type);return i(t,`banner`),i(e.cover,`background`),i(e.image,`poster`),n},Lt=e=>{if(!e)return null;try{let t=localStorage.getItem(`listLayout-[${e}]`);if(t===`list`||t===`grid`||t===`imageList`)return t}catch{}return null},Rt=e=>e===`list`?`imageList`:e===`imageList`?`grid`:`list`,zt=e=>{let t=new Set(e.map(e=>e.image)),n=new Set(e.map(e=>e.title));return e.length===1?`imageList`:e.length>26?`grid`:t.size>1?`imageList`:n.size>1?`list`:`grid`},Bt=e=>{let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`2-digit`})},Vt=(e,t,n,r,i)=>{let a=e?{backgroundColor:t?`var(--primary-accent)`:`var(--primary-accent-bg)`,color:`white`,outline:n?`1px solid #FFC171`:`1px solid var(--primary-accent-bg)`,hoverFilter:`brightness(1.1)`,descriptionColor:`var(--primary-accent-bg)`,descriptionFilter:`brightness(0.5)`}:t?{backgroundColor:`var(--primary-accent-bg)`,color:`var(--primary-accent)`,outline:`1px solid var(--primary-accent)`,hoverFilter:`brightness(1.1)`,descriptionColor:`var(--primary-accent)`,descriptionFilter:`brightness(0.8)`}:n?{backgroundColor:`#B9986D`,color:`#FFFFFF90`,outline:`1px solid #FFC171`,hoverFilter:`brightness(1.2)`,descriptionColor:`#4E5334`,descriptionFilter:`brightness(0)`}:{backgroundColor:`var(--global-div)`,color:`var(--global-text-muted)`,outline:`1px solid var(--global-border-color)`,hoverFilter:`brightness(1.05)`,descriptionColor:`var(--global-text-muted)`,descriptionFilter:`none`};return{"--episode-item-background":a.backgroundColor,"--episode-item-color":a.color,"--episode-item-outline":r?a.outline:`none`,"--episode-item-padding":i===`imageList`?`0`:r?`0.5rem`:`0.4rem 0`,"--episode-item-text-align":r?`left`:`center`,"--episode-item-hover-filter":a.hoverFilter,"--episode-description-color":a.descriptionColor,"--episode-description-filter":a.descriptionFilter}},Ht=({size:e=`1rem`})=>(0,v.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 512 512`,fill:`currentColor`,"aria-hidden":`true`,focusable:`false`,children:(0,v.jsx)(`path`,{d:`M149.333 216v80c0 13.255-10.745 24-24 24H24c-13.255 0-24-10.745-24-24v-80c0-13.255 10.745-24 24-24h101.333c13.255 0 24 10.745 24 24zM0 376v80c0 13.255 10.745 24 24 24h101.333c13.255 0 24-10.745 24-24v-80c0-13.255-10.745-24-24-24H24c-13.255 0-24 10.745-24 24zM125.333 32H24C10.745 32 0 42.745 0 56v80c0 13.255 10.745 24 24 24h101.333c13.255 0 24-10.745 24-24V56c0-13.255-10.745-24-24-24zm80 448H488c13.255 0 24-10.745 24-24v-80c0-13.255-10.745-24-24-24H205.333c-13.255 0-24 10.745-24 24v80c0 13.255 10.745 24 24 24zm-24-424v80c0 13.255 10.745 24 24 24H488c13.255 0 24-10.745 24-24V56c0-13.255-10.745-24-24-24H205.333c-13.255 0-24 10.745-24 24zm24 264H488c13.255 0 24-10.745 24-24v-80c0-13.255-10.745-24-24-24H205.333c-13.255 0-24 10.745-24 24v80c0 13.255 10.745 24 24 24z`})}),Ut=({size:e=`0.9rem`})=>(0,v.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,focusable:`false`,children:(0,v.jsx)(`path`,{d:`M20 4H4c-1.103 0-2 .897-2 2v12c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V6c0-1.103-.897-2-2-2zm-9 6H8v4h3v2H8c-1.103 0-2-.897-2-2v-4c0-1.103.897-2 2-2h3v2zm7 0h-3v4h3v2h-3c-1.103 0-2-.897-2-2v-4c0-1.103.897-2 2-2h3v2z`})}),Wt=({size:e=`0.9rem`})=>(0,v.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 16 16`,fill:`currentColor`,"aria-hidden":`true`,focusable:`false`,children:(0,v.jsx)(`path`,{d:`M8.086 2.207a2 2 0 0 1 2.828 0l3.879 3.879a2 2 0 0 1 0 2.828l-5.5 5.5A2 2 0 0 1 7.879 15H5.12a2 2 0 0 1-1.414-.586l-2.5-2.5a2 2 0 0 1 0-2.828zm.66 11.34L3.453 8.254 1.914 9.793a1 1 0 0 0 0 1.414l2.5 2.5a1 1 0 0 0 .707.293H7.88a1 1 0 0 0 .707-.293z`})}),Gt=`data:image/webp;base64,UklGRvYIAABXRUJQVlA4WAoAAAAIAAAAbwMA7QEAVlA4TGQIAAAvb0N7AA9wlZmbnDxpaf5jCXYmYHIkS+m+jhd1AmjrArMt7LOw+7m4BKfVD0D8AdWFNuEfgKk94b5Gu1qr9k7ftXcVXL/KiO3ML3Mms9CwEf2nxUiSEFcKSyUxb2cPMAwwDPi+u8Z+bv1367//HffVJ5pyl2hqyUFEQ8xf1Rv0GFOJXpQy3ZhD2omIIaJFKifqo+p1lUkRFQxNs8mokQQSNm6JLFe0WIWjPqhRnahCilgsZDSRSRiDxqTFKs1BzZpdWoIj8En5wZgWLSowxEQaAlJQPZaRsQUrMgUktosMbMgckNwuqskSGEkFoaBGsZ8b9DFNuPiAhqDwRIVSTDNG0BjOy2ybh3Js+4WmmAhasTmoHtmwJZytMYXvz8jOvPhB3ogFjaS705WYdgys5AX8amMakUM2apFNkGyXa8gG+mWFXLgHzl8lEzNmFdhuU8xYENB0rayBjhmEgGY5x6ctW2S9IoGThylmMQ3SyvbuuHYz8VVzUEkhLrtasKHj23YKWjyq5I6+BI0Jm+ObpR3tAPkfhkUFGrGgCBv/4eiFAg+mNaCX5TVbI/ZGJQmeBB2BjWZ9UFPljkbM9ghabSEUfQNBuLgRpC5ZaSGCT7wMtFPtbRwNTLzVWLzUWLWfNuaL+kTwaskcNWKYJHyki6heFFE1dD6UDmSHKOpE0WKMbofRrkxRi7cbrVztSNbrRgopW4WN9Ybpev8UsrhTBe/LGCRtIykhsaiaviXgcFAj9nhtTCFSevPiKjYjb8Lixk7UUC/soJDb5BYTi01D6L5xTCtS5VcdMfvqmaxK4PZHyOIz9Ds6KzExJzoVgbtVQVWgyF7ZmDbMcJFM8e5pcgewaYJGoUbu1+6S9c53VLvVFA/fmTcgK2IWYx2WolZbkYpFjUytjKK5UB9VR9bRT2FVYIeNSmBgFW5NOBoZkfeyUFoZbSgZR1IGJbfJTv2qIa4NRUHf1YQ9PHm92MjI5aR2XIDvisw24jz62H19NH1kFcUuPxnQJh0NPQUBOkGVfxhDK+ehRpkcok7cOf3sLXpMWtmTOY09dfSIWdA1fa9r6eflF/uusZ9b/93y5PE7TSlETb201HmQxN3HH2e/ki9/6PH3g6EQH3v8Uek7f3zi1/ooS5K+9o1vPPHRZz/83T8886jDKK4Fjk2YJXUsS1YG7tTrD8Ldzt+I+K/YDXA2+TJZXHWEmqqqem1IBlr799GoQI/opUtCDpRznygQIVmzyiGHfuDEgCx4sZLlaXrX4lFC63G2KnKoaIhqyU77JHz7jd9EQVbdCD+pfJB8Y7Q8W7cpMhqZ6hU7Bt9pY7QiavHkUW0ym9SaYL7uO+7nyA7tLGBNWdF7P980i8QC1lQqHr4xm0JZhAp5F8ORvFBR4OcFPONqMubZPmsO6CCtsUa/sgBHOrrYhnmGpuoI7eZosZyLX2ZtPGcIKVIgyhkPjoKxcC4ezHrRqESppsgY4ajB9nNKZj0GZ4Wc4nKDoQmjzrn4ZXCQWaGMIyuPw3kXaxZFUhaZHxQ9ixWbJQbZYIJHUscQMekHtxUFeBKUrcrkXnwV8E0Lvf4KCZeYzUbt/GEF57GIS/GiH0o3BVi94BzdOy6hvKy0zp1LwPPXgh4Phna87RXUmoy+AdYeOriZHEjyIwOoplDPJfYBWDyLqbea1aP73b5zrXaBIoKDXTS+1RRksRgEiQFAi3FfzoXlESdyDfG8qcmCujWiRLFbwKLgB6rcq23SKoBNRD4MlJkIkdAj/xZLwdFp1Rw/Im2qWfZOZauFPbHm9JFJRTdYXIJcyRlYBBxodgzXyIPTxAxmAJhk79RqUX0krHCoN2qDZvuE036+qFhgcUI6JLFgI5szqPz1e49/9J17KUIxmazQhFZkcoxrQityVFy/WG5mFdqk8eLovaKXL3pCM5VPpnAulrNLxpBzGKPYbpcxxSqGsoIttyQXTQgRySCxGwWWYPu5YxsmrFg5g4ka4yU2NXzssFi0j/C1G3LPX0zhuJ9jIlSmVsV3P39ZnI3vV3DEKLapoMWWxx7/FlMrns3whH9AxapHcfgXw+saBTqLkDex4oRwmIhQORZDsv8Mg3/xC7Yq/vGO0vMIluuAYPi1z0l7u/I9iK00VZgj3dvipd8a5RLPMvHkBx7ovn7lN7JoviKt2quQTjD8r/dfEu2YyYiuUsvH3/e3cz93viZGvmSSlCvwLUb8VHsRfbfBMEj+V6k/hIHBNZgixRfFb0sHDwMjmlnnvkPki6A/VnOgHlL/2NCbowc70Pe1exeLRpj77EXmKLGj+DR4kSFsr+ULoJQ4fA0VmM0InHGO/l+UuGyyKLcGD0uxy9iPQ3OYDEyMagPvyrbbSH4VxdjPE7Lo9/mkib3/FcY3v3H++HykoDBZlZWbtLtVLh/hNzwuAO5Wmbjs57uGtDumWR4X0HmsbwzcaoRuFReKEnz7y5f6K7mT7TPft6Qsgb+op8xIgLjYocyIzz3NHRevl0i6PkDwEXHSqiuKANUycxdbiL4t7fptfXKObIgFHNhUi3ov+urVQAzSBo544M4IXokBijurXURWBKjGT/pXYT/nXsYEoSOed9RThuYO9j51igDV+EkAO66C1Y1XboWNijpGzicOaQYDEJXNFHKOwkM3IvCrwN0y52Av3rNYTRcknRo+1Q5Anj8y+I3LSq9RgJh5F4lRh5aKcyxm9huo+wcjzRghBi5DA7y/qHWoBdjP0zkXk0XHKBX7EKEhizXWiPPTCIh1p8wBGE0fI9YL4Q7fEMVGaMuBt9BixPnZxPdzeadbtYp/8SgGsz0AHfvjyGIdwdHFdXlWrEaxl+sTY9hHnMxvLY0qV6L3tvW/SPJi19jPrf9u/ffvQx1FWElGbAAAAE1NACoAAAAQRXhpZk1ldGEABQEaAAUAAAABAAAAUgEbAAUAAAABAAAAWgEoAAMAAAABAAIAAAExAAIAAAAKAAAAYgITAAMAAAABAAEAAAAAAAAAAABIAAAAAQAAAEgAAAABZXpnaWYuY29tAA==`,Kt=`data:image/webp;base64,UklGRuwBAABXRUJQVlA4TOABAAAv5QBWAA9wlZmbnDxpaf5jCXJc25Ik5QXRUpgf4WF9i3WECztgBawBL5LZRayBJSDsRO2yBaRgNgnmRHz+M7I685fw5oj+TwD+l5spaMlD0VmiylAs1CjpAmMLGwIno3QoGFe7TCRT1JCZ75iDWteZYAnikN5gx6hYJOq5dj3CRxmCEfZ21cO+6kqjKKMcR9Al6CN1pUFvKUMw5Gc4pXaNu0fpFcsxGqwEZepMeFRxmXnKHDeRYdl0lYLKInASRzC2qDwUC2tU6YJOCbqeZ8HEHHT4PH5lfIpHwNWE+ydAr8C1xxe3eLIES1gKYEwgdUeGZ5gAZAFZt3mGp9VECkjdZhk8MJMaUFau6GQFWYMGqSB1m8vEDK5M9plMTGDFonNBw2ZPpvMZMiUwZGKDFQBtj9fONLUGywC4x2pnnupZz87tGUxzJTytmHe0DU6QZZu3hWlWPytvMy5MXT1FGXOc8wdTF0uWI4xkGo3ZsjfwwZ4ftDS4mghisyf/Rs8HCoi2x77T00KWRULeNzukM8E9/r55MrKMNhrIus1e1gMyyIjn1bLlIZ2sIHWbP1dPnofOh+o2O12lrhMpAU/UDsBZQOo2vyWemXrFwgSybrmMy0gP8QDTCXoDLl25sOV/tAE=`,qt=`
query ($id: Int) {
  Media(id: $id, type: ANIME) {
    tags { id name rank isMediaSpoiler isGeneralSpoiler }
    source
    bannerImage
    updatedAt
    externalLinks { site url }
    characters(perPage: 50, sort: [ROLE, RELEVANCE, ID]) {
      edges {
        role
        node { id name { full native } image { large medium } }
        voiceActors { id languageV2 name { full native } image { large medium } }
      }
    }
  }
}`,Jt=async e=>{try{let t=(await ae(qt,{id:parseInt(e,10)},`low`))?.Media;return t?{tags:Array.isArray(t.tags)?t.tags.filter(Boolean).map(e=>({id:String(e?.id??``),name:e?.name??``,rank:e?.rank??0,isMediaSpoiler:!!e?.isMediaSpoiler,isGeneralSpoiler:!!e?.isGeneralSpoiler})):[],source:t.source??``,bannerImage:t.bannerImage??``,updatedAt:typeof t.updatedAt==`number`?t.updatedAt:void 0,externalLinks:Array.isArray(t.externalLinks)?t.externalLinks.filter(Boolean).map(e=>({site:e?.site??``,url:e?.url??``})):[],characters:Array.isArray(t.characters?.edges)?t.characters.edges.filter(e=>e?.node).map(e=>({id:String(e.node.id??``),role:e.role??``,name:{romaji:e.node.name?.full??``,english:``,native:e.node.name?.native??``,userPreferred:e.node.name?.full??``},image:e.node.image?.large??e.node.image?.medium??``,imageHash:``,voiceActors:Array.isArray(e.voiceActors)?e.voiceActors.filter(e=>!!e?.id).map(e=>({id:String(e?.id??``),language:e?.languageV2??``,name:{romaji:e?.name?.full??``,english:``,native:e?.name?.native??``,userPreferred:e?.name?.full??``},image:e?.image?.large??e?.image?.medium??``,imageHash:``})):[]})):[]}:null}catch{return null}},Yt=d.div.attrs({className:`animFadeIn`})`
  --animation-duration: 0.4s;
  --animation-timing: ease-in-out;
  display: flex;
  flex-direction: column;
  gap: clamp(1.75rem, 3.5vw, 3rem);
  width: 100%;
  max-width: 112rem;
  margin: 0 auto;
`,Xt=d.section`
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-height: clamp(24rem, 52vh, 34rem);
  margin: 0 0 1.5rem;
  border-radius: 16px;
  border: 1px solid var(--global-border-color);
  overflow: hidden;
  background: var(--surface-2);

  @media (max-width: 950px) {
    min-height: 0;
  }
`,Zt=d.img`
  position: absolute;
  inset: 0;
  z-index: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 26%;
  background-color: var(--surface-2);
  transition: opacity 0.3s ease-in-out;
`,Qt=d.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background:
    linear-gradient(
      180deg,
      rgba(9, 11, 18, 0.72) 0%,
      rgba(9, 11, 18, 0.25) 26%,
      rgba(9, 11, 18, 0.16) 46%,
      rgba(9, 11, 18, 0.72) 78%,
      rgba(9, 11, 18, 0.96) 100%
    ),
    linear-gradient(
      90deg,
      rgba(9, 11, 18, 0.92) 0%,
      rgba(9, 11, 18, 0.6) 40%,
      rgba(9, 11, 18, 0.08) 76%
    );

  @media (max-width: 950px) {
    background:
      linear-gradient(
        180deg,
        rgba(9, 11, 18, 0.65) 0%,
        rgba(9, 11, 18, 0.2) 25%,
        rgba(9, 11, 18, 0.78) 66%,
        rgba(9, 11, 18, 0.98) 100%
      );
  }
`,$t=d.div`
  position: relative;
  z-index: 2;
  box-sizing: border-box;
  width: 100%;
  margin: 0 auto;
  padding: clamp(1.5rem, 3.2vw, 2.5rem);
`,en=d.div`
  display: flex;
  gap: clamp(1.5rem, 3vw, 3rem);
  align-items: flex-end;

  @media (max-width: 950px) {
    flex-direction: column;
    gap: 1.35rem;
    align-items: stretch;
  }
`,tn=d.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: clamp(10rem, 15vw, 14rem);
  flex-shrink: 0;
  min-width: 0;

  @media (max-width: 950px) {
    flex-direction: row;
    width: 100%;
    align-items: flex-end;
    gap: 0.9rem;
  }
`,nn=d.div`
  overflow: hidden;
  background-color: var(--surface-3);
  border: 1px solid var(--line-strong);
  border-radius: 1rem;
  box-shadow:
    0 30px 70px rgba(0, 0, 0, 0.55),
    0 0 0 1px rgba(0, 0, 0, 0.2);

  @media (max-width: 950px) {
    width: clamp(8.5rem, 30vw, 11rem);
    flex-shrink: 0;
  }
`,rn=d.img`
  display: block;
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  background-color: var(--surface-3);
  transition:
    opacity 0.3s ease-in-out,
    filter 0.3s ease-in-out;
`,an=d.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: clamp(0.85rem, 1.5vw, 1.15rem);
  min-width: 0;
  padding-bottom: 0.15rem;
`,on=d.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  align-items: center;
  max-width: 60ch;
  font-size: 0.85rem;
  font-weight: 550;
  line-height: 1.5;
  color: var(--global-text-muted);

  a {
    color: var(--ink-soft);
    text-decoration: none;
    transition: color 160ms ease;
  }
  a:hover {
    color: var(--primary-accent);
  }
  a:focus-visible {
    outline: 2px solid var(--primary-accent);
    outline-offset: 3px;
    border-radius: 0.25rem;
  }
  span[aria-hidden='true'] {
    color: var(--global-text-muted);
    opacity: 0.6;
  }
`,A=l`
  display: inline-flex;
  gap: 0.55rem;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-height: 2.9rem;
  padding: 0 1.6rem;
  font-size: 0.88rem;
  font-weight: 750;
  letter-spacing: 0.01em;
  white-space: nowrap;
  color: #0b0d0b;
  text-decoration: none;
  cursor: pointer;
  background: var(--global-text);
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.34);
  transition:
    transform 160ms var(--ease-out),
    background-color 160ms ease,
    box-shadow 160ms ease;

  &:hover {
    color: #0b0d0b;
    background: #fffdf8;
    transform: translateY(-1px);
    box-shadow: 0 16px 36px rgba(0, 0, 0, 0.42);
  }
  &:active {
    transform: scale(0.97);
  }
  &:focus-visible {
    outline: 2px solid var(--primary-accent);
    outline-offset: 3px;
  }
  @media (max-width: 500px) {
    width: 100%;
    font-size: 0.85rem;
  }
`,sn=d(f)`
  ${A}
`,cn=d(f)`
  ${A}
  gap: 0.7rem;
  padding: 0 1rem 0 1.15rem;
  color: #160604;
  background: var(--primary-accent, #ff5c3d);
  box-shadow: 0 12px 30px rgba(255, 92, 61, 0.28);

  &:hover {
    color: #160604;
    background: #ff7a5f;
    box-shadow: 0 16px 36px rgba(255, 92, 61, 0.34);
    transform: translateY(-1px);
  }

  .continueText {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.08rem;
    line-height: 1.08;
  }

  .continueKicker {
    font-size: 0.58rem;
    font-weight: 800;
    letter-spacing: 0.11em;
    text-transform: uppercase;
    opacity: 0.72;
  }

  .continueLabel {
    font-size: 0.82rem;
    font-weight: 750;
  }

  .continueProgress {
    width: 3.2rem;
    height: 3px;
    overflow: hidden;
    background: rgba(11, 13, 11, 0.24);
    border-radius: 999px;
  }

  .continueProgress > span {
    display: block;
    height: 100%;
    background: #0b0d0b;
    border-radius: inherit;
  }

  @media (max-width: 500px) {
    width: 100%;
  }
`,ln=d(f)`
  box-sizing: border-box;
  display: inline-flex;
  gap: 0.42rem;
  align-items: center;
  justify-content: center;
  min-height: 2.9rem;
  padding: 0 1.05rem;
  color: var(--global-text-muted-strong);
  font-size: 0.78rem;
  font-weight: 650;
  text-decoration: none;
  background: rgba(244, 241, 234, 0.04);
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-pill);
  transition:
    color 160ms ease,
    background-color 160ms ease;

  &:hover {
    color: var(--global-text);
    background: rgba(244, 241, 234, 0.09);
  }

  @media (max-width: 500px) {
    width: 100%;
  }
`,un=d.div`
  position: relative;
  display: flex;
  align-items: stretch;
  width: auto;
  min-width: 11.5rem;
  /* Lift the whole split button (and its absolutely-positioned menu) into a
     stacking context above the poster/hero siblings so the dropdown never
     gets painted over by the image section below it. */
  z-index: 30;
  overflow: visible;
  background: rgba(13, 18, 16, 0.55);
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-pill);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  @media (max-width: 500px) {
    width: 100%;
  }
`,dn=l`
  display: flex;
  gap: 0.45rem;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-height: 2.85rem;
  padding: 0 1.15rem;
  font-size: 0.84rem;
  font-weight: 650;
  white-space: nowrap;
  color: var(--global-text);
  cursor: pointer;
  background: transparent;
  border: none;
  transition:
    background-color 160ms ease,
    color 160ms ease;
  -webkit-tap-highlight-color: transparent;

  &:active {
    transform: scale(0.97);
  }
  &:focus-visible {
    outline: 2px solid var(--primary-accent);
    outline-offset: 2px;
  }
  @media (max-width: 500px) {
    font-size: 0.82rem;
  }
`,fn=d.button`
  ${dn}
  flex: 1 1 auto;
  min-width: 0;
  border-radius: var(--radius-pill) 0 0 var(--radius-pill);
  color: ${({$active:e})=>e?`var(--primary-accent)`:`var(--global-text)`};

  svg {
    flex-shrink: 0;
    color: ${({$active:e})=>e?`var(--primary-accent)`:`inherit`};
  }

  &:hover {
    color: ${({$active:e})=>e?`var(--primary-accent)`:`var(--global-text)`};
    background-color: ${({$active:e})=>e?`var(--primary-accent-dk-tr)`:`rgba(244, 241, 234, 0.08)`};
  }
`,pn=d.button`
  ${dn}
  flex: 0 0 auto;
  width: 2.85rem;
  padding: 0;
  border-left: 1px solid var(--line-soft);
  border-radius: 0 var(--radius-pill) var(--radius-pill) 0;

  svg {
    font-size: 0.62rem;
    transition: transform 0.15s ease;
  }
  &[aria-expanded='true'] svg {
    transform: rotate(180deg);
  }

  &:hover {
    color: var(--global-text);
    background-color: rgba(244, 241, 234, 0.08);
  }
`,mn=d.div`
  position: absolute;
  ${({$up:e})=>e?`bottom: calc(100% + 4px);`:`top: calc(100% + 4px);`}
  left: 0;
  right: 0;
  z-index: 30;
  display: grid;
  gap: 2px;
  padding: 4px;
  background-color: var(--global-div);
  border: none;
  border-radius: var(--global-border-radius);
  outline: 1px solid var(--global-border-color);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
  max-height: min(60vh, 320px);
  overflow-y: auto;
  overscroll-behavior: contain;
`,hn=l`
  display: flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  padding: 0.5rem 0.6rem;
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
  text-align: left;
  color: var(--global-text);
  cursor: pointer;
  background-color: transparent;
  border: none;
  border-radius: calc(var(--global-border-radius) / 2);
  text-decoration: none;

  svg {
    flex-shrink: 0;
    font-size: 0.7rem;
  }

  &:hover {
    color: var(--primary-accent);
    background-color: var(--primary-accent-tr);
  }
`,gn=d.button`
  ${hn}
  color: ${({$current:e,$danger:t})=>t?`var(--cancelled)`:e?`var(--primary-accent)`:`var(--global-text)`};

  svg {
    opacity: ${({$current:e,$danger:t})=>e||t?1:0};
  }

  &:hover {
    color: ${({$danger:e})=>e?`var(--cancelled)`:`var(--primary-accent)`};
    background-color: ${({$danger:e})=>e?`rgba(255, 0, 0, 0.1)`:`var(--primary-accent-tr)`};
  }
`,_n=d(f)`
  ${hn}
`,vn=d.div`
  height: 1px;
  margin: 3px 2px;
  background-color: var(--global-border-color);
`,yn=d.a`
  ${A}
  width: auto;
  min-height: 2.75rem;
  color: var(--global-text);
  background: rgba(244, 241, 234, 0.08);
  border: 1px solid var(--line-strong);
  box-shadow: none;

  &:hover {
    color: var(--global-text);
    background: rgba(244, 241, 234, 0.14);
    box-shadow: none;
  }
`,bn=d.span``,xn=d.span`
  display: none;
`,Sn=d.span``,Cn=d.span`
  display: none;
`,wn=d.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: center;

  @media (max-width: 500px) {
    flex-direction: column;
    align-items: stretch;

    > * {
      width: 100%;
    }
  }
`,Tn=d.div`
  display: flex;
  gap: 0.45rem;
`,En=d.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  color: var(--global-text-muted-strong);
  background: rgba(13, 18, 16, 0.5);
  border: 1px solid var(--line-soft);
  border-radius: var(--radius-pill);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition:
    color 160ms ease,
    border-color 160ms ease,
    background-color 160ms ease;

  &:hover {
    color: var(--global-text);
    background-color: rgba(244, 241, 234, 0.1);
    border-color: var(--line-strong);
  }
  &:active {
    transform: scale(0.95);
  }
  &:focus-visible {
    outline: 2px solid var(--primary-accent);
    outline-offset: 3px;
  }
`,Dn=d.div`
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(16rem, 20rem);
  gap: clamp(1.5rem, 3vw, 2.5rem);
  align-items: start;
  width: 100%;
  min-width: 0;

  @media (max-width: 1100px) {
    grid-template-columns: minmax(0, 1fr);
  }
`,On=d.div`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  order: 2;
  width: 100%;
  min-width: 0;

  @media (max-width: 950px) {
    display: none;
  }
`,kn=d.aside`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 0;

  .infoFactStrip {
    width: 100%;
    padding: 0;
  }

  .infoFactPanel {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 0;
    width: 100%;
    max-width: 100%;
    padding: 0.35rem 1rem;
    font-size: 0.82rem;
    font-weight: 500;
    color: var(--global-text);
    background: var(--surface-1);
    border: 1px solid var(--line-soft);
    border-radius: 1rem;
    overflow: visible;
  }

  .infoFactRow {
    display: flex;
    flex: 1 1 100%;
    flex-direction: row;
    gap: 1rem;
    align-items: baseline;
    justify-content: space-between;
    width: auto;
    max-width: 100%;
    padding: 0.6rem 0;
    font-size: 0.82rem;
    line-height: 1.4;
    border-bottom: 1px solid var(--line-soft);
  }

  .infoFactRow:last-child {
    border-bottom: none;
  }

  .infoFactRow > *:first-child {
    color: var(--global-text-muted);
    font-weight: 500;
  }

  .infoFactRow span,
  .infoFactRow strong,
  .infoFactRow b {
    min-width: 0;
    font-weight: 600;
    color: var(--global-text);
    text-align: right;
    overflow-wrap: anywhere;
  }

  .infoFactRow a {
    color: var(--global-text);
    text-decoration: none;
  }

  .infoFactRow a:hover {
    color: var(--primary-accent);
  }

  @media (max-width: 950px) {
    /* On phones the compact hero details accordion below owns the facts. */
    .infoFactStrip {
      display: none;
    }
  }
`,An=d.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 1.35rem;
  order: 1;
  min-width: 0;
  min-height: 0;

  @media (max-width: 950px) {
    --info-mobile-panel-height: 22.5rem;
  }
`,jn=d.h1`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0;
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1.02;
  text-wrap: balance;
  text-shadow:
    0 2px 20px rgba(0, 0, 0, 0.5),
    0 12px 44px rgba(0, 0, 0, 0.45);
  /* Long single-word titles (no spaces) wrap instead of overflow. */
  overflow-wrap: anywhere;

  ${({$mobile:e})=>e?`font-size: clamp(1.9rem, 8vw, 2.9rem);
         max-width: 20ch;
         @media (min-width: 951px) { display: none; }`:`font-size: clamp(2.6rem, 4.8vw, 4.9rem);
         max-width: 19ch;
         @media (max-width: 950px) { display: none; }`}
`,Mn=d.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  min-width: 0;
  ${({$mobile:e})=>e?`@media (min-width: 951px) { display: none; }`:`@media (max-width: 950px) { display: none; }`}
`,Nn=d.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.5rem;
  line-height: 1;
`,Pn=d(f)`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  min-height: 1.55rem;
  padding: 0.18rem 0.55rem;
  font-size: 0.66rem;
  font-weight: 620;
  letter-spacing: 0.01em;
  color: var(--global-text-muted-strong);
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  background: rgba(13, 18, 16, 0.5);
  border: 1px solid var(--line-soft);
  border-radius: var(--radius-pill);
  transition:
    color 160ms ease,
    background-color 160ms ease,
    border-color 160ms ease;

  &:hover {
    color: var(--global-text);
    background: rgba(244, 241, 234, 0.09);
    border-color: var(--line-strong);
  }
  &:focus-visible {
    outline: 2px solid var(--primary-accent);
    outline-offset: 3px;
  }
`,j=d(Pn)`
  min-height: 2rem;
  padding: 0.3rem 0.8rem;
  font-size: 0.76rem;
  color: ${({$score:e})=>e?`var(--global-text)`:`var(--global-text-muted-strong)`};
  background: ${({$score:e})=>e?`var(--primary-accent-dk-tr)`:`rgba(13, 18, 16, 0.5)`};
  border-color: ${({$score:e})=>e?`var(--primary-accent-tr)`:`var(--line-soft)`};

  svg {
    flex-shrink: 0;
    font-size: 0.7rem;
    color: var(--primary-accent);
  }

  &:hover {
    color: var(--global-text);
    background: ${({$score:e})=>e?`var(--primary-accent-tr)`:`rgba(244, 241, 234, 0.09)`};
    border-color: ${({$score:e})=>e?`var(--primary-accent)`:`var(--line-strong)`};
  }

  @media (max-width: 500px) {
    font-size: 0.7rem;
  }
`,Fn=d.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 0;
`,In=d.section`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 0;
`,Ln=d.div`
  position: relative;
  max-width: 72ch;
  max-height: 11rem;
  margin: 0;
  font-size: clamp(0.93rem, 1vw, 1.02rem);
  font-weight: 400;
  line-height: 1.75;
  color: var(--ink-soft);
  cursor: pointer;
  border-radius: 0.35rem;
  transition: max-height 0.25s ease;

  ${({$expanded:e})=>e?`overflow-y: auto;`:`overflow: hidden;`}
  ${({$desktopOnly:e})=>e?`@media (max-width: 950px) { display: none; }`:``}

  &:focus-visible {
    outline: 2px solid var(--primary-accent);
    outline-offset: 4px;
  }
`,Rn=d.iframe`
  position: relative;
  width: 100%;
  max-width: 64rem;
  max-height: 36rem;
  aspect-ratio: 16 / 9;
  background: var(--surface-2);
  border: 1px solid var(--line-soft);
  border-radius: 1rem;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
`,zn=d.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  color: var(--global-text-muted);
  text-align: center;

  p {
    margin: 0;
  }
  @media (max-width: 950px) {
    box-sizing: border-box;
    height: 100%;
    min-height: 0;
    overflow-y: auto;
  }
`,Bn=d.div`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  width: 100%;
  min-width: 24rem;
  max-width: 100%;
  height: 100%;
  min-height: 0;
  max-height: 100%;
  overflow: hidden;
  color: var(--global-text);
  background-color: var(--surface-1);
  border: 1px solid var(--line-soft);
  border-radius: 1rem;

  @media (max-width: 1199px) {
    min-width: 100%;
  }
  @media (max-width: 950px) {
    height: auto;
    max-height: none;
  }
`,Vn=d.div`
  display: flex;
  flex-shrink: 0;
  gap: 1rem;
  align-items: baseline;
  justify-content: space-between;
  padding: 1rem 1.1rem 0.85rem;
  border-bottom: 1px solid var(--line-soft);

  h2 {
    display: flex;
    gap: 0.55rem;
    align-items: center;
    margin: 0;
    font-size: clamp(1.15rem, 1.8vw, 1.45rem);
    font-weight: 700;
    letter-spacing: -0.035em;
  }
  h2 svg {
    color: var(--primary-accent);
    font-size: 0.95em;
  }
  span {
    color: var(--global-text-muted);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: -0.005em;
    white-space: nowrap;
  }
`,Hn=d.div`
  display: grid;
  flex-grow: 1;
  gap: 0.5rem;
  align-content: start;
  min-height: 0;
  max-height: min(62vh, 46rem);
  padding: 0.75rem;
  overflow-y: auto;
  scrollbar-width: thin;
  /* min(20rem,100%): a fixed 20rem track overflowed the panel below ~344px
     of content width — body clips horizontal scroll ≤768, so the right edge
     of episode rows just looked cut off ("overflowing"). */
  grid-template-columns: ${({$mode:e})=>e===`grid`?`repeat(auto-fill, minmax(4.5rem, 1fr))`:`repeat(auto-fill, minmax(min(20rem, 100%), 1fr))`};

  @media (max-width: 950px) {
    max-height: none;
    overflow-y: visible;
  }
`,Un=d(f).attrs({className:`animFadeIn`})`
  --animation-duration: 0.3s;
  --animation-timing: ease-in-out;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  /* Row layouts own their height (thumbnail + two lines of copy); the old
     fixed 100px cap clipped the imageList copy into the title. */
  max-height: ${({$row:e})=>e?`none`:`100px`};
  padding: var(--episode-item-padding);
  color: var(--episode-item-color);
  text-align: var(--episode-item-text-align);
  cursor: pointer;
  text-decoration: none;
  background-color: var(--episode-item-background);
  border: none;
  border-radius: 0.6rem;
  outline: var(--episode-item-outline);
  transition:
    background-color 0.25s ease-in-out,
    box-shadow 0.25s ease-in-out,
    transform 0.25s ease-in-out,
    filter 0.25s ease-in-out;
  transform: scale(0.98);
  ${({$row:e})=>e?`
      justify-content: space-between;
      svg {
        margin-bottom: -0.15rem;
      }
  `:``}

  &:hover,
  &:active {
    filter: var(--episode-item-hover-filter);
    outline: 1px solid var(--primary-accent);
    box-shadow: 0 0 0 1px var(--primary-accent-tr);
    transform: scale(1);
  }
  &:focus-visible {
    outline: 2px solid var(--primary-accent);
    outline-offset: 2px;
    transform: scale(1);
  }
  @media (max-width: 500px) {
    max-height: ${({$row:e})=>e?`none`:`80px`};
  }
`,Wn=d.div`
  width: 100%;
  color: inherit;
  text-decoration: none;
`,Gn=d.div`
  display: flex;
  gap: 0.75rem;
  align-items: center;
  min-width: 0;
`,Kn=d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.25rem;
`,qn=d.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.35rem;
  align-items: center;
  margin-bottom: 0.1rem;
`,Jn=d.span`
  display: inline-flex;
  align-items: center;
  color: var(--primary-accent);
`,Yn=d.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
`,Xn=d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`,Zn=d.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
`,Qn=d.div`
  position: relative;
  flex-shrink: 0;
  align-self: center;
  width: 150px;
  height: 100px;
  margin: 0.4rem 0 0.4rem 0.4rem;
  overflow: hidden;
  background-color: var(--global-card-bg);
  border-radius: var(--global-border-radius);
  box-shadow: 0 4px 14px rgb(0 0 0 / 28%);

  @media (max-width: 500px) {
    width: 120px;
    height: 80px;
    margin: 0.3rem 0 0.3rem 0.3rem;
  }
`,$n=d.img`
  display: block;
  width: 150px;
  height: 100px;
  object-fit: cover;
  object-position: center;
  border-radius: var(--global-border-radius);
  transition:
    opacity 0.3s ease-in-out,
    filter 0.3s ease-in-out;
  ${({$spoiler:e})=>e?`filter: blur(8px) brightness(1.5);`:``}

  @media (max-width: 500px) {
    width: 120px;
    height: 80px;
  }
`,er=d.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--global-text-muted);
`,tr=d.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 700;
  color: #fff;
  pointer-events: none;
  background: transparent;
  mix-blend-mode: difference;
  opacity: ${({$visible:e})=>+!!e};
  transition: opacity 0.3s ease-in-out;
`,nr=d.span`
  position: absolute;
  bottom: 0.25rem;
  left: 0.25rem;
  padding: 0.25rem;
  font-size: 0.7rem;
  font-weight: 700;
  color: #ffffffd9;
  background-color: #000000bf;
  border: 1px solid rgb(255 255 255 / 25%);
  border-radius: var(--global-border-radius);
`,rr=d.span`
  display: -webkit-box;
  min-width: 0;
  overflow: hidden;
  line-height: 1.2;
  text-overflow: ellipsis;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  ${({$strong:e})=>e?`
      font-size: 0.95rem;
      font-weight: 650;
      line-height: 1.3;
      letter-spacing: -0.015em;
      color: var(--global-text);
      -webkit-line-clamp: 2;
    `:``}

  @media (max-width: 500px) {
    ${({$strong:e})=>e?`font-size: 0.88rem;`:``}
  }
`,ir=d.div`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  justify-content: center;
  width: 100%;
  min-width: 0;
  padding: 0.55rem 0.85rem 0.55rem 0;

  @media (max-width: 500px) {
    gap: 0.4rem;
    padding: 0.45rem 0.65rem 0.45rem 0;
  }
`,ar=d.div`
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  font-size: 0.76rem;
  line-height: 1.45;
  color: var(--episode-description-color);
  text-overflow: ellipsis;
  -webkit-line-clamp: 3;
  word-break: break-word;
  filter: var(--episode-description-filter);
  transition:
    color 0.25s ease-in-out,
    filter 0.25s ease-in-out;
  -webkit-box-orient: vertical;

  @media (max-width: 500px) {
    font-size: 0.72rem;
    line-height: 1.4;
    -webkit-line-clamp: 2;
  }
`,or=d.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: space-between;
  margin-top: 0.1rem;
`,sr=d.div`
  color: var(--global-text-muted);
  font-size: 0.7rem;
  white-space: nowrap;
  text-align: end;

  @media (max-width: 500px) {
    font-size: 0.66rem;
  }
`,cr=d.div`
  display: inline-flex;
  flex-shrink: 0;
  gap: 0.15rem;
  align-items: center;
  padding: 0.2rem;
  overflow: hidden;
  background-color: var(--surface-1);
  border: 1px solid var(--line-soft);
  border-radius: var(--radius-pill);
`,lr=d.button`
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 2.4rem;
  height: 2.4rem;
  padding: 0;
  color: var(--global-text-muted);
  cursor: pointer;
  background: none;
  border: none;
  border-radius: 50%;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  &:hover:not(:disabled) {
    color: var(--global-text);
    background-color: var(--global-button-hover-bg);
  }
  &:focus-visible {
    outline: 2px solid var(--primary-accent);
    outline-offset: 2px;
  }
  &:disabled {
    cursor: default;
    opacity: 0.3;
  }

  @media (pointer: coarse) {
    width: 2.75rem;
    height: 2.75rem;
  }
`,ur=d.span`
  display: inline-flex;
  gap: 0.4rem;
  align-items: baseline;
  justify-content: center;
  min-width: 7.5rem;
  padding: 0 0.5rem;
  font-size: 0.85rem;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.01em;
  white-space: nowrap;
  color: var(--global-text);
`,dr=d.span`
  color: var(--global-text-muted);
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0;
`,fr=d.div`
  padding: 0.6rem 0.95rem;
  font-size: 0.82rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--global-text);
  background-color: var(--surface-1);
  border: 1px solid var(--line-soft);
  border-radius: var(--radius-pill);
  text-align: center;
  align-content: center;
`,pr=d.div`
  padding: 1rem;
  background-color: rgba(244, 67, 54, 0.1);
  border-left: 4px solid #f44336;
  color: #f44336;
  border-radius: var(--global-border-radius);
  font-weight: bold;
`,mr=d.div`
  box-sizing: border-box;
  display: inline-flex;
  align-self: flex-start;
  gap: 1.6rem;
  align-items: center;
  max-width: 100%;
  padding: 0.25rem 0;
  margin: -0.25rem 0;
  overflow-x: auto;
  white-space: nowrap;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }
  @media (max-width: 700px) {
    gap: 1.15rem;
  }
`,hr=d.button`
  position: relative;
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  min-height: 2.5rem;
  padding: 0;
  line-height: 1.2;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  white-space: nowrap;
  color: ${({$active:e})=>e?`var(--global-text)`:`var(--global-text-muted)`};
  cursor: pointer;
  background: none;
  border: 0;
  transition: color 160ms ease;
  -webkit-tap-highlight-color: transparent;

  &::after {
    content: '';
    position: absolute;
    right: 0;
    bottom: 0.4rem;
    left: 0;
    height: 2px;
    background-color: var(--primary-accent);
    border-radius: 2px;
    transform: scaleX(${({$active:e})=>+!!e});
    transform-origin: left;
    transition: transform 0.24s
      var(--ease-out, cubic-bezier(0.16, 1, 0.3, 1));
  }

  &:hover {
    color: var(--global-text);
  }
  &:focus-visible {
    outline: 2px solid var(--primary-accent);
    outline-offset: 2px;
    border-radius: 4px;
  }

  @media (pointer: coarse) {
    min-height: 2.75rem;
  }
  @media (prefers-reduced-motion: reduce) {
    &::after {
      transition: none;
    }
  }
`,gr=d.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: clamp(1rem, 2vw, 1.5rem);
  min-width: 0;
  min-height: 0;

  > * {
    flex: 1 1 auto;
    min-width: 0;
    min-height: 0;
  }
`,_r=d.div`
  display: flex;
  flex-direction: column;
  gap: clamp(1.5rem, 3vw, 2.25rem);
  min-height: 0;
  font-size: 0.9rem;
  border-radius: var(--global-border-radius);
`,M=d.div`
  display: flex;
  min-width: 0;
  min-height: 0;

  > * {
    flex: 1 1 auto;
    min-width: 0;
    min-height: 0;
  }
  @media (min-width: 951px) {
    flex: 1 1 auto;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }
  @media (max-width: 950px) {
    height: auto;
    overflow: visible;
  }
`,vr=d.div`
  display: none;

  @media (max-width: 950px) {
    display: block;
    max-width: 62ch;
    margin-top: 1.35rem;
  }
`,yr=d.p`
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.65;
  color: var(--ink-soft);
  cursor: pointer;
  overflow-wrap: break-word;
  border-radius: 0.35rem;

  ${({$expanded:e})=>e?``:`
    display: -webkit-box;
    overflow: hidden;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
  `}

  &:focus-visible {
    outline: 2px solid var(--primary-accent);
    outline-offset: 4px;
  }
`,br=d.div`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--surface-1);
  border: 1px solid var(--line-soft);
  border-radius: 1rem;

  @media (min-width: 951px) {
    display: none;
  }
`,xr=d.button`
  box-sizing: border-box;
  display: flex;
  flex-shrink: 0;
  gap: 0.5rem;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 2.9rem;
  padding: 0.6rem 1rem;
  font: inherit;
  font-size: 0.85rem;
  font-weight: 650;
  color: var(--global-text);
  cursor: pointer;
  background: transparent;
  border: none;

  svg {
    font-size: 1rem;
    color: var(--global-text-muted);
    transition: transform 0.2s ease;
  }
  &[aria-expanded='true'] svg {
    transform: rotate(180deg);
  }
`,Sr=d.div`
  display: flex;
  flex: 1 1 auto;
  flex-wrap: wrap;
  gap: 0.55rem;
  min-height: 0;
  padding: 0 1rem 1rem;
  font-size: 0.85rem;
  line-height: 1.4;

  a {
    color: var(--global-text);
    text-decoration: none;

    &:hover {
      color: var(--primary-accent);
    }
  }
`,N=d.div`
  display: flex;
  flex: 1 1 100%;
  flex-wrap: wrap;
  gap: 0.35rem;
  align-items: baseline;
  padding-bottom: 0.45rem;
  border-bottom: 1px solid var(--line-soft);

  &:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }
  > span:first-child {
    flex-shrink: 0;
    color: var(--global-text-muted);
    font-weight: 500;
  }
  b,
  strong {
    font-weight: 700;
  }
`,Cr=d.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-top: 0.25rem;
`,wr=d.h2`
  display: flex;
  align-items: center;
  margin: 0;
  padding-bottom: 0.85rem;
  font-size: clamp(1.15rem, 1.8vw, 1.45rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  border-bottom: 1px solid var(--line-soft);
`,Tr=d.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(18rem, 100%), 1fr));
  gap: 0.75rem;
`,Er=d(f)`
  display: flex;
  gap: 0.75rem;
  align-items: center;
  min-width: 0;
  min-height: 5.5rem;
  padding: 0.6rem;
  color: inherit;
  text-decoration: none;
  background: var(--surface-1);
  border: 1px solid var(--line-soft);
  border-radius: 0.9rem;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    transform 160ms ease;

  &:hover {
    background: var(--surface-2);
    border-color: var(--line-strong);
  }
  &:active {
    transform: scale(0.99);
  }
  &:focus-visible {
    outline: 2px solid var(--primary-accent);
    outline-offset: 3px;
  }
`,Dr=d.img`
  width: 3.4rem;
  height: 4.8rem;
  flex-shrink: 0;
  object-fit: cover;
  background-color: var(--global-card-bg);
  border-radius: 0.55rem;
`,Or=d.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  align-items: flex-start;
  min-width: 0;
`,kr=d.span`
  display: inline-flex;
  align-items: center;
  padding: 0.15rem 0.5rem;
  font-size: 0.65rem;
  font-weight: 700;
  white-space: nowrap;
  border-radius: var(--radius-pill);
  ${({$kind:e})=>e===`SEQUEL`?`color: var(--ongoing); background-color: var(--primary-accent-dk-tr);`:`color: var(--global-text-muted-strong); background-color: var(--global-div);`}
`,Ar=d.span`
  display: -webkit-box;
  overflow: hidden;
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1rem;
  text-overflow: ellipsis;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`,jr=d.span`
  font-size: 0.7rem;
  color: var(--global-text-muted);
`,Mr=d.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  align-items: stretch;
  width: 100%;

  @media (min-width: 951px) {
    display: ${({$expanded:e})=>e?`flex`:`none`};
  }
`,Nr=d.button`
  box-sizing: border-box;
  display: flex;
  gap: 0.45rem;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 2.9rem;
  padding: 0.65rem;
  margin: 0;
  font: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--global-text-muted);
  cursor: pointer;
  background-color: transparent;
  border: none;
  border-top: 1px solid var(--line-soft);
  border-radius: 0 0 1rem 1rem;
  transition:
    color 0.15s ease,
    background-color 0.15s ease;
  -webkit-tap-highlight-color: transparent;

  svg {
    font-size: 0.95rem;
    transition: transform 0.2s ease;
  }
  &[aria-expanded='true'] svg {
    transform: rotate(180deg);
  }
  @media (max-width: 950px) {
    display: none;
  }
  @media (hover: hover) {
    &:hover {
      color: var(--global-text);
      background-color: rgba(244, 241, 234, 0.04);
    }
  }
  &:focus-visible {
    color: var(--global-text);
    background-color: rgba(244, 241, 234, 0.04);
  }
`,Pr=d.div.attrs({className:`animFadeIn`})`
  --animation-duration: 0.4s;
  --animation-timing: ease-in-out;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  flex: 1 1 auto;
  flex-shrink: 1;
  font-size: 0.9rem;

  @media (min-width: 951px) {
    min-height: 0;
  }
  @media (max-width: 950px) {
    box-sizing: border-box;
    height: auto;
    min-height: 0;
  }
`,P=d.h2`
  display: flex;
  gap: 0.75rem;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0 0 0.85rem;
  margin: 0;
  font-size: clamp(1.15rem, 1.8vw, 1.45rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  color: var(--global-text);
  background-color: transparent;
  border-bottom: 1px solid var(--line-soft);
  border-radius: 0;
`,F=d.span`
  display: flex;
  gap: 0.55rem;
  align-items: center;
  min-width: 0;

  svg {
    flex-shrink: 0;
    font-size: 0.95em;
    color: var(--primary-accent);
  }
`,Fr=d.section`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: clamp(0.9rem, 2vw, 1.35rem);
  background: var(--surface-1);
  border: 1px solid var(--line-soft);
  border-radius: 1rem;
`,Ir=d.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 0;
`,Lr=d.button`
  align-self: flex-start;
  margin-top: 0.1rem;
  padding: 0.35rem 0.7rem;
  border: 1px solid var(--line-soft);
  border-radius: 999px;
  background: transparent;
  color: var(--global-text-muted);
  font: inherit;
  font-size: 0.65rem;
  font-weight: 650;
  cursor: pointer;

  &:hover {
    color: var(--global-text);
    border-color: var(--line-strong);
  }
`,Rr=d.div`
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
  border-radius: var(--global-border-radius);
`,zr=d.div`
  position: absolute;
  right: 0;
  left: 0;
  z-index: var(--z-index-above);
  height: 2rem;
  pointer-events: none;
  opacity: ${({$visible:e})=>+!!e};
  transition: opacity 0.3s ease-in-out;
  ${({$bottom:e})=>e?`bottom: 0; background: linear-gradient(to top, var(--global-primary-bg) 10%, transparent);`:`top: 0; background: linear-gradient(to bottom, var(--global-primary-bg) 10%, transparent);`}
`,Br=d.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: auto;

  @media (max-width: 950px) {
    box-sizing: border-box;
    height: 100%;
    min-height: 0;
  }
`,Vr=d.div`
  display: flex;
  flex-direction: column;
  gap: clamp(2rem, 4vw, 3rem);
  margin-left: 0;
  margin-top: clamp(0.5rem, 2vw, 1.5rem);

  @media (max-width: 950px) {
    margin-left: 0;
  }
`,I=d.button`
  position: absolute;
  top: 45%;
  z-index: var(--z-index-sticky);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  font-size: 1rem;
  color: var(--global-text);
  pointer-events: none;
  cursor: pointer;
  background: rgba(7, 9, 8, 0.74);
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  opacity: 0;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition:
    opacity 0.3s ease-in-out,
    color 0.3s ease-in-out,
    background-color 0.3s ease-in-out;
  transform: translateY(-50%);
  --animation-duration: 0.4s;
  --animation-timing: ease-in-out;

  ${({$side:e})=>e===`left`?`left: 1rem;`:`right: 1rem;`}
  &[data-visible='true'] {
    pointer-events: auto;
  }
  &:hover {
    background: var(--surface-2);
    color: var(--global-text);
  }
  &:active {
    color: var(--primary-accent);
  }
  &:focus-visible {
    outline: 2px solid var(--primary-accent);
    outline-offset: 3px;
  }
`,Hr=d.div`
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  user-select: none;
  scrollbar-width: none;
  -ms-overflow-style: none;
  border-radius: var(--global-border-radius);
  /* No transition: nothing on this container animates on state (the scroll
     button has its own); the old implicit-all animated every inherited change. */
  --drag-list-item-width: 11.5rem;

  &::-webkit-scrollbar {
    display: none;
  }
  &:hover ${I}[data-visible='true'] {
    opacity: 1;
  }
`,Ur=d.h2`
  display: flex;
  gap: 0.5rem;
  align-items: center;
  margin: 0;
  padding-bottom: 0.9rem;
  font-size: clamp(1.3rem, 2vw, 1.65rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  border-bottom: 1px solid var(--line-soft);
  /* breakpoint font-size changes snap on purpose — animating layout on resize
     reads as lag, and the old implicit-all also caught every color change */

  @media (max-width: 600px) {
    font-size: 1.3rem;
  }
`,Wr=d.div`
  position: relative;
`,Gr=d.ul`
  position: relative;
  display: flex;
  flex-direction: row;
  gap: 0.75rem;
  padding: 1rem 0 0;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;
  border-radius: var(--global-border-radius);
  list-style: none;

  &::-webkit-scrollbar {
    display: none;
  }
`,Kr=d.li`
  width: var(--drag-list-item-width);
  min-width: var(--drag-list-item-width);
  /* breakpoint width changes snap on purpose — see DragListTitle */

  @media (max-width: 1000px) {
    width: calc(var(--drag-list-item-width) - 1rem);
    min-width: calc(var(--drag-list-item-width) - 1rem);
  }
  @media (max-width: 600px) {
    width: calc(var(--drag-list-item-width) - 2.5rem);
    min-width: calc(var(--drag-list-item-width) - 2.5rem);
  }
`,qr=d.div`
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: var(--z-index-above);
  width: 2rem;
  pointer-events: none;
  opacity: ${({$visible:e})=>+!!e};
  transition: opacity 0.4s ease-in-out;
  ${({$side:e})=>e===`left`?`left: 0; background: linear-gradient(to right, var(--global-primary-bg) 10%, transparent 100%);`:`right: 0; background: linear-gradient(to left, var(--global-primary-bg) 10%, transparent 100%);`}
`,Jr=d.span`
  position: relative;
  ${({$left:e})=>e?`right: 0.065rem;`:`left: 0.065rem;`}
`,Yr=d.span`
  display: flex;
  font-size: 0.8rem;
  color: var(--global-text);
  opacity: 0.5;
  transition: opacity 0.2s;

  @media (max-width: 500px) {
    display: none;
  }
`,Xr=d.div`
  position: relative;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(19rem, 100%), 1fr));
  gap: 0.8rem;
  align-content: start;
  max-height: 53rem;
  padding: 0.15rem 0.15rem 0.15rem 0;
  overflow-y: auto;
  scrollbar-width: thin;

  @media (min-width: 951px) {
    flex: 1;
    min-height: 0;
    max-height: 53rem;
  }
  @media (max-width: 950px) {
    flex: 1;
    min-height: 0;
    max-height: none;
  }
`,Zr=d.div`
  height: 5.35rem;
`,Qr=d.div`
  z-index: var(--z-index-base);
  display: flex;
  gap: 0.9rem;
  align-items: center;
  height: 100%;
  overflow: hidden;
  color: var(--global-text);
  text-decoration: none;
  background-color: var(--surface-1);
  border: 1px solid var(--line-soft);
  border-radius: 0.9rem;
  transition:
    background-color 180ms ease,
    border-color 180ms ease;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: var(--surface-2);
      border-color: var(--line-strong);
    }
  }
  &:focus-within {
    border-color: var(--primary-accent);
  }
`,$r=d.img`
  width: 4.2rem;
  height: 5.35rem;
  object-fit: cover;
  background-color: var(--global-div);
  border-radius: 0.85rem 0 0 0.85rem;
`,ei=d.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
  font-size: 0.82rem;

  b {
    font-size: 0.95rem;
    line-height: 1.25;
  }
  a {
    color: var(--global-text);
    text-decoration: none;

    &:hover {
      color: var(--primary-accent);
    }
    &:focus-visible {
      outline: 2px solid var(--primary-accent);
      outline-offset: 2px;
      border-radius: 0.2rem;
    }
  }

  ${({$right:e})=>e?`align-items: flex-end; text-align: right;`:``}
`,ti=d.span`
  color: var(--global-text-muted);
`,ni=d.a`
  height: 100%;
  padding: 0;
  margin: 0;
`,ri=d.div`
  position: relative;
  column-count: 3;
  column-gap: 1rem;
  max-height: 53rem;
  padding: 0.5rem;
  overflow-y: auto;

  @media (max-width: 1100px) {
    column-count: 2;
    padding: 0.5rem;
  }
  @media (min-width: 951px) {
    flex: 1;
    min-height: 0;
    max-height: none;
  }
  @media (max-width: 950px) {
    flex: 1;
    min-height: 0;
    max-height: none;
  }
`,ii=d.img`
  display: block;
  width: 100%;
  height: auto;
  margin-bottom: 1rem;
  break-inside: avoid;
  -webkit-column-break-inside: avoid;
  cursor: pointer;
  border-radius: var(--global-border-radius);
  box-shadow: 8px 8px 8px rgb(0 0 0 / 20%);
  transition: opacity 0.3s ease-in-out;

  &:hover {
    filter: brightness(0.75);
  }
`,ai=d.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: var(--z-index-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overscroll-behavior: contain;
  pointer-events: auto;
  visibility: visible;
  background-color: #0000007f;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  opacity: 1;
  transition:
    opacity 0.4s ease-in-out,
    visibility 0.4s ease-in-out;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }
`,oi=d.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`,si=d.img.attrs({className:`animPopIn`})`
  max-width: 60%;
  border-radius: var(--global-border-radius);
  --animation-duration: 0.4s;
  --animation-timing: ease-in-out;

  @media (max-width: 500px) {
    max-width: 90%;
  }
`,ci=d.div.attrs({className:`animFadeIn`})`
  position: absolute;
  bottom: 1rem;
  z-index: var(--z-index-above);
  display: flex;
  gap: 2rem;
  justify-content: center;
  width: 100%;
  --animation-duration: 0.2s;
  --animation-timing: ease-in-out;

  @media (max-width: 500px) {
    bottom: 20%;
  }
`,li=d.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 2rem;
  font-size: 3rem;
  color: var(--global-text);
  cursor: pointer;
  background-color: var(--global-primary-bg-tr);
  border: 2px solid var(--global-border-color);
  border-radius: var(--global-border-radius);

  &:hover {
    background-color: var(--global-primary-bg);
  }
  &:active {
    transform: scale(0.975);
  }
`,ui=d.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
  padding: 0.7rem 0.85rem;
  background-color: transparent;
  border-bottom: 1px solid var(--line-soft);

  @media (max-width: 500px) {
    padding: 0.6rem;
  }
`,di=d.div`
  display: flex;
  flex: 1;
  gap: 0.25rem;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.5rem 0.8rem;
  background-color: var(--surface-2);
  border: 1px solid var(--line-soft);
  border-radius: var(--radius-pill);
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;

  &:hover,
  &:active,
  &:focus-within {
    background-color: var(--global-button-hover-bg);
    border-color: var(--line-strong);
  }
`,fi=d.input`
  width: 100%;
  color: var(--global-text);
  background-color: transparent;
  border: none;
  outline: none;

  &::placeholder {
    color: var(--global-text-muted);
  }
  @media (max-width: 500px) {
    &::placeholder {
      color: gray;
    }
  }
`,pi=d.button`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  color: var(--global-text);
  cursor: pointer;
  background-color: var(--surface-2);
  border: 1px solid var(--line-soft);
  border-radius: var(--radius-pill);
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    color: var(--global-text);
    background-color: var(--global-button-hover-bg);
    border-color: var(--line-strong);
  }
  &:active {
    transform: scale(0.94);
  }
  &:focus-visible {
    outline: 2px solid var(--primary-accent);
    outline-offset: 2px;
  }
  @media (max-width: 500px) {
    padding: 0;
  }
`,mi=d.div`
  max-width: 400px;
  margin: 0 auto;
  padding: 40px;
  text-align: center;
  background: var(--global-div);
  border: 1px solid var(--global-border-color);
  border-radius: 16px;

  @media (max-width: 480px) {
    padding: 28px 20px;
    border-radius: 12px;
    margin: 0 12px;
  }
`,hi=d.p`
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 700;
  color: var(--global-text);
`,gi=d.p`
  margin: 0 0 24px;
  font-size: 14px;
  color: var(--global-text-muted);
`,_i=d.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
`,vi=d(f)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 10px 24px;
  background: var(--primary-accent);
  color: var(--global-primary-bg);
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
`,yi=d(f)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 10px 24px;
  background: transparent;
  color: var(--global-text-muted);
  border: 1px solid var(--global-border-color);
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
`,bi=d.span`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px 6px;
  border-radius: 5px;
  background: rgba(251, 191, 36, 0.15);
  color: #fbbf24;
  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
`,xi=()=>{let{animeId:e}=le(),{bookmarks:t,userId:n,isBookmarked:i,toggleBookmark:l,setListStatus:ae}=qe(),{isFavorite:u,toggleFavorite:d}=Ze(),_e=Ae(),{nsfwEnabled:Ne}=Se(),[Le,h]=(0,g.useState)({}),[Ye,Xe]=(0,g.useState)(!1),_=Je(e||``),[Qe,$e]=(0,g.useState)(!1),et=Be(e||``);(0,g.useEffect)(()=>{e&&ze(e,ne)},[e]),(0,g.useEffect)(()=>{$e(!1)},[_,e]);let[y,b]=(0,g.useState)(!1),tt=(0,g.useRef)(null);(0,g.useEffect)(()=>{if(!y)return;let e=e=>{tt.current&&!tt.current.contains(e.target)&&b(!1)};document.addEventListener(`mousedown`,e);let t=xe(()=>b(!1));return()=>{document.removeEventListener(`mousedown`,e),t()}},[y]);let[nt,x]=(0,g.useState)(!1),rt=(0,g.useRef)(null);(0,g.useLayoutEffect)(()=>{if(!y)return;let e=tt.current,t=rt.current;if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.offsetHeight,i=window.innerHeight-n.bottom,a=n.top;x(i<r+8&&a>i)},[y]);let it=()=>n?!0:(p(`Log in to add anime to your library`,{type:`warning`}),_e(`/login`),!1),[S,C]=(0,g.useState)(null),[w,at]=(0,g.useState)([]),[ot,st]=(0,g.useState)(!0),{entries:ct}=Re(),[lt,ut]=(0,g.useState)(!0),[dt,ft]=(0,g.useState)(null),[pt,xt]=(0,g.useState)(!0),[D,O]=(0,g.useState)(!1),[k,At]=(0,g.useState)(!1),[qt,A]=(0,g.useState)(!1),dn=(0,g.useRef)(null),hn=(0,g.useRef)(null),xi=(0,g.useRef)(null),Si=(0,g.useRef)(null),Ci=(0,g.useRef)(null),[wi,Ti]=(0,g.useState)([!1,!1]),[Ei,Di]=(0,g.useState)([!1,!1]),[Oi,ki]=(0,g.useState)([!1,!1]),[Ai,ji]=(0,g.useState)([!1,!1]),Mi=(0,g.useRef)(null),Ni=(0,g.useRef)(null),Pi=(0,g.useRef)(null),Fi=(0,g.useRef)(null),[L,Ii]=(0,g.useState)(`Overview`),[Li,Ri]=(0,g.useState)(()=>Lt(e)),[zi,Bi]=(0,g.useState)(``),[Vi,Hi]=(0,g.useState)(`all`),[Ui,R]=(0,g.useState)(null),[Wi,Gi]=(0,g.useState)(`Japanese`),[z,Ki]=(0,g.useState)(()=>{try{let e=localStorage.getItem(`aniraku:settings`);return!!(e?JSON.parse(e):null)?.settings?.hideSpoiler}catch{return!1}}),[B,qi]=(0,g.useState)([0,99]),Ji=()=>{let e=!z;Ki(e);try{let t=localStorage.getItem(`aniraku:settings`),n=t?JSON.parse(t):{},r=n&&typeof n==`object`?n:{},i=r.settings&&typeof r.settings==`object`?{...r.settings}:{};localStorage.setItem(`aniraku:settings`,JSON.stringify({...r,settings:{...i,hideSpoiler:e},schemaVersion:typeof r.schemaVersion==`number`?r.schemaVersion:3}))}catch{}};(0,g.useEffect)(()=>{if(!e)return;let t=Dt(e);Ii(t),Ot(e,t),At(!1),A(!1),Ri(Lt(e)),Bi(``),Hi(`all`),R(null),Gi(`Japanese`)},[e]),(0,g.useEffect)(()=>{let t=!0;return(async()=>{if(e){ut(!0),ft(null),xt(!0),O(!1);try{st(!0);let n=await he(e);t&&(C(n),ut(!1)),me(e).then(e=>{t&&at(Array.isArray(e)?e:[])}).catch(()=>{}).finally(()=>{t&&st(!1)}),ge(e).then(e=>{t&&C(t=>t&&{...t,...e})}).catch(()=>{}),Jt(e).then(e=>{t&&e&&C(t=>t&&{...t,...e})}).catch(()=>{}).finally(()=>{t&&xt(!1)})}catch(e){console.error(`Failed to load anime info:`,e),t&&(ft(`Something went wrong`),p(`Failed to load anime info`,{description:`Please try again later.`,type:`error`}))}finally{t&&ut(!1)}}})(),()=>{t=!1}},[e]),(0,g.useEffect)(()=>{if(!e)return;let t=!1;return h({}),De().then(n=>{if(!t){if(n)Ge(e).then(e=>{!t&&e&&h(e)});else try{let n=JSON.parse(localStorage.getItem(`aniraku-episode-ratings-${e}`)||`{}`);t||h(n||{})}catch{t||h({})}}}).catch(()=>{}),()=>{t=!0}},[e]);let Yi=S?vt(S):``,Xi=S&&S.type||`TV`,Zi=(S?.genres||[]).join(`, `),Qi=S?`https://img.anili.st/media/${S.id}`:void 0,$i=e&&S?ve(e,S.title):void 0,ea=S?_t(S.description||``):void 0,ta=e=>e?.year&&e.month&&e.day?`${e.year}-${String(e.month).padStart(2,`0`)}-${String(e.day).padStart(2,`0`)}`:``;Ee({title:S?`${Yi} — Watch ${Xi} Online Free | Aniraku`:`Anime — Aniraku`,description:S?`Watch ${Yi} online for free on Aniraku. ${Xi}${S.totalEpisodes?` · ${S.totalEpisodes} episodes`:``}${Zi?` · ${Zi}`:``}. Stream in HD with subtitles and dub.`:void 0,ogDescription:ea,canonicalPath:$i,noindex:!!dt||!!S&&be(S)&&!Ne,image:Qi,ogType:Xi===`MOVIE`?`video.movie`:`video.tv_show`,jsonLd:S&&$i?[{"@context":`https://schema.org`,"@type":Xi===`MOVIE`?`Movie`:`TVSeries`,name:Yi,url:`${m}${$i}`,description:ea||`Watch ${Yi} online for free on Aniraku.`,image:Qi,genre:S.genres||[],...ta(S.startDate)?{startDate:ta(S.startDate)}:{},...ta(S.endDate)?{endDate:ta(S.endDate)}:{},...S.totalEpisodes&&Xi!==`MOVIE`?{numberOfEpisodes:S.totalEpisodes}:{},inLanguage:`Japanese`,provider:{"@type":`Organization`,name:`Aniraku`,url:m},isPartOf:{"@type":`WebSite`,name:`Aniraku`,url:m}},{"@context":`https://schema.org`,"@type":`BreadcrumbList`,itemListElement:[{"@type":`ListItem`,position:1,name:`Home`,item:`${m}/`},{"@type":`ListItem`,position:2,name:Yi,item:`${m}${$i}`}]}]:void 0});let na=(0,g.useMemo)(()=>{try{let t=e?localStorage.getItem(`watched-episodes-${e}`):null,n=t?JSON.parse(t):[];return Array.isArray(n)?new Set(n.map(e=>e?.id).filter(e=>typeof e==`string`)):new Set}catch{return new Set}},[e,w]);(0,g.useEffect)(()=>{let e=e=>e?[e.scrollLeft>0,e.scrollLeft+e.clientWidth<e.scrollWidth-1]:null,t=e=>e?[e.scrollTop>0,e.scrollTop+e.clientHeight<e.scrollHeight-1]:null,n=()=>{let n=t(Mi.current);n&&Ti(n);let r=t(Ni.current);r&&Di(r);let i=e(Pi.current);i&&ki(i);let a=e(Fi.current);a&&ji(a)};return n(),window.addEventListener(`resize`,n),()=>window.removeEventListener(`resize`,n)},[S]);let V=(0,g.useMemo)(()=>{if(!S)return null;let t=ct.find(t=>String(t.animeId)===String(e));if(!t)return null;let n=Math.max(1,Math.floor(Number(t.episode?.number)||1)),r=Number(S.totalEpisodes)||w.length||0,i=Math.max(0,Math.min(100,Math.round(Number(t.playback.percentage)||0))),a=i>=90;if(a&&!(r<=0||n<r))return null;let o=a?n+1:n;return{target:o,percent:i,completed:a,kicker:a?`Up next`:`Continue watching`,label:`Episode ${o}`,path:te(S,o)}},[S,e,w.length,ct]);if(lt)return(0,v.jsxs)(Yt,{children:[(0,v.jsx)(Ve,{}),(0,v.jsx)(Ue,{children:Array.from({length:8}).map((e,t)=>(0,v.jsx)(He,{},t))})]});if(dt||!S)return(0,v.jsx)(Yt,{children:(0,v.jsx)(pr,{children:dt??`Something went wrong`})});if(be(S)&&!Ne)return(0,v.jsx)(Yt,{children:(0,v.jsxs)(mi,{children:[(0,v.jsx)(`div`,{style:{fontSize:48,marginBottom:16},children:`18+`}),(0,v.jsx)(hi,{children:`Mature Content`}),(0,v.jsx)(gi,{children:`This title contains adult content. Enable NSFW content in your settings to view it.`}),(0,v.jsxs)(_i,{children:[(0,v.jsx)(vi,{to:`/profile/settings`,children:`Open Settings`}),(0,v.jsx)(yi,{to:`/`,children:`Go Back`})]})]})});let H=vt(S),ra=gt(S.description||``),U=Number(S.id||S.malId),ia=Number.isFinite(U)&&U>0,W=ia&&i(U),aa=ia?t.find(e=>e.id===U)?.status??null:null,G=S.color||`grey`,K=S.rating?Math.round(S.rating*10):0,oa=bt[S.status],sa=S.genres||[],q=S.tags||[],ca=Ye?q:q.slice(0,12),la=S.characters||[],J=S.source||``,ua=Tt(S),da=S.trailer?.id&&(!S.trailer.site||S.trailer.site===`youtube`)?S.trailer.id:``,fa=S.bannerImage??(S.cover&&S.cover!==S.image?S.cover:``),pa=!!fa,ma=te(S),ha=(S.relations||[]).filter(e=>[`PREQUEL`,`SEQUEL`].includes((e.relationType||``).toUpperCase())&&![`manga`,`novel`].includes((e.type||``).toLowerCase())).sort((e,t)=>(e.relationType===`PREQUEL`?0:1)-(t.relationType===`PREQUEL`?0:1)),ga=ha.length>0,_a=(S.relations||[]).filter(e=>(e.relationType||``).toLowerCase()!==`source`&&![`manga`,`novel`].includes((e.type||``).toLowerCase())),va=Oe((S.recommendations||[]).filter(e=>![`manga`,`novel`].includes((e.type||``).toLowerCase())),Ne),Y=(S.externalLinks||[]).find(e=>e?.site===`Official Site`&&e?.url),X=jt(S.startDate),Z=jt(S.endDate),ya=!!S.startDate?.year&&!!S.endDate?.year&&S.startDate.month===S.endDate.month&&S.startDate.day===S.endDate.day&&S.startDate.year===S.endDate.year,ba=Pt(S.updatedAt),xa=(S.studios||[]).join(`, `)||`Unknown`,Sa=Nt(S.title,kt()),Ca=e=>(0,v.jsxs)(Nn,{children:[!!K&&(0,v.jsxs)(j,{$score:!0,to:`/search?averageScoreMax=${encodeURIComponent(String(K))}&sort=POPULARITY_DESC&type=ANIME`,style:E(G),"aria-label":`Rated ${K} out of 100`,children:[(0,v.jsx)(r,{"aria-hidden":`true`}),K]}),!!S.startDate?.year&&(0,v.jsx)(j,{to:`/search?startDate_like=${encodeURIComponent(String(S.startDate.year))}%25&sort=POPULARITY_DESC&type=ANIME`,style:E(G),children:S.startDate.year}),S.type&&(0,v.jsx)(j,{to:`/search?format=${encodeURIComponent(S.type)}&sort=POPULARITY_DESC&type=ANIME`,style:E(G),children:S.type}),oa&&(0,v.jsx)(j,{to:`/search?status=${encodeURIComponent(oa)}&sort=POPULARITY_DESC&type=ANIME`,style:E(G),children:yt(S.status)}),e&&!!S.season&&(0,v.jsx)(j,{to:`/search?season=${encodeURIComponent(S.season)}&sort=POPULARITY_DESC&type=ANIME`,style:E(G),children:T(S.season)})]}),wa=new Set;la.forEach(e=>(e.voiceActors||[]).forEach(e=>{e.language&&wa.add(e.language)}));let Q=Array.from(wa),Ta=It(S,fa),Ea=Array.from(new Set([`all`,...Ta.map(e=>e.type)])),Da=Vi===`all`?Ta:Ta.filter(e=>e.type===Vi),Oa=Ui===null?null:Da[Ui]??null,$=Li??zt(w),ka=zi.trim().toLowerCase(),Aa=w.reduce((e,t,n)=>(n%100==0&&e.push({start:n,end:Math.min(n+99,w.length-1)}),e),[]),ja=e=>{let t=Aa.findIndex(e=>e.start===B[0]),n=Aa[t+e];n&&(qi([n.start,n.end]),document.getElementById(`episodes-list-container`)?.scrollTo({top:0,behavior:`smooth`}))},Ma=ka?w.filter(e=>String(e.number).includes(ka)||(e.title||``).toLowerCase().includes(ka)):w.slice(B[0],B[1]+1),Na=et&&!et.missing?et.dub:null,Pa=(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(`div`,{className:`infoFactRow`,children:[`Duration`,(0,v.jsx)(`span`,{children:S.duration?`${S.duration} min`:`Unknown`})]},`duration`),(0,v.jsxs)(`div`,{className:`infoFactRow`,children:[`Season`,(0,v.jsx)(`span`,{children:S.season&&S.releaseDate?(0,v.jsx)(f,{to:`/search?season=${encodeURIComponent(S.season)}&startDate_like=${S.releaseDate}%25`,children:`${T(S.season)} ${S.releaseDate}`}):S.season?T(S.season):S.releaseDate?String(S.releaseDate):`Unknown`})]},`season`),(0,v.jsxs)(`div`,{className:`infoFactRow`,children:[`Rating`,(0,v.jsx)(`span`,{children:K?`${K}/100`:`Unknown`})]},`rating`),(0,v.jsxs)(`div`,{className:`infoFactRow`,children:[`Source`,(0,v.jsx)(`span`,{children:J?(0,v.jsx)(f,{to:`/search?source=${encodeURIComponent(J)}`,children:T(J)}):`Unknown`})]},`source`),(0,v.jsxs)(`div`,{className:`infoFactRow`,children:[ya?`Release Date`:`Start Date`,(0,v.jsx)(`span`,{children:X?S.startDate?.year?(0,v.jsx)(f,{to:Mt(S.startDate.year),children:X}):X:`Unknown`})]},`start-date`),!ya&&(0,v.jsxs)(`div`,{className:`infoFactRow`,children:[`End Date`,(0,v.jsx)(`span`,{children:Z?S.endDate?.year?(0,v.jsx)(f,{to:Mt(S.endDate.year),children:Z}):Z:`Unknown`})]},`end-date`)]});return(0,v.jsxs)(Yt,{children:[(0,v.jsxs)(Xt,{children:[(0,v.jsx)(Zt,{src:pa?fa:Gt,alt:`Banner`,style:{filter:pa?`grayscale(0%)`:`grayscale(100%)`,opacity:pa?1:.2}}),(0,v.jsx)(Qt,{"aria-hidden":`true`}),(0,v.jsxs)($t,{ref:dn,className:`infoHeroInner`,children:[(0,v.jsxs)(en,{className:`infoHeroRow`,children:[(0,v.jsxs)(tn,{className:`infoPosterCol`,children:[(0,v.jsx)(nn,{className:`infoCoverCard`,children:(0,v.jsx)(rn,{src:S.image||Kt,alt:`Cover`})}),(S.id||S.malId)&&(0,v.jsxs)(Tn,{className:`infoStatsRow`,children:[S.id&&(0,v.jsx)(En,{href:`https://anilist.co/anime/${S.id}`,target:`_blank`,rel:`noopener noreferrer`,title:`AniList`,children:(0,v.jsx)(Ie,{size:`1.2rem`})}),S.malId&&(0,v.jsx)(En,{href:`https://myanimelist.net/anime/${S.malId}`,target:`_blank`,rel:`noopener noreferrer`,title:`MyAnimeList`,children:(0,v.jsx)(Fe,{size:`1.15rem`})})]})]}),(0,v.jsxs)(an,{className:`infoHeroInfo`,children:[(0,v.jsxs)(Mn,{children:[_&&!Qe?(0,v.jsx)(`h1`,{className:`infoTitleLogo`,children:(0,v.jsx)(`img`,{src:_,alt:H,loading:`eager`,fetchPriority:`high`,decoding:`async`,onError:()=>$e(!0)})}):(0,v.jsx)(jn,{children:H}),Ca(!0)]}),(0,v.jsxs)(Mn,{$mobile:!0,className:`infoTitleBlockMobile`,children:[_&&!Qe?(0,v.jsx)(`h1`,{className:`infoTitleLogo infoTitleLogo--mobile`,children:(0,v.jsx)(`img`,{src:_,alt:H,loading:`eager`,fetchPriority:`high`,decoding:`async`,onError:()=>$e(!0)})}):(0,v.jsx)(jn,{$mobile:!0,children:H}),Ca(!1)]}),sa.length>0&&(0,v.jsx)(on,{className:`infoGenreLine`,"aria-label":`Genres`,children:sa.map((e,t)=>(0,v.jsxs)(g.Fragment,{children:[t>0&&(0,v.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,v.jsx)(f,{to:`/search?genres=${ht(e)}`,children:e})]},e))}),(0,v.jsxs)(wn,{className:`infoActions`,children:[V?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(cn,{to:V.path,title:`${V.kicker} — Episode ${V.target}`,"aria-label":`${V.kicker}, ${H}, episode ${V.target}`,children:[(0,v.jsx)(pe,{}),(0,v.jsxs)(`span`,{className:`continueText`,children:[(0,v.jsx)(`span`,{className:`continueKicker`,children:V.kicker}),(0,v.jsx)(`span`,{className:`continueLabel`,children:V.label})]}),V.percent>0&&V.percent<100?(0,v.jsx)(`span`,{className:`continueProgress`,"aria-hidden":`true`,children:(0,v.jsx)(`span`,{style:{width:`${V.percent}%`}})}):null]}),(0,v.jsxs)(ln,{to:ma,title:`Watch ${H} from the start`,children:[(0,v.jsx)(we,{"aria-hidden":`true`}),`Start over`]})]}):(0,v.jsxs)(sn,{to:ma,title:`Watch ${H} Now`,children:[(0,v.jsx)(pe,{}),(0,v.jsx)(bn,{children:`WATCH NOW`}),(0,v.jsx)(xn,{children:`WATCH`})]}),ia&&(0,v.jsxs)(un,{ref:tt,children:[(0,v.jsxs)(fn,{type:`button`,$active:W,"aria-pressed":W,"aria-haspopup":W?`menu`:void 0,"aria-expanded":W?y:void 0,"aria-label":W?`Change list status for ${H}`:`Add ${H} to list`,title:W?`Change list status`:`Add to List`,onClick:()=>{it()&&(W?b(e=>!e):l({id:U,title:H,image:S.image||``}))},children:[W?(0,v.jsx)(o,{"aria-hidden":`true`}):(0,v.jsx)(ie,{"aria-hidden":`true`}),(0,v.jsx)(Sn,{children:W?`IN LIBRARY`:`ADD TO LIST`}),(0,v.jsx)(Cn,{children:W?`LISTED`:`ADD`})]}),(0,v.jsx)(pn,{type:`button`,"aria-label":W?`Open list status menu`:`Add ${H} with a status`,"aria-haspopup":`menu`,"aria-expanded":y,onClick:()=>{it()&&b(e=>!e)},children:(0,v.jsx)(c,{"aria-hidden":`true`})}),y&&(0,v.jsxs)(mn,{ref:rt,$up:nt,role:`menu`,"aria-label":`List status`,children:[je.map(e=>(0,v.jsxs)(gn,{type:`button`,role:`menuitemradio`,"aria-checked":aa===e,$current:aa===e,onClick:()=>{ae({id:U,title:H,image:S.image||``},e,S.totalEpisodes||null),b(!1)},children:[(0,v.jsx)(ke,{"aria-hidden":`true`}),`Set as `,ue[e]]},e)),(0,v.jsx)(vn,{}),(0,v.jsxs)(_n,{role:`menuitem`,to:`/profile?tab=bookmarks`,onClick:()=>b(!1),children:[(0,v.jsx)(Ce,{"aria-hidden":`true`}),`Open List Editor`]}),W&&(0,v.jsxs)(gn,{type:`button`,role:`menuitem`,$danger:!0,onClick:()=>{l({id:U,title:H,image:S.image||``}),b(!1)},children:[(0,v.jsx)(ie,{"aria-hidden":`true`}),`Remove from Library`]})]})]}),(0,v.jsx)(En,{as:`button`,type:`button`,"aria-label":u(e??``)?`Remove from favorites`:`Add to favorites`,title:u(e??``)?`Remove from favorites`:`Add to favorites`,onClick:()=>{e&&d(e,`anime`).then(e=>{p(e?`Added to favorites`:`Removed from favorites`)}).catch(()=>{p(`Sign in to save favorites`)})},style:u(e??``)?{color:`#F43F5E`,borderColor:`rgba(244, 63, 94, 0.45)`}:void 0,children:(0,v.jsx)(Me,{size:16,"aria-hidden":`true`})}),(0,v.jsx)(En,{as:`button`,type:`button`,"aria-label":`Share anime`,title:`Share`,onClick:()=>{let e=window.location.href;navigator.share?navigator.share({title:H,url:e}).catch(()=>{}):navigator.clipboard?.writeText&&navigator.clipboard.writeText(e).then(()=>p(`Link copied to clipboard`)).catch(()=>{})},children:(0,v.jsx)(a,{size:16,"aria-hidden":`true`})})]})]})]}),ra&&(0,v.jsx)(vr,{children:(0,v.jsx)(yr,{$expanded:D,role:`button`,tabIndex:0,"aria-expanded":D,"aria-label":D?`Collapse overview`:`Expand overview`,onClick:()=>O(e=>!e),onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),O(e=>!e))},children:ra})}),(0,v.jsxs)(br,{children:[(0,v.jsxs)(xr,{className:`infoHeroDetailsToggle`,type:`button`,"aria-expanded":qt,"aria-label":qt?`Hide details`:`Show details`,onClick:()=>A(e=>!e),children:[`Details`,(0,v.jsx)(c,{})]}),qt&&(0,v.jsxs)(Sr,{children:[(0,v.jsxs)(N,{children:[(0,v.jsx)(`span`,{children:`Format:`}),S.type?(0,v.jsx)(f,{to:`/search?format=${encodeURIComponent(S.type)}&type=ANIME`,children:T(S.type)}):`Unknown`]}),(0,v.jsxs)(N,{children:[(0,v.jsx)(`span`,{children:`Status:`}),yt(S.status)]}),(0,v.jsxs)(N,{children:[(0,v.jsx)(`span`,{children:`Episodes:`}),S.totalEpisodes||w.length||`Unknown`]}),(0,v.jsxs)(N,{children:[(0,v.jsx)(`span`,{children:`Rating:`}),K?`${K}/100`:`Unknown`]}),(0,v.jsxs)(N,{children:[(0,v.jsx)(`span`,{children:`Duration:`}),S.duration?`${S.duration} min`:`Unknown`]}),(0,v.jsxs)(N,{children:[(0,v.jsx)(`span`,{children:`Season:`}),S.season&&S.releaseDate?(0,v.jsx)(f,{to:`/search?season=${encodeURIComponent(S.season)}&startDate_like=${S.releaseDate}%25`,children:`${T(S.season)} ${S.releaseDate}`}):S.season?T(S.season):S.releaseDate?String(S.releaseDate):`Unknown`]}),(0,v.jsxs)(N,{children:[(0,v.jsx)(`span`,{children:ya?`Release Date:`:`Start Date:`}),X?S.startDate?.year?(0,v.jsx)(f,{to:Mt(S.startDate.year),children:X}):X:`Unknown`]}),!ya&&(0,v.jsxs)(N,{children:[(0,v.jsx)(`span`,{children:`End Date:`}),Z?S.endDate?.year?(0,v.jsx)(f,{to:Mt(S.endDate.year),children:Z}):Z:`Unknown`]}),(0,v.jsxs)(N,{children:[(0,v.jsx)(`span`,{children:`Country:`}),S.countryOfOrigin?(0,v.jsx)(f,{to:`/search?countryOfOrigin=${encodeURIComponent(S.countryOfOrigin)}`,children:St(S.countryOfOrigin)}):`Unknown`]}),(0,v.jsxs)(N,{children:[(0,v.jsx)(`span`,{children:`Adult:`}),S.isAdult?`Yes`:`No`]}),(0,v.jsxs)(N,{children:[(0,v.jsx)(`span`,{children:`Studios:`}),xa]}),Sa.map(e=>(0,v.jsxs)(N,{children:[(0,v.jsxs)(`span`,{children:[e.label,`:`]}),e.value]},`hero-variant-${e.label}`)),ba&&(0,v.jsxs)(N,{children:[(0,v.jsx)(`span`,{children:`Last Update:`}),ba]}),Y&&(0,v.jsxs)(N,{children:[(0,v.jsx)(`span`,{children:`Official Site:`}),(0,v.jsx)(`a`,{href:Y.url,target:`_blank`,rel:`noopener noreferrer`,children:Y.url.replace(/^https?:\/\//,``).replace(/\/$/,``)})]}),(0,v.jsxs)(N,{children:[(0,v.jsx)(`span`,{children:`Source:`}),J?(0,v.jsx)(f,{to:`/search?source=${encodeURIComponent(J)}`,children:T(J)}):`Unknown`]})]})]})]})]}),(0,v.jsxs)(Dn,{ref:xi,children:[(0,v.jsx)(On,{children:(0,v.jsx)(kn,{className:`infoFactRail`,children:(0,v.jsx)(`div`,{className:`infoFactStrip`,children:(0,v.jsxs)(`div`,{className:`infoFactPanel`,children:[!!Y&&(0,v.jsxs)(`div`,{className:`infoFactRow`,children:[`Official Site`,(0,v.jsx)(`span`,{children:(0,v.jsx)(`strong`,{children:(0,v.jsx)(`a`,{href:Y.url,target:`_blank`,rel:`noopener noreferrer`,children:Y.url.replace(/^https?:\/\//,``).replace(/\/$/,``)})})})]},`official-site`),(0,v.jsxs)(`div`,{className:`infoFactRow`,children:[`Format`,(0,v.jsx)(`span`,{children:S.type?(0,v.jsx)(f,{to:`/search?format=${encodeURIComponent(S.type)}&type=ANIME`,children:T(S.type)}):`Unknown`})]},`format`),(0,v.jsxs)(`div`,{className:`infoFactRow`,children:[`Status`,(0,v.jsx)(`span`,{children:yt(S.status)})]},`status`),(0,v.jsxs)(`div`,{className:`infoFactRow`,children:[`Episodes`,(0,v.jsx)(`span`,{children:S.totalEpisodes||w.length||`Unknown`})]},`episodes`),ga&&Pa,(0,v.jsxs)(Mr,{$expanded:k,children:[!ga&&Pa,(0,v.jsxs)(`div`,{className:`infoFactRow`,children:[`Country`,(0,v.jsx)(`span`,{children:S.countryOfOrigin?(0,v.jsx)(f,{to:`/search?countryOfOrigin=${encodeURIComponent(S.countryOfOrigin)}&sort=POPULARITY_DESC&type=ANIME`,children:(0,v.jsx)(`b`,{children:S.countryOfOrigin})}):`Unknown`})]},`country`),(0,v.jsxs)(`div`,{className:`infoFactRow`,children:[`Adult`,(0,v.jsx)(`span`,{children:S.isAdult?`Yes`:`No`})]},`adult`),Sa.map(e=>(0,v.jsxs)(`div`,{className:`infoFactRow`,children:[e.label,(0,v.jsx)(`span`,{children:e.value})]},`variant-${e.label}`)),ba&&(0,v.jsxs)(`div`,{className:`infoFactRow`,children:[`Last Update`,(0,v.jsx)(`span`,{children:ba})]},`updated`),(0,v.jsxs)(`div`,{className:`infoFactRow`,children:[`Studios`,(0,v.jsx)(`span`,{children:xa})]},`studios`)]}),(0,v.jsxs)(Nr,{className:`infoDetailsToggle`,type:`button`,"aria-expanded":k,"aria-label":k?`Show less`:`Show more`,onClick:()=>At(e=>!e),children:[(0,v.jsx)(`span`,{children:k?`Show less`:`Show more`}),(0,v.jsx)(c,{})]})]})})})}),(0,v.jsxs)(An,{ref:hn,className:`infoMainColumn`,children:[(0,v.jsx)(mr,{className:`infoTabBar`,role:`tablist`,"aria-label":`Anime info sections`,children:Et.map(t=>(0,v.jsx)(hr,{id:`info-tab-${t}`,type:`button`,role:`tab`,$active:L===t,"aria-selected":L===t,"aria-controls":`info-panel-${t}`,onClick:()=>{Ii(t),e&&Ot(e,t)},children:t},t))}),(0,v.jsxs)(gr,{id:`info-panel-${L}`,role:`tabpanel`,"aria-labelledby":`info-tab-${L}`,children:[L===`Overview`&&(0,v.jsxs)(_r,{children:[ra&&(0,v.jsxs)(In,{children:[(0,v.jsx)(P,{children:(0,v.jsxs)(F,{children:[(0,v.jsx)(Pe,{}),`Overview`]})}),(0,v.jsx)(Ln,{$expanded:D,$desktopOnly:!0,role:`button`,tabIndex:0,"aria-expanded":D,"aria-label":D?`Collapse overview`:`Expand overview`,style:D?{maxHeight:`none`}:void 0,onClick:()=>O(e=>!e),onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),O(e=>!e))},children:ra})]}),(da||ua)&&(0,v.jsxs)(In,{children:[(0,v.jsx)(P,{children:(0,v.jsxs)(F,{children:[(0,v.jsx)(pe,{}),`Trailer`]})}),(0,v.jsx)(Fn,{ref:Si,children:da?(0,v.jsx)(Rn,{ref:Ci,src:`https://www.youtube-nocookie.com/embed/${da}`,title:`${H} trailer`,referrerPolicy:`strict-origin-when-cross-origin`,allowFullScreen:!0}):ua?(0,v.jsx)(yn,{href:ua,target:`_blank`,rel:`noopener noreferrer`,children:`Search Trailer`}):null})]}),ha.length>0&&(0,v.jsxs)(Cr,{children:[(0,v.jsx)(wr,{children:`Seasons`}),(0,v.jsx)(Tr,{children:ha.map(e=>{let t=(e.relationType||``).toUpperCase()===`SEQUEL`?`SEQUEL`:`PREQUEL`,n=wt(e),r=n.totalEpisodes>0?`${n.type} · ${n.totalEpisodes} EP`:n.type;return(0,v.jsxs)(Er,{to:fe(e),title:Ct(e.title),"aria-label":`${t===`SEQUEL`?`Sequel`:`Prequel`}: ${Ct(e.title)}`,children:[(0,v.jsx)(Dr,{src:n.image||Kt,alt:Ct(e.title),loading:`lazy`}),(0,v.jsxs)(Or,{children:[(0,v.jsx)(kr,{$kind:t,children:t}),(0,v.jsx)(Ar,{children:Ct(e.title)}),r&&(0,v.jsx)(jr,{children:r})]})]},`${e.relationType}-${e.id}`)})})]})]}),L===`Characters`&&(la.length>0?(0,v.jsx)(M,{children:(0,v.jsxs)(Pr,{children:[(0,v.jsxs)(P,{children:[(0,v.jsxs)(F,{children:[(0,v.jsx)(ye,{}),`Characters & Voice Actors`]}),Q.length>0&&(0,v.jsx)(Ke,{value:Q.includes(Wi)?Wi:Q[0],ariaLabel:`Voice actor language`,onChange:e=>Gi(e),options:Q.map(e=>({value:e,label:e}))})]}),(0,v.jsxs)(Rr,{children:[(0,v.jsx)(zr,{$visible:wi[0]}),(0,v.jsx)(Xr,{ref:Mi,onScroll:e=>{let t=e.currentTarget;Ti([t.scrollTop>0,t.scrollTop+t.clientHeight<t.scrollHeight-1])},children:la.map(e=>{let t=(e.voiceActors||[]).find(e=>e.language===(Q.includes(Wi)?Wi:Q[0])),n=re(e.name),r=`https://anilist.co/character/${e.id}`,i=t?`https://anilist.co/staff/${t.id}`:``;return(0,v.jsx)(Zr,{children:(0,v.jsxs)(Qr,{children:[(0,v.jsx)($r,{src:e.image||Kt,alt:n}),(0,v.jsxs)(ei,{children:[(0,v.jsx)(`b`,{children:(0,v.jsx)(`a`,{href:r,target:`_blank`,rel:`noopener noreferrer`,children:n})}),e.role&&(0,v.jsx)(ti,{children:e.role})]}),t&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(ei,{$right:!0,children:[(0,v.jsx)(`a`,{href:i,target:`_blank`,rel:`noopener noreferrer`,children:re(t.name)||`Unknown Voice Actor`}),(0,v.jsx)(ti,{children:t.language})]}),(0,v.jsx)(ni,{href:i,target:`_blank`,rel:`noopener noreferrer`,"aria-label":re(t.name),children:(0,v.jsx)($r,{src:t.image||Kt,alt:re(t.name)||`Voice Actor Image`})})]})]})},e.id)})}),(0,v.jsx)(zr,{$bottom:!0,$visible:wi[1]})]})]})}):pt?(0,v.jsx)(M,{children:(0,v.jsx)(Br,{role:`status`,"aria-live":`polite`,children:(0,v.jsx)(`p`,{children:`Loading characters…`})})}):(0,v.jsx)(M,{children:(0,v.jsx)(Br,{children:(0,v.jsx)(`p`,{children:`Characters not found`})})})),L===`Artwork`&&(Ta.length>0?(0,v.jsx)(M,{children:(0,v.jsxs)(Pr,{children:[(0,v.jsxs)(P,{children:[(0,v.jsxs)(F,{children:[(0,v.jsx)(ce,{}),`Artwork & Posters`]}),Ea.length>0&&(0,v.jsx)(Ke,{value:Vi,ariaLabel:`Artwork category`,onChange:e=>{Hi(e),R(null)},options:Ea.map(e=>({value:e,label:Ft[e]??e}))})]}),(0,v.jsxs)(Rr,{children:[(0,v.jsx)(zr,{$visible:Ei[0]}),(0,v.jsx)(ri,{ref:Ni,onScroll:e=>{let t=e.currentTarget;Di([t.scrollTop>0,t.scrollTop+t.clientHeight<t.scrollHeight-1])},children:Da.map((e,t)=>(0,v.jsx)(ii,{src:e.img,alt:`Art ${t+1}`,onClick:()=>R(t)},`${e.type}-${t}`))}),(0,v.jsx)(zr,{$bottom:!0,$visible:Ei[1]})]})]})}):(0,v.jsx)(M,{children:(0,v.jsx)(Br,{children:(0,v.jsx)(`p`,{children:`Artwork not found`})})})),L===`Episodes`&&(ot&&w.length===0?(0,v.jsx)(M,{children:(0,v.jsx)(Br,{children:(0,v.jsx)(`p`,{children:`Loading episodes…`})})}):w.length>0?(0,v.jsx)(M,{children:(0,v.jsxs)(Bn,{children:[(0,v.jsxs)(Vn,{children:[(0,v.jsxs)(`h2`,{children:[(0,v.jsx)(pe,{"aria-hidden":`true`}),`Episodes`]}),(0,v.jsxs)(`span`,{children:[w.length,` `,w.length===1?`episode`:`episodes`]})]}),(0,v.jsxs)(ui,{children:[Aa.length>1?(0,v.jsxs)(cr,{role:`group`,"aria-label":`Episode range`,children:[(0,v.jsx)(lr,{type:`button`,"aria-label":`Previous episodes`,disabled:B[0]===0,onClick:()=>ja(-1),children:(0,v.jsx)(s,{"aria-hidden":`true`})}),(0,v.jsxs)(ur,{"aria-live":`polite`,children:[(0,v.jsxs)(`span`,{children:[B[0]+1,`–`,B[1]+1]}),(0,v.jsxs)(dr,{children:[`/ `,w.length]})]}),(0,v.jsx)(lr,{type:`button`,"aria-label":`Next episodes`,disabled:B[1]>=w.length-1,onClick:()=>ja(1),children:(0,v.jsx)(oe,{"aria-hidden":`true`})})]}):(0,v.jsx)(fr,{children:`${B[0]+1}–${B[1]+1}`}),(0,v.jsxs)(di,{children:[(0,v.jsx)(Yr,{children:(0,v.jsx)(Te,{})}),(0,v.jsx)(fi,{type:`text`,placeholder:`Filter episodes...`,"aria-label":`Filter episodes`,value:zi,onChange:e=>Bi(e.target.value)})]}),(0,v.jsx)(pi,{type:`button`,title:`Toggle Spoilers`,onClick:Ji,children:z?(0,v.jsx)(ee,{}):(0,v.jsx)(se,{})}),(0,v.jsxs)(pi,{type:`button`,onClick:()=>{let t=Rt($);Ri(t);try{e&&localStorage.setItem(`listLayout-[${e}]`,t)}catch{}},children:[$===`list`&&(0,v.jsx)(Ht,{}),$===`grid`&&(0,v.jsx)(Ce,{}),$===`imageList`&&(0,v.jsx)(ce,{})]})]}),(0,v.jsx)(Hn,{$mode:$,id:`episodes-list-container`,children:Ma.map(e=>{let t=$===`list`||$===`imageList`,n=!!e.filler,i=Number(Le[e.number])||0;return(0,v.jsx)(Un,{$row:t,"data-episode-id":e.id,title:`EP ${e.number}: ${e.title}`,"aria-label":`EP ${e.number}: ${e.title}`,"aria-describedby":`episode-description-${e.id}`,tabIndex:0,style:Vt(!1,na.has(e.id),n,t,$),to:te(S,e.number),children:(0,v.jsx)(Wn,{children:$===`imageList`?(0,v.jsxs)(Gn,{children:[(0,v.jsx)(Qn,{children:e.image?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)($n,{$spoiler:z,src:e.image,alt:z?`EP ${e.number}`:`EP ${e.number} titled '${e.title}'`}),(0,v.jsx)(tr,{$visible:z,children:`HIDDEN SPOILER`}),(0,v.jsxs)(nr,{children:[`EP `,e.number]})]}):(0,v.jsx)(er,{children:e.number})}),(0,v.jsxs)(ir,{children:[(0,v.jsx)(Kn,{children:(0,v.jsx)(rr,{$strong:!0,children:e.title})}),(0,v.jsx)(ar,{id:`episode-description-${e.id}`,children:e.description}),(0,v.jsxs)(or,{children:[(0,v.jsxs)(qn,{children:[(0,v.jsx)(Ut,{size:`0.9rem`}),Na!==null&&e.number<=Na&&(0,v.jsx)(Jn,{role:`img`,title:`Dub audio available`,"aria-label":`Dub audio available`,children:(0,v.jsx)(de,{size:`0.75rem`,"aria-hidden":`true`})}),n&&(0,v.jsx)(Wt,{size:`0.9rem`}),i>0&&(0,v.jsxs)(bi,{title:`You rated this episode ${i}/10`,children:[(0,v.jsx)(r,{size:8}),` `,i,`/10`]})]}),e.airDate&&(0,v.jsx)(sr,{children:Bt(e.airDate)})]})]})]}):$===`grid`?(0,v.jsxs)(Yn,{children:[(0,v.jsx)(rr,{children:e.number}),i>0&&(0,v.jsxs)(bi,{title:`You rated this episode ${i}/10`,children:[(0,v.jsx)(r,{size:8}),` `,i,`/10`]})]}):(0,v.jsxs)(Xn,{children:[(0,v.jsxs)(Zn,{children:[(0,v.jsx)(`div`,{children:(0,v.jsxs)(rr,{$strong:!0,children:[e.number,`.`]})}),(0,v.jsx)(rr,{children:e.title||`EP ${e.number}`})]}),(0,v.jsxs)(qn,{children:[(0,v.jsx)(Ut,{size:`0.9rem`}),Na!==null&&e.number<=Na&&(0,v.jsx)(Jn,{role:`img`,title:`Dub audio available`,"aria-label":`Dub audio available`,children:(0,v.jsx)(de,{size:`0.75rem`,"aria-hidden":`true`})}),n&&(0,v.jsx)(Wt,{size:`0.9rem`}),i>0&&(0,v.jsxs)(bi,{title:`You rated this episode ${i}/10`,children:[(0,v.jsx)(r,{size:8}),` `,i,`/10`]})]})]})})},e.id)})})]})}):(0,v.jsx)(M,{children:(0,v.jsx)(zn,{children:(0,v.jsx)(`p`,{children:`Episodes not found`})})}))]},L)]})]}),q.length>0&&(0,v.jsxs)(Fr,{"aria-labelledby":`info-tags-heading`,children:[(0,v.jsx)(P,{children:(0,v.jsxs)(F,{id:`info-tags-heading`,children:[`Tags `,(0,v.jsx)(`span`,{className:`tagCount`,children:q.length})]})}),(0,v.jsxs)(Ir,{children:[(0,v.jsx)(Nn,{children:ca.map(e=>(0,v.jsx)(Pn,{to:`/search?tags=${ht(e.name)}`,style:E(G),children:e.name},e.id))}),q.length>12&&(0,v.jsx)(Lr,{type:`button`,onClick:()=>Xe(e=>!e),children:Ye?`Show fewer`:`Show ${q.length-12} more`})]})]}),(_a.length>0||va.length>0)&&(0,v.jsxs)(Vr,{children:[_a.length>0&&(0,v.jsxs)(Hr,{children:[(0,v.jsx)(Ur,{children:`Related`}),(0,v.jsxs)(Wr,{children:[(0,v.jsx)(Gr,{ref:Pi,onScroll:e=>{let t=e.currentTarget;ki([t.scrollLeft>0,t.scrollLeft+t.clientWidth<t.scrollWidth-1])},children:_a.map(e=>(0,v.jsx)(Kr,{children:(0,v.jsx)(We,{anime:wt(e),posterOnly:!0,showSummary:!0})},`${e.relationType}-${e.id}`))}),(0,v.jsx)(qr,{$side:`left`,$visible:Oi[0]}),(0,v.jsx)(qr,{$side:`right`,$visible:Oi[1]}),(0,v.jsx)(I,{$side:`left`,type:`button`,"aria-label":`Scroll related backwards`,"data-visible":Oi[0]?`true`:`false`,onClick:()=>Pi.current?.scrollBy({left:window.innerWidth<600?-350:-800,behavior:`smooth`}),children:(0,v.jsx)(Jr,{$left:!0,children:(0,v.jsx)(s,{})})}),(0,v.jsx)(I,{$side:`right`,type:`button`,"aria-label":`Scroll related forwards`,"data-visible":Oi[1]?`true`:`false`,onClick:()=>Pi.current?.scrollBy({left:window.innerWidth<600?350:800,behavior:`smooth`}),children:(0,v.jsx)(Jr,{children:(0,v.jsx)(oe,{})})})]})]}),va.length>0&&(0,v.jsxs)(Hr,{children:[(0,v.jsx)(Ur,{children:`Recommendations`}),(0,v.jsxs)(Wr,{children:[(0,v.jsx)(Gr,{ref:Fi,onScroll:e=>{let t=e.currentTarget;ji([t.scrollLeft>0,t.scrollLeft+t.clientWidth<t.scrollWidth-1])},children:va.map(e=>(0,v.jsx)(Kr,{children:(0,v.jsx)(We,{anime:wt(e),posterOnly:!0,showSummary:!0})},e.id))}),(0,v.jsx)(qr,{$side:`left`,$visible:Ai[0]}),(0,v.jsx)(qr,{$side:`right`,$visible:Ai[1]}),(0,v.jsx)(I,{$side:`left`,type:`button`,"aria-label":`Scroll recommendations backwards`,"data-visible":Ai[0]?`true`:`false`,onClick:()=>Fi.current?.scrollBy({left:window.innerWidth<600?-350:-800,behavior:`smooth`}),children:(0,v.jsx)(Jr,{$left:!0,children:(0,v.jsx)(s,{})})}),(0,v.jsx)(I,{$side:`right`,type:`button`,"aria-label":`Scroll recommendations forwards`,"data-visible":Ai[1]?`true`:`false`,onClick:()=>Fi.current?.scrollBy({left:window.innerWidth<600?350:800,behavior:`smooth`}),children:(0,v.jsx)(Jr,{children:(0,v.jsx)(oe,{})})})]})]})]}),Oa&&(0,v.jsxs)(ai,{role:`dialog`,"aria-modal":`true`,"aria-label":`Artwork preview`,onClick:()=>R(null),children:[(0,v.jsx)(oi,{onClick:e=>e.stopPropagation(),children:(0,v.jsx)(si,{src:Oa.img,alt:`Selected Artwork`})}),(0,v.jsxs)(ci,{children:[(0,v.jsx)(li,{type:`button`,"aria-label":`Previous artwork`,onClick:e=>{e.stopPropagation(),R((Ui-1+Da.length)%Da.length)},children:(0,v.jsx)(s,{})}),(0,v.jsx)(li,{type:`button`,"aria-label":`Next artwork`,onClick:e=>{e.stopPropagation(),R(((Ui??0)+1)%Da.length)},children:(0,v.jsx)(oe,{})})]})]}),(0,v.jsx)(mt,{media:S,loading:lt})]})};export{xi as default};