# ASSET-PROMPTS.md — Celusa AI Generation Prompt Pack

> **Companion to [`DESIGN.md`](./DESIGN.md) Section 16 and [`AGENTS.md`](./AGENTS.md).**
> Complete, copy-paste-ready image and video prompts for the Celusa Barber Booking Website — art direction **“A Jewel Box After Dark.”**
> The project owner has explicitly approved AI-generated photography and video for this portfolio build when produced from this pack and accepted through the QA checklist in Section 7.
> Generated assets are **final production imagery** once accepted — not placeholders.

---

## 1. Approval, Scope & Honesty

- **Approved:** generating all photography (`IMG-01`–`IMG-20`, plus optional `IMG-01M`) and hero film (`VID-01`, plus optional B-roll) with AI image/video tools using the prompts below.
- **Not approved:** deviating from the palette, cast, sets, or look defined here; mixing styles between assets; using random stock images; using AI images as an excuse to invent factual claims, fake reviews, or real-client results.
- **Concept cast:** the people generated from this pack are a **fictional concept cast** for a portfolio brand. Do not label generated models as real staff or present AI before/after pairs as “real, unretouched client results” on a live salon website. For a real commercial salon deployment, replace Team, Testimonials, Before/After and lifestyle imagery with real photography + written model/client releases; keep this pack as the art-direction reference for the real shoot.
- **Portfolio/demo use:** for this portfolio and demo website (the current brief), the generated concept cast and generated salon imagery are the intended final visuals. All alt text, captions, and copy must describe what is visibly shown without inventing real-world credentials or customer claims.
- **Alt text:** use the alt text specified in `DESIGN.md` Section 16.2 for each accepted asset (adapt names only for real staff).

---

## 2. Tool Settings & Global Rules

### 2.1 Global Style DNA

Every prompt in Section 4 already includes this DNA. Keep it intact when editing prompts — it is what makes twenty separate generations look like one campaign.

