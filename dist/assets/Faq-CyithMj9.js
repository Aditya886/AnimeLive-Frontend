import{P as e,Sr as t,i as n,n as r,r as i}from"./index-GOoQLbOh.js";import{t as a}from"./vendor-D0RUMPTR.js";var o=a(),s=`https://github.com/Aniraku/Aniraku`,c=`https://github.com/Aniraku/Aniraku/issues`,l=[{id:`what-is-aniraku`,question:`What is Aniraku?`,answer:`Aniraku is a free, open-source anime streaming website where you can watch subtitled and dubbed (sub and dub) anime online in HD. It uses AniList for titles, cover art, scores and airing schedules, and its client source code is public on GitHub under the GNU AGPL-3.0 license.`},{id:`is-aniraku-free`,question:`Is Aniraku free to use?`,answer:`Yes. Aniraku is completely free — there is no subscription and no payment required to browse the catalog or watch episodes. An optional free account only exists for syncing watch history, bookmarks, ratings and comments across devices.`},{id:`do-i-need-an-account`,question:`Do I need an account to watch anime on Aniraku?`,answer:`No. You can search the catalog, open any title and play episodes as a guest. An account is only needed for account-backed features such as cloud sync, ratings, comments and your profile.`},{id:`sub-and-dub`,question:`Does Aniraku have English subtitles and English dubs?`,answer:`Yes. Aniraku lists both subtitled and English-dubbed versions whenever a source provides them, and Settings lets you choose your preferred title and character language. Availability still differs between titles and between episodes of the same title.`},{id:`new-episodes`,question:`How often are new episodes added?`,answer:`Catalog and metadata refresh continuously from AniList, so newly released episodes normally appear shortly after they air. The homepage rails and the schedule page are the fastest way to see the latest additions.`},{id:`is-aniraku-safe`,question:`Is Aniraku safe?`,answer:`Aniraku does not ask for payment details or identity documents, browsing works without signing in, and the site runs no advertising. It stays free because the community supports it voluntarily — Patreon or USDT on BSC (BEP20) — which covers hosting, releases, and open-source development. Report anything that looks suspicious through the issue tracker or the contact address on the DMCA page.`},{id:`where-does-data-come-from`,question:`Where does Aniraku get its anime data?`,answer:`Titles, images, descriptions, scores, genres and airing information are requested from AniList, with TMDB-backed enrichment for some episode details. Playback resolution may use public third-party sources whose availability Aniraku does not control.`},{id:`does-aniraku-host-video`,question:`Does Aniraku host the video files itself?`,answer:`No. Aniraku is an open-source discovery and playback client: it does not intentionally host or maintain a permanent library of episode files on its own servers, which is why the DMCA page explains exactly what the project can and cannot remove.`},{id:`is-aniraku-open-source`,question:`Is Aniraku open source? Can I self-host it?`,answer:`Yes. The client source code is published on GitHub under the GNU Affero General Public License v3.0, so anyone can read it, report problems, or fork and run their own copy under the license terms.`},{id:`devices`,question:`Can I watch Aniraku on my phone, tablet or TV?`,answer:`Yes. Aniraku runs in any modern browser on phones, tablets, desktops and most TV browsers, and it can be installed as a Progressive Web App without going through an app store.`},{id:`report-a-problem`,question:`How do I report a broken video or a copyright issue?`,answer:`Broken videos, wrong subtitles and bad sources can be reported via the DMCA & copyright page (contact@animlive.cc) with the exact URL, title and episode reference.`},{id:`does-aniraku-track-me`,question:`Does Aniraku track my watch history?`,answer:`Aniraku does not share or sell your personal information with anyone for marketing, advertising, or data-broker purposes. Guest watch history and bookmarks are stored in your own browser’s local storage, the site runs no advertising, and metadata requests go directly from your browser to AniList.`}],u=e.main`
  width: min(100%, 62rem);
  margin: 0 auto;
  padding: clamp(1rem, 3vw, 2.5rem) 0 4rem;
  color: var(--global-text);
`,d=e.header`
  padding: clamp(1.4rem, 3vw, 2.4rem);
  border: 1px solid var(--line-soft);
  border-radius: 1.1rem;
  background: var(--surface-1);

  h1 {
    margin: 0 0 0.7rem;
    font-size: clamp(2rem, 4.5vw, 3.4rem);
    letter-spacing: -0.055em;
    line-height: 1;
  }
  p {
    max-width: 68ch;
    margin: 0;
    color: var(--global-text-muted-strong);
    font-size: 14px;
    line-height: 1.7;

    /* Bare anchors otherwise fall back to browser-blue, off every theme. */
    a {
      color: var(--primary-accent);
      font-weight: 600;
      text-decoration: none;
      &:hover {
        text-decoration: underline;
      }
    }
  }

  @media (max-width: 480px) {
    padding: 18px 16px;
  }
`,f=e.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 8px;
  margin-top: 16px;

  a {
    padding: 5px 10px;
    border: 1px solid var(--global-border-color);
    border-radius: 9999px;
    background: var(--global-primary-bg);
    color: var(--global-text-muted-strong);
    font-size: 11.5px;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      border-color: var(--primary-accent);
      color: var(--global-text);
    }
  }
