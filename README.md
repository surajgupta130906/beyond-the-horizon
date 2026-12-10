# 🌌 Beyond the Horizon

### Exploring the unknown. Engineering the possible.


<p align="center">
  <a href="https://beyond-the-horizon-dun.vercel.app/">
    <img src="screenshots/hero.png" alt="Beyond the Horizon — Interactive Developer Portfolio" width="100%">
  </a>
</p>


An immersive, space-inspired developer portfolio that combines interactive 3D environments, engineering showcases, and scroll-driven storytelling into a cohesive digital experience.

Rather than presenting a conventional collection of skills and projects, Beyond the Horizon explores how creative design and software engineering can work together to communicate a developer's identity, technical capabilities, and approach to problem-solving.

[![Live Portfolio](https://img.shields.io/badge/Live-Explore_Portfolio-818cf8?style=for-the-badge)](https://beyond-the-horizon-dun.vercel.app/)

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-990000?style=flat-square&logo=webgl)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel)

---

## 🌍 Live Experience

**[Explore Beyond the Horizon](https://beyond-the-horizon-dun.vercel.app/)**

Experience an interactive universe where the environment evolves as you navigate through the developer's journey.

## ✨ Key Features

### Immersive 3D Environment

- Interactive Earth model rendered using Three.js and WebGL.
- Procedural celestial objects, including a moon, satellite and asteroids.
- Scroll-responsive planetary positioning and transformations.
- Dynamic starfields, orbital paths and meteor effects.
- Fine particle dispersion and cursor-responsive interactions.

### Interactive Engineering Showcases

- Interactive representation of technical skills and computer science foundations.
- Tab-based project exploration covering objectives, functionality, architecture, engineering decisions and challenges.
- Illustrative AI image-generation workflow for StudioAI.
- Animated interface assembly for CardEngine.
- Scroll-driven academic and development journey.

### Experience & Accessibility

- Responsive layouts for desktop and mobile devices.
- Reduced-motion preference support.
- User-controlled animation pausing.
- Interactive navigation and reading progress indicator.
- Keyboard-accessible interactive controls.
- Hidden satellite discovery experience.

### Communication System

- Integrated contact form powered by Web3Forms.
- Categorized enquiries for internships, recruitment, collaboration and other opportunities.
- Asynchronous form submission.
- Request timeout and duplicate submission prevention.
- Input preservation during failed submissions.
- Success and failure feedback.
- Direct email contact alternative.


## 📸 Visual Showcase

A glimpse into the interactive experience, engineering
philosophy and project demonstrations.

<table>
  <tr>
    <td width="50%" align="center">
      <img src="screenshots/approach.png" width="100%" alt="Engineering Philosophy">
      <br><b>Engineering Philosophy</b>
      <br>Understanding the gravity before planning the trajectory.
    </td>
    <td width="50%" align="center">
      <img src="screenshots/skills.png" width="100%" alt="Technical Skills">
      <br><b>Technical Capabilities</b>
      <br>Interactive exploration of engineering domains.
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="screenshots/studioai.png" width="100%" alt="StudioAI">
      <br><b>StudioAI</b>
      <br>Turning imagination into visual reality.
    </td>
    <td width="50%" align="center">
      <img src="screenshots/cardengine.png" width="100%" alt="CardEngine">
      <br><b>CardEngine</b>
      <br>Identity, engineered digitally.
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="screenshots/flight-log.png" width="100%" alt="Flight Log">
      <br><b>Flight Log</b>
      <br>A journey of continuous learning and development.
    </td>
    <td width="50%" align="center">
      <img src="screenshots/contact.png" width="100%" alt="Communication System">
      <br><b>Communication System</b>
      <br>Houston, we have an opportunity.
    </td>
  </tr>
</table>

<p align="center">
  <a href="https://beyond-the-horizon-dun.vercel.app/">
    <b>Explore the complete interactive experience →</b>
  </a>
</p>


## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic document structure |
| CSS3 | Responsive design, animations and visual effects |
| JavaScript ES6+ | Application logic and interactive components |
| Three.js | 3D scene rendering and celestial environments |
| WebGL | Hardware-accelerated graphics |
| GLTF / GLB | 3D planetary model integration |
| Vite | Development server and production bundling |
| Web3Forms | Contact form processing and email delivery |
| Git & GitHub | Version control and repository management |
| Vercel | Production hosting and continuous deployment |

## 🏗️ System Architecture

The application follows a modular frontend architecture that separates document structure, interaction logic, visual rendering and external communication.

| Layer | Responsibility |
|---|---|
| Presentation | HTML structure, content and responsive CSS |
| Interaction | Navigation, project tabs, form handling and UI feedback |
| Rendering | Three.js scene, planetary model and orbital environment |
| Environmental Effects | Procedural particles, celestial objects and visual interactions |
| Communication | Web3Forms API integration |
| Deployment | Vite production build and Vercel hosting |

The application uses vanilla JavaScript without requiring a frontend framework, allowing direct control over rendering, browser events and interaction behavior.

## 📂 Project Structure

```text
beyond-the-horizon/
├── public/
│   ├── assets/
│   │   ├── planet.glb
│   │   ├── Suraj-Kumar-Resume.pdf
│   │   └── Competitive-Programming-Certificate.pdf
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── main.js
│   ├── scene.js
│   ├── universe.js
│   └── style.css
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

## ⚙️ Engineering Decisions

### Framework-independent implementation

Vanilla JavaScript was selected to explore browser-native development, modular programming and direct interaction with rendering systems.

### Separation of rendering and application logic

The 3D environment is separated from the main application logic, supporting maintainability and independent management of visual components.

### Performance-aware visual design

The experience balances visual richness with practical browser performance through:

- Mobile particle limits.
- Reduced-motion support.
- Animation pausing.
- Visibility-aware animation behavior.
- Production asset bundling.
- Local delivery of the planetary model.

### Reliable communication

The contact system was migrated from FormSubmit to Web3Forms following inconsistent delivery during testing. The updated implementation includes request timeouts, error handling and duplicate submission protection.

## 📊 Performance

Lighthouse results recorded during local production testing:

| Metric | Desktop | Mobile |
|---|---:|---:|
| Performance | 97 | 77 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| Largest Contentful Paint | 0.4 s | 1.0 s |
| Cumulative Layout Shift | 0 | 0 |
| Total Blocking Time | 140 ms | 1,130 ms |

These measurements represent local production tests and may vary depending on hardware, browser, network conditions and deployed environment.

The mobile performance score reflects the computational cost of the interactive visual environment and remains an area for future optimization.

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git
- A modern browser with WebGL support

### Installation

Clone the repository:

```bash
git clone https://github.com/surajgupta130906/beyond-the-horizon.git
cd beyond-the-horizon
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

The optimized production output is generated in the `dist/` directory.

Windows PowerShell users experiencing script execution restrictions can use `npm.cmd` instead of `npm`.

### Contact Form Configuration

The contact form uses Web3Forms. Configure your own Web3Forms access key in the contact form implementation before deploying a separate instance of this project.

## ☁️ Deployment

The portfolio is deployed on Vercel through GitHub integration.

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Production branch: `main`

Changes pushed to the production branch trigger automatic deployment.

## 🧪 Development Journey

| Stage | Focus |
|---|---|
| Initial exploration | Three.js experiments and planetary rendering |
| Experience development | Content architecture and interactive sections |
| Visual refinement | Particle effects, celestial objects and scroll-driven motion |
| Production preparation | Responsive behavior, accessibility and performance |
| Deployment | GitHub integration and Vercel hosting |
| Reliability upgrade | Contact form migration and error handling |

## 📌 Project Showcases

### StudioAI — AI Product Image Generator

A full-stack application exploring AI integration, REST APIs, authentication, background processing and cloud image storage.

[GitHub Repository](https://github.com/surajgupta130906/studioAi) · [Live Demo](https://studioai-2q8x.onrender.com/)

### CardEngine — Digital Visiting Card Builder

A browser-based application featuring customizable digital visiting cards, interactive editing, live previews and client-side persistence.

[GitHub Repository](https://github.com/surajgupta130906/cardengine) · [Live Demo](https://surajgupta130906.github.io/cardengine/)

The animated project compositions within this portfolio are illustrative visualizations rather than embedded live applications.

## 🙏 Acknowledgements

- Three.js and its open-source community.
- Vite for frontend development and production tooling.
- Web3Forms for contact form infrastructure.
- Vercel for deployment and hosting.
- Earth-at-night planetary model attributed to timeworx on Pixabay.

Third-party assets remain subject to their respective usage terms.

## 👨‍💻 Developer

**Suraj Kumar**

B.Tech — Computer Science and Engineering  
Indian Institute of Information Technology, Manipur  
2024–2028

Interested in software engineering, backend development, data-driven systems and creative technology.

[Portfolio](https://beyond-the-horizon-dun.vercel.app/) · [GitHub](https://github.com/surajgupta130906) · [LinkedIn](https://linkedin.com/in/suraj-kumar1309) · [LeetCode](https://leetcode.com/u/suraj_gupta13/)

---

*The horizon is not the destination. It's an invitation to keep exploring.*