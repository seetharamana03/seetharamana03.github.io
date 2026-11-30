# Anand Seetharaman — personal portfolio

An editable, buildless personal site. It uses plain HTML, CSS and JavaScript — no package installation, backend, subscriptions, analytics, or hosted image dependencies. All photos included here were retrieved from the previous public Wix website.

## Start here

Open `index.html` in your browser, or open a terminal in this folder and run:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`. Stop the server with Ctrl+C.

## Edit the site

- `index.html`: introduction, experience, hobbies, résumé and links.
- `styles.css`: layout, colors, typography, responsive breakpoints and motion. Theme variables are at the top.
- `resume.html`: accessible text version of the original résumé.
- `projects.js`: the eleven projects, their descriptions, categories, media filenames, technologies and links.
- `script.js`: mobile menu, project cards, expandable details and filters.
- `assets/`: locally hosted photographs and the original résumé image. Images other than the résumé were resized for web delivery.

### Missing media and replacements

Project media is represented by designed placeholders, not fabricated photographs or demos. The filenames are visible on the cards. Copy your matching file into `assets/` and add `available: true` to the corresponding object in `projects.js`. To use a different extension, update its `media` field. For an accessible video, add caption tracks or an accompanying transcript as appropriate.

- `donkey-car.mp4`
- `csi-localization.mp4`
- `dc-programmable-load.mp4`
- `ball-and-beam.mp4`
- `smartwatch.mp4`
- `autonomous-robbery.mp4`
- `adaptive-cruise.mp4`
- `magnetic-levitation.mp4`
- `artist-identification.jpg`
- `risc-toolchain.jpg`
- `algorithmic-systems.jpg`
- `renesas.jpg` (replace the Renesas placeholder in `index.html` with an `img` as in the JLG entry)
- `platformx-lab.jpg` (replace the PlatformX Lab placeholder in the same way)

There is an original résumé JPG in `assets/resume.jpg`, taken directly from the old site. No original PDF link was exposed. When you have the original digital PDF, save it as `assets/resume.pdf` and update the download links in `index.html` and `resume.html`; keep the JPG as the preview and update the text transcript. A text-accessible PDF is preferable.

## Deploy for free

### Option 1 — GitHub Pages (recommended)

Free static hosting is available with a public GitHub repository. No build step is needed.

1. Create a new public repository (for example, `seetharamana03.github.io` for a user site, or `portfolio` for a project site).
2. Upload the **contents** of this folder, so `index.html` and `assets/` are at the repository root. Commit to `main`.
3. In the repository, go to Settings → Pages. Select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
4. Open the address that GitHub displays after deployment completes. Confirm the images, résumé, project links and mobile menu work.

Official instructions: [Creating a site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) and [Publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

### Option 2 — Cloudflare Pages Direct Upload

1. Sign in to Cloudflare and open Workers & Pages. Create a Pages project using Direct Upload / drag and drop.
2. Upload the site folder or ZIP whose top level contains `index.html`. No framework preset, server or build command is needed.
3. Deploy and inspect the generated `pages.dev` URL.
4. For subsequent updates, upload the revised files as a new deployment.

Official instructions: [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) and [Pages limits](https://developers.cloudflare.com/pages/platform/limits/).

### Move your existing domain safely

The hosting itself can be free; your existing domain still has a renewal cost. Leave the domain registered where it is, and do not cancel your existing Wix plan until the new site is live and checked.

1. First test the new site using its temporary host URL.
2. Add `www.anandseetharaman.com` as a custom domain in the new host's dashboard. Verify ownership if prompted.
3. Follow the host's exact DNS instructions at your domain's DNS provider. For GitHub Pages, typically `www` is a CNAME pointing to your GitHub Pages user hostname. Configure the apex `anandseetharaman.com` and its redirect using the host's documented records. Do not change unrelated email or verification records.
4. Enable HTTPS, wait for DNS propagation, and test both `www` and the bare domain. Existing page paths have compatibility redirect pages for `/experience`, `/projects`, `/hobbies`, and `/about-7`.
5. Only after testing the new domain, cancel the old paid web-hosting plan, retaining the domain registration.

[GitHub custom domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) and [Cloudflare custom domain instructions](https://developers.cloudflare.com/pages/configuration/custom-domains/).

If you later add very large videos, check host file-size limits. Compress videos or use a separately hosted video service rather than committing huge files.

## Content audit

Source: the live old website (`https://www.anandseetharaman.com/`) and its `/about-7`, `/experience`, `/projects`, and `/hobbies` pages, retrieved November 26–27, 2026. The public homepage verifies the name, engineering degree, UIUC M.Eng. focus, Short Circuit role, and contact links. The old experience page listed a planned December 1, 2025 startup launch; the résumé records an actual launch but no exact launch date, so the obsolete planned date is omitted. The site includes all five experience entries from the experience page, the additional PlatformX Lab role from the résumé, all eleven portfolio project entries, their five original external resource links, and four hobby groups. The original experience page reports $54 cost savings per telehandler; the résumé reports $50. Both source values remain in their respective sections/transcript and should be reconciled by the owner before publishing. Other claims such as project accuracies, team size, race mileage, assembly savings, and half-marathon count are carried over from the old website. No new accomplishments were invented. Original embedded project videos could not be recovered from the retrieved page markup; use the placeholders above.
