# Adding an update to the blog

Add three lines to `_data/updates.yml` (the link is optional). It shows on `/blog/`, and the newest four on the home page.

    - date: 2027-01-10
      text: What happened, in one line.
      link: /work/course-dashboard.html

Everything in this file is public once it is on `main`.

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

# The Notes index

`notes/index.html` is an index of finished essays that are published elsewhere (Medium, Substack) and are not hosted in full here. Each entry is the essay's actual title, an optional line of context, and a link to the original, checked before it is added. Short thoughts, drafts and project updates do not go in it.

The earlier short notes and the pages in `topics/` are still on the site at their old addresses, but are no longer linked from the Notes index. Leave the files and addresses as they are.

# Adding a note (older practice, no longer listed)

Each note is a short page in `notes/` (title, date, a few sentences, links to related notes). It used to be listed in `topics/` as a link under one of the main titles, which carry the tags. Keep older notes as they were.

When more comes on an idea that already has a note, add it to that same note as a new dated paragraph instead of making a new one. Notes are deliberately hidden: the only way in is the small grey word "notes" at the bottom of the home page. Keep it so, and give new note pages `hidden: true`.
