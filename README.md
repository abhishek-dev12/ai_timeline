# AI Timeline

Cycle through 193 AI milestones from December 1943 to December 2026. The ride spans eight eras, 27 featured breakthroughs and 252 source listings, plus two additional story sources. See the [content review](CONTENT-AUDIT.md) for inclusion decisions, sources and limits.

## Run locally

Use Node.js 22.12 or newer and npm. From the project directory run

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. The ride uses WebGL 2. If WebGL is unavailable, the index, reading windows and timeline remain usable over a static panorama. Motion follows the browser’s reduced-motion preference. Sound is opt-in.

## Explore

- Hold **W** or **↑** to ride forward. Hold **S** or **↓** to reverse. Release the key to stop anywhere. Wheel and touch deltas move the bike incrementally. The ride follows milestones in chronological order. The distance between stops does not represent elapsed years.
- Click the road medallion, dated arch, title or **Explore milestone** to read about the stop. Use the arrows inside the window to keep reading. Escape closes it.
- Drag the timeline to skim, or click a tick to open a stop.
- Press **/** to search by topic, person, organization or paper. Narrow the results by era, by lab or to the 27 major breakthroughs using the gold star.
- Cross a gate to reveal the next fact. Click the companion to dismiss or reopen the story. Click the music note or press **M** to listen or mute.
- Each stop has its own URL fragment. For example, `#16` selects the first milestone and `#99` opens Attention Is All You Need. Original reference numbers stay stable even when the ride order changes. Use **Copy link** on a hosted site for a shareable URL. A local file link works only on machines with the same file path.

## Build and distribute

```sh
npm test
npm run build
npm run preview
```

- For a static host, serve `dist/index.html`, `dist/assets/`, `dist/music/` and `dist/NOTICE.txt` together. Relative asset URLs support hosting in a project subdirectory.
- For a single file, open or distribute `dist/AI-Timeline.html`. The build embeds the code, fonts, artwork, music, data and license notices. The ride works offline. Opening an external source requires a connection.
- The site has no backend, analytics, API keys or remote runtime dependencies.

## Source guide

| File | Contents |
| --- | --- |
| `src/app.js` | Manual riding, search, controls, sound and reading windows |
| `src/drive.js` | Input, distance and milestone crossings |
| `src/gates.js` | Road medallions and dated arches |
| `src/facts.js` | Guide dialogue and additional references |
| `src/comparison.js` | Interactive benchmark comparison for the final stop |
| `src/ride.js` | Three.js camera, road, scenery, checkpoints and lighting |
| `src/cyclist.js` | Bicycle, rider and pedal-driven leg animation |
| `src/history.js` | Milestone year lookup |
| `src/music.js` | Web Audio playback, crossfades and local file handling |
| `src/tracks.json` and `public/music/` | Year mapping, original sources and 34 licensed audio excerpts |
| `src/skytime.js` | Daylight and dusk weights along the ride |
| `src/panorama.js` | Layered peaks, sky and lake drawn with Canvas 2D |
| `src/style.css` and `src/journey.css` | Responsive interface styles |
| `src/milestones.json` | Timeline content and references |
| `scripts/portable.js` | Standalone export and license notices |

## Time and sound

One day spans eight milestone intervals. The sun, moon, stars, landscape and road lighting follow the rider's position in either direction.

The score follows the year of the active milestone. Ride back, jump through the index or drag the timeline to change it. A new recording fades in when the rider crosses its starting year. Stops within the same year share a continuous track. For a date range, playback follows the starting year. Music starts on request and goes quiet when the tab is hidden.

The soundtrack uses 34 real recordings by Kevin MacLeod and Scott Buckley. Every milestone year from 2005 onward matches the artist’s catalog year. Earlier milestones use later recordings chosen for their period styles, sometimes spanning multiple years. The selection is editorial. Open **? → Music credits** to identify the current piece and browse sources. The hosted edition loads only the selected recording on demand. The portable HTML embeds the excerpts for offline listening.

See [music credits and license terms](MUSIC.md). The recordings use **CC BY 4.0**. Keep artist credits, links, license and edit descriptions when distributing the site.

### Play your own recordings

Open **? → Use your own recordings** and select one or more audio files. Include a milestone year in each filename, such as **1977 - Saturday.mp3**. The first four-digit year selects the stop. If two files match the same year, the last one wins. Other years keep their built-in music. Files stay in this tab and are never uploaded. Reload or choose **Restore built-in music** to reset the selection.

## Data and contributions

The supplied timeline HTML dated 12 December 2026 was reviewed for direct AI relevance. The 13 December expansion added 33 stops, including 27 in the Frontiers era. Source types and attribution notes distinguish paper authors, project contributors, preprints, retrospective accounts and developer claims. See the content review for details.

The guide adds context from [IEEE Spectrum on ELIZA](https://spectrum.ieee.org/why-people-demanded-privacy-to-confide-in-the-worlds-first-chatbot), and [WIRED on Deep Blue](https://www.wired.com/story/deep-blue-bug/). The comparison at reference #175 uses the score and cost table from [OpenAI’s Astra launch report](https://openai.com/index/introducing-gpt-6-3-astra/). These are vendor-reported results for the named evaluations.

For corrections, include a primary source and explain what changed. Keep event dates distinct from publication dates. The main fields are listed below.

| Field | Meaning |
| --- | --- |
| `id`, `ref` | Zero-based position and permanent URL reference |
| `connection` | Permanent reference of a later AI application linked from the contribution note |
| `impact` | Why a breakthrough matters and a later example by reference number |
| `note`, `caution`, `reported` | Attribution context, uncertainty and first-party claims |
| `d`, `t` | Display date and title |
| `k`, `e`, `h` | Topic key, era index and highlight flag |
| `p`, `o` | People or teams and organizations or cultural context |
| `s`, `w` | Description and significance |
| `links` | Works with type, title, URL, optional PDF, selected authors and publication date |

When inserting an entry, keep the matching fact at the same index in `src/facts.js` and assign a new permanent reference. Check numbering and timeline labels in `src/app.js`. Update CONTENT-AUDIT.md and review changes to `test/arxiv-records.json` against each original record before changing the fixture. Run `npm run format`, `npm test` and `npm run build` before submitting a change. Check the long titles and source lists at both phone and desktop widths.

## License

The project code is available under the [MIT License](LICENSE). Three.js, Lucide, DM Sans and Outfit retain their own licenses, included in the production build. Linked publications and third-party content belong to their respective rights holders.
