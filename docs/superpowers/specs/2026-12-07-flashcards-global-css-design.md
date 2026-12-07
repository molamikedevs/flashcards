# Flashcards Global CSS Cleanup

## Goal

Replace leftover Vite-template global styling in `src/index.css` with a small, neutral baseline for the vocabulary flashcard app. Tailwind CSS remains the primary styling mechanism for app UI.

## Design

- Keep the Tailwind CSS import.
- Remove template-only theme variables, dark-mode overrides, social-icon rules, and fixed-width/centered root layout.
- Keep only global defaults that help the app render consistently: a system font stack, text-rendering/smoothing defaults, zero body margin, and full-viewport height for the document and React root.
- Do not add flashcard-specific colors, layout, component rules, or app behavior in this cleanup.
- Modify only `src/index.css`; preserve existing unrelated work in the file.

## Validation

Run the flashcards project's production build to verify the CSS is accepted by the existing Tailwind/Vite pipeline.
