# My Reading Shelf

WDD 330 final project for Samson Odunaiya. A responsive reading tracker built with HTML, CSS, and vanilla JavaScript ES modules, with coding assistance.

- Application: https://samklugh.github.io/reading_shelf/
- Source: https://github.com/Samklugh/reading_shelf
- Project board: https://trello.com/b/Rmb62oIP/my-reading-shelf

## Run and check

Use Node 22 or newer. Run `npm ci` to install the development-only linter, then `npm start` and open http://127.0.0.1:5174. The deployed application has no JavaScript libraries, framework, installation, or build step. GitHub Pages serves the files from `main`.

- `npm test` checks storage, validation, filtering, normalization, and author API handling.
- `npm run check` checks entry-point JavaScript syntax.
- `npm run lint` checks browser modules, tests, and the development server using ESLint.

## Features

Search Open Library by title, author, or ISBN with 12 results per page. Open book details and save books to a personal browser-local shelf. Change reading status, filter by status, sort by title or date added, edit notes and optional ratings, and confirm removals. Duplicate work IDs or matching ISBNs are rejected. Missing covers, absent descriptions, unavailable biographies, search failures, and storage errors have fallbacks.

Buttons have color transitions, hover lift, pressed states, visible keyboard focus, and reduced-motion support. Status messages use live regions; details use a native modal dialog.

## Active external APIs

1. **Open Library** supplies search results, work descriptions, and covers. Search uses explicit fields, pagination, timeouts, and cancellation of superseded requests. Docs: https://openlibrary.org/dev/docs/api/search.
2. **Wikipedia MediaWiki API** supplies author biographies inside book details. Requests use `origin=*`, follow redirects, and reject missing or disambiguation pages. Biography text is rendered as plain text and attributed to Wikipedia contributors with an article link and CC BY-SA 4.0 license link. Docs: https://www.mediawiki.org/wiki/API:Cross-site_requests.

Author information loads independently and does not prevent saving when a service is unavailable. No key is required for either active service. Automated tests stub API responses; successful live HTTP checks are recorded separately and do not replace browser testing.

Google Books ISBN enrichment remains optional in `js/google-books-service.mjs`. It is disabled while `GOOGLE_BOOKS_API_KEY` in `js/config.js` is blank. Enable it only with a public key restricted to this website and the Books API. It is additional to the two active APIs. Docs: https://developers.google.com/books/docs/v1/using.

## Code organization and data

`main.js` connects events and rendering; `book-model.mjs` normalizes data and selects shelf results; `shelf-store.mjs` manages persistence; the three service modules isolate external requests; `ui.mjs` creates safe DOM elements; `footer.js` maintains the clock.

The local storage key is `my-reading-shelf:v1`. Records contain catalog identifiers, title, authors, cover, year, reading status, note, optional rating, and timestamps. Notes are limited to 2000 characters. Corrupt storage is retained and reported. Data stays in the current browser; clearing storage removes the shelf. There is no account or cross-device sync. Simultaneous edits in multiple tabs can overwrite changes.

## Submission

The Week 07 assessment files and recording guide are in `development-documents`. The hosted video URL must be added after Samson records and publishes the required screen-and-face demonstration. Personal ratings should be reviewed before submission. Trello status updates and manual browser checks must reflect work actually verified.