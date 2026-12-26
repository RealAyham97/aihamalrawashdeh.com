# aihamalrawashdeh.com

My portfolio: websites, dashboards, automations and digital marketing.

**[Visit the site](https://www.aihamalrawashdeh.com)** · [LinkedIn](https://www.linkedin.com/in/aiham-alrawashdeh) · [Request my résumé](https://www.aihamalrawashdeh.com/contact?resume#message)

[![Home page: an eye made of coloured mosaic tiles, over the line "I spot what's broken, then I build what fixes it."](docs/home.jpg)](https://www.aihamalrawashdeh.com)

The eye is made of 2,471 tiles, one for each vehicle on a fleet map I worked on at Gargash Group in Dubai. Scroll, and the same tiles come apart and rebuild as a chart of that fleet.

| Mid-scroll | The fleet, by brand | In Arabic |
| --- | --- | --- |
| ![Tiles flying apart between two scenes](docs/scroll.jpg) | ![The tiles stacked as a 3D bar chart](docs/fleet.jpg) | ![The same chart on the Arabic page, laid out right to left](docs/arabic.jpg) |

## Things to try

- **Ask my résumé a question:** each answer shows its SQL and a chart of my jobs.
- **Type a business name:** a sketch of its website appears, in English or Arabic.
- **Follow every dollar down:** move an ad budget and see visitors, enquiries and cost per customer change.
- **Break the eye:** the button on the home page.

## How it works

- **One mesh, many pictures.** All 2,471 tiles are a single three.js `InstancedMesh`. Each scene is a list of positions, and scrolling blends one into the next. See [`engine.ts`](components/mosaic/engine.ts).
- **It works without the 3D.** Older browsers and computers without a graphics card get flat pictures and never run the 3D engine. If frames stay slow, it lowers the resolution, then switches to the flat version.
- **It respects reduced motion.** With animations turned off, every scene is drawn finished and still.
- **English and Arabic.** The home, service, case study, blog, FAQ and contact pages have Arabic versions with right-to-left layouts.
- **Pages are static.** The contact form is the only server code. It checks every field, escapes HTML and catches simple bots before sending.

## Built with

Next.js 15, React 19, TypeScript, Tailwind CSS 4, three.js, Motion, Resend, Vitest and Biome. Hosted on Vercel. I work AI-first, with Claude Code.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

The contact form needs two settings to send mail. Copy `.env.example` to `.env.local` and fill them in.

```bash
pnpm test       # contact form, fallbacks, scenes, SEO
pnpm lint
pnpm build
```

Text and project details live in [`content/`](content), separate from the components.
