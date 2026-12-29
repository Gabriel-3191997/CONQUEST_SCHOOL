# Conquest School website

Conquest School is a responsive, single-page website for introducing the school to students and families. Visitors can read about the school, browse learning and campus-life cards, find the admissions section, and reach the contact information in the footer.

This guide explains how to run the site, where its pieces live, how the page behaves, and how to make common updates. It is written for someone opening the project for the first time as well as developers who need a quick map of the code.

## What the site is built with

- **React** builds the page from reusable components.
- **TypeScript** adds type checks to JavaScript code.
- **Vite** runs the local development server and creates the production files.
- **Tailwind CSS** provides most of the layout, spacing, color, and responsive styles.
- **Flowbite React** provides the responsive navigation bar.
- **Vercel** is configured as the hosting and deployment platform.

The site currently has one rendered page: the homepage. The files under `src/pages` named `about.tsx`, `academics.tsx`, and similar are empty placeholders; the navigation links scroll to sections on the homepage instead of opening those files.

## Run it on your computer

You need Node.js and npm installed. In a terminal, move into this project directory and run:

```sh
npm install
npm run dev
```

Vite prints a local address, usually `http://localhost:5173`. Open that address in a browser. The development server updates the page as you save source files.

To use Vercel's local development behavior instead, first connect the project with the Vercel CLI, then run:

```sh
npm run dev:vercel
```

The Vercel command needs a linked Vercel project. The standard `npm run dev` command does not.

## Useful commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Go API server and Vite development server together. |
| `npm run dev:vercel` | Starts Vercel's local development server for a linked project. |
| `npm run build` | Type-checks the project and creates production files in `dist/`. |
| `npm run preview` | Serves the completed `dist/` build locally so you can inspect it. Run the build first. |
| `npm run lint` | Checks source files with ESLint. |
| `npm run deploy:preview` | Sends a preview deployment with the Vercel CLI. |
| `npm run deploy:production` | Sends a production deployment with the Vercel CLI. |
| `npm run deploy` | Sends a production deployment with the Vercel CLI. |

Vercel must be installed, authenticated, and linked to the correct project before using any deploy command. Use `npm run deploy:preview` to create a preview without updating the production site URL.

## How the app is put together

The browser starts at `index.html`. That file contains the document title, the default search and sharing description, and the `root` element where React places the app.

`src/main.tsx` loads the global stylesheet and renders `src/App.tsx`. `App.tsx` briefly shows the loading skeleton, updates the page title and descriptions when the URL fragment changes, and then renders `src/pages/home.tsx`.

The homepage places its sections in this order:

1. `src/components/nav.tsx` — fixed navigation with links to page sections.
2. `src/components/banner.tsx` — introductory heading and hero image.
3. `src/components/section.tsx` — school introduction and animated student number.
4. `src/components/events.tsx` — learning-level cards under the “School news & updates” heading.
5. `src/components/admission_section.tsx` — admissions call to action.
6. `src/components/updates.tsx` — campus-life cards.
7. `src/components/newsletter.tsx` — newsletter section.
8. `src/components/footer.tsx` and `src/components/copyright.tsx` — contact details, footer links, and copyright text.

The files in `src/assets` contain the images used by the page. Importing an image into a component lets Vite include it in the production build and give it a generated asset path.

## Navigation and section links

The navigation uses ordinary HTML fragment links, such as `#about`. The browser scrolls to the element whose `id` matches that fragment. The main destinations are:

| Link | Section ID | Component |
| --- | --- | --- |
| Home | `banner` | `Banner` |
| About | `about` | `Section` |
| Academics | `academics` | `Events` |
| Campus Life | `campus-life` | `Updates` |
| Admission | `admission` | `Admin` |
| Contact | `contact` | `Footer` |

Keep the link fragment and the destination `id` in sync when changing either one. The `scroll-mt-20` class on destination sections leaves room for the fixed navigation bar.

## Page behavior

### Loading skeleton

`App.tsx` shows a full-page skeleton before mounting the homepage. It stays visible for five seconds when the browser reports a slow connection (`slow-2g`, `2g`, or `3g`) or a download speed below 1.5 Mbps. It stays visible for three seconds for other connections, including browsers that do not report connection details. The shimmer animation is disabled for visitors who request reduced motion.

This is a timed presentation effect, not a measurement of when page data finishes loading. The current homepage uses bundled content and does not fetch page data from an API.

### Banner typing effect

The banner reveals one character per second, blinks a caret, clears the phrase, and repeats. Visitors who request reduced motion see the full phrase without the caret animation.

### Student number

The student number counts down from 2000 to 0 and restarts on a two-second loop. With reduced motion enabled, it displays `2000+` without animating.

### Section descriptions

