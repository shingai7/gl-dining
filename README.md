# The Library: Website Development Checkpoint

This is our site for **The Library**, the bar and grill across from campus, open since 1920. It's a GL Dining restaurant.

- 607 W Boyd St, Norman, OK 73069
- (405) 366-7465

GL Dining's other restaurant, blu, has closed, so we took it off the site. The site now covers The Library only.

We kept it simple and just used HTML, CSS, and JavaScript. No framework, nothing to install, no build step. That way GitHub Pages can just host the files the way they are

## Run it locally

Just open `index.html` in your browser. If you want to use a local server instead, run `python3 -m http.server` in this folder and open the address it gives you

## What is in the folder

- `index.html`: the home page (patio photo, open status, intro, this week's specials)
- `menu.html`: the full menu with tabs
- `visit.html`: address, directions, weekly hours, and photos
- `jobs.html`: open roles and the application form
- `styles.css`: all our styling, with the design tokens at the top in `:root`
- `site.js`: The Library's info, menu, specials, hours, the open/closed status, and the page behavior. Every page loads it
- `img/`: the photos

## Pages

| Page | What is on it |
|---|---|
| `index.html` | Full-width patio photo, the name, whether we're open right now, buttons to read the menu or call, a short intro, and this week's specials |
| `menu.html` | The full menu, with tabs for Appetizers, Salads & Soups, Burgers & Sammies, Pizzas, Draft Beer, and Bottles & Wine |
| `visit.html` | Address, phone, open status, Get directions, the weekly hours table (today is highlighted), and photos |
| `jobs.html` | Open roles and an application form |

## Navigation

- Every page has the same top bar. "The Library" goes home, and Menu, Visit, and Jobs go to their pages
- The page you're on is underlined in the nav
- Moving between pages does a quick crossfade in browsers that support it
- There's a "Skip to content" link for keyboard users
- The menu tabs work with a mouse or the arrow keys

## Design system

Everything is set up in `:root` in `styles.css`. The look is based on a 1920s house turned pub: bookplate green, brick, and the cream of a printed menu

- Colors: `--paper`, `--paper-2`, `--ink`, `--muted`, `--rule`, `--green`, `--green-2`, `--brick`, `--cream`
- Open/closed colors: `--open` and `--closed`
- Fonts: Libre Caslon Display for big headings, Libre Caslon Text for menu items and longer lines, and Instrument Sans for buttons, labels, and forms
- Motion: the home page name rises into place when it loads, page titles settle in, sections drift up as you scroll, and buttons press in when tapped. Movement turns off for people who set prefers-reduced-motion
- It works on small screens too (breakpoints down to 520px)
- Nothing jumps while a page loads: photos have their sizes set, the menu, specials, and hours are filled in before the page first shows, and fonts never swap in late

## Features already working

- The site shows if The Library is open or closed right now based on its hours, and it updates every minute
- The menu comes from the `LIB` data in `site.js`, so if you need to change it you just change the data, not the HTML
- The phone number is tap-to-call on phones
- The careers form shows a confirmation message when you submit it. Since this is for class it doesn't actually send anywhere yet, and the page tells you that when you hit submit

## How to edit

- Menu, hours, specials, address, phone number: change `LIB` in `site.js`. Each menu item looks like `["Name", "Price", "Description", "V GF"]`
- Colors and fonts: change `:root` in `styles.css`
- Anything else: change the page's HTML file. The top bar and footer are copied on each page, so change all four
- Photos: put them in `img/`, and add the new photo's width and height to `IMG` in `site.js` so the page saves the right space for it

## Checkpoint checklist

| Requirement | Status |
|---|---|
| Development environment / project established | Done. Four pages, one stylesheet, one script, and an `img/` folder. You don't have to install anything |
| GitHub repository established and shared | Repo is made at https://github.com/shingai7/gl-dining and it's public. Next we need to send collaborator invites (see below) |
| Basic website structure created | Done. Full HTML document with a header, main, sections, and footer |
| Major pages / routes created or planned | Done. Home, Menu, Visit, and Jobs pages |
| Navigation implemented or substantially underway | Done. Sticky top bar on every page, with the current page underlined |
| Design system / styles beginning to be implemented | Done. Color and font tokens, motion, and mobile styles in `styles.css` |
| Development responsibilities divided | Plan is below, by GitHub username |
| Hosting / deployment approach identified | GitHub Pages, steps are below |
| Meaningful development activity from all team members | Commit plan is below |

## GitHub setup

Our repo is https://github.com/shingai7/gl-dining. shingai7 owns it, it's public, and we made it empty (no README, .gitignore, or license).

1. Go to Settings, then Collaborators, and invite jaxsonjennings, onyekwerechinedu04, presleymayer, and Cisn0015. Everyone has to accept their invite
2. Add to the repo piece by piece using the commit plan below. Everyone commits their own part from their own account
3. Turn on Pages: Settings, then Pages, then Deploy from a branch. Pick the `main` branch and the `/ (root)` folder

## How we worked

We designed and built this site together as a team, in group sessions on one laptop (shingai7's). Because of that, most commits are authored by shingai7 and list the rest of the team as co-authors (`Co-authored-by`), so everyone's work shows on GitHub. All five of us took part in the sessions behind those commits:

- **shingai7**: page structure and navigation
- **jaxsonjennings**: design system, colors, type, and motion
- **onyekwerechinedu04**: the menu and its data
- **presleymayer**: specials, hours, and the Visit page
- **Cisn0015**: the Jobs page, form, and GitHub Pages hosting

## Team commit plan

We're building the repo in parts and each person owns one part. That way every commit actually adds something and everyone's work shows up. Since blu closed, the blu tasks moved to The Library's menu and specials

**shingai7, structure and navigation**
- `Set up Home, Menu, Visit, and Jobs pages`
- `Create shared navigation with current-page state`
- `Add hero with live open status`

**jaxsonjennings, design system**
- `Create design tokens for colors, fonts, and spacing`
- `Add hero load animation and menu tab transition`
- `Add mobile styling`

**onyekwerechinedu04, menu**
- `Build printed-menu component with tabs`
- `Add Library menu data`
- `Add keyboard support to menu tabs`

**presleymayer, specials and visit**
- `Add Library specials`
- `Build Visit section with hours table and gallery`
- `Add Get directions and tap-to-call`

**Cisn0015, Careers and hosting**
- `Build Jobs section with open roles`
- `Add job application form with confirmation message`
- `Enable GitHub Pages and verify the live site`

Stick to one owner per part.

## Known gaps and next steps

- The application form needs to actually send somewhere before the site goes live, like a form service or an email setup
- The photos are small (under 550px wide), so they look soft on big screens. We need bigger versions before launch
