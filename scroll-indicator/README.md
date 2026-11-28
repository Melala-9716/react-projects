# Scroll Indicator

A simple and interactive React project that displays the user's scroll progress as a percentage and a vertical progress indicator.

## Features

- Displays scroll progress as a percentage.
- Updates the indicator while scrolling.
- Custom vertical scroll indicator.
- Responsive page layout.
- Reusable React components.
- Automatically cleans up the scroll event listener.

## Technologies Used

- React
- JavaScript
- Tailwind CSS
- Vite

## Project Structure

```text
src/
├── components/
│   ├── ScrollIndicator.jsx
│   └── PageContent.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## How It Works

The project uses React's `useState` and `useEffect` hooks.

- `useState` stores the current scroll progress.
- `useEffect` adds and removes the scroll event listener.
- The scroll position is converted into a percentage.
- The percentage controls the position of the vertical indicator.

## Installation and Setup

1. Clone the repository.
2. Navigate to the project folder.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

## What I Learned

- Managing state with React.
- Using the `useEffect` hook.
- Working with browser scroll events.
- Calculating scroll progress.
- Passing data between components using props.
- Separating UI into reusable components.

---

**Built with React and Tailwind CSS.**