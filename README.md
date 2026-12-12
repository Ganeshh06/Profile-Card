# Profile Card (React Practice Project)

A small practice project built to learn React basics: components, props, state, and list rendering. It shows a row of profile cards with a Follow button, email and GitHub links, and a 3D tilt effect that follows the cursor.

## Live Demo
 - URL:https://profile-card6.netlify.app/

## Features

- Profile cards rendered from an array with `map()`
- Follow / Following toggle (each card keeps its own state)
- Email and GitHub icon links
- 3D tilt hover effect that follows the cursor
- Glass-style cards (`backdrop-blur`) on a gradient background
- Responsive-friendly layout with Tailwind CSS
- Respects the "reduce motion" setting

## Tech stack

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [lucide-react](https://lucide.dev/) for the mail icon
- [react-icons](https://react-icons.github.io/react-icons/) for the GitHub icon

## Getting started

1. Clone the repo and open the folder:

   ```bash
   git clone <your-repo-url>
   cd <project-folder>
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal (usually `http://localhost:5173`).

If you are setting up from scratch, install the icon packages with:

```bash
npm install lucide-react react-icons
```

## Project structure

```
src/
├── App.jsx      # Profile data + ProfileCard component
├── App.css      # Global styles (background, Tailwind import)
└── main.jsx     # App entry point
```

## How to customize

Edit the `profiles` array in `App.jsx`:

```jsx
{
  id: 1,
  name: "Your Name",
  work: "Your Role, City",
  skill: ["React", "JavaScript", "HTML"],
  img: "https://i.pravatar.cc/150?img=12",
}
```

Then update the email and GitHub links inside the `ProfileCard` component.

To change how strong the tilt is, change the `16` in the `handleMove` function. A smaller number gives a smaller tilt.

## What I learned

- Splitting UI into a reusable component (`ProfileCard`)
- Using `useState` per component so each card has its own Follow state
- Rendering lists with `map()` and unique `key` values
- Passing data with props
- How a tilt effect works: `perspective`, `rotateX`, `rotateY`, and mouse position from `getBoundingClientRect()`
- Styling with Tailwind utility classes, including `backdrop-blur` for a glass look

## Ideas for next steps

- Add a followers count that updates when you follow
- Add a dark / light mode toggle
- Fetch profiles from an API instead of a hardcoded array
- Add a search box to filter profiles by name or skill

## Author

Ganesh Prajapati  
GitHub: [Ganeshh06](https://github.com/Ganeshh06)
