# Purple Client Onboarding

The client onboarding presentation as a web app: what Alex walks a new client through after they sign. Built from the original "Client Onboarding Guide" PowerPoint, with Alex's corrections.

## Run it

```bash
npm install
npm run dev
```

Then open <http://localhost:3100>.

## Use it

- The menu on the left jumps to any slide. Right arrow or space moves forward, left arrow goes back, 1 to 9 jump.
- **Present full screen** (or F) hides the menu and scales the slide to the screen, like a PowerPoint. M opens the menu while presenting.
- **Review notes** (or N) shows what changed on the current slide against the original PowerPoint.

## Change the text

All copy lives in `src/lib/slides.ts`, one entry per slide. Each slide's `review` note records what differs from the original deck.

## Icons

The icons are Purple's custom duotone set. The source sheet is `design/icons/purple-icon-sheet.png` (a 4 x 4 grid). To replace them, save a new sheet with the same name and order and run:

```bash
python -I design/icons/slice-icons.py
```

It cuts every icon into a transparent PNG in `public/icons/`.

## Check it

With the dev server running, `node qa/shots.js` screenshots every slide at four screen sizes and reports any slide that does not fit or any text under 18px. The QA scripts use Playwright and sharp from other local Purple projects, so they only run on this machine as they are.
