<div align="center">

# Ankit Dash · AI/ML Engineering Portfolio

**Machine learning · Generative AI · Applied research**

[**Visit the portfolio**](https://ankit-builds1.github.io/) · [Projects](https://ankit-builds1.github.io/#Projects) · [Résumé (PDF)](https://ankit-builds1.github.io/resume.pdf) · [Contact](https://ankit-builds1.github.io/#Contact)

[![Portfolio Pages](https://github.com/Ankit-builds1/ankit-builds1.github.io/actions/workflows/portfolio-pages.yml/badge.svg)](https://github.com/Ankit-builds1/ankit-builds1.github.io/actions/workflows/portfolio-pages.yml)
[![CI](https://github.com/Ankit-builds1/ankit-builds1.github.io/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/Ankit-builds1/ankit-builds1.github.io/actions/workflows/deploy.yml)

</div>

I’m Ankit Dash, a computer science student at Centurion University in Bhubaneswar, India. I build systems that interpret language, speech, images and physiological signals. This portfolio shows how I test them, including where they still make mistakes.

## Explore the work

| Project | What I measured | Explore |
| --- | --- | --- |
| **Community SOS** | On 50 held-out emergency messages, the triage agent reached 98% category accuracy and 93% recall for critical messages. | [Demo](https://community-sos-07io.onrender.com/) · [Code](https://github.com/Ankit-builds1/community-sos-platform) |
| **DeepSleep AI** | On 52 held-out SHHS2 participants, stage-level F1 was 0.91 for wake, 0.90 for NREM and 0.70 for REM. | [Demo](https://huggingface.co/spaces/Ankit-builds/deepSleep-AI) · [Code](https://github.com/Ankit-builds1/sleep-quality-stage-detection) |
| **Auralis** | In a 10-turn local test, the median wait for the first synthesized audio was 4.78 seconds. | [Code](https://github.com/Ankit-builds1/Auralis) |
| **OmniSight** | Of 36 attempted fixes for clipped buttons across two pages, 18 passed a fresh screenshot check. | [Code](https://github.com/Ankit-builds1/omnisight) |

[Browse all eight featured projects](https://ankit-builds1.github.io/#Projects) and flip a card to see its evaluation details. Each result belongs to its own test set and task.

### Find what you need

- **Recruiters** can review my [six internships and education](https://ankit-builds1.github.io/#About), [technical skills](https://ankit-builds1.github.io/#Skills) and [SAP credentials](https://ankit-builds1.github.io/#Achievements).
- **Engineers** can open the assistant in the lower-right corner and ask “How did Community SOS perform?” or “What did Ankit build at Infotact Solutions?”
- **Potential collaborators** can browse [services](https://ankit-builds1.github.io/#Services) or [send a project brief](https://ankit-builds1.github.io/#Contact).

## How the site works

The live site runs from [`portfolio-v2/pages/`](portfolio-v2/pages/). GitHub Pages serves static HTML, CSS and JavaScript. The older Next.js implementation at the repository root is separate from the published site.

```mermaid
flowchart TD
    Pages[GitHub Pages] --> Browser[Portfolio in the browser]
    Browser --> Local[Guided answers and public links]
    Browser -->|Cloud opt-in| Edge[Supabase Edge Function]
    Browser -->|Inquiry or approved visit| Edge
    Edge --> DB[(Postgres)]
    Edge -->|Questions| AI[NVIDIA → Groq → Gemini]
    Edge -->|Email| Mail[Resend]
    AI -->|Providers unavailable| Local
```

**Guided answers** use public portfolio data directly in the browser. Visitors can explore projects, expand evaluation results, download the résumé or restart the conversation without calling a model.

**Cloud answers** are optional. For eligible questions, the function selects relevant public profile notes and tries the configured providers in order. The assistant falls back to local replies if the providers are unavailable.

**Visit sharing** starts only when a visitor opts in. The visitor can review or discard the summary before sending it. City is optional and manually entered. The summary excludes chat text and GPS coordinates. A daily cleanup removes database records older than seven days. Email copies can remain in the recipient’s inbox.

## Repository guide

| Path | Responsibility |
| --- | --- |
| [`pages/app.js`](portfolio-v2/pages/app.js) | Portfolio content, navigation, project filters and theme |
| [`pages/assistant.js`](portfolio-v2/pages/assistant.js) · [`assistant.css`](portfolio-v2/pages/assistant.css) | Conversation flow, suggestions, project details and accessible controls |
| [`pages/backend.js`](portfolio-v2/pages/backend.js) · [`config.js`](portfolio-v2/pages/config.js) | Cloud opt-in, contact submissions and visit sharing |
| [`prepare.mjs`](portfolio-v2/prepare.mjs) | Generates the public profile used by the cloud assistant |
| [`supabase/functions/portfolio/`](portfolio-v2/supabase/functions/portfolio/) | Request validation, quotas, provider fallback and email delivery |
| [`supabase/migrations/`](portfolio-v2/supabase/migrations/) | Database objects and scheduled cleanup |
| [`tests/`](portfolio-v2/tests/) | Automated checks with simulated database, model and email services |
| [`public/`](public/) | Published headshot and phone-free résumé |

<details>
<summary><strong>Maintainer notes · verification and release</strong></summary>

Use Node.js 24 from the repository root. These checks do not require a package installation or live provider credentials.

```sh
cd portfolio-v2
node prepare.mjs
node --check pages/app.js
node --check pages/assistant.js
node --check pages/backend.js
node --check pages/config.js
node --test tests/*.test.mjs
git diff -- supabase/functions/portfolio/profile.mjs
```

Review the generated profile for public information only. Keep provider credentials in Supabase secrets. Changes to the Edge Function or its bundled profile require a separate function deployment.

The [Portfolio Pages workflow](.github/workflows/portfolio-pages.yml) builds a staging artifact on matching changes to `portfolio/supabase-integration`. To publish, run **Portfolio Pages** manually from **main** after review. The build adds the public headshot and résumé to the static site. A merge alone does not publish the Pages site.

See [backend setup and operating limits](portfolio-v2/README.md).

</details>

## Copyright and permissions

**© 2026 Ankit Dash. All rights reserved.** This is a public portfolio. Please share the [live link](https://ankit-builds1.github.io/) rather than republishing my work. Reusing the original code, design, photographs or written material as a template requires prior written permission, subject to [the license](LICENSE) and applicable law.

[Request permission](https://ankit-builds1.github.io/#Contact) · [LinkedIn](https://www.linkedin.com/in/ankitdash05/) · [GitHub](https://github.com/Ankit-builds1)
