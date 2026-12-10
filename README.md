# tube-bank-pressure-drop

An animated HTML/GSAP talk that explains how to get the pressure drop and the pump power of water crossing an in-line tube bank, step by step. **The talk itself is in Turkish.**

Watch the talk (Turkish): https://mematibas42.github.io/tube-bank-pressure-drop/

![Frame from the talk: the friction factor f is extended from the printed P_L = 3 curve to P_L = 4](docs/preview.png)

## What it covers

Water at 15 °C, V = 0.8 m/s, crosses a bank of 1 cm tubes held at 90 °C (S_T = 3 cm, S_L = 4 cm, L = 4 m, in-line), leaving at 65 °C. With N_L = 206 rows, what are ΔP and the pump power? The talk is a self-study explanation of the textbook method (Çengel & Ghajar, *Heat and Mass Transfer*, ch. 7: Fig. 7-27a, Eq. 7-49, Example 7-7), in three acts:

1. **Question and physics (scenes 0–3):** one channel of the bank as the unit cell; why pressure drops (stagnation, separation, wake); every row is one step of a staircase.
2. **Method, six steps (scenes 4–9):**
   - V_max = 1.2 m/s (`res.Vmax`) and dynamic pressure ρV²max/2 = 714.3 Pa (`res.q_dyn`); Re = 18 231 (`res.Re`, chart read at 18 230).
   - Friction factor f from the digitized curves: 0.167 at P_L = 3.0 (`chart.f`); P_L = 4 is off the chart, so the curve is extended with two slopes (0.143 and 0.129, `chart.f4_A`, `chart.f4_B`) and averaged to f ≈ 0.14 (`res.f`).
   - Correction factor for S_T ≠ S_L: x = 0.667 (`res.x_ratio`), χ ≈ 1.27 (`res.chi`).
   - One row costs f·χ·ρV²max/2 = 127 Pa (`derived.perRow`); ×206 rows gives ΔP = 26 163 Pa ≈ 26.2 kPa (`res.dP`), about 0.26 bar or a 2.69 m water column (`derived.dP_bar`, `derived.headM`).
   - Pump power Ẇ = V̇·ΔP with V̇ = 0.096 m³/s (`res.Vdot`): 2 512 W ≈ 2.51 kW (`res.W`). The formula gives the power delivered to the fluid; a pump efficiency would only divide it.
3. **Interpretation (scenes 10–12):**
   - Pump efficiency does not appear in Eq. 7-49.
   - Chart-reading band of ±10 %: ΔP 23.7–28.7 kPa and Ẇ 2.28–2.75 kW (`res.dP_lo/dP_hi`, `res.W_lo/W_hi`).
   - Cross-check with the Zukauskas–Ulinskas Euler number: 0.182 per row against the chart's f·χ = 0.178 (`derived.zuk_perRow_fchi`, `derived.chart_perRow_fchi`), about 2 % apart; the corresponding ΔP is 26.8 kPa (`derived.dP_zuk`) against 26.2 kPa from the chart.
   - Reading the printed P = 3.0 curve directly (f = 0.17) would give 31.8 kPa and 3.05 kW (`res.dP_P3`, `res.W_P3`).
   - Heat duty 19.9 MW against pump power 2.5 kW, a ratio of about 7 900 (`res.q`, `derived.qOverW`).

## Design rule

Every number on screen comes from `data/num.js` (`window.NUM`), computed from the textbook method and cross-checked as described above. Scenes read `window.NUM` and never type a result by hand. `data/num.js` is a generated data file; the script that produced it is not part of this repository. The friction-factor curves and correction-factor lines in it are points digitized from the cited textbook figure, for teaching.

```
index.html, presenter.html   the deck and the presenter window
data/      num.js            all on-screen numbers (window.NUM)
engine/    beat-driven scene engine, flow-particle helper, shared kit, CSS
scenes/    s00_board … s12_big (Turkish on screen)
tools/     bundle.py, audio synthesis, screenshot / render / frame-cost helpers
assets/    fonts, synthesized audio, film-grain texture
docs/      preview.png, thumb.png
```

