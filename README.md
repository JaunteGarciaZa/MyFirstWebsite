# My First Website

The first website I built: a landing page made with semantic HTML5, Tailwind CSS and a little JavaScript. It's where the web side of my work started.

**Live: [jauntegarciaza.github.io/MyFirstWebsite](https://jauntegarciaza.github.io/MyFirstWebsite/)**

![The landing page: a hero, three skill cards, a note and a contact form](docs/screenshot.png)

## What's in it

- **Semantic page structure:** a header with navigation and a login button, a hero with a call to action, a "What I'm learning" section, a short note, a contact form and a footer.
- **Cards rendered from data:** the "What I'm learning" cards aren't written by hand in the HTML. `Global.js` holds them as an array of objects (title, description, tag, status, link) and renders them with `map()`. A card that isn't ready yet gets a disabled "Coming soon" button instead of a link.
- **Small interactions:** the brand name is set from one variable, the login button toggles between "Login" and "Logout", and cards tilt on hover.
- **A validated contact form:** name, email and message fields use native HTML5 validation (`required`, `type="email"`). There's no server behind it, so submitting shows a thank-you note instead of sending.
- **Styled with Tailwind:** utility classes and hover transitions, loaded from the Tailwind CDN.

## Run it

There's no build step. Open `JaunteGarciaFirstWebsite/Index.html` in a browser, or visit the [live page](https://jauntegarciaza.github.io/MyFirstWebsite/). The root `index.html` forwards GitHub Pages to it.

## Files

```
JaunteGarciaFirstWebsite/
  Index.html              the page
  src/scripts/Global.js   brand name, login toggle, the cards and the form note
index.html                forwards GitHub Pages to the page
docs/screenshot.png       the screenshot above
```

## Built with

HTML5 · Tailwind CSS · JavaScript

## License

This project is open-source and free to use for personal or commercial projects.

---

Part of my portfolio: [jauntegarciaza.github.io](https://jauntegarciaza.github.io/)
