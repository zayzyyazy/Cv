# Adding a post

Create `_posts/YYYY-MM-DD-short-name.md`:

    ---
    layout: post
    title: My title
    topics: [first tag, second tag]
    original: https://medium.com/... (optional)
    ---
    Text in Markdown.

Once it is on `main`, GitHub Pages builds it and lists it on the home page.
A post dated in the future stays hidden until the site is next built after that date.

# Adding a note

Each note is a short page in `notes/` (title, date, a few sentences, links to related notes). List it in `topics/` as a link under one of the main titles, which carry the tags. Keep older notes as they were.

When more comes on an idea that already has a note, add it to that same note as a new dated paragraph instead of making a new one. Notes are deliberately hidden: the only way in is the small grey word "notes" at the bottom of the home page. Keep it so, and give new note pages `hidden: true`.
