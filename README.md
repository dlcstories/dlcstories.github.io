# DLC Stories — GitHub Pages + Pages CMS

The public DLC Stories website is hosted at https://dlcstories.github.io/. The book catalogue is stored in `data/books.json` and managed through Pages CMS using `.pages.yml`.

## Main workflow
1. Open Pages CMS and select `dlcstories/dlcstories.github.io` on the `main` branch.
2. Open **Books** to add or edit catalogue entries.
3. Manage title, author, category, status, synopsis, cover, language, format and featured selection there.
4. Upload cover images and optional PDFs through the configured media folders.

## Blogger download-page integration
The GitHub website remains the main catalogue. Blogger is used only for each book's download/details page and comments.

- In Pages CMS → Books, fill the optional **Blogger download page URL** field (`downloadPageUrl`) with the matching Blogger post URL.
- The featured-book action and the book-detail dialog use that Blogger URL when it is present.
- If it is empty, the existing fallback is retained: `downloadUrl`, then the uploaded `downloadFile` PDF.
- New book entries are still created and managed in Pages CMS; Blogger does not replace the CMS.

See `blogger/SETUP.md` and `blogger/book-download-page-template.html` for the Blogger post template and setup steps.

## Featured book
Select the **Feature on homepage** checkbox for only one book in Pages CMS. If more than one is selected, the first featured entry in `data/books.json` is displayed. If none is selected, the spotlight is hidden.

## Security and visibility
Blogger pages are not private. Hiding archives or applying `noindex` only affects discovery/indexing; anyone with an individual post URL can still open it. Do not store private content there.

## Notes
- Do not replace the repository with an old ZIP snapshot. Make edits through Pages CMS or commit targeted changes so newly added books, covers and PDFs remain intact.
- Pages CMS is a Git-based editor. Keep GitHub account access secure and do not share access tokens or passwords.
