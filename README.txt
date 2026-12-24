HOODIE RUNNER — iPhone PWA starter

This package is the current HTML game prototype prepared for installation as a Progressive Web App.
It must be hosted from an HTTPS website before iPhone Add to Home Screen installation and offline caching will work.

QUICK ROUTE USING GITHUB PAGES
1. On your Mac, unzip hoodie_runner_pwa.zip.
2. Sign in to GitHub and create a new public repository named hoodie-runner.
3. Upload index.html, manifest.webmanifest, and sw.js to the repository's root.
4. In the repository, open Settings > Pages.
5. Under Build and deployment, choose Deploy from a branch, select main and /(root), then Save.
6. Wait for GitHub Pages to publish the site. Open the published https://...github.io/hoodie-runner/ address in Safari on your iPhone.
7. In Safari, tap Share > Add to Home Screen. If offered, enable Open as Web App, then tap Add.
8. Launch Hoodie Runner from the new Home Screen icon. Open it once while online so the offline cache can be installed.

NOTES
- The game is still an early prototype; character art and game feel are expected to change.
- High score uses browser localStorage on that device.
- PWA installation requires HTTPS hosting; opening index.html directly from Files is not the same.
