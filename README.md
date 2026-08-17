# React Portfolio

A personal portfolio homepage built with React + Vite, inspired by ([Portfolio UI - Web + Mobile](https://www.figma.com/design/MN2kUS2Fy3au1UOsEVWoY1/Portfolio-UI---Web---Mobile--Community-)).

Built as part of a practice project covering React fundamentals: components, props, JSX, lists & keys, and ES6+ JavaScript.

## Features

- Componentized layout i.e Header, Hero, Recent Posts, Featured Works, Footer
- Dynamic rendering of posts and work items from data arrays using `.map()` and props
- Responsive flexbox layouts
- Social icons via `react-icons`

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- Plain CSS
- [react-icons](https://react-icons.github.io/react-icons/)

## Getting Started

Clone the repo and install dependencies:

```bash
git clone https://github.com/superdev69/react-portfolio.git
cd react-portfolio
npm install
```

Run the development server:

```bash
npm run dev
```

Then open the local URL printed in your terminal (usually `http://localhost:5173`).

## Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── RecentPosts.jsx
│   ├── PostCard.jsx
│   ├── FeaturedWorks.jsx
│   ├── WorkItem.jsx
│   └── Footer.jsx
├── App.jsx
├── App.css
└── main.jsx
```

## What I Learned

- Breaking a design into reusable components
- Passing data with props and destructuring
- Rendering lists with `.map()` and using `key` props correctly
- Flexbox layout patterns for nav bars, cards, and image/text sections
- Debugging real issues: JSX syntax rules (self-closing tags), filename casing on imports, and CSS cascade/inheritance quirks

## Next Steps

- Add a dynamic product listing project with `useState` and filter buttons
- Explore React Router for multi-page navigation (Blog, Work, Contact)

## License

This project is for personal/educational use.