## Run

```sh
python3 -m http.server 8471
# open http://127.0.0.1:8471/index.html
```

GSAP is loaded from jsDelivr, so the first load needs network access. Serve over HTTP rather than opening the file directly (the scenes `fetch` audio).

| Key | Action |
|---|---|
| → / Space / Enter / PageDown | next beat (a click during a beat finishes it 3× faster) |
| ← / Backspace / PageUp | back |
| F | fullscreen |
| P | open the presenter window (`presenter.html`: timer, notes, next note; its keys also drive the deck) |
| N | show the explanatory notes |
| M | sound on/off (sound starts **off**; the first scene also shows a “Sesi aç” button that hides after scene 0) |
| B | black screen |
| G | go to scene number |
| `#scene.beat` in the URL | jump straight to a beat, e.g. `index.html#6.2` |

## Pace

- Every beat timeline plays at **1.2×** the authored speed (`SPEED` in `engine/deck.js`); add `?speed=1` to the URL for the original pace (accepted range 0.25–4).
- A scene can list `chain: [beat, …]`: after such a beat ends, the next beat starts on its own after a 2.5 s rest (`DWELL`). One click therefore plays a short run of related beats; chains never cross a scene, so the talk never advances by itself. 45 beats need 29 clicks.
- Render/auto plan (`?render`, used by the video and check tools): about 8.6 min, against 11.3 min before.

## Build the single-file version

```sh
python3 -I tools/bundle.py . tube_bank_pressure_drop.html
```

This inlines scripts, styles, fonts, audio and images into one HTML file that works offline from `file://`. The GSAP scripts are downloaded from the CDN at build time, so the output embeds GSAP; check the GSAP license (below) before redistributing it. The built file is not committed.

Optional tools (not needed to run the talk):

- `tools/test_engine.js`: engine behaviour test (sound default off, first-scene sound button, speed, chains); run it against the served deck or the single-file build.
- `tools/render_mp4.js`, `sceneshot.js`, `shot.js`, `seams.js`, `show_check.js`, `perf.js`, `framecost.js`, `bundle_check.js`: deterministic frame capture, video rendering and checks with Playwright. Set `PLAYWRIGHT_CORE` (path to `playwright-core`) and optionally `CHROME_PATH`; they expect the static server on port 8471.
- `tools/make_audio.py`, `tools/mix_audio.py`: audio synthesis and mixdown (numpy, scipy, pillow, ffmpeg).

## Third-party notices

- **GSAP** 3.13.0 (core, CustomEase, MotionPathPlugin) © Webflow / GreenSock, loaded from a CDN and not included in this repository. GSAP is free for commercial and non-commercial use under the [Standard “No Charge” License](https://gsap.com/standard-license); the license restricts use in tools that compete with Webflow's visual animation builder and requires keeping the notices in the GSAP files.
- **Fonts** (in `assets/fonts/`, SIL Open Font License 1.1, see [OFL.txt](assets/fonts/OFL.txt) and [assets/fonts/README.md](assets/fonts/README.md)): Fraunces, Inter Tight, JetBrains Mono.
- **Curve data:** the friction-factor curves and correction-factor lines in `data/num.js` are digitized from Fig. 7-27a of Çengel & Ghajar, *Heat and Mass Transfer* (based on Zukauskas & Ulinskas, 1985), as points for teaching. No page image of the book is included. The book keeps its own copyright.
- **Audio:** every sound effect and music bed in `assets/audio/` is synthesized by `tools/make_audio.py` (no external samples). The grain texture is procedural noise.

## License

Code: [MIT](LICENSE), © 2026 Furkan Şahin. Talk content (text, drawings, scene design): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Fonts keep the OFL; GSAP and the textbook keep their own terms.
