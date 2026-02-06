# Gamified Book Summaries

A long-term personal knowledge system that stores **gamified book summaries** in **chronological reading order**.

---

## Links

- **Website:** [https://nikulkumar-dabhi.github.io/gamified-book-summaries/](https://nikulkumar-dabhi.github.io/gamified-book-summaries/)
- **Repository:** [https://github.com/Nikulkumar-Dabhi/gamified-book-summaries](https://github.com/Nikulkumar-Dabhi/gamified-book-summaries)

---

## What This Is

- **Markdown-only** storage for book summaries, key ideas, and challenges.
- Books are ordered by **when you read them**, not by topic or author.
- Structure is designed to scale as you add more books over time.

---

## Chronological Order

- Each book lives in a numbered folder under `books/` (e.g. `01-atomic-habits`, `02-next-book`).
- **Books are never reordered.** Once added, their number stays fixed.
- New books always get the next available number, preserving your reading timeline.

---

## Adding a New Book

1. Copy the `books/_template/` folder.
2. Rename it to the next number + slug: `NN-book-title` (e.g. `02-deep-work`).
3. Use **lowercase, hyphenated** names only.
4. Replace the template placeholders with your book title and content.
5. Optionally update `progress/roadmap.md` and `progress/achievements.md`.

---

## Repository Structure

```
books/          → One folder per book (numbered, chronological)
progress/       → Roadmap and achievements
utils/          → Scoring, XP, and conventions
```

Start with the template. Keep it simple; add content over time.
