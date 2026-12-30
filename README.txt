DAISY DASH — UPDATED GAME
December 30, 2026

This package contains a complete GitHub Pages / iPhone Home Screen version.
The previous character artwork, animations, scoring, jump physics, charging
bulls, app icons, and warm desert color palette are retained.

Updates:
- Continuous parallax hills and mesas; background cactus silhouettes anchored
  to their terrain.
- Six randomized cactus obstacle designs, with shape-specific collision areas.
- Six tiny decorative daisy arrangements scattered below the running surface.
- Original Mellow Guitar instrumental loop (25% gain) and Cute Cartoon jump
  effect (80% gain), with separate persisted on/off switches.
- "Para mi amor" footer (Romantic Cursive, option D), with a fully transparent background.
- Exclamation mark on the start-screen instruction.

GITHUB PAGES (MAC)
1. Unzip the package.
2. Open your existing daisy-dash repository on GitHub.
3. Upload the extracted contents into the repository root (not the ZIP or a
   new enclosing folder). Ensure the assets folder is placed alongside
   index.html. Replace existing files with the same names; keep any other
   repository files you already have.
4. Commit changes. Wait for GitHub Pages to rebuild.
5. Open the site's usual URL on iPhone in Safari. Reload after the service-worker
   update; if the installed Home Screen shortcut still shows the old version,
   close and reopen it or reload the Safari site again. The existing icon is
   retained. High scores use the original localStorage keys.
6. Press Start. The first user gesture unlocks sound playback. The two audio
   buttons control the music and effect separately.

Testing: the Canvas renderer and logic were exercised locally, including
terrain coverage, jump, game-over, collision geometry, cactus rotation, and
mocked audio state / gain. The available environment lacked a working browser
executable, so actual iPhone Safari audio, offline cache, and layout remain to
be verified on-device. The preview images are a rendered game scene and an
approximate portrait layout, not actual Safari screenshots.