The site has one HTML page with fragment links. `App.tsx` changes the document title and description in the browser as a visitor selects a section. `index.html` provides the default homepage description for crawlers and social services that read the original HTML.

Social preview services often do not run the page's JavaScript, and URL fragments are not sent to the server. Because of that, the section-specific descriptions may not appear in social previews for `#about` or other fragment links. Separate URLs with server-rendered or prebuilt metadata are needed for reliable unique previews for each section.

### Desktop page scale

`src/index.css` applies a 90% CSS page scale at viewport widths of 1024 pixels and above. This changes how the page content appears; it does not change the browser's own zoom control. Smaller screens are not scaled by this rule.

## Where to make common changes

- **Change section order:** edit `src/pages/home.tsx`.
- **Change navigation labels or destinations:** edit the `links` array in `src/components/nav.tsx` and check the matching section IDs.
- **Change section text or layout:** edit the relevant file in `src/components`.
- **Change an image:** update the image import and its `<img>` element in the component that uses it.
- **Change the skeleton or its timing:** edit `HomeSkeleton` or `getSkeletonDuration` in `src/App.tsx`; update shimmer styles in `src/App.css`.
- **Change the banner typing speed:** edit `letterInterval` in `src/components/banner.tsx`. The value is in milliseconds.
- **Change the student counter:** edit the animation in `src/components/section.tsx`.
- **Change the default page description:** update the description tags and title in `index.html`.
- **Change the section descriptions:** update `sectionMetadata` in `src/App.tsx`.
- **Change site-wide styles or the desktop scale:** edit `src/index.css`.
- **Change Vercel's build settings:** edit `vercel.json`.

## Deploying with Vercel

`vercel.json` tells Vercel to use the Vite framework, run `npm run build`, and publish the generated `dist/` directory. Automatic Git deployments are enabled for `main` and disabled for other branches.

For pushes to `main` to update the live site, connect the Vercel project to this GitHub repository and set the project's Production Branch to `main` under **Settings → Environments → Production → Branch Tracking**. Those account-level settings cannot be changed from this repository. After that connection is in place, each push to `main` triggers a production deployment.

## Current project notes

- `src/pages/about.tsx`, `academics.tsx`, `admission.tsx`, `campus_life.tsx`, and `contact.tsx` are currently empty and are not rendered by the homepage.
- The newsletter form is presentational only; it has no submission service, and its email field is disabled.
- Some calls to action and “see more” links still use `href="#"`, which returns the visitor to the top of the page instead of opening content.
- The footer contains example contact information. Replace it with confirmed school details before treating it as final public information.
- `react-router-dom` is installed, but the current homepage uses fragment links and does not use React Router.

## Code review

This review describes issues found in the current source. It does not mean the items have been fixed.

### Features and content to finish

- **Newsletter signup is not connected.** The email field is disabled, and the form has no working submission service or submit button. See `src/components/newsletter.tsx`.
- **Footer contact details are examples.** The email uses `example.com`, and the address and phone number are placeholders. Replace them with confirmed school information before relying on them publicly. See `src/components/footer.tsx`.
- **Several calls to action do not open anything.** “Apply now,” “See more,” and “Read more” use `href="#"`, which sends the visitor to the top of the page. See `src/components/admission_section.tsx`, `src/components/events.tsx`, and `src/components/updates.tsx`.

### Navigation and accessibility

- **Academics opens a section titled “School news & updates.”** The label and destination content do not match. See `src/components/nav.tsx` and `src/components/events.tsx`.
- **Card HTML IDs repeat.** Several cards use the same IDs, such as `desc` and `des`. HTML IDs should be unique. These IDs are not currently used to connect controls to card content, but duplicates can make future scripts and accessibility references unreliable. See `src/components/events.tsx` and `src/components/updates.tsx`.
- **Some image descriptions are generic.** Alt text like `image_1` and `img` does not tell screen-reader users what an image shows. Give meaningful images a useful description, and keep `alt=""` only for images that are purely decorative. See `src/components/events.tsx`, `src/components/updates.tsx`, and `src/components/admission_section.tsx`.

### Behavior to consider

- **Section descriptions may not appear in social previews.** The browser updates descriptions after a visitor follows a section link, but many social preview crawlers read only the original HTML and ignore URL fragments. Separate section URLs with server-rendered or prebuilt metadata are needed for reliably different previews. See `src/App.tsx` and `index.html`.
- **The student number repeatedly counts down to `0+`.** This follows the current requested animation, but it can look like the school's student population is changing. See `src/components/section.tsx`.
- **The loading skeleton adds a fixed delay.** It stays up for three or five seconds even though the homepage currently has no data request to wait for. This is a presentation choice, but it delays showing content that may already be ready. See `src/App.tsx`.

## Codebase explained

