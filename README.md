# Novra AI

The Applied AI Engineering & Consulting homepage is at `/`. Its case studies, engagement pricing and engineering portfolio are available at `/#case-studies`, `/#pricing` and `/#work`. The original hotel enquiry and revenue recovery homepage is at `/hotel-reservations`; its product, pricing, demo and legal routes still use their original URLs. Hotel product pricing at `/pricing` is separate from consulting pricing at `/#pricing`.

## Run and verify

```bash
npm ci
npm run dev
npm run lint
npm exec -- tsc --noEmit
npm run build
```

For browser smoke tests, keep `npm run start -- --hostname 127.0.0.1 --port 3100` running after a production build. In a separate terminal, use Playwright as a temporary test tool:

```bash
PLAYWRIGHT_BROWSERS_PATH=0 npm exec --yes --package=playwright@1.65.2 -- playwright install chromium --only-shell
PLAYWRIGHT_BROWSERS_PATH=0 npm exec --yes --package=playwright@1.65.2 -- sh -c 'node tests/portfolio-smoke.mjs "$(command -v playwright)"'
```

Open [localhost:3000](http://localhost:3000) for local review. Set `PORTFOLIO_URL` if the test server is running somewhere other than `http://127.0.0.1:3100`. The smoke test does not send an email or book an appointment.

## Update the consulting offer

Edit `data/consulting.ts` for audiences, services, featured commercial case studies and engagement pricing. The contact form uses the engagement names as its project options. The discovery CTAs share the Calendly link in `lib/site.ts`. Keep consulting terms and pricing separate from the hotel product policies and `/pricing`.

## Add a project

1. Add an entry to `projects` in `data/portfolio.ts` with a unique ID, title, icon, description, and any verified categories. The showcase renders and filters it automatically.
2. Add the verified `problem` and `solution` to enable the case-study disclosure. Include `capabilities`, `stack`, `status`, or an evaluation sample only where those details can be published. Omit unconfirmed information.
3. For an interactive demo, set `demo` to an existing demo ID or add a new `DemoId` with synthetic fixtures in `data/demos.ts`. Include an input, human-readable result, and JSON output for each sample. Add it to `playgroundModes` only if it should also appear in the main playground, and extend `tests/portfolio-smoke.mjs` as needed.

Project demos run in the browser against deterministic fixtures. No model credentials, customer records, or external AI service are involved. The contact form prepares a mailto draft and offers copy-and-paste; it does not transmit form data. Calendly is configured in `lib/site.ts`. Technology icons are a local subset of [Simple Icons](https://simpleicons.org/).

## Restore the hotel homepage

The original content lives in `components/HotelReservationsPage.tsx`. To make it the homepage again, replace `app/page.tsx` with:

```tsx
import HotelReservationsPage, { hotelMetadata } from "@/components/HotelReservationsPage";

export const metadata = hotelMetadata("/");
export default HotelReservationsPage;
```

Set `site.hotelPath` to `/` in `lib/site.ts` so the hotel brand links point home, remove the now-duplicate `site.hotelPath` entry from `app/sitemap.ts`, and change `/hotel-reservations` to redirect permanently to `/`. If the consultancy and portfolio should remain available, move the current homepage to a separate route first, update its canonical and Open Graph URLs, and add the new route to the sitemap. Rebuild and verify `/`, `/hotel-reservations`, and `/contact#book-a-demo`.
