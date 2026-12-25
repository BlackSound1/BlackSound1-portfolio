[![Sanity Check](https://github.com/BlackSound1/BlackSound1-portfolio/actions/workflows/sanity-check.yml/badge.svg)](https://github.com/BlackSound1/BlackSound1-portfolio/actions/workflows/sanity-check.yml)

# BlackSound1's Portfolio Website

![screenshot](images/Aug-18-2026-Screenshot.png)

Upon realizing that I should probably have a portfolio, I decided to make one. Not being a frontend -focused dev, I
decided to just make a simple single-page static app using Next.js and some ShadCN components, where applicable.

Deployed At: https://blacksound1-portfolio.vercel.app/

## Features

- My social links
- My work experience
- My projects
- A Research page detailing my research, with embedded PDF
- A Uses page showing what I use
- A Links page showing cool links I found
- A theme selector (themes persist on reload):
  - My own default theme
  - Catppuccin (4 variants)
  - Everforest (2 variants)
  - Nord (2 variants)
  - Gruvbox (2 variants)
  - Sonokai (6 variants)
  - Dracula (2 variants)
- An accent color picker to choose an arbitrary accent color for the site
  (persists on reload)
- A SoundCloud embed of my music. Can be styled by the accent color
  (persistent on reload). Since styling the SoundCloud
  embed requires reloading it after sending a request for a different color,
  there's a checkbox to prevent reloading on
  style change in case you were listening to a song. Won't re-style the embed
  until the checkbox is unchecked.
- A custom 404 page accessed by going somewhere that doesn't exist by manually inputting a bad URL.

## Stack

- Next.js (React meta-framework)
- TypeScript (Language)
- ESLint (Linter)
- Vercel (Host)
- ShadCN (Component library)
- TailwindCSS (Style)
- Node.js (JavaScript runtime)
- PNPM (package manager)
- PostHog (Analytics)
- Prettier (Formatter)
- Just (Command runner)
- EmbedPDF (PDF viewer)
