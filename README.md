# My First Website

The first website I built: a landing page made with semantic HTML5, Tailwind CSS and a little JavaScript. It's where the web side of my work started.

## What's in it

- **Semantic page structure:** a header with navigation and a login button, a hero with a call to action, a services section, a blog highlight, a contact form and a footer.
- **Cards rendered from data:** the service cards aren't written by hand in the HTML. `Global.js` holds them as an array of objects (title, description, price, stock) and renders them with `map()`. An out-of-stock item gets a disabled "Out of Stock" button instead of "Buy Now".
- **Small interactions:** the brand name is set from one variable, the login button toggles between "Login" and "Logout", and cards tilt on hover.
- **A validated contact form:** name, email and message fields use native HTML5 validation (`required`, `type="email"`).
- **Styled with Tailwind:** utility classes and hover transitions, loaded from the Tailwind CDN.

## Run it

There's no build step. Open `JaunteGarciaFirstWebsite/Index.html` in a browser.

## Files

```
JaunteGarciaFirstWebsite/
  Index.html              the page
  src/scripts/Global.js   brand name, login toggle and the service cards
```

## Built with

HTML5 · Tailwind CSS · JavaScript

## License

This project is open-source and free to use for personal or commercial projects.

---

Part of my portfolio: [jauntegarciaza.github.io](https://jauntegarciaza.github.io/)
