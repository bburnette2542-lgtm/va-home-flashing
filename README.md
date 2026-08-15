# VA Home — Pella flashing set

Design-intent flashing details for a Pella nail-fin window in a mixed wall:

- DensGlass + Master Wall SuperShield / Rollershield
- 3″ polyiso
- Knight Wall 150 above, brick wainscot with 15° rowlock below
- Shop brakes: F-JAMB, F-HEAD, F-LINE (one 4×6 @ 15° piece used as F-SILL with end dams and as F-TRANS at siding-to-masonry)
- Metal tied back into the WRB per Master Wall RSLAB (wet Rollershield → SuperiorShield tape → top coat)

**Not for construction without design-team review.**

## Review in the browser

This is a TanStack Start app. After it is imported to Vercel (or run locally), open the site and use the top tabs:

- **3D model** — orbit the wall, labels on/off, zoom
- **Sill / Jambs / Head** — 2D plates
- **Shop brakes** — F-JAMB, F-HEAD, F-LINE
- **Sequence / Schedule** — install order and materials

## One-click host (Vercel)

1. Open [vercel.com/new](https://vercel.com/new)
2. Import this GitHub repo
3. Deploy with the defaults (Vite / TanStack Start)
4. Share the Vercel URL with the crew

## Local

```bash
npm install
npm run dev
```

Framework preset is already set for a Vercel production build (`nitro({ preset: "vercel" })` on `npm run build`).
