# karolinamichna.github.io

Personal engineering and research portfolio of **Karolina Michna**, a Mechanical Engineering student at Caltech (Class of 2030).
It will be published at **[karolinamichna.com](https://karolinamichna.com)** with GitHub Pages.

The site is plain HTML, CSS and vanilla JavaScript. It has no frameworks, no build step and no dependencies.

---

## Project structure

```
karolinamichna.github.io/
├── index.html      # All page content and sections
├── style.css       # All styling (colors and fonts are set at the top)
├── script.js       # Mobile menu, active-link highlighting, scroll animations
├── images/         # Photos: portrait, project images, etc.
├── documents/      # Downloadable files, e.g. your CV PDF
├── .nojekyll       # Tells GitHub Pages to serve files exactly as they are
└── README.md
```

---

## Running the site locally

You need a browser. A local server is optional but recommended.

**Option 1: open the file directly**

Double-click `index.html`, or run this from the project folder:

```bash
open index.html
```

**Option 2: run a local server (recommended)**

A server behaves more like GitHub Pages, so links to files such as the CV PDF work the same way. macOS includes Python:

```bash
cd "path/to/karolinamichna.github.io"
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. Press `Ctrl + C` in the terminal to stop the server.

**Option 3: VS Code Live Server**

Install the **Live Server** extension (by Ritwick Dey). Then right-click `index.html` and choose **Open with Live Server**. The page reloads each time you save.

---

## Editing the site

### Text content

All content lives in `index.html`, one block per section:
`#home`, `#about`, `#projects`, `#research`, `#education`, `#awards`, `#cv` and `#contact`.
Placeholder text is in `[square brackets]`, and spots that need your input are marked with `<!-- REPLACE: ... -->` comments. Search the file for `[` or `REPLACE` to find them all.

### Adding your photo

1. Save your portrait as `images/profile.jpg`. A 4:5 portrait crop of about 800×1000 px works well.
2. In `index.html`, find the hero section and replace the placeholder `<div class="placeholder placeholder--portrait" ...>...</div>` with:

   ```html
   <img src="images/profile.jpg" alt="Portrait of Karolina Michna" class="hero-photo">
   ```

### Adding project images

Save the images in `images/` (for example `images/project-1.jpg`, 16:10 ratio, about 1200×750 px).
In each project card, replace the `<div class="placeholder placeholder--media" ...>...</div>` with:

```html
<img src="images/project-1.jpg" alt="Short description of the image" loading="lazy">
```

### Adding projects, research entries or awards

Copy an existing `<article class="card reveal">` block (projects), `<article class="research-item reveal">` block (research) or `<li class="award reveal">` block (awards). Paste it next to the others and edit the text.

### Adding your CV

Save your CV as `documents/Karolina_Michna_CV.pdf`. The **Download CV** button already links to this path.

### Contact details

In the `#contact` section, update the email address (`mailto:` link and the visible text), your LinkedIn URL and your GitHub URL.

### Colors and fonts

Open `style.css` and edit the variables in `:root` at the top. For example, `--color-accent` sets the blue accent color.

> Tip: keep image files small (under about 500 KB each) so the site loads quickly. Use lowercase file names without spaces, such as `rover-arm.jpg`. GitHub Pages is case-sensitive.

---

## Deploying to GitHub Pages

### 1. Commit and push

```bash
git add .
git commit -m "Initial portfolio website"
git push origin main
```

### 2. Enable GitHub Pages

1. On GitHub, open the repository: **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Set **Branch** to `main` and the folder to `/ (root)`, then click **Save**.
4. After a minute or two the site is live at <https://karolinamichna.github.io>.

Because the repository is named `karolinamichna.github.io`, GitHub serves it as your user site automatically.

### 3. Connect the custom domain (karolinamichna.com)

1. **At your domain registrar**, add these DNS records:

   | Type  | Host / Name | Value                       |
   |-------|-------------|-----------------------------|
   | A     | `@`         | `185.199.108.153`           |
   | A     | `@`         | `185.199.109.153`           |
   | A     | `@`         | `185.199.110.153`           |
   | A     | `@`         | `185.199.111.153`           |
   | CNAME | `www`       | `karolinamichna.github.io`  |

   (Optional, for IPv6: AAAA records for `@` pointing to `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153` and `2606:50c0:8003::153`.)

2. **On GitHub**, go to **Settings → Pages → Custom domain**, enter `karolinamichna.com` and click **Save**. GitHub then adds a `CNAME` file to the repository. Run `git pull` afterwards so your local copy has it too.
3. When the DNS check passes, tick **Enforce HTTPS**. DNS changes can take anywhere from a few minutes to 24 hours to take effect.

Check the current values in GitHub's documentation: [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

### Updating the live site

After the first deployment, every push to `main` updates the site automatically:

```bash
git add .
git commit -m "Describe your change"
git push
```
