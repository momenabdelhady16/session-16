# session-16 — Hosting Landing Page

A responsive web-hosting landing page built with **React 19**, **Vite** and **Tailwind CSS v4**. It is a recreation of a Nicepage "hosting" template, split into small reusable components.

## Sections

| Order | Section | Component |
|---|---|---|
| 1 | Navigation bar | `Nav` |
| 2 | Hero (headline, CTA, price, preview image) | `HeroSection` |
| 3 | "Pick your perfect web hosting plan" (4 feature cards) | `PlanSection` + `PlanCard` |
| 4 | "Who We Are" / "20+ Years Experience" (two-column banner) | `WhoSection` + `IntroBox` |
| 5 | "24/7/365 Support" | `SupportSection` |
| 6 | "Free OS Setup for Dedicated Servers" (6 distro logos) | `OSSection` + `DestIcons` |

## Tech stack

- React 19 + Vite
- Tailwind CSS v4 (via `@tailwindcss/vite`, configured with `@import "tailwindcss"` in `src/index.css`)
- Font Awesome (`@fortawesome/react-fontawesome` with the free solid/regular/brands packages)
- ESLint 10 with the React Hooks and React Refresh plugins

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build to dist/
npm run preview   # preview the production build
npm run lint      # run ESLint
```

## Project structure

```
public/
  favicon.svg
  icons.svg
src/
  main.jsx                      # entry point
  App.jsx                       # page layout: Nav, Hero, Plans, Who, Support, OS
  index.css                     # Tailwind import
  App.css                       # leftover Vite template styles (unused)
  assets/                       # plan icons + team image
  components/
    Nav/Nav.jsx
    GetStartedBtn/GetStartedBtn.jsx
    IntroBox/IntroBox.jsx
    PlanCard/PlanCard.jsx
    Icons/DestIcons.jsx         # Debian, Ubuntu, CentOS, Red Hat, AlmaLinux, Fedora
    sections/
      Hero/HeroSection.jsx
      plans/PlanSection.jsx
      WhoWeAre/WhoSection.jsx
      Support/SupportSection.jsx
      OSs/OSSection.jsx
```

## Key components

### `GetStartedBtn`

One button component that holds only the shared classes (`cursor-pointer w-fit h-fit py-3 px-4 md:px-6 rounded-lg font-[500]`, responsive font size). Everything that differs between usages is passed in as a prop. Pass **full Tailwind class names**, never partial ones like `bg-${color}-500`, otherwise Tailwind will not generate them.

| Prop | Purpose | Example |
|---|---|---|
| `bg` | background | `bg-amber-500` |
| `text` | text color / size | `text-white` |
| `hover` | hover state | `hover:bg-white hover:text-gray-800` |
| `border` | border | `border-3 border-white` |
| `children` | label (default `Get Started`) | `Start now` |

```jsx
<GetStartedBtn
  bg="bg-amber-500"
  text="text-white"
  hover="hover:bg-white hover:text-gray-800"
/>
```

### `PlanCard`

Props: `title`, `imgSrc`, `description`. Rendered four times from the `PlansDetails` array in `PlanSection`, where the images are imported from `src/assets`.

### `IntroBox`

Props: `head`, `para`, `style`. A heading, a paragraph and a white `GetStartedBtn`. The layout classes are passed in through `style`, which is how `WhoSection` makes the first box an amber half-width overlay on desktop.

### `DestIcons`

Six inline SVG components with fixed brand colors. They have no `width`/`height`, so they fill their container: size them from the parent. `CentOSIcon` is a simplified SVG approximation of the logo.

## Responsive behavior

- Horizontal page padding steps up with the breakpoint: `40px` → `md:50px` → `lg:80px` → `xl:300px`.
- Font sizes use `clamp()` so headings scale smoothly.
- Plan cards: one column on mobile, two on `md`, four on `xl`.
- "Who We Are" stacks on mobile and becomes a two-column layout from `md`.

## Known issues / TODO

- `src/assets/team-4-min.png` is about 4.8 MB. Compress it or convert it to WebP.
- `PlanCard` has a leftover `console.log(imgSrc)`.
- `Nav`: the "Pages" link should become a dropdown (about, landing, our team). The three links are also repeated and could be mapped from an array.
- Typo in `HeroSection`: "Startinng at only".
- "Image from Freepik" links point to `#`.
- `GetStartedBtn` does not accept `onClick`, `className` or other native button props yet.
- `src/App.css` and `public/icons.svg` are unused Vite template leftovers.
- `index.html` title is still `session-16`.
- `Nav` and `HeroSection` load images from `assets.nicepagecdn.com`; download them locally so the page does not depend on that host.
- `OSSection` repeats the same block six times and could map over an array of `{ name, Icon }`.