> Editorial luxury grooming campaign photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), cobalt blue (#223CA3), saffron amber (#E9A93B), coral vermilion (#E65A3F) and porcelain cream (#F4EBDD); warm 2700K practical lighting with amber rim light, deep berry-black shadows, rich natural skin tones with visible texture, refined saturation, subtle 35mm film grain; full-frame camera with prime lens, shallow depth of field, razor-sharp focus on the key subject, editorial composition with intentional negative space, photorealistic high-end fashion and hospitality campaign quality; no text, no logos, no watermarks.

### 2.2 Global Negative Prompt

Paste into the negative-prompt field if your tool supports one. If it does not, append: `Avoid: text, letters, watermark, logo, extra fingers, deformed hands, broken tools, plastic skin, blur, cartoon, 3D render.`

> text, letters, typography, watermark, logo, brand label, signage, caption, border, frame, UI overlay, split screen, collage, extra fingers, missing fingers, deformed hands, long fingernails, broken scissors, bent tools, melting objects, duplicate person, extra limbs, bad anatomy, plastic skin, waxy over-smoothed skin, fake teeth, asymmetrical eyes, blurry face, motion blur on face, low resolution, pixelation, jpeg artifacts, neon oversaturation, HDR halo, teal-and-orange grade, flat lighting, cluttered background, barbershop pole, vintage badge, skull, crossed razors, tattoo with text, cartoon, illustration, painting, 3D render, CGI, doll-like, wig-like hair, helmet hair, timestamp, nsfw, nude, shirtless, cropped head, distorted mirror reflections, mismatched reflections.

**Tool-specific pitfalls:** many image tools add gibberish lettering to bottles, towels, shelves, or mirrors. Always inspect at 100% and remove nonsense text with inpainting/retouching before delivery. Tools also invent extra scissor rings, bend combs, or fuse fingers around tools — reject those takes rather than trying to “fix it in post.”

### 2.3 Tool Adapters

| Tool type | How to run the prompts |
|---|---|
| **Midjourney-style** | Paste the full prompt, append `--ar 16:9` / `--ar 3:2` / `--ar 4:5` / `--ar 3:4` per asset; use `--style raw` and low-to-moderate stylize (`--stylize 100–200` or equivalent) for consistency; add `--no text, logo, watermark, extra fingers, deformed hands` if your version supports it. Use character/style reference, seed, and remix features where available. |
| **Flux / Stable Diffusion / ComfyUI-style** | Put the prompt in positive and Section 2.2 in negative; use image-to-image, inpainting, IP-Adapter/character reference, and ControlNet (OpenPose for pose matching on Before/After) as needed. Typical starting point: 28–40 steps, guidance 3–5 for Flux-dev-style models; keep reference strength balanced so the new haircut/pose still appears. |
| **ChatGPT / DALL·E / Gemini / Ideogram-style** | Paste the full prompt. Ask for the exact aspect ratio. If negative prompts are unsupported, end with: “Do not include any text, letters, watermarks, logos, extra fingers, deformed tools, plastic skin, or cartoon/3D styling.” Use conversational edit/inpaint tools with the approved reference image for consistency and for the Before → After edit. |
| **Video (Runway / Kling / Veo / Sora / Luma / Pika-style)** | Use **image-to-video** with approved `IMG-01` as the first frame when possible; set aspect 16:9, duration 10s (or nearest 8–12s option), 24fps output, motion strength low-to-medium, no audio. If start+end-frame is supported, use `IMG-01` for both to improve looping. Generate 2–4 takes; keep the take with zero warping in hands, scissors, comb, or face. |
| **Upscaling** | Generate at the tool’s highest native size, then upscale carefully to the target master (e.g., 2560–3840px wide for hero, 2400px long edge for stills). Use a faithful upscaler (no face-replacing “creative” upscales); re-check fingers, tool geometry, eyes, teeth, text-like artifacts. |

### 2.4 Output & Naming

- Save accepted masters in `_masters/` outside the shipped bundle; export optimized AVIF/WebP derivatives into the app’s image pipeline.
- Use the exact English lowercase-hyphenated filenames from `DESIGN.md` Section 16.1 (`hero-poster`, `interior-wide`, `craft-consult`, `look-taper`, `barber-01`, etc.).
- Record your generation settings for every accepted take (tool + version, prompt version, seed, references used, aspect ratio, date) in a simple `_masters/generation-log.md` so the batch is reproducible and consistent.
- Target resolutions: hero still ≥2560×1440; 3:2 and 3:4 and 4:5 stills long edge ≥2400px (portrait 2000×2500 or 2400×3000); flat-lay ≥3000×2000; video 1920×1080 minimum (2560×1440 preferred), 24fps, 8–12s, silent, ≤12 MB (target ≤8 MB).
- Aspect ratios by asset: **16:9** = `IMG-01`, `VID-01`; **3:2** = `IMG-02`, `IMG-20`; **4:5** = `IMG-03`, `IMG-04`–`IMG-15`, `IMG-01M`; **3:4** = `IMG-16`–`IMG-19`. (If your tool cannot output 4:5, generate 2:3 or 3:4 and crop conservatively, keeping the face/hands inside the arch-safe center.)

---

## 3. Continuity System — Sets, Cast & Motifs

Consistency is created by **reusing tokens + reference images**, not by writing slightly different descriptions each time.

### 3.1 SET-A — The Celusa Atelier (recurring environment)

> Interior of a luxurious grooming atelier at night: oxblood (#7A1426) lacquered panel-moulded walls with one deep emerald (#0B4438) velvet panel, tall arched mirrors in slim antique brass frames, brass wall sconces with warm amber glass shades, dark walnut cabinetry with cream veined marble counters, an oxblood leather barber chair with brass arm details, precisely arranged unbranded amber glass tonic bottles and folded cream linen towels, a brass tray with steel shears and a comb, dark herringbone wood floor, soft golden pools of warm light with a faint atmospheric haze, no windows, no text or logos.

Used by: `IMG-02`, `IMG-03`, `IMG-01`/`VID-01`, `IMG-04`–`IMG-07`, team portraits (`IMG-16`–`IMG-19`), `IMG-20`. **Generate `IMG-02` first and keep the best accepted image as the SET-A reference.**

### 3.2 SET-B — The Lookbook Portrait Corner

> Quiet portrait corner of the Celusa atelier: deep aubergine-ink seamless backdrop (#1E1327 fading to #0C0811), a blurred tall brass wall sconce glowing warm amber and a hint of oxblood velvet curtain far behind, soft warm key light from camera-left, gentle saffron-amber rim light from behind-right, subject sharply separated from the dark backdrop, subtle film grain.

Used by: `IMG-08`–`IMG-13` (Lookbook) and `IMG-14`/`IMG-15` (The Turn). Keep the exact wording identical across these prompts and use a fixed seed if your tool allows.

### 3.3 Cast Tokens

| Token | Used in | Identity + wardrobe (repeat exactly; add your tool's character-reference image when available) |
|---|---|---|
| **BARBER-A** (`barber-01`) | `IMG-16`, `IMG-01`, `VID-01`, `IMG-04`–`IMG-07` | A confident male barber in his mid-30s, medium olive skin, short dark textured hair, neatly trimmed short beard, warm brown eyes, calm focused expression; charcoal button-up shirt with sleeves rolled to the elbows under a dark ink/oxblood canvas barber apron with no logos. |
| **CLIENT-A** | `IMG-01`, `VID-01`, `IMG-04`–`IMG-07` | A male client in his early 30s, Southeast Asian, warm light-medium skin, thick dark hair medium-length on top (the hair being shaped into a textured taper), neatly trimmed short dark beard, calm relaxed expression; charcoal barber cape over a cream knit crewneck. |
| **BARBER-B** (`barber-02`) | `IMG-17` | A confident Black woman barber in her late 20s, deep dark skin, natural coily hair pulled back into a neat low bun, small gold stud earrings, warm approachable half-smile; charcoal shirt under a deep emerald canvas barber apron, sleeves rolled, no logos. |
| **BARBER-C** (`barber-03`) | `IMG-18` | A calm, distinguished East Asian man barber in his early 40s, short black hair with a touch of silver at the temples, clean-shaven, warm subtle smile; cream shirt under a deep oxblood canvas barber apron, sleeves rolled, no logos. |
| **BARBER-D** (`barber-04`, optional) | `IMG-19` | A creative woman barber in her mid-30s, fair skin with light freckles, copper-auburn hair tied back in a low ponytail with a few loose strands, small silver hoop earrings, confident warm expression; ink-black shirt under a charcoal canvas apron with a subtle saffron stitch detail, sleeves rolled, no logos. |
| **MODEL-TAPER** | `IMG-08` | A young man in his late 20s, Southeast Asian, warm light-medium skin, thick straight dark hair styled in a clean low taper at the sides and neck with a softly brushed-up textured top, light stubble, calm confident expression, looking just off camera; cream fine-knit crewneck. |
| **MODEL-CROP** | `IMG-09` | A young man in his early 20s, Mediterranean, warm fair-tan skin, wavy dark brown hair styled in a textured French crop with a lived-in fringe and clean tapered perimeter, clean-shaven, relaxed confident slight smile; charcoal overshirt over a cream tee. |
| **MODEL-SLICK** | `IMG-10` | A man in his early 30s, Middle Eastern, olive skin, thick dark hair styled in a glossy slick-back side part with a crisp side line and neat taper, neatly trimmed short beard, sharp refined expression; dark ink tailored jacket over a cream shirt. |
| **MODEL-FADE** | `IMG-11` | A young Black man in his early 20s, deep brown skin, short coily hair on top with a precise skin fade and crisp edge-up, clean-shaven, bright confident expression; deep emerald corduroy jacket over a black tee. |
| **MODEL-BEARD** | `IMG-12` | A South Asian man in his mid-30s, warm brown skin, thick black hair neatly side-swept and short, a full dense sculpted beard with a crisp cheek line and defined jaw line, calm proud expression; dark ink wool overshirt; body angled 35° to camera right in three-quarter profile, eyes toward camera. |
| **MODEL-STATEMENT** | `IMG-13` | An East Asian woman in her late 20s, fair porcelain skin, a sleek sharp chin-length bob with a glossy plum-copper colour gloss and a subtle warm highlight, minimal makeup, strong editorial gaze into camera; sculptural porcelain-cream top with emerald silk accents. |
| **MODEL-TURN** | `IMG-14`, `IMG-15` | A Mediterranean man in his early 30s, olive skin, thick dark wavy hair, full dense dark beard, plain charcoal crewneck sweatshirt. Before: 3–4 months grown-out, unstyled, puffy sides, uneven fringe, untrimmed fuzzy beard and stray neck hairs. After: precision taper sides, textured swept-back top with soft movement, sculpted beard with crisp cheek line, clean jawline and tidy neckline. |

### 3.4 Recommended Generation Order (for maximum consistency)

1. **`IMG-02` Interior Wide** → accept the best take; this is the **SET-A anchor** and a style/color reference for everything in the atelier.
2. **`IMG-16` Barber-01 (BARBER-A)** using `IMG-02` as environment reference → accept; this is the **identity anchor** for the barber in the hero and Craft series.
3. **`IMG-01` Hero Still** using `IMG-02` + `IMG-16` as references (or same thread/seed) → accept; also generate `IMG-01M` vertical recut if needed.
4. **`IMG-04`–`IMG-07` Craft series** using `IMG-02`, `IMG-01` and `IMG-16` as references; generate them as one batch with the same seed/character references and CLIENT-A descriptor. Reject any take where BARBER-A's face, apron, or the salon changes noticeably.
5. **`VID-01` Hero Film** → animate the accepted `IMG-01` still via image-to-video.
6. **`IMG-08`–`IMG-13` Lookbook** → use SET-B with a single fixed seed/lighting setup; change only the model token, look, wardrobe and expression. If your tool supports style reference, reference one accepted Lookbook image for the rest.
7. **`IMG-14` Before → `IMG-15` After** → generate Before first; create After by editing/inpainting the accepted Before image (same identity, pose, framing, clothing, backdrop, light). Never regenerate After from scratch unless you can match pixel alignment.
8. **`IMG-17`–`IMG-19`** rest of the team using the same TEAM SET/lens/lighting and `IMG-16` as a style reference.
9. **`IMG-03`**, **`IMG-20`** using `IMG-02` as reference for color, light and materials.

**If your tool lacks reference images:** keep the exact SET paragraphs, cast tokens, aspect ratio, seed, and style settings, and generate assets from the same conversation/thread. Review each new asset side-by-side with the anchors before accepting.

---

## 4. Image Prompt Pack

> **How to use each entry:** copy the entire blockquote into your tool; set the listed aspect ratio; add the Global Negative Prompt (2.2) plus the asset-specific “Avoid” lines; generate 4–8 candidates; accept only if it passes Section 7.

---

### IMG-02 — Interior Wide (`interior-wide`) · SET-A ANCHOR · generate first

- **Aspect / master:** 3:2 landscape · ≥3000×2000
- **References:** none (this is the SET-A anchor)
- **Alt text:** “Wide view of the Celusa atelier interior with leather styling chairs, tall arched mirrors and warm brass lighting against lacquered oxblood and emerald walls.”

> Editorial luxury interior photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), cobalt blue (#223CA3), saffron amber (#E9A93B), coral vermilion (#E65A3F) and porcelain cream (#F4EBDD); warm 2700K practical lighting with amber rim light, deep berry-black shadows, refined saturation, subtle 35mm film grain; full-frame camera with a 24mm prime lens, crisp architectural detail, photorealistic high-end hospitality campaign quality; no text, no logos, no watermarks. A wide cinematic view of an opulent modern barbering and grooming atelier at night, empty and immaculate: a row of oxblood leather barber chairs with brass arm details facing tall arched mirrors in slim antique brass frames, oxblood (#7A1426) lacquered panel-moulded walls with one deep emerald (#0B4438) velvet panel, warm brass wall sconces with amber glass shades, dark walnut cabinetry with cream veined marble counters, neatly arranged unbranded amber glass tonic bottles and folded cream linen towels, brass trays with steel shears and combs, a small retail shelf of unbranded vessels, dark herringbone wood floor, soft golden pools of warm light and a faint atmospheric haze; camera at eye level slightly off-center, straight-on architectural composition with deep perspective receding toward the right, coherent mirror reflections, generous negative space on the upper left, rich material texture on leather, brass, marble and lacquer, no people in frame, no signage, no readable labels.

- **Avoid (extra):** people, mannequins, extra chairs, barber pole, fluorescent ceiling strips, windows showing a city skyline, clutter, cables, modern office furniture, gibberish lettering on bottles or mirrors.
- **Accept when:** room feels like a real high-end salon, palette reads oxblood + emerald + brass + warm amber, mirrors reflect consistently, and it works as a color/environment reference for the whole set.

---

### IMG-16 — Barber-01 / BARBER-A (`barber-01`) · IDENTITY ANCHOR · generate second

- **Aspect / master:** 3:4 portrait · ≥2000×2667 (target 2400×3200)
- **References:** `IMG-02` (environment/color reference)
- **Alt text:** “Portrait of {Name}, {role} at Celusa, standing in the atelier in a dark apron.”

> Editorial portrait photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K key light from camera-left, saffron-amber rim light from behind-right, deep berry-black shadows, natural skin texture with visible pores, refined saturation, subtle 35mm film grain; 3:4 vertical portrait, 85mm lens at f/2.2, photorealistic high-end campaign quality, no text, no logos, no watermarks. A confident male barber in his mid-30s, medium olive skin, short dark textured hair, neatly trimmed short beard, warm brown eyes, calm focused expression with a subtle approachable half-smile; charcoal button-up shirt with sleeves rolled to the elbows under a dark ink/oxblood canvas barber apron with no logos. He stands in a three-quarter body pose, centered, body angled slightly toward camera-left, arms relaxed, one hand loosely holding a steel barber comb at waist height, looking into the camera; inside the luxurious Celusa atelier at night: lacquered oxblood panelled wall behind him, a deep emerald velvet panel edge, a warm brass wall sconce glowing amber and the edge of a tall arched brass mirror softly blurred behind, dark herringbone floor barely visible, deep rich shadows, crisp focus on his face, beard texture, apron fabric and comb.

- **Avoid (extra):** crossed arms, hands in pockets, extra people, scissors near face, waxy skin, overly aggressive sharpening, smiling with teeth, brand patches on apron.
- **Accept when:** he looks like a real, warm, highly skilled master barber; hands/tools are clean; this face can be reused as the reference for `IMG-01` and `IMG-04`–`IMG-07`.

---

### IMG-01 — Hero Still (`hero-poster`) · generate third

- **Aspect / master:** 16:9 landscape · ≥2560×1440 (prefer 3840×2160; also crop/export 1920×1080, 1280×720)
- **References:** `IMG-02` (set/grade), `IMG-16` (BARBER-A identity)
- **Alt text:** “A barber in a dark apron precision-cutting a seated client’s hair with scissors and comb in the warmly lit Celusa atelier.”

> Editorial cinematic hero photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K lighting with amber rim light, deep berry-black shadows, rich natural skin tones with visible texture, refined saturation, subtle 35mm film grain; full-frame camera, 50mm lens at f/2, photorealistic high-end fashion and hospitality campaign quality; no text, no logos, no watermarks. A skilled male barber in his mid-30s (medium olive skin, short dark textured hair, neatly trimmed short beard, warm brown eyes, charcoal shirt with rolled sleeves under a dark ink/oxblood canvas apron with no logos) leans in from the right side of the frame to precision-cut the hair of a seated male client in his early 30s (Southeast Asian, warm light-medium skin, thick dark hair medium-length on top, neatly trimmed short dark beard, charcoal barber cape over a cream knit crewneck), who sits calm and relaxed in an oxblood leather barber chair. The barber holds professional steel barber shears with two finger rings and a fine-tooth comb in his hands, cutting a clean section of the client's dark hair; his hands, shears, comb and the falling hair are razor-sharp and clearly visible. They are inside the luxurious Celusa atelier at night: oxblood lacquered panelled wall, deep emerald velvet panel, tall arched brass-framed mirror blurred behind, warm brass sconce glow, dark walnut and marble counter with unbranded amber glass bottles and folded cream towels, faint warm haze. Wide 16:9 cinematic composition: barber and client occupy the right 55% of the frame; the left 45% is deep uncluttered shadow and softly blurred oxblood lacquer wall, kept as clean dark negative space for a headline overlay; camera at eye level, slightly low, shallow depth of field, rich contrast, calm masterful intimate mood.

- **Avoid (extra):** subject on the left, busy background on the left, client facing away from camera, scissors not visible, extra shop equipment in foreground, text on apron, reflections that don't match.
- **Accept when:** the action reads instantly at thumbnail size; left 40–45% is clean dark negative space; faces/hands/shears are believable; BARBER-A matches `IMG-16`; the image is strong enough to lead an Awwwards submission.

---

### IMG-01M — Hero Vertical Still (`hero-poster-mobile`, optional if the 16:9 crop loses the action)

- **Aspect / master:** 4:5 portrait · ≥2000×2500 (target 2400×3000)
- **References:** `IMG-01`, `IMG-16`, `IMG-02`
- **Alt text:** same as `IMG-01`.

> Editorial cinematic vertical hero photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette of ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K lighting with amber rim light, deep berry-black shadows, rich natural skin tones, subtle 35mm film grain; 4:5 vertical composition, 50mm lens at f/2, photorealistic high-end campaign quality, no text, no logos, no watermarks. A skilled male barber in his mid-30s (medium olive skin, short dark textured hair, neatly trimmed short beard, charcoal shirt with rolled sleeves, dark ink/oxblood canvas apron without logos) stands at the right side of the frame, leaning in to precision-cut the hair of a seated male client in his early 30s (Southeast Asian, light-medium warm skin, thick dark hair, short dark beard, charcoal cape over cream knit crewneck) in an oxblood leather barber chair; the barber holds steel barber shears and a fine-tooth comb, cutting a clean section of hair, hands and tools crisp and clearly visible. Inside the luxurious Celusa atelier at night: oxblood lacquered panels, emerald velvet panel, brass sconce glow, blurred arched brass mirror, dark marble counter with amber bottles. Vertical composition with the barber and client in the right/center two-thirds, the upper-left area dark and uncluttered for mobile headline overlay, warm amber practical light, rich shadows, calm masterful intimate mood.

- **Accept when:** it matches `IMG-01`'s cast, wardrobe, set and grade so closely that switching art direction between desktop and mobile is invisible.

---

### IMG-04 — Craft: The Consultation (`craft-consult`)

- **Aspect / master:** 4:5 portrait · ≥2000×2500
- **References:** `IMG-02`, `IMG-16`, `IMG-01` (BARBER-A + CLIENT-A)
- **Alt text:** “A Celusa barber lifting a strand of a seated client’s hair during a consultation in front of an arched mirror.”

> Editorial documentary photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette of ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K practical lighting with amber rim light, deep berry-black shadows, rich natural skin tones with visible texture, refined saturation, subtle 35mm film grain; 4:5 vertical composition, 50mm lens at f/2, photorealistic high-end campaign quality, no text, no logos, no watermarks. Inside the luxurious Celusa atelier at night: a confident male barber in his mid-30s (medium olive skin, short dark textured hair, neatly trimmed short beard, charcoal shirt with rolled sleeves under a dark ink/oxblood canvas apron with no logos) stands beside a seated male client in his early 30s (Southeast Asian, warm light-medium skin, thick dark hair medium-length on top, neatly trimmed short dark beard, charcoal barber cape over a cream knit crewneck). The barber gently lifts a strand of the client's dark hair between his fingers with focused attention, discussing the shape while looking toward the client's reflection; the client listens calmly, his face and the barber's face both clearly visible, their soft reflection appearing in a tall arched mirror in a slim antique brass frame behind them; oxblood lacquered panel wall, emerald velvet panel edge, warm brass sconce glow, dark walnut and cream marble counter with unbranded amber glass bottles and folded cream towels out of focus. Medium shot framed from chest up, warm amber key light from upper-left, Saffron rim light on hair and shoulders, shallow depth of field, candid cinematic moment.

- **Avoid (extra):** barber pointing at camera, noisy salon clutter, client covering face, hands hiding the hair strand, mirror reflection showing a different person.
- **Accept when:** BARBER-A and CLIENT-A match the hero, the gesture is natural, and the image clearly communicates “listen first, consult before cutting.”

---

### IMG-05 — Craft: The Cut (`craft-cut`)

- **Aspect / master:** 4:5 portrait · ≥2000×2500
- **References:** `IMG-01`, `IMG-16` (BARBER-A hands/apron), `IMG-04`
- **Alt text:** “Close-up of a barber’s hands cutting a clean section of hair with scissors and a comb, with hair detail in sharp focus.”

> Editorial macro photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette of ink black (#0C0811), emerald (#0B4438), oxblood (#7A1426) and saffron amber (#E9A93B); warm 2700K key light, deep berry-black shadows, refined saturation, subtle 35mm film grain; 4:5 vertical composition, 100mm macro lens at f/4, razor-sharp focus on tools, hands and hair, photorealistic high-end campaign quality, no text, no logos, no watermarks. Extreme close-up of the hands of a male barber in his mid-30s (medium olive skin, a charcoal shirt sleeve rolled to the elbow, edge of a dark ink/oxblood canvas apron, a simple steel wristwatch optional) precision-cutting a clean section of a male client's thick dark hair with professional steel barber shears with two finger rings and a fine-tooth comb. The barber's fingers hold the hair cleanly under tension; the scissor blades are closing on a neat section, a few loose dark hair strands drift down through warm golden light, every hand, blade and comb tooth is anatomically correct and sharply defined. The background melts into deep emerald and ink bokeh with a distant warm brass glow and the blurred edge of an arched mirror; dramatic side lighting from upper-left, rich shadows, shallow depth of field, vertical composition with the cutting action in the upper-middle third.

- **Avoid (extra):** three scissor rings, floating detached hands, extra fingers, hair merging into scissors, comb with malformed teeth, blood, hair clippings on clothes in a messy way.
- **Accept when:** hands/tools are 100% believable at full resolution, the cutting action is crisp, and emerald/amber bokeh matches the palette.

---

### IMG-06 — Craft: The Detail (`craft-detail`)

- **Aspect / master:** 4:5 portrait · ≥2000×2500
- **References:** `IMG-01`, `IMG-04` (BARBER-A + CLIENT-A)
- **Alt text:** “A barber carefully shaping a client’s beard line with a straight razor during a grooming detail service.”

> Editorial macro photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette of ink black (#0C0811), cobalt blue (#223CA3), oxblood (#7A1426) and saffron amber (#E9A93B); warm 2700K key light, subtle cool cobalt rim accent in the dark background, deep berry-black shadows, rich natural skin texture with visible pores, refined saturation, subtle 35mm film grain; 4:5 vertical composition, 100mm macro lens at f/4, razor-sharp focus on blade and beard line, photorealistic, no text, no logos, no watermarks. Extreme close-up of the steady hand of a male barber in his mid-30s (medium olive skin, charcoal sleeve rolled to the elbow, edge of dark apron visible) holding a traditional straight razor with a polished steel blade and dark handle, carefully shaping the crisp cheek line of a seated male client's short dark beard along the jaw; the client in his early 30s (Southeast Asian, warm light-medium skin, a cream knit collar visible above the charcoal barber cape) has his head tilted slightly back and relaxed, eyes calmly closed, dark beard hair and natural skin texture in sharp detail. The razor blade sits precisely along the clean beard edge without cutting skin — safe, elegant, masterful grooming. Background: deep ink and cobalt blue bokeh with a soft warm amber glow and a blurred brass light; strong warm side light, clean composition, vertical framing with the razor hand and jaw in the upper-center third.

- **Avoid (extra):** cuts, blood, irritation, razor bending, blade disappearing into skin, extra fingers, eyes open and staring at camera, creepy expression, bathroom sink setting.
- **Accept when:** beard line and razor are precise and safe-looking, cobalt/amber background adds cool-warm contrast, CLIENT-A's identity matches `IMG-04`.

---

### IMG-07 — Craft: The Finish (`craft-finish`)

- **Aspect / master:** 4:5 portrait · ≥2000×2500
- **References:** `IMG-01`, `IMG-04`, `IMG-05` (BARBER-A + CLIENT-A)
- **Alt text:** “A Celusa barber applying the final styling touch as the client smiles at their finished look in the mirror.”

> Editorial cinematic photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette of ink black (#0C0811), oxblood lacquer (#7A1426), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm golden 2700K lighting with glowing amber rim light, deep berry-black shadows, rich natural skin tones with visible texture, refined saturation, subtle 35mm film grain; 4:5 vertical composition, 50mm lens at f/2, photorealistic high-end campaign quality, no text, no logos, no watermarks. In the luxurious Celusa atelier at night, a confident male barber in his mid-30s (medium olive skin, short dark textured hair, neatly trimmed short beard, charcoal shirt with rolled sleeves under a dark ink/oxblood canvas apron with no logos) stands just behind and beside a seated male client in his early 30s (Southeast Asian, warm light-medium skin, charcoal barber cape over a cream knit crewneck). The barber applies the final styling touch to the client's freshly finished precision haircut — a clean textured taper with soft movement on top — using his hands and a small amount of styling product, his expression focused and satisfied. The client looks toward his reflection in a tall arched antique brass mirror with a subtle, confident, genuine smile, clearly pleased with the finished look. Warm golden saffron light spills across the mirror edge and the barber's shoulder, oxblood lacquered wall and emerald velvet panel behind, brass sconce bokeh, marble counter with amber glass bottles softly blurred; medium close-up from chest up, slightly over-the-shoulder toward the mirror, warm celebratory yet understated mood.

- **Avoid (extra):** exaggerated toothy grin, hair product bottle with readable text, messy hair, hands blocking the client's face, different haircut from the finished taper, extra people.
- **Accept when:** the haircut looks genuinely finished and desirable, the client's smile feels real and subtle, and the warm Saffron glow matches Act IV of The Craft.

---

### IMG-08 — Lookbook: The Taper (`look-taper`)

- **Aspect / master:** 4:5 portrait · ≥2000×2500
- **References:** SET-B; use a consistent Lookbook style/seed for all `IMG-08`–`IMG-13`
- **Alt text:** “Model with a clean low taper haircut and softly brushed-up top, photographed in warm editorial light for the Celusa Lookbook.”

> Editorial fashion portrait for the Celusa Lookbook, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K key light from camera-left and saffron-amber rim light from behind-right, deep berry-black shadows, rich natural skin tones with visible texture, refined saturation, subtle 35mm film grain; 4:5 vertical portrait, 85mm lens at f/1.8, chest-up three-quarter framing, photorealistic luxury magazine cover quality, no text, no logos, no watermarks. A young man in his late 20s, Southeast Asian, warm light-medium skin, thick straight dark hair styled in a clean low taper at the sides and neck with a softly brushed-up textured top, light stubble, calm confident expression, looking just off camera; wearing a cream fine-knit crewneck. The haircut is the hero: face, ears, hairline, neckline and hair texture are clearly visible and razor-sharp; no hat, no hands near the face, no props. Set in a quiet portrait corner of the Celusa atelier: deep aubergine-ink seamless backdrop (#1E1327 fading to #0C0811), a blurred tall brass wall sconce glowing warm amber and a hint of oxblood velvet curtain far behind, subject sharply separated from the dark backdrop, crisp hair detail, natural relaxed posture.

- **Avoid (extra):** messy or overgrown taper, top cut too flat, visible scalp patches, hair covering ears/neckline, hands in frame.
- **Accept when:** the taper reads clearly at card size, hair texture is crisp, and backdrop/lighting matches the other five Lookbook cards.

---

### IMG-09 — Lookbook: The Textured Crop (`look-crop`)

- **Aspect / master:** 4:5 portrait · ≥2000×2500
- **References:** SET-B; Lookbook style consistency
- **Alt text:** “Model with a textured crop haircut and lived-in fringe styled with a matte finish.”

> Editorial fashion portrait for the Celusa Lookbook, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K key light from camera-left and saffron-amber rim light from behind-right, deep berry-black shadows, rich natural skin tones with visible texture, refined saturation, subtle 35mm film grain; 4:5 vertical portrait, 85mm lens at f/1.8, chest-up three-quarter framing, photorealistic luxury magazine cover quality, no text, no logos, no watermarks. A young man in his early 20s, Mediterranean, warm fair-tan skin, wavy dark brown hair styled in a textured French crop with a lived-in fringe falling softly above the brows and a clean tapered perimeter, matte finish with visible piecey texture, clean-shaven, relaxed confident slight smile, looking into the camera; wearing a charcoal overshirt over a cream tee. The haircut is the hero: fringe texture, clean sides, ears, hairline and neckline clearly visible and razor-sharp; no hat, no hands near the face, no props. Set in a quiet portrait corner of the Celusa atelier: deep aubergine-ink seamless backdrop (#1E1327 fading to #0C0811), a blurred tall brass wall sconce glowing warm amber and a hint of oxblood velvet curtain far behind, subject sharply separated from the dark backdrop, crisp hair detail, natural relaxed posture.

- **Avoid (extra):** shiny greasy fringe, helmet-like bowl cut, fringe covering eyes, wavy hair straightened, flat lighting.
- **Accept when:** the crop is clearly textured and modern (not a bowl cut), and it matches the Lookbook set.

---

### IMG-10 — Lookbook: The Slick Part (`look-slick`)

- **Aspect / master:** 4:5 portrait · ≥2000×2500
- **References:** SET-B; Lookbook style consistency
- **Alt text:** “Model with a glossy slick-back side-part haircut and sharp parting, wearing a tailored jacket.”

> Editorial fashion portrait for the Celusa Lookbook, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K key light from camera-left and saffron-amber rim light from behind-right, deep berry-black shadows, rich natural skin tones with visible texture, refined saturation, subtle 35mm film grain; 4:5 vertical portrait, 85mm lens at f/1.8, chest-up three-quarter framing, photorealistic luxury magazine cover quality, no text, no logos, no watermarks. A man in his early 30s, Middle Eastern, olive skin, thick dark hair styled in a glossy slick-back side part with a crisp shaved side line, natural healthy sheen and neat tapered sides, neatly trimmed short beard, sharp refined expression with a hint of confidence, looking into the camera; wearing a dark ink tailored jacket over a cream shirt. The haircut is the hero: the side part, comb lines, shine and clean edges are clearly visible and razor-sharp; no hat, no hands near the face, no props. Set in a quiet portrait corner of the Celusa atelier: deep aubergine-ink seamless backdrop (#1E1327 fading to #0C0811), a blurred tall brass wall sconce glowing warm amber and a hint of oxblood velvet curtain far behind, subject sharply separated from the dark backdrop, crisp hair detail, natural relaxed posture.

- **Avoid (extra):** greasy dripping product, flat wet-looking hair, messy stray curls, receding hairline exaggerated, plastic sheen on skin.
- **Accept when:** the style reads expensive and polished, side part is crisp, and lighting matches the Lookbook set.

---

### IMG-11 — Lookbook: The Skin Fade (`look-fade`)

- **Aspect / master:** 4:5 portrait · ≥2000×2500
- **References:** SET-B; Lookbook style consistency
- **Alt text:** “Model with a precise skin fade and shaped coily hair on top, showing a flawless gradient blend.”

> Editorial fashion portrait for the Celusa Lookbook, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K key light from camera-left and saffron-amber rim light from behind-right, deep berry-black shadows, rich natural skin tones with visible texture, refined saturation, subtle 35mm film grain; 4:5 vertical portrait, 85mm lens at f/1.8, chest-up three-quarter framing, photorealistic luxury magazine cover quality, no text, no logos, no watermarks. A young Black man in his early 20s, deep brown skin with natural sheen and visible pores, short coily hair on top with defined natural texture and a precise skin fade on the sides and back — a seamless gradient from bare skin at the hairline and ear up to the coily top, crisp edge-up and clean neckline — clean-shaven, bright confident expression, looking into the camera; wearing a deep emerald corduroy jacket over a black tee. The fade is the hero: the gradient must be smooth and clearly visible on the side of the head, with sharp line-up and authentic 4C hair texture; pose with head turned slightly (about 25°) so one side fade is prominently displayed. Set in a quiet portrait corner of the Celusa atelier: deep aubergine-ink seamless backdrop (#1E1327 fading to #0C0811), a blurred tall brass wall sconce glowing warm amber and a hint of oxblood velvet curtain far behind, subject sharply separated from the dark backdrop, crisp hair detail, natural relaxed posture.

- **Avoid (extra):** patchy or abrupt fade, airbrushed fake gradient, lumps or bumps on scalp, waves/curls that don't match 4C coily texture, accidental text or lines shaved into hair.
- **Accept when:** fade gradient is flawless and realistic, coily texture is authentic, face is lit beautifully against the dark backdrop.

---

### IMG-12 — Lookbook: The Sculpted Beard (`look-beard`)

- **Aspect / master:** 4:5 portrait · ≥2000×2500
- **References:** SET-B; Lookbook style consistency
- **Alt text:** “Model with a full sculpted beard featuring a crisp cheek line and defined jawline, shown in three-quarter profile.”

> Editorial fashion portrait for the Celusa Lookbook, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K key light from camera-left and saffron-amber rim light from behind-right, deep berry-black shadows, rich natural skin tones with visible texture, refined saturation, subtle 35mm film grain; 4:5 vertical portrait, 85mm lens at f/1.8, chest-up three-quarter framing, photorealistic luxury magazine cover quality, no text, no logos, no watermarks. A South Asian man in his mid-30s, warm brown skin, thick black hair neatly side-swept and short, a full dense sculpted beard with a crisp cheek line, clean defined jaw line and tidy neckline, moustache neatly shaped, calm proud expression; wearing a dark ink wool overshirt. His body is angled 35 degrees to camera right in three-quarter profile with his eyes turned toward the camera, so the beard silhouette, cheek line and jawline are the unmistakable hero of the image. No hands near the face, no props. Set in a quiet portrait corner of the Celusa atelier: deep aubergine-ink seamless backdrop (#1E1327 fading to #0C0811), a blurred tall brass wall sconce glowing warm amber and a hint of oxblood velvet curtain far behind, subject sharply separated from the dark backdrop, crisp beard hair detail, natural relaxed posture.

- **Avoid (extra):** wispy or patchy beard, fuzzy blurred cheek line, beard covering lips, face fully frontal hiding jawline, oiled shiny skin.
- **Accept when:** beard shape looks masterfully sculpted, three-quarter angle shows the cheek/jaw lines clearly, hair on head looks neat.

---

### IMG-13 — Lookbook: The Statement (`look-statement`)

- **Aspect / master:** 4:5 portrait · ≥2000×2500
- **References:** SET-B; Lookbook style consistency
- **Alt text:** “Model with a bold short haircut and glossy colour accent, photographed with an editorial gaze.”

> Editorial fashion portrait for the Celusa Lookbook, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K key light from camera-left and saffron-amber rim light from behind-right, deep berry-black shadows, rich natural skin tones with visible texture, refined saturation, subtle 35mm film grain; 4:5 vertical portrait, 85mm lens at f/1.8, chest-up three-quarter framing, photorealistic luxury magazine cover quality, no text, no logos, no watermarks. An East Asian woman in her late 20s, fair porcelain skin with natural texture, a sleek sharp chin-length bob cut with a glossy plum-copper colour gloss and a subtle warm saffron highlight catching the light, razor-clean blunt ends and a precise side part, minimal refined makeup, strong editorial gaze into the camera; wearing a sculptural porcelain-cream top with a deep emerald silk accent at the shoulder. The haircut and colour are the hero: the sharp bob silhouette, glass-like healthy shine and plum-copper tones are clearly visible and razor-sharp; no hat, no hands near the face, no props. Set in a quiet portrait corner of the Celusa atelier: deep aubergine-ink seamless backdrop (#1E1327 fading to #0C0811), a blurred tall brass wall sconce glowing warm amber and a hint of oxblood velvet curtain far behind, subject sharply separated from the dark backdrop, crisp hair detail, natural relaxed posture.

- **Avoid (extra):** messy or uneven bob ends, clown-bright neon orange hair, faded unnatural wig, hair covering one eye completely, hands in frame.
- **Accept when:** the bob cut is sharply tailored and the plum-copper gloss looks expensive, giving the Lookbook a bold colour finale.

---

### IMG-14 — Transformation: Before (`transform-before`)

- **Aspect / master:** 4:5 portrait · ≥2400×3000 (or agreed 1:1; keep same for both)
- **References:** SET-B; pose should be repeated exactly for After
- **Alt text:** “Before photo of a model with grown-out hair and an untrimmed beard, ready for a Celusa sitting.”

> Editorial "before" portrait photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K key light from camera-left and gentle saffron-amber rim light from behind-right, deep berry-black shadows, rich natural skin tones with visible texture, refined saturation, subtle 35mm film grain; 4:5 vertical portrait, 85mm lens at f/2.8, photorealistic high-end campaign quality, no text, no logos, no watermarks. A Mediterranean man in his early 30s, olive skin, thick dark wavy hair grown out for three to four months and completely unstyled: slightly unruly and puffy at the sides and back, uneven fringe, natural oils and no product; a full dense dark beard grown untidy with a soft fuzzy cheek line and stray hairs on the neck; relaxed neutral expression, no smile; wearing a plain charcoal crewneck sweatshirt with no logos. He is centered chest-up in a quiet portrait corner of the Celusa atelier: deep aubergine-ink seamless backdrop (#1E1327 fading to #0C0811), a blurred tall brass wall sconce glowing warm amber and a hint of oxblood velvet curtain far behind. Shoulders square to camera, head level, looking straight into the lens, soft even warm key light, Saffron rim light on the right shoulder, framing with equal margins above the head and at the shoulders, sharp focus on hair and beard texture, natural honest unretouched look.

- **Avoid (extra):** fake-looking wig, cartoonishly messy hair, dirty/greasy or unhygienic appearance, exaggerated frown or sadness, head tilted, hands in frame.
- **Accept when:** he looks like a normal, handsome client overdue for a cut — not a caricature — and the framing is clean enough to replicate exactly.

---

### IMG-15 — Transformation: After (`transform-after`)

- **Aspect / master:** 4:5 portrait · identical pixel dimensions to `IMG-14`
- **References:** `IMG-14` (primary — edit/inpaint this exact image)
- **Workflow:** use the edit/inpaint/instruction feature on the accepted `IMG-14`. Change **only** hair + beard grooming. Keep face identity, expression, pose, head size/position, shoulders, charcoal sweatshirt, backdrop, lighting, shadows, grain and crop identical. If your tool cannot edit, paste the standalone prompt and then align both images manually in an editor and verify overlay.
- **Edit instruction (use first):** “Keep this exact person, face, pose, shoulders, charcoal crewneck, framing, camera angle, background and lighting unchanged. Change only his grooming: give him a precision taper on the sides and back blending cleanly into a textured swept-back top with soft natural movement and a defined shape; sculpt his beard into a neat fuller shape with a crisp cheek line, clean jaw line and tidy neckline. Calm confident neutral expression. Photorealistic, same colors and grain.”
- **Standalone prompt (only if edit is unavailable):**

> Editorial "after" portrait photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K key light from camera-left and gentle saffron-amber rim light from behind-right, deep berry-black shadows, rich natural skin tones with visible texture, refined saturation, subtle 35mm film grain; 4:5 vertical portrait, 85mm lens at f/2.8, photorealistic high-end campaign quality, no text, no logos, no watermarks. The same Mediterranean man in his early 30s, olive skin, now after a precision Celusa grooming session: thick dark wavy hair freshly shaped into a clean taper on the sides and back blending smoothly into a textured swept-back top with soft natural movement and a defined silhouette; a full dense dark beard sculpted into a neat shape with a crisp cheek line, clean defined jaw line and tidy neckline, edges immaculate; calm confident subtle expression, neutral relaxed mouth; wearing the same plain charcoal crewneck sweatshirt with no logos. Centered chest-up in the same quiet portrait corner of the Celusa atelier: deep aubergine-ink seamless backdrop (#1E1327 fading to #0C0811), blurred tall brass wall sconce glowing warm amber and a hint of oxblood velvet curtain far behind. Shoulders square to camera, head level, looking straight into the lens, soft even warm key light, Saffron rim light on the right shoulder, identical framing/margins to the before portrait, crisp hair and beard detail, natural skin texture, honest premium finish.

- **Avoid (extra):** changing his face/age/skin tone, different sweatshirt or background, different head size or camera distance, over-styled greasy hair, different beard shape than described.
- **Accept when:** overlay test in an editor shows eyes, nose, mouth, shoulders, sweatshirt and backdrop line up (within a few pixels) with `IMG-14`; the grooming upgrade is dramatic and clearly visible at 4:5 card size.

---

### IMG-17 — Barber-02 / BARBER-B (`barber-02`)

- **Aspect / master:** 3:4 portrait · ≥2000×2667
- **References:** `IMG-02` (environment/color), `IMG-16` (team lens/lighting/crop reference)
- **Alt text:** “Portrait of {Name}, {role} at Celusa, standing in the atelier in a dark apron.”

> Editorial portrait photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K key light from camera-left, saffron-amber rim light from behind-right, deep berry-black shadows, rich natural skin tones with visible texture, refined saturation, subtle 35mm film grain; 3:4 vertical portrait, 85mm lens at f/2.2, photorealistic high-end campaign quality, no text, no logos, no watermarks. A confident Black woman barber in her late 20s, deep dark skin with natural glow and visible pores, natural coily hair pulled back into a neat low bun, small gold stud earrings, warm approachable half-smile; charcoal shirt under a deep emerald canvas barber apron, sleeves rolled to the elbows, no logos. She stands in a three-quarter body pose, centered, body angled slightly toward camera-right, arms relaxed, one hand lightly holding a folded cream linen towel or resting at her side, looking into the camera; inside the luxurious Celusa atelier at night: a deep emerald velvet wall panel behind her beside lacquered oxblood panelling, a warm brass wall sconce glowing amber and the edge of a tall arched brass mirror softly blurred, dark herringbone floor barely visible, same lighting, lens, framing and grade as the rest of the team portrait series.

- **Avoid (extra):** hands on hips, exaggerated corporate headshot smile, extra people, emerald apron blending into wall so it disappears — keep clear separation/rim light, brand patches.
- **Accept when:** she reads as a real senior barber with warmth and authority, and the portrait sits seamlessly beside `IMG-16`.

---

### IMG-18 — Barber-03 / BARBER-C (`barber-03`)

- **Aspect / master:** 3:4 portrait · ≥2000×2667
- **References:** `IMG-02` (environment/color), `IMG-16` (team lens/lighting/crop reference)
- **Alt text:** “Portrait of {Name}, {role} at Celusa, standing in the atelier in a dark apron.”

> Editorial portrait photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K key light from camera-left, saffron-amber rim light from behind-right, deep berry-black shadows, rich natural skin tones with visible texture, refined saturation, subtle 35mm film grain; 3:4 vertical portrait, 85mm lens at f/2.2, photorealistic high-end campaign quality, no text, no logos, no watermarks. A calm, distinguished East Asian man barber in his early 40s, short black hair with a touch of silver at the temples, clean-shaven, warm subtle smile, kind focused eyes; cream shirt under a deep oxblood canvas barber apron, sleeves rolled to the elbows, no logos. He stands in a three-quarter body pose, centered, body angled slightly toward camera-left, arms relaxed with hands loosely clasped in front at waist height, holding a fine-tooth comb and steel shears neatly in one hand, looking into the camera; inside the luxurious Celusa atelier at night: lacquered oxblood panelled wall behind him, a tall arched brass mirror with warm brass sconce glow softly blurred, dark herringbone floor barely visible, deep rich shadows, crisp focus on his face, hair, apron and tools, same lighting, lens, framing and grade as the rest of the team portrait series.

- **Avoid (extra):** tools pointing at camera, bent scissors, extra fingers around tools, overly stern face, generic suit, cluttered background.
- **Accept when:** he embodies old-world craftsmanship and calm authority; tools are anatomically clean; the portrait matches `IMG-16`/`IMG-17`.

---

### IMG-19 — Barber-04 / BARBER-D (`barber-04`, optional fourth barber)

- **Aspect / master:** 3:4 portrait · ≥2000×2667
- **References:** `IMG-02` (environment/color), `IMG-16` (team lens/lighting/crop reference)
- **Alt text:** “Portrait of {Name}, {role} at Celusa, standing in the atelier in a dark apron.”

> Editorial portrait photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K key light from camera-left, saffron-amber rim light from behind-right, deep berry-black shadows, rich natural skin tones with visible texture and light freckles, refined saturation, subtle 35mm film grain; 3:4 vertical portrait, 85mm lens at f/2.2, photorealistic high-end campaign quality, no text, no logos, no watermarks. A creative woman barber in her mid-30s, fair skin with light freckles, copper-auburn hair tied back in a low ponytail with a few loose strands framing her face, small silver hoop earrings, confident warm expression; ink-black shirt under a charcoal canvas apron with a subtle saffron stitch detail, sleeves rolled, no logos. She stands in a three-quarter body pose, centered, body angled slightly toward camera-right, arms relaxed, one hand resting lightly against a dark wooden counter edge out of focus, looking into the camera with a slight knowing half-smile; inside the luxurious Celusa atelier at night: deep ink-green wall with an oxblood velvet curtain edge behind her, warm brass sconce bokeh, dark herringbone floor barely visible, deep rich shadows, crisp focus on her face and freckles, same lighting, lens, framing and grade as the rest of the team portrait series.

- **Avoid (extra):** overdone freckles/makeup, mismatched apron color, extra hands, stiff pose, hair merging with background.
- **Accept when:** she adds a distinct creative energy while still feeling like part of the same team photo session.

---

### IMG-03 — Interior Detail / Still Life (`interior-detail`)

- **Aspect / master:** 4:5 portrait · ≥2000×2500
- **References:** `IMG-02` (materials, palette, light)
- **Alt text:** “Close-up still life of a leather chair, brass lamp and amber tonic bottle on a stone vanity inside the Celusa atelier.”

> Editorial interior still-life photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K practical lighting, deep berry-black shadows, refined saturation, subtle 35mm film grain; 4:5 vertical composition, 85mm macro lens at f/2.8, photorealistic high-end hospitality campaign quality, no text, no logos, no watermarks. A tactile close-up still life on a cream veined marble vanity ledge inside the opulent Celusa atelier: a round antique brass tray holding an unbranded amber glass tonic bottle with a simple blank label, a dark horn comb, a neatly folded cream linen towel and a small pair of polished steel shears; behind the tray, the curved arm of an oxblood leather barber chair with brass studs, a warm brass wall sconce glowing amber, and a soft, coherent reflection in a tall arched antique brass mirror; a hint of emerald velvet drape falling softly out of focus in the background. Low side-back light from the right creates glinting highlights on glass, brass and leather with deep berry-black shadows; shallow depth of field; vertical composition with the glass bottle, comb and towel as the hero cluster in the upper-middle third (safe for an arch-top crop), rich tactile material texture, calm luxurious mood, no people, no hands.

- **Avoid (extra):** readable labels or gibberish text on bottles, clutter, water droplets, fruit/food, generic spa stones, towels folded like a hotel ad, extra reflections.
- **Accept when:** materials look touchable and expensive, palette matches `IMG-02`, and the upper-middle area looks intentional inside an arch mask.

---

### IMG-20 — Tools & Products Flat-lay (`tools-flatlay`)

- **Aspect / master:** 3:2 landscape · ≥3000×2000
- **References:** `IMG-02` (materials, palette, light)
- **Alt text:** “Overhead still life of barber shears, comb, clippers and amber tonic bottles arranged on oxblood marble in the Celusa atelier.”

> Editorial still-life photograph for Celusa, concept "A Jewel Box After Dark": cinematic, tactile, modern-opulent; palette anchored in ink black (#0C0811), oxblood lacquer (#7A1426), emerald (#0B4438), saffron amber (#E9A93B) and porcelain cream (#F4EBDD); warm 2700K side lighting, deep berry-black shadows, refined saturation, subtle 35mm film grain; 3:2 landscape, 50mm lens at f/5.6, photorealistic high-end grooming campaign quality, no text, no logos, no watermarks. An overhead editorial flat-lay of master barbering tools arranged with intention on a deep oxblood-red veined marble surface inside the Celusa atelier: a pair of polished steel barber shears with two finger rings, a matte black professional clipper with no visible branding, a dark horn comb, a folded cream linen towel, two unbranded amber glass tonic and pomade bottles with blank labels, and the curved edge of a round brass tray with a small folded emerald velvet cloth. Low-angle warm side light from the left creates long soft shadows and glinting highlights on steel, brass, glass and stone; generous clean negative space on the upper-left third for optional text overlay; crisp texture on every object, balanced asymmetric composition, luxurious masculine-craft mood, no hands, no people, no readable text anywhere.

- **Avoid (extra):** visible brand logos on clippers/bottles, modern plastic packaging, scattered hair clippings, messy arrangement, bright white studio background, fake-looking metal, extra scissor rings.
- **Accept when:** it looks like an editorial magazine still life, objects are anatomically believable, and the oxblood marble + amber + brass palette matches the site.

---

## 5. Video Prompt Pack

### VID-01 — Hero Film (`hero-film`) · 8–12s silent seamless loop

- **Placement / use:** Hero background on desktop only when connection/device/motion preferences allow; static `IMG-01` poster otherwise.
- **Specs:** 16:9 · 1920×1080 minimum (2560×1440 preferred) · 24fps filmic motion · 8–12 seconds · **no audio track** · single continuous take · seamless loop feel · ≤12 MB loop (target ≤8 MB), H.264 MP4 + WebM VP9, faststart.
- **Primary method — image-to-video from approved `IMG-01`:**

> Animate this exact still photograph into a 10-second cinematic live-action hero shot for Celusa, concept "A Jewel Box After Dark". Keep the exact same barber, client, faces, wardrobe, oxblood-and-emerald atelier, marble counter and amber lighting. The barber, leaning in from the right, continues a slow, precise haircut on the seated client: one careful, confident snip of the steel shears through a clean section of dark hair while the fine-tooth comb holds the hair steady; a few loose strands drift down slowly through the warm amber light. The barber's expression stays focused and calm; the client remains relaxed, eyes softly closing once. Camera: very slow, smooth lateral dolly to the right combined with a gentle push-in, 50mm lens look, shallow depth of field with creamy bokeh; the left 45% of the frame stays deep, dark, uncluttered negative space for the headline overlay. Warm 2700K key light, saffron-amber rim light, deep berry-black shadows, faint atmospheric haze and a tiny hint of warm steam drifting in the deep background, rich cinematic color grade, subtle 35mm film grain, 24fps filmic motion. Mood: calm, masterful, intimate, luxurious. Single continuous take, no cuts, no zoom pumping, no camera shake; end on a composition close to the starting frame for a seamless loop. Silent, no dialogue, no music.

- **Text-to-video fallback (only if image-to-video is unavailable):**

> Cinematic 10-second live-action hero film for Celusa, concept "A Jewel Box After Dark": in a luxurious oxblood-and-emerald grooming atelier at night, a skilled male barber in his mid-30s (medium olive skin, short dark textured hair, neatly trimmed short beard, charcoal rolled-sleeve shirt, dark ink/oxblood canvas apron) leans in from the right side of the frame and slowly, precisely cuts the dark hair of a seated male client in his early 30s (Southeast Asian, light-medium warm skin, thick dark hair, short dark beard, charcoal cape over cream knit crewneck) in an oxblood leather barber chair. One careful snip of steel barber shears, a few dark hair strands drifting through warm golden light, the comb steady; warm brass sconces, blurred arched antique mirror, marble counter with unbranded amber bottles, faint haze and a whisper of steam in the deep background. Camera performs an extremely slow, smooth lateral dolly to the right with a gentle push-in, 50mm lens, shallow depth of field; the barber and client stay on the right 55% of the frame, leaving the left 45% as dark, soft, uncluttered negative space. Warm 2700K key light, saffron-amber rim light, deep berry-black shadows, rich cinematic color grade, subtle film grain, 24fps, single continuous take, no cuts, no zoom pumping, no camera shake, loop-friendly composition, silent, no audio, no text, no logos, no watermarks.

- **Video negative prompt (use if supported):**

> morphing face, identity change, face swap, warping hands, extra fingers, missing fingers, hands merging with tools, scissors melting, scissors changing shape, extra scissor rings, comb bending, comb disappearing, flickering lights, sudden camera shake, fast cuts, zoom pumping, jitter, warping background, changing wardrobe, extra people entering frame, text, letters, logo, watermark, subtitles, captions, audio, speech, music, crowd, color shift, low resolution, blurry face, interpolation ghosting, duplicated tools, distorted mirror, uncanny smile, lip movement.

- **Acceptance:** BARBER-A and CLIENT-A remain unmistakably the same people from `IMG-01` for all 10 seconds; hands/tools never warp; lighting/color stays locked; start and end frames crossfade or cut cleanly to loop; the left side stays usable for headline overlay; no audio stream; web export hits size budget.

### Optional Video Inserts (not required for v1; use only if you want extra B-roll for reels/portfolio pages)

- **VID-OPT-01 — Shears macro (4s loop, 16:9):** “Extreme slow-motion macro insert for Celusa: polished steel barber shears close cleanly through a section of dark hair held taut over a fine-tooth comb; individual hair strands drift through warm amber light; deep emerald and ink bokeh background with a soft brass glow; camera locked-off macro, 100mm lens, shallow depth of field, 120fps slow-motion feel, rich 35mm film grain, no hands beyond fingertips, no text, no logos, no audio, seamless 4-second loop.” *Avoid: melting blades, extra rings, hair clipping through scissors, warping fingers.*
- **VID-OPT-02 — Hot towel steam (4s loop, 16:9):** “Slow-motion cinematic insert for Celusa: a barber’s hands unfold a steaming cream linen towel over a marble vanity beside an oxblood leather chair; delicate warm steam curls up through a shaft of saffron-amber light, deep berry-black shadows, blurred brass sconce and emerald velvet in the background; locked-off close-up, 50mm lens, shallow depth of field, 120fps slow-motion feel, subtle film grain, no text, no logos, no audio, seamless 4-second loop.” *Avoid: towel morphing, hands warping, smoke replacing steam, text/logos.*

---

## 6. Non-Photographic Assets (How to Produce)

These are **not** generated as AI photos; prompts are included only where optional exploration helps.

- **BRD-01 Wordmark + monogram:** Build as vector in Figma/Illustrator. Wordmark = `CELUSA` set in Fraunces (opsz 144, weight ~600, tracking -0.04em to -0.05em), converted to outlines, with a subtle custom swash/ligature on the `C` or `S`; export SVGs in Porcelain `#F4EBDD`, Ink `#0C0811`, Oxblood `#7A1426`, Saffron `#E9A93B`. Monogram = interlocking `C` in an arch/circle drawn with 2–3px strokes. **Optional AI monogram exploration only (redraw as vector before use):** *“Flat vector logo exploration: a minimal editorial monogram of an interlocking letter C inside a simple arch/circle seal, saffron amber (#E9A93B) on oxblood lacquer (#7A1426), influenced by high-contrast serif curves like Fraunces, clean geometric linework, balanced negative space, centered, no gradients, no shadows, no 3D, no barber pole, no scissors, no skull, no banner, no extra letters, no text.”*
- **BRD-02 Favicon/app icons:** Saffron `C` monogram on Oxblood-700 roundel; export `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` 180×180, `icon-192.png`, `icon-512.png`; verify 16px legibility. Add `site.webmanifest` (name `Celusa`, short_name `Celusa`, theme/background `#0C0811`, display `standalone`).
- **BRD-03 OG / social cover:** Composite in Figma/Canva/HTML at 1200×630 JPG using approved `IMG-01` dark left area, wordmark top-left, headline “The art of arriving.”, small horizontal ribbon stripe in Oxblood/Saffron/Emerald/Cobalt. Keep text legible at 300px wide thumbnail.
- **FNT-01 Fonts:** Download licensed WOFF2 files from Google Fonts (SIL OFL) for Fraunces variable/roman+italic, Archivo variable, DM Mono 400/500; subset Latin; include OFL license files; total ≤180KB. Or use owner-supplied licensed files.
- **Celusa Ribbon, Seal, Comb Rule, Icons, Cursor, Grain, Tickets, Map overlay:** Code-generated in SVG/CSS/Canvas per `DESIGN.md` Section 4.5/8.3 — no generation prompts needed.

---

## 7. QA & Acceptance Checklist (Run Before Accepting Any Generated Asset)

- [ ] **Palette:** oxblood, emerald, ink, saffron amber, porcelain and optional coral/cobalt present per prompt; no neon, no flat gray, no generic teal-orange grade.
- [ ] **Identity continuity:** BARBER-A is the same person in `IMG-16`, `IMG-01`, `VID-01`, `IMG-04`–`IMG-07`; CLIENT-A consistent across `IMG-01`/`VID-01`/`IMG-04`–`IMG-07`; SET-A recognizable across all atelier images.
- [ ] **Lookbook consistency:** all six portraits share the SET-B backdrop, light direction, lens/framing and grade; the named haircut/beard/colour is unmistakably the hero of each card.
- [ ] **Hands & tools:** five fingers per hand visible/correct; shears have two finger rings and straight blades; comb teeth even; razor blade straight; no melting/fusing.
- [ ] **Faces & skin:** natural texture, symmetrical believable eyes, no plastic/waxy skin, no uncanny smiles or extra teeth, expressions match the brief (calm/confident/warm).
- [ ] **Text & logos:** zero lettering, watermarks, logos, labels, signage, or gibberish on bottles/towels/shelves; check at 100% and at thumbnail size.
- [ ] **Reflections & physics:** mirror reflections match the scene; shadows fall consistently; hair strands/steam behave naturally.
- [ ] **Framing:** arch-safe focal area for portrait cards (Craft, Lookbook, Team); clean dark negative space in the left 45% of Hero still/film; correct aspect ratio.
- [ ] **Resolution:** long edge ≥2400px (hero ≥2560px wide; flat-lay ≥3000px wide); sharp at 100%; upscaled with no artifact amplification.
- [ ] **Before/After alignment:** overlay test — eyes, nose, mouth, shoulders, sweatshirt and backdrop align; ONLY hair and beard grooming differ.
- [ ] **Video:** 8–12s, 16:9, 24fps, silent, no cuts/shake/morphing; identity locked; loop clean; encoded H.264 MP4 + WebM VP9, faststart, ≤12 MB (target ≤8 MB), poster `IMG-01` matches first frame.
- [ ] **Honesty:** copy/alt/captions describe what is shown; no generated image is labeled as a real client result or real staff unless replaced by real photography for a live business; portfolio demo uses the approved concept-cast framing.
- [ ] **Files:** finals exported to the names in `DESIGN.md` Section 16.1, masters saved in `_masters/`, generation log updated with tool, seed, prompt version and reference images.

---

## 8. Prompt Version Log

| Version | Date | Notes |
|---|---|---|
| 1.0 | 2026-12-19 | Initial complete image + video prompt pack with SET-A/SET-B, cast tokens, generation order, QA checklist and non-AI asset notes. |

*End of ASSET-PROMPTS.md*
