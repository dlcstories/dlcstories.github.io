# DLC Stories 2.0 — CMS-ready edition

This edition keeps the GitHub Pages website static while moving book content into `data/books.json`. The homepage and book-detail dialog are rendered from that data file.

## What changed
- Books are no longer hard-coded into `index.html`.
- The website reads its book list from `data/books.json`.
- Book details include title, author, category, status, synopsis, cover, language, format, PDF file or external download URL.
- `.pages.yml` configures Pages CMS to edit the book list and upload covers/PDFs.
- Three original cover files supplied by Akash are included in `assets/covers/`.

## Important: upload this as a complete replacement
1. Download and extract this ZIP.
2. Open your GitHub repository `AkashAchuzzz/dlcstoriesweb`.
3. Upload the contents of this folder to the repository root, replacing the old `index.html`, `script.js`, and `styles.css` when prompted.
4. Make sure `data/books.json`, `.pages.yml`, and `assets/covers/` are also uploaded. GitHub's upload interface may hide dotfiles; verify `.pages.yml` exists after upload.
5. Commit the changes and wait for GitHub Pages to deploy.

## Connect Pages CMS
1. Open https://app.pagescms.org/ and sign in with GitHub.
2. Select the `AkashAchuzzz/dlcstoriesweb` repository and the `main` branch.
3. Pages CMS reads `.pages.yml` from the repository root. Open **Books** in the editor.
4. Add or edit book entries, upload a cover, add a synopsis, and optionally upload a PDF or enter an external download URL.
5. Save. Pages CMS commits the content to GitHub; GitHub Pages then publishes the update.

## Adding a new book
In Pages CMS → Books, add a new list item. Fill in a unique URL slug (lowercase letters and hyphens), title, author, category, availability, synopsis and cover. Add a PDF or URL only when it is ready. Save.

## Notes
- The three provided covers are included. Other existing titles have designed text-based placeholder posters until their covers are supplied.
- Pages CMS is a Git-based editor, not a private admin panel with a separate site password. Sign in using your authorized GitHub account. Do not share GitHub access tokens or passwords.
- The site uses relative asset paths so it works under the GitHub Pages project URL `/dlcstoriesweb/`.
- If the CMS changes the uploaded media paths, the site normalizes leading slashes to relative paths for GitHub Pages project hosting.


## Homepage featured book
In Pages CMS, edit the Books collection and enable **Feature on homepage (select ONE book only)** for the one book you want in the large homepage spotlight. Disable it on the previously featured book first. If more than one book is selected, the website displays the first featured book in `data/books.json`. If none is selected, the spotlight is hidden. The regular book grid remains unchanged.


## Blogger download pages (hybrid setup)
- The existing Pages CMS Books collection now includes an optional **Blogger download page URL** field (`downloadPageUrl`).
- Add the URL of the matching Blogger post/page in that field for each book.
- When a Blogger URL is present, the website's book dialog and featured-book action open that Blogger page. The book catalogue, covers, synopsis, status, and featured selection remain managed by Pages CMS as before.
- If the Blogger URL is empty, the site keeps its previous fallback behavior: `downloadUrl`, then the uploaded `downloadFile` PDF.
- This is navigation-based separation, not access control. A Blogger page URL can still be opened directly by anyone who knows it.
