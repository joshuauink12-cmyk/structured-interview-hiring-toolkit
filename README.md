# Structured Interview & Hiring Toolkit

[Open the live toolkit](https://joshuauink12-cmyk.github.io/structured-interview-hiring-toolkit/) · [Methodology and sources](METHODOLOGY.md) · [Release history](https://github.com/joshuauink12-cmyk/structured-interview-hiring-toolkit/releases)

A Talent Acquisition portfolio project for preparing consistent interviews and recording evidence. It takes a hiring team from a job requirement to a question, a set of observable behaviors and an interviewer’s independent rating.

![Question bank with competency, keyword and question type filters](screenshots/bank.png)

## Try a fictional interview

1. **Find a prompt.** Filter Communication by Behavioral. Add the question about explaining a complex idea.
2. **Prepare the guide.** Open Interview builder. Enter Customer Support Lead, Customer Experience and Team lead. Check the expected behavior with a subject expert. Add a custom follow-up, adjust the order and generate the guide.
3. **Explore the evidence.** Use the STAR examples to separate the team’s result from the interviewee’s contribution. Ask how the customer’s understanding was checked.
4. **Record an independent rating.** In Scorecard, use a fictional reference such as EXAMPLE-07. Record concrete actions, leave missing evidence unrated and review the bias guidance before discussing scores.
5. **Export and clear.** Preview the guide or scorecard. Print or save as PDF through the browser, copy the text, or download TXT or CSV. Clear scorecard keeps the role and questions for another interview. Reset clears the entire session.

The searchable library contains **104 original prompts** across communication, teamwork, leadership, adaptability, problem-solving, conflict management, organization and decision-making. Each contains five behavioral, four situational and four role-specific prompts. Adding a question adds its competency. Removing a question retains the evaluation criterion so existing notes are preserved. Remove unwanted criteria explicitly.

| Interview builder | Interview scorecard |
| --- | --- |
| [![Role, questions and criteria](screenshots/builder.png)](screenshots/builder.png) | [![Fictional example with a manual rating](screenshots/scorecard.png)](screenshots/scorecard.png) |

## Responsible use and privacy

This is a preparation and documentation aid for human judgment. It is not a validated psychometric assessment. It does not infer traits, diagnose, rank applicants, compute a total or recommend a hiring decision. Review every prompt for job relevance and local requirements. Offer accessible alternatives and avoid collecting sensitive personal information.

The app keeps working data in React memory. Reloading or closing the page loses unsaved work. The app has no backend, user accounts, analytics, tracking scripts or external AI calls. Fonts and icons are packaged locally. GitHub Pages receives ordinary web requests. Reference links open external sites only when followed. Use synthetic data for demonstrations. Treat the clipboard, printed copies, PDFs and downloads as separate records subject to access and retention controls. Browser autofill and device history are outside the app’s control.

## Development

Use Node.js 24 and npm. The interface uses React, TypeScript, Vite, Lucide, DM Sans and Source Serif 4.

```sh
npm ci
npm run dev
```

For release checks, install Chromium with `npx playwright install chromium` if a browser is unavailable. The tests use system Chromium on Linux when present. Set `CHROMIUM` to override the executable.

```sh
npm run build
npm test
npm run browser
npm audit
```

Playwright starts the production preview on port 4187. Set `SHOTS=1` to refresh screenshots, or set `LIVE_URL` to the deployed URL with its trailing slash to test the hosted site. The suite covers filters, keyboard navigation, editing, document previews, clipboard, downloads, PDF generation, reset, privacy, CSV escaping, custom rubrics and axe-core checks. Automated checks cannot establish full accessibility compliance. Check assistive technology, printing and organizational requirements in the intended environment.

## Publishing

GitHub Pages serves the root of `gh-pages`. The branch contains the contents of the production `docs/` directory from `main`, with relative asset URLs. Run the build before committing, include the regenerated directory and publish its contents to the Pages branch after verification. No paid services, server or deployment credentials are required by the app. Font and icon licenses are included in `public/` and copied into the site.