`,p=e.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 18px;
`,m=e.section`
  padding: clamp(1rem, 2.5vw, 1.6rem);
  border: 1px solid var(--line-soft);
  border-radius: 0.9rem;
  background: var(--surface-1);

  h2 {
    margin: 0 0 0.45rem;
    color: var(--global-text);
    font-size: clamp(1rem, 2vw, 1.18rem);
    letter-spacing: -0.02em;
    line-height: 1.35;
    scroll-margin-top: 6rem;
  }
  p {
    margin: 0;
    color: var(--global-text-muted-strong);
    font-size: 14px;
    line-height: 1.75;

    a {
      color: var(--primary-accent);
    }
  }
`,h=e.footer`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
  padding: clamp(1rem, 2.5vw, 1.6rem);
  border: 1px solid var(--line-soft);
  border-radius: 0.9rem;
  background: var(--surface-2);

  p {
    width: 100%;
    margin: 0 0 4px;
    color: var(--global-text-muted-strong);
    font-size: 13.5px;
    line-height: 1.7;
  }
  a {
    display: inline-flex;
    min-height: 38px;
    align-items: center;
    padding: 0 12px;
    border: 1px solid var(--global-border-color);
    border-radius: 8px;
    color: var(--global-text-muted-strong);
    font-size: 12px;
    font-weight: 700;
    text-decoration: none;

    &:hover {
      border-color: var(--primary-accent);
      color: var(--global-text);
    }
  }
`,g=()=>(i({title:`Frequently Asked Questions — Aniraku`,description:`Answers to common questions about Aniraku: what it is, whether it is free and safe, English sub and dub support, where the data comes from, devices, privacy and how to report a broken video.`,canonicalPath:`/faq`,jsonLd:[r(`Frequently Asked Questions`,`/faq`),{"@context":`https://schema.org`,"@type":`FAQPage`,mainEntity:l.map(e=>({"@type":`Question`,name:e.question,acceptedAnswer:{"@type":`Answer`,text:e.answer}}))}]}),(0,o.jsxs)(u,{children:[(0,o.jsxs)(d,{children:[(0,o.jsx)(`h1`,{children:`Frequently Asked Questions`}),(0,o.jsxs)(`p`,{children:[`Quick answers about Aniraku — what the site is, how it stays free, which languages it streams, where the data comes from and how to report a problem. Everything below applies to the whole site; the`,(0,o.jsx)(t,{to:`/about`,children:` About page`}),` has the longer version.`]}),(0,o.jsx)(f,{"aria-label":`FAQ contents`,children:l.map(e=>(0,o.jsx)(`a`,{href:`#${e.id}`,children:e.question},e.id))})]}),(0,o.jsx)(p,{children:l.map(e=>(0,o.jsxs)(m,{id:e.id,children:[(0,o.jsx)(`h2`,{children:e.question}),(0,o.jsx)(`p`,{children:e.answer})]},e.id))}),(0,o.jsxs)(h,{children:[(0,o.jsx)(`p`,{children:`Still stuck? Product bugs and broken sources are tracked publicly, and copyright notices have their own process.`}),(0,o.jsx)(`a`,{href:c,target:`_blank`,rel:`noreferrer`,children:`Report a product issue`}),(0,o.jsx)(t,{to:`/dmca`,children:`DMCA & copyright`}),(0,o.jsx)(t,{to:`/privacy`,children:`Privacy policy`}),(0,o.jsx)(t,{to:`/terms`,children:`Terms`}),(0,o.jsx)(`a`,{href:n,target:`_blank`,rel:`noreferrer`,children:`Support Aniraku`}),(0,o.jsx)(`a`,{href:s,target:`_blank`,rel:`noreferrer`,children:`Source code`})]})]}));export{g as default};