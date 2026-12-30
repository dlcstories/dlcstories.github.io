# Blogger download pages for DLC Stories

The GitHub Pages site remains the main catalogue and Pages CMS remains the only place to add/edit book catalogue entries. Blogger is used only as the per-book download and comments page.

## Create a download page for a book
1. In Blogger, create a **Post** for the book (posts make it straightforward to enable comments).
2. In the editor, switch to **HTML view**.
3. Copy the contents of `book-download-page-template.html` into the post.
4. Replace BOOK TITLE, AUTHOR NAME, LANGUAGE, FORMAT, description, and the PDF/file URL.
5. Publish the post and copy its public URL.
6. In Pages CMS → Books, paste that URL into **Blogger download page URL** for the matching book. Save.
7. On the GitHub Pages site, open the book and test the download-page button.

## Comments
In Blogger Settings, choose the comments setting you want (for example, allow comments on posts). For each book post, check that comments are enabled. Blogger controls comment identity options and moderation; the GitHub site does not store comments.

## Search visibility and archives
If you want Blogger pages out of Google Search, use Blogger Settings → Crawlers and indexing / Custom robots header tags (wording may vary) to apply `noindex` to posts and archive/search pages. Check the rendered page source or Google Search Console URL Inspection after publishing. A robots.txt block alone is not a substitute for `noindex`, because blocked URLs may still be discovered.

## Important limitations
- This is a navigation arrangement, not access control. Anyone who knows a Blogger post URL can open it.
- Hiding a Blogger homepage or archive links does not make individual posts private.
- Do not put private files or confidential information on Blogger.
- Keep the Blogger URL in Pages CMS. Do not change the book's title/author/cover catalogue workflow.
