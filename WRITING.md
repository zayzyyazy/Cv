# Adding a diary entry

Add an entry to `_data/updates.yml`. Only `date` and `title` are needed; `short` is the label in the page's contents list (numbered by itself). With `project: <file name in work/>` it appears on that project page (newest first), sets "Last updated" and moves the project to the top of the home list. Entries show only on their project page; Writing is for essays and notes. Pictures go in `assets/img/updates/` as JPG; `w` and `h` are their pixel size.

    - date: 2027-01-10
      title: A short title
      project: course-dashboard
      text: One or two sentences.
      images:
        - { src: study-new-thing, w: 1600, h: 1000, label: "What it shows." }

Keep project names, older entries and the style as they are. Everything here is public once it is on `main`, so no lecture slides, exam pages, names, grades, notes or private data in text or pictures.

Personal pieces are the exception: Zay wants them under Notes, not in the home page's Writing list. Add each as a page in `notes/` with `hidden: true` and list it under "Writing" in `notes/index.html`.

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
