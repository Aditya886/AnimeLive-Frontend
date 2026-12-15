<div align="center">

<img src="./public/icons/icon-512.png" width="96" alt="AnimeLive icon" />

# AnimeLive

Open-source anime discovery and viewing for people who want to find something, watch it, and come back without losing their place.

<a href="https://animelive.cc/">Open the web app</a>
&nbsp; · &nbsp;
<a href="https://github.com/AnimeLive/AnimeLive-Backend">Backend</a>
&nbsp; · &nbsp;
<a href="https://github.com/AnimeLive/AnimeLive-App">Android app</a>
&nbsp; · &nbsp;
<a href="CONTRIBUTING.md">Contribute</a>
&nbsp; · &nbsp;
<a href="https://discord.gg/kFajq9R9Ft">Discord</a>
&nbsp; · &nbsp;
<a href="https://t.me/aniraku_updates">Telegram</a>

</div>

---


> [!CAUTION]
>If it has saved you time, a small donation keeps it up. And the library keeps growing — **missing an anime?** Email [`sho.islam0311@proton.me`](mailto:sho.islam0311@proton.me) and it'll get added.

<p align="center">
  <a href="https://discord.gg/kFajq9R9Ft"><img src="https://img.shields.io/badge/Discord-Join%20the%20server-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Join the AnimeLive Discord" /></a>
  <a href="https://t.me/aniraku_updates"><img src="https://img.shields.io/badge/Telegram-Join%20updates-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Join AnimeLive on Telegram" /></a>
  <a href="https://patreon.com/ShoIslam"><img src="https://img.shields.io/badge/Support_on_Patreon-FF4D4D?style=for-the-badge&logo=patreon&logoColor=white" alt="Support on Patreon" /></a>
</p>
<p align="center">
  <sub>Patreon · USDT on BSC (BEP20) <code>0x4f30f37d12a55245b30e847bad3e2243d87f8377</code> · full details in <a href="./SUPPORT.md">SUPPORT.md</a></sub>
</p>

## What AnimeLive is

AnimeLive keeps discovery, playback, watch history, ratings, bookmarks, comments, and recommendations close to the title you are watching. The goal is simple: spend less time moving between pages and more time watching.

The main flow is:

`discover` → `watch` → `remember`

> [!IMPORTANT]
> Metadata comes from AniList. The two deploy branches use different
> endpoints with the same schema — keep each branch on its own:
>
> - **Preview** (`test.animelive.cc`): a **publicly hosted Anilist offline database** with **no rate limits** — [Mirror](https://graphql.anilist.co) [repo](https://github.com/Shoislam0311/anilist-offline-db).
> - **Main** (`www.animelive.cc`): the **official AniList public API** (`https://graphql.anilist.co`).
>
> Authenticated AniList traffic stays on the official API on both branches.

## Release 2.1 highlights

- **Themes:** Dark, AniList, and Catppuccin are available in the footer, Settings → Appearance, and the side menu. Light and System are retired; saved profiles migrate to Dark automatically.
- **Automatic updates:** new deployments install a fresh service worker, reload an already-controlled tab once, and discard only temporary caches. Users no longer need to clear cache, cookies, or site storage manually.
- **Faster metadata:** Home and detail reads now run in parallel, title logos come only from the backend, and the player reuses the resolved playback URL for downloads.
- **Fixes:** Schedule slots open title Info pages, Downloads work through the playback host, the Newest rail paginates correctly, and the mobile Info image section is compact and readable.
- **Community:** the Discord invite and [Telegram updates channel](https://t.me/aniraku_updates) are available from the nav, account menu, and footer.
- **Support:** Patreon or USDT on BSC (BEP20) at `0x4f30f37d12a55245b30e847bad3e2243d87f8377`. Send USDT on BSC only — other networks can be lost. The expired Binance Pay QR/UID has been removed.

## Open the project

<a href="https://animelive.cc/"><img src="https://img.shields.io/badge/OPEN%20ANIRAKU-Visit%20the%20live%20site-3B82F6?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Open AnimeLive live site" /></a>
<a href="https://github.com/AnimeLive/AnimeLive-App"><img src="https://img.shields.io/badge/ANDROID-App%20repository-111827?style=for-the-badge&logo=android&logoColor=3DDC84" alt="Open AnimeLive Android repository" /></a>

## Main areas

| Area | What it covers |
|:--|:--|
| Discovery | Catalog browsing, schedules, recommendations, filters, and search. |
| Playback | Adaptive quality, provider fallback, subtitles, dubs, and player controls. |
| Personal context | Watch history, ratings, bookmarks, comments, and Continue Watching. |
| Title pages | Watched state, next episode, ratings, metadata, and a Rewatch path. |
| Responsive UI | Desktop, tablet, iOS, Android, and touch-friendly layouts. |

## Built with

`React` · `Vite` · `Apollo Client` · `styled-components` · `Artplayer` · `HLS.js` · `AniList` · `Supabase`

The frontend lives in `src/`. The playback, provider coordination, and synchronization boundary is maintained separately in [AnimeLive-Backend](https://github.com/AnimeLive/AnimeLive-Backend).

## Run locally

```bash
git clone https://github.com/AnimeLive/AnimeLive.git
cd AnimeLive
npm install
npm run dev
```

Browsing, searching, and watching work without any configuration. To enable auth, history, and bookmarks locally, copy `.env.example` to `.env.local` and fill in your Supabase keys.

## Checks

| Command | Purpose |
|:--|:--|
| `npm run dev` | Start the local dev server (`http://localhost:3000`). |
| `npm run build` | Build the production bundle. |
| `npm run preview` | Preview the production build. |
| `npm run lint` | Run ESLint checks. |
| `npm run format` | Format the codebase with Prettier. |
| `npm run sitemap` | Regenerate the XML sitemap from AniList. |

Before opening a pull request, `npm run lint` and `npm run build` must both pass.

## Contributing

Contributions are welcome when they make the experience faster, clearer, more accessible, or more reliable. Read [CONTRIBUTING.md](CONTRIBUTING.md) before changing player, authentication, sync, or upstream integrations.

For issues, include the route, device/browser, a short reproduction path, and any useful console or network details. For visual changes, screenshots of both desktop and mobile states make review much easier.

<div align="center"><sub>Find it. Watch it. Keep your place.</sub></div>
