# Men of Style

A modern, single-seller streetwear and vintage e-commerce experience with curated drops, category browsing, featured picks, and rich storytelling pages.

## Pages

- Guest landing and auth: html/guest/index.html, html/guest/login.html, html/guest/signup.html
- User home: html/user/Home.html
- Latest Drop: html/user/latest-drop.html
- Categories: html/user/categories.html
- Featured: html/user/featured.html
- How We Curate: html/user/curate.html
- Reviews: html/user/reviews.html
- Market: html/login/market.html

## Structure

- html/: All site pages
- css/: Global and page-specific styles
- js/: UI behaviors and interactions
- img/: Image assets

## Run locally

Open html/user/Home.html (or any page) directly in your browser, or serve the folder with a simple static server.

Example using Python:

```bash
python -m http.server
```

Then open http://localhost:8000/html/user/Home.html.
