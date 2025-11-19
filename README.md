# Youtube Playlists Project

uses React + Vite

## step-by-step

Got it! Here’s a direct copy-paste `.md` version using headers and code blocks, keeping your notes intact exactly as you wrote them:

# Setup:

## 1. Create Vite Project

```bash
yarn create vite my-youtube-playlist --template react-swc
```

strict rules must be followed when creating a new vite: "MyYoutubePlaylists" is not allowed

(install wizard asked to install yarn)

## 2. Install Dependencies

```bash
yarn
```

"yarn" installs:
- React
- ReactDOM
- Vite
- SWC
- All project dependencies

```bash
cd my-youtube-playlist
```

```bash
yarn dev
```

## 3. Add CSS

[https://tailwindcss.com/docs/installation/using-vite](https://tailwindcss.com/docs/installation/using-vite)

vite.config.js file contents change to:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

create a new file inside the src folder named input.css, contents:

```css
@import "tailwindcss";
```

(this imports all of tailwind, GPT suggests:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

in the file, but that only uses those tailwind components...)

## 4. Remove Template Files

* public/vite.svg

* src/index.css

* src/App.css

* src/assets/react.svg

* src/App.jsx (content that is returned)

* remove link rel="icon" from index.html

* remove import './index.css' from main.jsx

edit readme for your project

## 5. Add Tailwind in JSX

from guide: (won't work, it needs to be jsx-code)

```html
<h1 class="text-3xl font-bold underline">
    Hello world!
</h1>
```
use this instead:
```jsx
<h1 className="text-3xl font-bold text-blue-600">Hello Tailwind!</h1>
```

you can add this to the return of App.jsx

see "reactvite remove.png" & "reactvite remove 2.png"

add this line to main.jsx:

```js
import './input.css'
```

there is no output.css for react-vite, but a yarn build is required when deploying to production

## 6. Deployment
### 6.1 Add gh-pages dev dependency
```bash
yarn add -D gh-pages
```
### 6.2 Update vite.config.js to set base
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/MyYoutubePlaylists/', // <--- add this line (= repo name)
})
```

### 6.3 Add deploy scripts to package.json

```js
"scripts": {
  ...
  "predeploy": "yarn build",
  "postbuild": "node ./scripts/copy-index-to-404.js",
  "deploy": "gh-pages -d dist"
}
```

### 6.4 Add a tiny Node script to copy index.html → 404.html
add the scripts folder:
see file: scripts/copy-index-to-404.js

an exception in eslint.config.js:
```js
  {
    files: ['scripts/**/*.js'],
    languageOptions: {
      globals: globals.node,
    },
  },
```

✅ 1. Is the index.html → 404.html method a workaround?

Yes, it is technically a workaround for a GitHub Pages limitation:

👉 GitHub Pages cannot handle client-side routing

It always tries to load real files from disk.

React apps (including Vite, CRA, Next.js static export, etc.) handle routing in the browser, not on the server. So GitHub Pages gets confused unless we give it a 404.html fallback.

Because GitHub Pages will automatically serve 404.html for unknown routes, the trick is:

Turn 404.html into a copy of index.html so the SPA can boot properly.

This is the standard SPA fallback strategy for GitHub Pages.

### 6.5 Build & confirm working build
```bash
yarn build
```
```bash
yarn preview
```

### 6.6 Init local repo & set remote on Github

```bash
git init
git add .
git commit -m "Initial commit ready for deployment"
git branch -M main
git remote add origin https://github.com/PeterCypers/MyYoutubePlaylists.git
git push -u origin main
```

### 6.7 Deploy using the gh-pages script

```bash
yarn deploy
```

### 6.8 Set deployment branch on Github
1. Go to repository -> **Settings** -> **Pages**
2. Under **Build and Deployment** -> **Source**, confirm:
* Branch: gh-pages
* Folder: /

# **Recommended workflow**

1. While coding:

   ```
   yarn dev
   ```
2. Check for style / errors:

   ```
   yarn lint
   ```
3. Before deployment (optional preview):

   ```
   yarn build
   yarn preview
   ```
4. When ready to publish:

   ```
   yarn deploy
   ```

# **Scripts Table**

| Script          | Command          | What it does                                                                                                              | When / Why to use                                                                                                 |
| --------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **`dev`**       | `yarn dev`       | Starts Vite development server. Runs your app in **development mode** with **hot module replacement** (HMR).              | Use this while **writing code** or testing changes locally. Fast feedback; not optimized for production.          |
| **`build`**     | `yarn build`     | Builds a **production-ready version** of your app into `dist/`. Minifies JS/CSS and sets correct asset paths.             | Use this **before deploying**. This generates the static files GitHub Pages will serve.                           |
| **`preview`**   | `yarn preview`   | Starts a **local static server** serving the production `dist/` folder.                                                   | Use this to **test the production build locally**, simulate GitHub Pages, and check routing or asset issues.      |
| **`lint`**      | `yarn lint`      | Runs ESLint across your source code using your config.                                                                    | Use this to **check for code style or errors**. Helps catch undefined variables, missing imports, or unused code. |
| **`predeploy`** | `yarn predeploy` | Runs automatically **before `deploy`**, in this case it runs `yarn build`.                                                | Used **only in deployment**; ensures the production build exists before pushing to GitHub Pages.                  |
| **`postbuild`** | `yarn postbuild` | Runs automatically **after `build`**, executes the script `scripts/copy-index-to-404.js` to copy `index.html → 404.html`. | Ensures **SPA routing works on GitHub Pages**, so refreshing nested routes doesn’t break the app.                 |
| **`deploy`**    | `yarn deploy`    | Runs `gh-pages -d dist`, pushes the `dist/` folder to the `gh-pages` branch on GitHub.                                    | Use this **when you are ready to publish your app**. Automates deploying your production build to GitHub Pages.   |



(todo:)check if/how hotmodule replacement, at the moment I have to constantly "yarn dev" with every code-change
