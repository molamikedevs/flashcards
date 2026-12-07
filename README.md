# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performanc# Vocabulary Flashcards

A small flashcard app for practising English vocabulary, built for my English students.

**Live demo:** [check: your Vercel URL]

![Vocabulary Flashcards screenshot](./public/screenshot.png)

## Features

- Flip cards with a 3D animation to reveal the meaning and an example sentence
- Mark each word as **I know it** or **Not yet**, and move to the next card automatically
- Progress bar showing how many words you know
- Completion screen with a **Start again** button
- Add your own words in a modal form, with validation
- Progress and custom words are saved in localStorage, so they survive a refresh
- Mobile-first layout, keyboard accessible

## Tech stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4

## Project structure

```
src/
  components/
    Flashcard.tsx      # flip card + "I know it" / "Not yet"
    AddCardForm.tsx    # form to add a word
    Modal.tsx          # native <dialog> modal
  hooks/
    useFlashcards.ts   # all card logic: progress, navigation, add, reset
    useLocalStorage.ts # useState that persists to localStorage
  data/cards.ts        # 10 starter words
  types.ts
```

All the logic lives in the `useFlashcards` hook, so the components only display data.

## Getting started

```bash
git clone https://github.com/molamikedevs/flashcards.git
cd flashcards
pnpm install
pnpm dev
```

Then open http://localhost:5173.

## Built with GitHub Copilot

Built during MLH Global Hack Week: Open Source Weekes. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x';
import reactDom from 'eslint-plugin-react-dom';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
