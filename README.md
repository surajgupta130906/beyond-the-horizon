# Beyond the Horizon
Vanilla JavaScript + Three.js + Vite portfolio. The approved v0.6 scene is retained with atmosphere disabled. No React required.

## Windows PowerShell
Extract this archive into a new folder. Open the folder containing package.json in VS Code.

```powershell
npm.cmd install
npm.cmd run dev
```
Open the local URL printed by Vite. Do not open index.html directly or put the entire project inside public.

Production: `npm.cmd run build` then `npm.cmd run preview`. Deploy the generated dist folder to static hosting. The model is served locally from public/assets; dependencies are bundled by Vite.

## Before publishing
- Confirm the model's Pixabay license and any third-party texture rights. Attribution is included. Do not distribute the model independently.
- Review the bundled resume (includes phone number) and certificate (includes personal identifiers) before making them public. Replace or redact as appropriate.
- Activate FormSubmit using the first confirmation email and test delivery from the deployed website. The form sends personal contact information to FormSubmit.
- Verify all external project and social links, browser rendering, mobile layout, performance and production build. Dependency installation could not be completed in the authoring environment, so these remain unverified.

The skills and project visual compositions are CSS 3D, not screenshots or full WebGL models. The planet and orbital system use actual Three.js geometry and the supplied GLB. Fonts use system fallbacks unless installed locally. Motion controls support pausing and reduced-motion preference.

## v1.2 — The Living Universe
Shared canvas environment, scroll-interpolated color profiles, stellar discharge, node pulses, meteor showers, aurora ribbons, project lighting, heading reveals, flight path and contact feedback. Mobile particle caps and reduced-motion support. Visual and delivery testing remain required.

## v1.3 Final Frontier
Single blue deep-space palette, fine white/blue stardust, procedural moon, probe and asteroids, satellite discovery dialog, illustrative StudioAI workflow, assembling CardEngine layers, retained Flight Log trajectory. The StudioAI preview is not an actual generated image. Run `npm install`, `npm run build`, `npm run preview` before publishing. Verify FormSubmit activation and delivery, asset licensing, desktop/mobile rendering and GPU performance. Dependencies were not available in the offline build environment.

### v1.3.1 pre-launch polish
Removed the permanent Active Missions discovery button. The satellite marker is a small twinkle, shown only in unobstructed viewport space. Moon size and illumination increased. Discovery requires WebGL and a clear view of the satellite.
