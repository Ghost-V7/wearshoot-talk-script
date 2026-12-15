> **Team:** the script is in **[SCRIPT.md](SCRIPT.md)**. To practise, download the **[PDF](WearShoot-Talk-Script.pdf)** or the **[PowerPoint](WearShoot-Talk-Practice.pptx)** (open the file, then press the download button).

# Idea to paying customers

A 27-slide live presentation for three speakers (about 30 minutes), built in Next.js.
It tells the real WearShoot story: an idea on Sunday 29 November 2026, live on wearshoot.com on Monday night, and the honest story of finding the first customers after that.
The point for the class: AI agents write the code now, but you still have to know every step from research to customers.

| Part | Slides | Speaker | What it covers |
|---|---|---|---|
| Opening | 1–2 | All three | The product and the one-week timeline |
| 1. Research | 3–10 | Vivan | The problem (drag the photo), competitors, who owns the market, the gap, what people search, go or no-go, picking the name and domain |
| 2. Build | 11–17 | Vikam | The stack, our workbench of tools, the two days of commits on Bitbucket, a tour of the real site, payments and security, testing and debugging with agents |
| 3. Launch | 18–25 | Rahul | One-command deploy, the launch-ready checklist, free tools for Google, marketing made with code, the AI marketing agent, launch week honestly and plan B (partners), results |
| Finale | 26–27 | All three | The 18-step path on one page, questions with a QR code to wearshoot.com |

## Run it

```bash
pnpm install
pnpm build && pnpm start      # use this on the day (faster, smoother)
# or: pnpm dev                # while editing
```

Open http://localhost:3000.

## Fill these in first

All in `src/deck/config.ts`:

- `SPEAKERS`: our three names (Vivan, Vikam, Rahul).
- `PAYING_SUBSCRIBERS` and `SIGNUPS`: the real numbers on the day, from /admin. Count only people from outside, not your own test payments. They show on slide 25.
- `GOAL`: the target on slide 25 (8 paying customers and 20 sign-ups by 31 December). It is shown as a goal, never as a result.

## Where the facts come from

Everything on the slides comes from the real WearShoot project: the commit history on Bitbucket, our competitor teardown, our deploy and launch checklists, the marketing agent's reports, and the admin page for the numbers. Keep it that way when you edit.

Not on the slides, on purpose: server details and logins, the names of accounts on the outreach list, seller contact details, and how the image engine works inside.

## Practise

- **[SCRIPT.md](SCRIPT.md):** the full script to read on GitHub.
- **[WearShoot-Talk-Script.pdf](WearShoot-Talk-Script.pdf):** the script with a picture of each slide. Best on a phone.
- **[WearShoot-Talk-Practice.pptx](WearShoot-Talk-Practice.pptx):** all 27 slides as pictures, with the script in the speaker notes. Practise in presenter view, then practise the clicks on the real deck.
- **[WearShoot-Talk-Script.docx](WearShoot-Talk-Script.docx):** the same script in Word.

The script lives in `src/deck/script.ts`. Press N in the deck for notes, or P for the presenter window.

## On the day

1. Connect the projector and **extend** the display, don't mirror it.
2. Open the deck, drag it to the projector and press **F** for fullscreen.
3. Press **P** to open the presenter window. Keep it on the laptop: it shows your script, what to click, the next slide, and a timer for each speaker.
4. Move with ← →, Space or a clicker. The presenter window and the deck stay in sync.

| Key | Does |
|---|---|
| ← → / Space / PageUp PageDown | Previous / next |
| G | All slides (jump anywhere) |
| N | Script on the slide itself (for practising alone) |
| P | Presenter window |
| F | Fullscreen |
| T | Light or dark theme |
| Esc | Close overlays |

Most slides have something to click. The "Do" line in the presenter view says what and when. The big ones:

- **4, The problem:** drag the line across the photo to compare the seller's photo with the WearShoot result. Pick another product on the right.
- **8, What do people type into Google:** click a keyword to draw its 12-month trend, then "Find the sweet spot" to cross out the crowded words. The search numbers are examples, and the slide says so. To use your real numbers, edit `KEYWORDS` in `src/slides/naming.tsx`.
- **10, Name it:** plays by itself: the chat with Claude, then the domain checks, then "Bought 5:42 pm". Press Replay to run it again. The taken or free results are real domain records, checked 12 December 2026.
- **13, Our workbench:** the editor plays a real task from Friday 4 December (monthly plans with autopay: the real files, 13 files, +682 lines). The tools list has logos from `public/logos`. Replay runs it again.
- **15, What two days built:** Laptop scrolls the real home page by itself (scroll or click to stop it). Phone shows the mobile site. Live site opens wearshoot.com inside the slide.
- **16, Taking money, safely:** Payments shows the order flow. Security lists six risks; click each one to show the fix.
- **17, Test like a customer:** plays by itself. Claude in Chrome runs the launch checks, one fails (the real cache bug from 30 November), Claude Code fixes it, deploy, test again, then "Ready to launch".
- **20, Ready to launch:** twelve real checks tick themselves. The WhatsApp button turns red (it really had no number at launch); click "Fix it".
- **21, Free tools:** switch between the three tools, then click "Use it live" to use the real calculator inside the slide.
- **22, Marketing:** the reel plays on the phone. Click a post to enlarge it, and click again to close it.
- **23, An AI agent ran our marketing:** channels light up one by one. Click any channel to see what the agent did there and what happened. WhatsApp and LinkedIn show a lock: our rule was not to post there.
- **24, Launch week, honestly:** the real numbers and the lesson. Switch to "Plan B: partners" and drag the slider.

## Edit it

- **What you say:** `src/deck/script.ts`.
- **Slide order and titles:** `src/deck/outline.ts`.
- **The slides:** `src/deck/slides.tsx` lists the 27 in use. The new interactive ones are in `src/slides/extra.tsx`, `src/slides/naming.tsx`, `src/slides/workbench.tsx` and `src/slides/growth.tsx`. The before and after photos are listed in `src/slides/media.tsx`.
- **Slides that were cut:** the 38-slide version's other slides (PRD, server size, domain, search demand, SEO, outreach and more) are still in `src/slides/` (`opening`, `research`, `build`, `launch`, `finale`). To bring one back, add it to `slides.tsx`, `outline.ts` and `script.ts`.
- **Photos and videos:** `public/inputs` (sellers' phone photos), `public/work` (WearShoot results), `public/video` (the reel and the site demo), `public/shots` (screenshots of wearshoot.com and the Instagram posts, taken 10 December 2026).

## Before you present

- Check the prices on slide 5 (competitors) and the plans on slide 25 against the live sites. Prices change.
- The screenshots show the Christmas sale banner. If the site has changed by the day, retake them into `public/shots`.
- **Wi-Fi:** only "Live site" (slide 15) and "Use it live" (slide 21) need internet, and so does scanning the QR code. Everything else runs offline, so if the Wi-Fi is bad, stay on the screenshots.
- The earlier deck ("Idea to live website") is unchanged in `../PPT`.
