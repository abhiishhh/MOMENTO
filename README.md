# MOMENTO 

A small website for keeping your memories in one place.

My gallery is a mess. Random photos, screenshots, funny moments from years ago, and I could never find anything when I actually wanted to look back. So I built MOMENTO, somewhere I can save a memory, attach a photo, write a few lines about it, and come back to it later.

## What it does

- Save a memory with a title, date and description
- Upload a picture to go with it (you get a preview before saving)
- Sort memories into categories
- See all your memories on one page
- Delete the ones you don't want anymore

That's pretty much it. I kept it simple on purpose.

## How it's supposed to feel

I didn't want it to look like another dashboard or a to-do app. I was going for that feeling you get flipping through an old photo album, or finding an old diary in a drawer. That's why the colours are warm and soft, and the fonts are easy on the eyes so the memories stay the main thing.

## Built with

- HTML
- CSS
- JavaScript
- LocalStorage
- Google Fonts

No frameworks. I wanted to see how far I could get with just the basics, and I learned a lot by breaking things and fixing them.

## Running it locally

```bash
git clone https://github.com/abhiishhh/MOMENTO.git
cd MOMENTO
```

Then open `index.html` in your browser. If you use VS Code, the Live Server extension works too.

## Project structure

```text
MOMENTO/
├── assets/
│   └── images/
├── css/
│   └── style.css
├── js/
│   └── app.js
├── index.html
├── LICENSE
└── README.md
```

## Heads up about your data

Everything is saved in your browser's LocalStorage. So your memories only exist on the browser and device where you made them, and they won't sync anywhere else. If you clear your site data, they'll be gone too. Keep that in mind before you add anything you'd hate to lose.

## Things I want to add

Nothing is promised, but here's what I'd like to try:

- Cloud backup
- User accounts
- A timeline view
- Search and filters
- Exporting everything as a digital journal
- Sharing a memory with someone

## Contributing

If you spot a bug or have an idea, fork the repo and open a pull request. I'd be happy to see it.

## License

MIT. Check the `LICENSE` file.

---

<p align="center">
  Made with ❤️ and a bit of nostalgia.
  <br><br>
  <b>MOMENTO: because some moments deserve to stay.</b>
</p>
