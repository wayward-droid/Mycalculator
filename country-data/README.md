# Todo Explorer

Open `index.html` in a browser. Enter values such as 1, 25, and 200, then click **Load todo**.

## Read the files in this order

1. `index.html` — the elements you see on the page.
2. `app.js` — the API request and page updates.
3. `style.css` — appearance only; do not study this first.

## Core idea

`fetch()` starts the request and produces a Promise for a `Response`. `await fetch(...)` gives you that response. Its body still needs reading, so `await response.json()` gives you the final JavaScript object.

## Exercises — do these one at a time

1. Change the initial value in `index.html` from `1` to `5`.
2. Change the status message after a successful request to include the todo's title.
3. Add a line that displays `todo.userId` in the result card.
4. Change the allowed maximum ID from `200` to `10`, in both the HTML and JavaScript validation.

For each change, state what file and line area you changed, what you expected, and what actually happened. If the result differs, paste the relevant code and error.