The codebase is the set of files that work together to make, style, and publish the website. A useful way to understand this project is to follow what happens when a visitor opens the site:

1. **The browser opens `index.html`.** It reads the page title and default description, then finds the empty element named `root`.
2. **`src/main.tsx` starts React.** React takes control of the `root` element and loads the global CSS from `src/index.css`.
3. **`src/App.tsx` decides what to show first.** It displays the loading skeleton for a short, connection-based delay. Afterward, it renders the homepage. It also changes the browser title and description when a navigation link changes the URL fragment.
4. **`src/pages/home.tsx` assembles the page.** It imports the navigation, banner, school introduction, cards, admissions section, newsletter, and footer, then places them in page order.
5. **Each component owns one part of the page.** For example, `banner.tsx` contains the hero heading and image, while `footer.tsx` contains contact text and footer links. Updating one of these files changes that part of the page.
6. **Styles control how those parts look.** Most layout styles are Tailwind class names written in the component markup. `src/index.css` contains site-wide rules, and `src/App.css` contains the shimmer and caret animations.
7. **Vite prepares the production version.** `npm run build` checks TypeScript and writes the finished site to `dist/`. Vercel reads `vercel.json` to know how to build and publish those files.

### Folder map

```text
index.html                 Browser entry point and default metadata
src/
  main.tsx                 Starts the React application
  App.tsx                  Loading state, section metadata, app entry
  index.css                Global styles and desktop page scale
  App.css                  Skeleton shimmer and typing caret styles
  pages/
    home.tsx               Assembles the current one-page site
    about.tsx              Empty placeholder for a future page
    academics.tsx          Empty placeholder for a future page
    admission.tsx          Empty placeholder for a future page
    campus_life.tsx        Empty placeholder for a future page
    contact.tsx            Empty placeholder for a future page
  components/              Reusable sections shown on the homepage
  assets/                  School photos, logos, and other images
package.json               Dependencies and terminal commands
vercel.json                Vercel framework and deployment settings
```

### How to make a change safely

For a text or image change, first find the component that owns that section and update it there. For a navigation change, update both the link in `src/components/nav.tsx` and the destination ID on the matching section. For a page-wide style, prefer a shared Tailwind class or a rule in `src/index.css` over copying a different style into several components.

Before publishing, run `npm run build` to catch TypeScript and production-build errors. Run `npm run lint` to check code style and common mistakes. Then inspect the local site at desktop and phone widths, because a successful build cannot show whether the page layout feels right on every screen.

## Code authorship and AI assistance

Code can be human-written, AI-generated, or written by a person with AI assistance. A code file usually does not contain reliable proof of who wrote it. Formatting, repeated patterns, comments, and variable names can provide context, but they cannot confirm authorship. Use Git history, pull requests, and project notes when authorship matters.

### What is known in this project

| Code area | What can be said about it |
| --- | --- |
| Existing homepage components such as `src/pages/home.tsx`, `src/components/events.tsx`, and `src/components/footer.tsx` | These were present before the AI-assisted changes described below. Their original author is not established by the source files, so they should be treated as existing code with unknown provenance rather than confidently labeled human-written. |
| Loading skeleton and connection-based delay in `src/App.tsx`, plus shimmer styles in `src/App.css` | Added with AI assistance during this project conversation and then steered by the project owner. |
| Section title and description updates in `src/App.tsx`, and default metadata in `index.html` | Added with AI assistance during this project conversation. |
| Banner typing effect in `src/components/banner.tsx` | Added with AI assistance and adjusted to the requested typing pace. |
| Student number countdown in `src/components/section.tsx` | Added and revised with AI assistance to repeat on a two-second cycle. |
| Desktop page scaling in `src/index.css` | Added with AI assistance to make the site content appear at 90% on wider screens. |
| Vercel Git deployment setting in `vercel.json` and local Vercel command in `package.json` | Added with AI assistance. The Vercel project still needs its account-level Git connection configured separately. |
| This README documentation | Written and revised with AI assistance from the files and behavior available in this workspace. |

These descriptions identify how the changes in this collaboration were made. They do not certify the authorship of older code, and AI-assisted code still needs the same review as any other code.

### How to review AI-assisted code

Review code by checking what it does, not by trying to guess its author. For each change, check that it:

- matches the behavior the project owner asked for;
- uses the same project structure and conventions as nearby code;
- handles loading, errors, cleanup, and accessibility where those apply;
- avoids duplicated logic, unused dependencies, and placeholder behavior;
- builds and behaves correctly in the browser at the screen sizes the site supports.

For this project, the repeated skeleton markup and animation timers deserve extra review because they are custom additions and can affect page loading and accessibility. The existing components also need review: their age or style is not evidence that they are correct or that they were written by a person without AI help.
