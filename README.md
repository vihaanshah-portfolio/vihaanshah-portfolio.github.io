# Vihaan Shah | Engineering Portfolio

Static portfolio website. No build process, dependencies, or paid hosting are required.

## Publish with GitHub Pages

1. Create a **public** GitHub repository named YOUR-USERNAME.github.io (replace YOUR-USERNAME with your actual GitHub username).
2. Upload the contents of this folder, including the assets directory, to the root of the repository. Do not upload the ZIP itself or nest the site inside another folder.
3. In Settings > Pages, select Deploy from a branch, main, and / (root). Save.
4. Visit https://YOUR-USERNAME.github.io after the deployment finishes.

## Edit the website

- **projects.js**: all project titles, card summaries, descriptions, contribution bullets, outcomes, tools, and image captions. Each gallery entry is [filename, title, description]. Keep quotation marks and commas in place. To add a project, copy an existing project object and give it a unique ID.
- **index.html**: homepage introduction, technical skills, experience, contact information, featured image layout, and resume page.
- **styles.css**: theme colors, typography, image framing, responsive layouts.
- **assets/**: photographs, CAD/screenshots and resume PDF. Upload new images here, then reference their exact filenames in projects.js. Resume download uses resume.pdf; the preview uses resume-page-1.webp. Update both when replacing the resume.
- **app.js**: navigation, project filters, galleries and interactions. Usually no edits are necessary.

You can open index.html locally in a browser to preview the site. GitHub also lets you edit a text file directly using its pencil button. Commit changes to main to deploy updates.

The repository and website are public. Check that the resume and images contain only information you want publicly visible.
