# Portfolio content map

## Text and navigation

- `src/config/portfolio.js` contains Hemant Sharma’s profile, résumé links, projects, skills, education, work experience, honors, certifications and community roles.
- `src/components/canvas/rooms/Studio/contentData.js` maps shared entries to devices. The gallery and studio preload lists use this data.
- `index.html` contains static metadata and the text version. Keep it in sync with résumé edits.
- `src/hooks/useDocumentMeta.js` updates titles and descriptions by room.
- `src/components/ui/ScreenReaderOverlay.jsx` supplies room navigation and accessible descriptions.
- `src/components/canvas/corridor/CorridorDecorations.jsx` contains the corridor frame captions.
- Keep the original MIT notice and ITom credit in `LICENSE`.
- The room identifiers are `gallery`, `studio`, `about` and `contact`. Edit `ROOM_NAMES` to change their labels.

## Artwork

Paths below are relative to `public/`. Most textures pair a pencil sketch with a `_painted` colored-pencil version. The entrance doors use `_sketch` and `_painted`.

| Files | Dimensions and content |
|---|---|
| `textures/corridor/avatar_anim/1.webp` through `9.webp` | 1024 × 1024 transparent full-body frames |
| `textures/entrance/avatar_window.webp` | 1024 × 1024 transparent window portrait |
| `textures/about/awatarnachmurce.webp` | 1781 × 890 transparent cloud portrait |
| `favico.png`, `og-image.webp` | 256 × 256 icon and 1200 × 630 colored share card. The monochrome preview is `og-image_sketch.webp`. |
| `textures/gallery/*przod.webp` | 1024 × 2048. Project screen at (56, 614), size 912 × 1290. The application draws the card heading. |
| `textures/gallery/*logo.webp` | 256 × 256 transparent marks. Each card uses four. |
| `textures/studio/tvfront_*.webp` | 2048 × 1024 and 1720 × 860. Use `tv_front` with screen rectangles (215, 123, 1280, 666) and (172, 103, 1100, 576). |
| `textures/studio/monitorfront_cert*.webp` | 1024 × 512 and 2048 × 1024. Use `monitor_front` with (44, 39, 936, 414) and (72, 67, 1833, 773). |
| `textures/studio/phonefront_prof*.webp` | 1024 × 2048 and 512 × 1024. Use `phone_front` with (53, 198, 914, 1651) and (20, 92, 449, 824). |
| `textures/about/a4_*.webp` | 600 × 848 summaries of certifications, honors and club roles |
| `textures/about/uowyspa.webp` and `freelancewyspa.webp` | 1372 × 686 and 1351 × 675 islands with PARUL and CRACKTIER lettering |
| `textures/about/*balon.webp` | 512 × 1024 sketches. Preserve the corresponding painted image dimensions. |
| `textures/corridor/doors/drzwisocial.webp` | 1024 × 2048 Highlights door |
| `textures/doors/door_left_*.webp` and `door_right_*.webp` | Technology stickers on both entrance doors |

## Before publishing

Run `npm run build`, then check the four rooms in `npm run preview`. Check both the sketch and hover states, click the islands, and test the GitHub and contact targets. Confirm all text, artwork and metadata agree with the latest résumé.
