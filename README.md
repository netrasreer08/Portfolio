# PortfolioCraft — Portfolio Creator Website

## What this project does
PortfolioCraft lets different people create their own personal portfolio website without writing code. Visitors fill in a form, see a live preview, choose a colour theme, and download a standalone HTML portfolio file.

## Features
- Live preview updates as the form is edited
- Personal details, profile image URL, location, email, LinkedIn and GitHub
- Skills, education, graduation year, up to four project cards, experience, certificates, and achievements
- Five colour themes plus filter menus for layout, fonts, hero alignment, project grid/list, card style, skill style, background, spacing, and animations, navigation, photo shape, buttons, heading decoration, content width, contact section, footer, borders, and accent treatment
- Download a self-contained HTML portfolio that works offline
- Upload a profile photo and a resume PDF (embedded into the generated HTML)
- Export/import profile settings as JSON
- Live filter summary shows the current selected appearance
- Generated portfolio uses selected styles and includes responsive layout, a skip-to-content link, and a back-to-top control
- Advanced generated-site features: project search by title/description/technology, dark/light mode toggle, reading progress bar, optional custom section, testimonial/recommendation cards, and editable SEO/Open Graph metadata
- Save form data in the current browser using localStorage
- Demo content, reset button, responsive design, accessible status messages
- Keeps the original advanced portfolio as `sample-portfolio.html`

## Run it
1. Extract the ZIP file.
2. Open the `personal_portfolio` folder in VS Code.
3. Open `index.html` directly in a browser, or use the VS Code Live Server extension.
4. Enter your information and check the live preview.
5. Select **Download my portfolio**. The generated `.html` file is the visitor's own website.
6. Open the downloaded HTML file in a browser. To publish it, upload that file to a static hosting provider such as GitHub Pages, Netlify, or your own web host.

## Important notes
- This is a static, client-side project. It does not need a server, login, database, or API key.
- Form details are not sent to a server. The optional save button stores data only in that browser.
- Profile photo URLs and project/social links should be publicly accessible and start with `https://` or `http://`. Alternatively, upload a local profile photo.
- The generated portfolio is a single HTML file with its styling embedded, so it can be opened offline. Images linked from the web still need an internet connection.
- The builder supports up to four project cards. Uploaded profile photos (max 3 MB) and resumes (max 2 MB) are embedded into the generated HTML. Very large embedded files can make the portfolio slow to open or share.
- `sample-portfolio.html` is the previous advanced portfolio design; the `assets` folder is retained from the original project.


## New features in this version
- **Project image previews:** add a different image URL for each of up to four projects. Images appear in the live preview and downloaded portfolio.
- **Availability badge:** show whether you are open to opportunities, looking for internships, available for freelance work, or not currently available. You can also hide the badge.
- **Print / Save as PDF:** the downloaded portfolio includes a button to print the site or save it as a PDF from your browser.
- **Preview auto-scroll:** choosing a visual menu guides the preview to the area affected by that setting.

Project image URLs should use publicly accessible `https://` or `http://` image addresses. The builder remains browser-based; no profile data is uploaded to a server.


## Advanced features added
- **Project finder:** visitors can filter project cards by typing a title, description, or technology.
- **Dark/light mode:** visitors can switch the generated portfolio theme; their preference is remembered locally in their browser.
- **Reading progress indicator:** a slim bar at the top shows how far a visitor has scrolled.
- **Custom content section:** add an optional heading and text for services, goals, research, or anything else.
- **Testimonials:** add one recommendation per line to create quote cards.
- **SEO/social sharing metadata:** set a browser title and description, with Open Graph title/description tags for link previews.


### Portfolio Quality Coach
The upgraded coach evaluates profile basics, project descriptions and links, skills, education, credibility, SEO metadata, and optional polish. Use **Fix this** to jump to a field, **Recheck now** to refresh, and **Download quality report** to export a checklist. This is a local rule-based checklist; no data is sent to a server.


## Downloaded portfolio improvements (latest)
- **Working colour theme picker:** visitors can switch among Purple, Ocean Blue, Fresh Green, Warm Orange, Rose Pink, and Midnight palettes. The chosen palette is saved per portfolio in the browser.
- **Reliable dark/light switch:** the generated page initializes consistently with the selected Midnight theme and updates the palette when switching modes.
- **Accessible text sizing:** A− and A+ buttons adjust text size within sensible limits and remember the choice locally.
- **Reading mode:** hides navigation and utility controls for a calmer, simplified reading experience.
- **Share button:** uses the browser's native share sheet when available, or copies the hosted portfolio URL; local files explain that they need to be published before a shareable web link exists.
- **Project CSV export:** visitors can download project titles, descriptions, technologies, and links as a CSV file.
- **Print improvements:** print layout hides controls and uses a cleaner page layout for saving as PDF.

The downloaded portfolio remains a standalone HTML file. Theme and text-size preferences are stored locally in the visitor's browser.
Reading mode: select **Reading mode** in the downloaded portfolio. A floating **×** button appears in the top-right corner; select it to exit reading mode.
