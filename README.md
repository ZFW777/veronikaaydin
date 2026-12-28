# veronikaaydin.de

Website of the author Veronika Aydin. GitHub Pages builds it from the files in this repository, there is nothing to install. Change a file here and the website updates by itself within a few minutes.

## Which file is which page?

| Page | File |
|---|---|
| Startseite | `index.html` |
| Über mich | `pages/wer-bin-ich.md` |
| Rheinkinder | `pages/rheinkinder.md` |
| Das Geheimnis von Palau | `pages/roman.md` |
| Leseprobe, Fotos von Palau | `pages/krimi/leseprobe.md`, `pages/krimi/fotos-von-palau.html` |
| Krimis | `pages/krimi/index.md` |
| Kurzes aus der Kiste | `pages/kurzes-aus-der-kiste/index.md` |
| the five short stories | the other files in `pages/kurzes-aus-der-kiste` |
| Bibliographie | `pages/bibliographie.md` |
| Blog | the posts are in `_posts`, the list builds itself |
| Kontakt, Impressum, Datenschutz | `pages/kontakt.md`, `pages/impressum.md`, `pages/datenschutz.md` |

Used on several pages:

| What | File |
|---|---|
| Shop links of the books | `_data/buecher.yml` |
| Phone number (Impressum and privacy page) | `_config.yml`, block `impressum` |
| Menu, header, footer | `_layouts/default.html` |
| Colours and layout | `assets/css/site.css` |
| River, ship, menu, picture viewer, cards of the books | `assets/js/site.js` |
| Pictures | `assets/images` |

## Change a text

1. Open the file and click the pencil at the top right.
2. Change the text. Leave the block between the two `---` lines at the top alone, it holds the title and the address of the page. (On the Bibliographie page it also holds the books, see below.)
3. Click **Commit changes**.

| You type | You get |
|---|---|
| an empty line | a new paragraph |
| `<br>` at the end of a line | a line break |
| `**wichtig**` | **wichtig** |
| `*kursiv*` | *kursiv* |
| `[Mein Buch](https://www.example.com)` | a link |
| `![Was man sieht](/assets/images/foto.jpg)` | a picture |

Always write links to other pages of this website like this: `/rheinkinder/`

## Put a book on the shelf

The shelves of the Bibliographie page are a list at the top of `pages/bibliographie.md`. One line is one book. The book on the shelf, the card that opens after a click and the list at the end all come from it.

1. Copy the line of a similar book (`- {art: ruecken, ...}`) and paste it below, with the same spaces in front.
2. Change what is between the quotes:

| Field | Meaning |
|---|---|
| `id` | short name without spaces, different for every book |
| `titel`, `unter` | title, subtitle |
| `zeilen` | the title on the spine, `<br>` starts the second line |
| `jahr` | year |
| `darin` | her story in this book |
| `von`, `isbn`, `text` | publisher, number, a sentence about it |
| `links` | buttons on the card, for example `[{name: "Geschichte lesen", url: /rheinkinder/}]` |
| `lesbar: true` | shows the red bookmark, if there is something to read on the website |
| `f`, `s`, `a` | colours of the spine, the text and the ornament |
| `b`, `h`, `g` | width, height, size of the title |

A compartment is full at a width of about 18 (all `b` in it added up). For a book with a picture of its cover, copy one of the entries with `art: umschlag`.

## Write a blog post

1. Open the folder `_posts` and choose **Add file**, then **Create new file**.
2. Name it like this, date first, no spaces or umlauts: `2027-01-15-mein-neuer-beitrag.md`
3. Paste this, change it and write below it:

```
---
layout: default
title: "Mein neuer Beitrag"
date: 2027-01-15
rubrik: "So schreibe ich eben"
rubrik_url: /blog/so-schreibe-ich-eben/
teaser: "Zwei oder drei Sätze für die Übersicht."
image: /assets/images/blog/mein-foto.jpg
---

<div class="lesen" markdown="1">

Hier beginnt der Text.

</div>
```

4. Click **Commit changes**. The post appears in the blog list and in the sitemap by itself.

The `image` is the picture in the blog list. Upload it to `assets/images/blog` first, or delete that line if there is no picture.

## Good to know

- Every page has the same address as on the old website, so old links and search results keep working.
- Texts and pictures belong to Veronika Aydin and the people named next to them. They are not free to reuse, even though this repository is public.
- The website sets no cookies and does no tracking. The trailer is only loaded from YouTube when somebody clicks on it.
- The file `CNAME` appears once the domain is connected. Leave it there, the domain depends on it.
- The river follows small marker points in the pages (`<i class="lotse">`). On the Palau pages (`palau: true`) there is no Rhine.
- Fonts: Vollkorn and Barlow Semi Condensed from Google Fonts, stored here, so nothing is loaded from Google. Licence: `assets/fonts/OFL.txt`.
