# Krishna Panja – Portfolio website

## Editing the content

Everything you see on the page lives in **`content.js`**. You don't need to touch the other files.

- **Add a project:** copy a whole `{ ... }` project block, paste it below another one, and change the text.
- **Remove a project:** delete its `{ ... }` block.
- **Reorder projects:** move the blocks. The position numbers (1, 2, 3 …) and the project list at the top update on their own.
- **Add a new section** (for example "Programming"): copy a whole section block (`id`, `title`, `intro`, `projects`).
- **Pictures:** copy the file into `images/` and refer to it as `src: "images/file-name.jpg"`.
- **Pictures from a website:** fill in `credit` and `creditUrl`. The source then appears under the picture and in "Image credits" at the bottom of the page. Use pictures whose licence allows reuse, for example from Wikimedia Commons, and give the licence in the credit (e.g. `"Wikimedia Commons, CC BY-SA 4.0"`).
- **Equations:** `{ math: String.raw\`M\ddot{u} + C\dot{u} + Ku = F(t)\` }` (LaTeX syntax).

The comment at the top of `content.js` lists all the block types you can use (paragraphs, lists, tables, code, equations, pictures, flow charts).

If the page goes blank after an edit, there is usually a missing comma or quote in `content.js`. Open the browser console (F12) and it will name the line.

To check your changes before uploading, open `index.html` in your browser.

## Message box (contact form)

The "Send me a message" box sends messages to your email through Web3Forms (free for 250 messages a month).

1. Go to https://web3forms.com, enter your email address and request an access key. It arrives by email.
2. In `content.js`, paste the key into `contactForm: { accessKey: "PASTE-KEY-HERE" }`.
3. Upload or commit `content.js`. The box appears on the site; it stays hidden while the key is empty.
4. Send yourself a test message from the live site.

## Putting it on GitHub Pages

1. Create a repository, for example `portfolio`, or `<your-username>.github.io` for the main address.
2. Upload all files and folders from this folder (keep the folder structure).
3. In the repository go to **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute the site is live at `https://<your-username>.github.io/portfolio/` (or `https://<your-username>.github.io/`).

## Folder overview

| Path | What it is |
|---|---|
| `content.js` | All text, projects and picture links (edit this) |
| `images/` | Pictures |
| `css/style.css` | Design. Colours and fonts are at the top under `:root` |
| `js/render.js` | Builds the page from `content.js` |
| `fonts/`, `vendor/katex/` | Fonts and the equation renderer, stored locally (no requests to Google or other servers) |
