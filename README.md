# Yash Goswami: Portfolio

A dark, editorial-style portfolio website for **Yash Goswami**, a singer, musician and instrumentalist from Junagadh, Gujarat. It showcases his YouTube videos and Instagram reels, tells his story, and gives visitors an easy way to get in touch.

## Features

- **Multi-page site** with React Router: Home, Work, About Me, Explore More and Contact, plus a custom 404 page
- **Floating navbar** with active-page highlighting and a mobile menu that closes on navigation
- **Work page** with YouTube video cards and vertical Instagram reel cards, driven by simple data files
- **About page** with personal details, an age that updates itself from the date of birth, and links to every channel
- **Contact page** with a form that opens the visitor's email app with the message pre-filled, plus a WhatsApp shortcut
- **Responsive** layout from phone to desktop
- Scroll resets to the top on every page change

## Tech stack

| Tool | Purpose |
| --- | --- |
| [React](https://react.dev) | UI |
| [Vite](https://vitejs.dev) | Dev server and build |
| [React Router](https://reactrouter.com) | Pages and navigation |
| [Tailwind CSS](https://tailwindcss.com) | Styling |

## Getting started

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# create a production build in /dist
npm run build

# preview the production build locally
npm run preview
```

If `react-router-dom` is missing, install it with `npm install react-router-dom`.

## Project structure

```
src/
├── main.jsx                 # App entry, wraps everything in BrowserRouter
├── App.jsx                  # Route table
├── config/
│   └── navigation.js        # All routes, navbar links, footer links
├── layouts/
│   └── MainLayout.jsx       # Navbar + page + Footer (shared by every route)
├── pages/                   # One file per route
│   ├── HomePage.jsx
│   ├── WorkPage.jsx
│   ├── AboutPage.jsx
│   ├── ExplorePage.jsx      # Placeholder ("coming soon")
│   ├── ContactPage.jsx
│   └── NotFoundPage.jsx
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Work.jsx
│   ├── AboutMe.jsx
│   ├── Contact.jsx
│   └── ScrollToTop.jsx
├── data/
│   ├── yt_videos.js         # YouTube cards
│   └── insta_reels.js       # Instagram reel cards
└── assets/
    ├── images/              # Hero / About portrait
    ├── yt_images/           # YouTube thumbnails
    └── insta_images/        # Reel thumbnails (vertical, 9:16)
```

## How to...

### Add or rename a page link

Open `src/config/navigation.js`. It is the single source of truth for every URL and link label.

1. Add the path to `ROUTES`.
2. Add an entry to `NAV_LINKS` (navbar) and, if wanted, `FOOTER_LINKS`.
3. Create the page in `src/pages/` and register it in `src/App.jsx`:

```jsx
<Route path={ROUTES.press} element={<PressPage />} />
```

To remove a link from the site, delete its line from `NAV_LINKS`.

### Add a YouTube video

Add an object to `src/data/yt_videos.js`:

```js
{
  id: "04",
  title: "Song title",
  thumbnail: "src/assets/yt_images/04.jpg",
  url: "https://www.youtube.com/watch?v=...",
},
```

### Add an Instagram reel

Add an object to `src/data/insta_reels.js`. Reels with an empty `url` are hidden automatically. Instagram does not allow hotlinking its thumbnails, so save a cover image yourself (vertical 9:16, around 720×1280 works best).

### Change the portrait

Replace `src/assets/images/portrait.png`. If the face sits too high or low, adjust the `portraitPosition` prop (for example `"50% 35%"`) on `Hero` or `AboutMe`. The first number is horizontal and the second is vertical.

### Change contact details or the bio

- Personal details, links and bio text: `src/components/AboutMe.jsx`
- Email and WhatsApp number: the constants at the top of `src/components/Contact.jsx`

## Deployment

The site is a single-page app, so the host must send every path to `index.html`. Without this, refreshing a page such as `/about` returns a 404.

- **Vercel:** add a `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
- **Netlify:** add a `public/_redirects` file containing `/*  /index.html  200`

For production builds, import images instead of using plain `"src/assets/..."` strings in the data files, so Vite bundles them:

```js
import thumb1 from "../assets/yt_images/01.jpg";
// ...
thumbnail: thumb1,
```

## Credits

Designed and built by **Nayan Suva** for **Yash Goswami**.

&copy; Nayan &amp; Yash. All rights reserved.