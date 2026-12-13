# Preview and deployment

1. Extract the entire ZIP. From the folder containing `package.json`, run `npm install` followed by `npm run dev`.
2. Use the local URL Vite prints. Opening `index.html` directly bypasses Vite and will not start the 3D scene.
3. Check the contact links and confirm you want to publish the phone number and email address. If you change them, update both `src/config/portfolio.js` and the accessible text in `index.html`.
4. Review the project drawings and award summaries. The illustrations represent the work described in the résumé. The credential cards are portfolio summaries. Add verification URLs only when available.
5. Run `npm run build` and `npm run preview`. Serve the generated `dist/` at the domain root with fallback to `index.html`. The build includes `_redirects` and a copy of the entry point at `404.html` for hosts that need it.
6. Once you have a public domain, update the Open Graph and Twitter image paths in `index.html` to the absolute URL of `/og-image.webp`. Check that the share preview displays and that the four room URLs work.

The source archive includes the dependency lockfile. npm recreates the dependency directory, and Vite recreates the production directory. No API key or CMS account is needed.
