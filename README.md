# Miguel Enrico Cardenas | Developer Portfolio

A personal portfolio for software development opportunities, including internships, OJT, and part-time and full-time roles. It covers education, technical skills, contact information, and four collaborative academic projects with Miguel Enrico Cardenas's individual contributions.

The site uses HTML5, CSS3, and vanilla JavaScript. A static server is enough to run it. There are no runtime dependencies or build commands.

## Files

| Location | Contents |
| --- | --- |
| `index.html`, `about.html`, `projects.html`, `contact.html` | Main pages |
| `projects/` | PerformHub, DevFood, Jeepney Finder, and Pathfinder case studies |
| `css/style.css` | Shared styles, themes, and responsive layouts |
| `js/main.js` | Theme, mobile menu, contact copying, and optional assets |
| `assets/images/` | Profile photo, project screenshots, and credentials |
| `assets/documents/` | Public CV |
| `assets/icons/` | Initials favicon |

## Run locally

Open the portfolio folder in VS Code. With the Live Server extension installed, right-click `index.html` and choose **Open with Live Server**. Use the localhost URL it opens. Alternatively, run `python -m http.server 8000 --bind 127.0.0.1` from the portfolio folder and open `http://127.0.0.1:8000/`. Use Ctrl+C to stop the Python server.

## Add real assets

To replace the profile photo, overwrite `assets/images/profile/profile.jpg` with a square JPEG and update its alt text in `index.html` if needed.

Save optimized WebP files with the names below. In the relevant HTML, change `data-pending-image` to `data-image` for that file. Check the `data-alt` text against the actual image. The first screenshot in each project row is also referenced in the cards on Home and Projects.

| Folder under `assets/images/` | Expected files |
| --- | --- |
| `profile/` | `profile.jpg` (in use) |
| `performhub/` | `landing-page.png`, `organizer-dashboard.png`, `events-management.png`, `calendar.png`, `find-performers.png`, `logo.png` (in use) |
| `devfood/` | `menu-editor.png`, `statistics.png`, `customer-ordering.png` (in use), `active-orders-demo.png` |
| `jeepney-finder/` | `route-map.png`, `landing-page.png` (in use) |
| `pathfinder/` | `application-interface.png`, `employer-dashboard.png`, `job-seeker-dashboard.png` (in use) |
| `certificates/` | `web-development-bootcamp`, `csharp-fundamentals`, `isc2-cc-course`, and `topcit` with a `.webp` or `.pdf` extension |

For a new credential PDF, save it in the certificates folder and add a direct PDF link to the matching card in `about.html`. Use documents with personal, confidential, and real application user information removed.

Save or replace the public-safe CV at `assets/documents/resume.pdf`. On a static server that serves the file as `application/pdf`, the Home page automatically activates **Download CV**. Reload after replacing the file.

## Maintain the portfolio

- Edit the biography, education, skills, and credentials in `about.html`. Update the intro and skills preview in `index.html` when needed.
- Update the email address and GitHub URL in `contact.html` and each footer. The copy action reads the displayed address directly. Update the shared footer year as needed.
- To update a project status or role, edit the Home and Projects cards and the matching case study. Keep system features and individual contributions in their respective sections.
- To add a project, copy an existing case study inside `projects/`, revise the title, description, and content, and add a card in `projects.html`. Project pages use `../` to reach shared assets and top-level pages. Add repository or demo links to the case study once the public URLs are verified.
- Once internship or employment experience is available, add an **Experience** section to `about.html` with the organization, role, dates, and concrete responsibilities.
- The stylesheet uses your system theme by default. A manual choice is stored as `portfolio-theme` in localStorage. Each HTML page reads that value before the stylesheet loads. Keep the small head script when copying a page.

## Publish with GitHub Pages

When ready to publish, put the portfolio files at the root of the chosen repository branch so `index.html` sits beside `css/` and `projects/`. In repository **Settings** → **Pages**, choose **Deploy from a branch**, choose the branch and **/(root)**, then save. The included `.nojekyll` file allows Pages to serve the static files directly. Open the published address from the Pages settings and test from the repository subdirectory. [GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

For later updates, edit locally, retest, and push to the publishing branch. Check the Pages deployment and refresh the published site when it finishes.

## Content still pending

- Public-safe TOPCIT score certificate (the original contains a date of birth)
- Verified public project repository or demo URLs, where available

## Manual verification checklist

- At 360, 390, 768, 1024, and 1440 pixels, open all pages and check for horizontal scrolling, clipped text, and overlapping controls.
- On a narrow viewport, open the menu using the keyboard. Check Escape closes it and returns focus to the button. Follow a link and check the active page, including Projects on case studies.
- Verify the system theme on a clean profile. Toggle the theme, navigate to a nested project, and refresh to confirm it persists. With JavaScript disabled, check that page content and navigation remain available.
- Activate **Send Email** with a configured mail client, try **Copy Email Address** and paste the result, then open **Visit GitHub**.
- With assets absent, check placeholders and the CV status. After adding assets, verify screenshots, credential links, and the CV download.
- On the published URL, open each project directly and follow the navigation back to the main pages.
