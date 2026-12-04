# Miguel Enrico Cardenas | Portfolio

I'm a BS Information Technology student in Cebu City. This is where I share the projects I've worked on with my classmates and explain what I contributed to each one.

[Visit my portfolio](https://migs-enri21.github.io/portfolio/)

I used HTML, CSS, and plain JavaScript. HTML holds the pages, CSS handles the layout and colors, and JavaScript runs the menu, theme switch, and contact actions.

## Run it locally

Open this folder in VS Code, right-click `index.html`, and choose **Open with Live Server**. If you use Python, run this in the portfolio folder:

```powershell
python -m http.server 8001 --bind 127.0.0.1
```

Open [localhost:8001](http://127.0.0.1:8001/) in your browser.

## What's in the site

- **Home** introduces me and links to my public CV.
- **About** covers my education, skills, and credentials.
- **Projects** shows PerformHub, DevFood, Jeepney Finder, and Pathfinder. The case studies are in `projects/`.
- **Contact** has my email and a demo form. The form checks the fields, shows an alert, and clears the fields. For actual inquiries, use the email link.

## How I update it

- Edit the page's HTML to change its text. For project updates, check the Home card, Projects card, and case study.
- Put new screenshots in `assets/images/` and use their paths in the matching HTML. Project pages use `../` to reach shared files.
- Replace `assets/documents/resume.pdf` to update the CV. Add certificate PDFs in `assets/images/certificates/` and link them from `about.html`.
- Edit `css/style.css` for layout and colors. The theme switch in `js/main.js` saves the visitor's choice in `localStorage`.

## Publishing

This site uses GitHub Pages from the root of the `main` branch. I preview changes locally, then commit and push them. The empty `.nojekyll` file tells GitHub Pages to serve the static files directly.
