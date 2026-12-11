# Abdisamad Hussein · Portfolio

My personal portfolio: a dark, editorial one-page site with heavy motion, built with Next.js and TypeScript.

**Live:** https://abdisamad-portfolio-ten.vercel.app

![Preview](public/og.png)

## Highlights

- **Hero choreography.** The name starts in front of the portrait and blends behind the shoulders as you scroll, while the portrait moves towards you.
- **Curved project carousel.** Cards sit on the inside of a curved wall and loop forever. It responds to drag, swipe, trackpad and the arrow keys, and one short swipe moves exactly one project. Vertical page scrolling passes straight through it.
- **Smooth scrolling and reveals** with GSAP (ScrollTrigger, SplitText) and Lenis.
- **Built for real devices.** The site is fully static. The carousel sleeps when it is off screen or idle, the hero loops pause while you scroll, and the portrait shadow is baked into the image instead of being a live filter. Reduced-motion settings are respected.
- **Responsive.** Laptop and phone have separate layouts for the hero, the carousel and the contact section.

## Stack

- [Next.js](https://nextjs.org) (App Router), React, TypeScript
- [GSAP](https://gsap.com) with ScrollTrigger and SplitText
- [Lenis](https://lenis.darkroom.engineering) smooth scrolling
- `next/font` and `next/image` for self-hosted fonts and responsive images
- Deployed on [Vercel](https://vercel.com)

## Project structure

```
src/
  app/
    layout.tsx         fonts, metadata, share image
    page.tsx           the page, section by section
    globals.css        all styles
  components/
    Hero.tsx           portrait, name, intro and info rows
    ProjectCarousel.tsx  the curved looping carousel
    Motion.tsx         loader, smooth scroll, scroll animations, cursor
    Nav.tsx, Sections.tsx, Contact.tsx, Clock.tsx, CopyEmail.tsx
  data/
    site.ts            projects, certificates, journey and contact details
```

All the content lives in `src/data/site.ts`. To add a project, add an entry there and put its cover image in `public/images/covers/`.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Credits

Two project cover photos are used under Creative Commons licences. They are credited in the site footer.

## Contact

- Email: abdisamadhussein77@gmail.com
- LinkedIn: [Abdisamad Hussein](https://www.linkedin.com/in/abdisamad-hussein-816671381)
- GitHub: [@Abdisamad6378](https://github.com/Abdisamad6378)
