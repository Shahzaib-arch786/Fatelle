# Fatelle

**Find the story that feels like yours.**

Fatelle helps readers discover Urdu and English novels by mood, genre and trope.

**Live site:** https://fatelle-hazel.vercel.app/

## Features

- Step-by-step quiz that recommends books and shows why each one matches
- Explore page with search and filters
- Separate Urdu and English libraries
- Book pages with covers, story details, reading or search links and similar books
- Animations and a responsive, feminine design

## Built with

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- Deployed on [Vercel](https://vercel.com/)

## Run locally

You need [Node.js](https://nodejs.org/) 18.17 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
app/              Pages and global styles
components/       Header, book card and cover
data/novels.js    Book catalogue
data/links.js     Reading link for each book
data/summaries/   Story details (urdu.txt, english.txt, dark.txt)
public/covers/    Cover images, named by book ID
```

## Editing content

**Add a book:** add it to `data/novels.js`.

**Add a cover:** save a JPG in `public/covers/`, named with the book ID, for example `devta.jpg`.

**Add a reading link:** paste it next to the book ID in `data/links.js`. Books without a link show a "Find a copy" button.

**Add story details:** add an entry to a file in `data/summaries/`, keeping this format. The title should match the catalogue.

```
1. Book Title

Short Description:
...

Tropes & Story Elements: ...

Themes: ...

---
```

## Content notice

Some books, especially dark romance, deal with mature and distressing themes. Check the content notes before reading.

## Credits

Book titles and cover art belong to their respective authors, illustrators and publishers. Fatelle does not host book files.
