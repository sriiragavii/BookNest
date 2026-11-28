# BookNest - Online Bookstore (College Mini-Project)
HTML5 + CSS3 + vanilla JavaScript. No server, database, Node.js or npm. Data (books, cart, wishlist, orders, admin edits) is saved in browser Local Storage. 31 sample books load on first open; covers are generated SVGs, so no broken images.

## Run in Firefox
1. Extract the ZIP. 2. Double-click `index.html` (or right-click > Open With > Firefox).
If the cart does not carry over between pages (some Firefox versions isolate `file://` storage per page), use VS Code's Live Server below.

## Open in VS Code
`File > Open Folder...` > select `BookNest`. Optional: install the "Live Server" extension, right-click `index.html` > "Open with Live Server".

## Features
Home, catalog with search/category filter/sorting, book details, cart (stock-limited), wishlist, checkout with validation (COD or demo payment), order history, demo admin (add/edit/delete books, price, stock, order status). Admin has no real security.

## Git and GitHub submission
```
cd BookNest
git init
git add .
git commit -m "BookNest online bookstore"
git branch -M main
git remote add origin https://github.com/<your-username>/BookNest.git
git push -u origin main
```
Create the empty repository on github.com first. To reset all data: clear site data for the page in Firefox.
