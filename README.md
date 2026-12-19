# Kunal & Stuti — Wedding Invitation

A mobile-first wedding invitation: one tall page of 9:16 cards that guests scroll on
their phone, rebuilt from `Reference assets Weeding guide.pdf`.

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
```

Open it on a phone (or a 390×844 device frame in DevTools) — every card is sized to
fit one phone screen.

## The cards

| # | Card | What moves |
|---|------|-----------|
| 1 | Shri Ganesh + shloka | shloka fades in **word by word**; the painting eases in |
| 2 | Rolled scroll, `K ∣ S` monogram | **tap** the scroll to unroll it and rose petals shower down; **tap the date** to download a calendar invite |
| 3 | With the blessings of | bells drop in, lotuses rise |
| 4 | The families | artwork grows in, names rise |
| 5 | The celebrations | **swipe** the row sideways, **tap** a card to open it full screen |
| 6 | Pre-wedding shoot | **swipe** the row sideways |
| 7 | RSVP | names and numbers rise in |
| 8 | The venue | **tap** "Open in Google Maps" |

## Editing the details

Everything editable lives in **`lib/data.ts`** — names, dates, times, venues, colour
themes, RSVP contacts, the shloka. Change a value and the card updates.

### Adding the pre-wedding photos

1. Drop the image files into `public/photos/`.
2. List them in `preWeddingPhotos` in `lib/data.ts`:

```ts
export const preWeddingPhotos: Photo[] = [
  { src: "/photos/01.jpg", alt: "Kunal and Stuti" },
  { src: "/photos/02.jpg" },
  // ...
];
```

Any entry left as `{}` renders as a clearly marked empty frame, which is what the six
slots show today — no photos were supplied.

### Still to fill in

- **RSVP phone numbers** — `rsvp.contacts` in `lib/data.ts`. Each empty `phone`
  renders a dashed *add number* chip so nothing silently ships as a fake number.
  Filling one in turns it into a tappable `tel:` link.
- **Function times** — only "11th morning" (Haldi) and "11th night" (Sangeet) were
  specified. The rest follow the reference card's timings; confirm or change them.
- **Colour themes** — carried over from the reference card. Swap `theme.dots` and
  `theme.label` for your own dress codes.

## The artwork

Every piece of art is **cut out of the reference PDF** — nothing was generated,
redrawn or replaced. `public/art/` holds the cut-outs:

| File | Cut from |
|------|----------|
| `ganesh-card.webp` | card 1, with the printed shloka lifted off so it can be set live |
| `scroll-floral-tl/br.webp`, `scroll-rod.webp` | card 2 |
| `petal-1…8.webp` | the guide PDF's own "Tap the scroll, petals fall" frame |
| `blessings-bells.webp`, `blessings-lotus.webp` | card 3 |
| `families-art.webp` | card 4 |
| `fn-mehndi/haldi/sangeet/shubh.webp` | the four function cards |
| `rsvp-art.webp`, `venue-art.webp` | cards 9 and 10 |

The printed sample text was removed two ways: on the flat-cream cards the cream
(`#fbf5e5`) was keyed to transparent and the old text areas erased; on the Ganesh
card, which sits on a watercolour wash, the glyphs were diffusion-inpainted so the
wash behind them stayed intact. The page background is that same `#fbf5e5`, so every
cut-out sits on it seamlessly.

The extraction scripts are in `../_work/` (`extract.py`, `build_cards.py`,
`ganesh.py`, `petals.py`) if any piece ever needs re-cutting at a different crop.

### The petal shower

`PetalShower.tsx` runs when the scroll opens. The eight petals are real cut-outs,
found by connected-component search over the pink pixels of the guide PDF's
petals-falling frame and filtered down to the ones sitting isolated on flat
background. They are the only art in the project that is upscaled (2×) — that
frame is small (540×960), and the petals render at roughly 10–20 px, so they still
have headroom. Tuning lives in the component: `count` (28), `burst` (2.1 s), and
the per-petal ranges in `makePetals`. About half the petals start with a negative
animation delay so the card is already full the moment the scroll opens. The layer
is `pointer-events: none`, is clipped by the card, and renders nothing under
`prefers-reduced-motion`.

### One known mark in the source art

The bottom-right peony on card 2 has a faint vertical seam about 84% across the
flower. That seam is in the reference PDF itself (it appears identically on both
copies of that card, at x=973 of 1164), not something introduced here — the artwork
is reproduced exactly as supplied.
