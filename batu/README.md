# HitzBira · Batu

Production and preview use node batu/build.mjs (Node 26). Serve dist/ at the origin root. The unified home is available at / and /batu/. Retired /laborategia/ URLs forward to Batu. Only learning data from legacy/ and aditzak/data/ is included. The old interface remains outside the published output. Supporting pages are assembled from sustrai/. No source checkout is fetched at build time.

Source of the migrated modules: antoniourutz-dev/sustrai-irakurmena@b44f7a40e02ea5d6796f62e510c021a581680602. Keep book scans, answer keys and private data outside Git. Only original activities and bibliographic locators belong here.

The PWA is generated from brand/, batu/worker.txt and the assembled file list. For a new symbol update both the SVG and raster drawing, then bump the icon query token. Release builds run the content checks. Vercel previews also run the Chromium suite, including both entry points, the icon set, practice and teacher review.

## Esaldi bizia

Open `/#esaldiak` for the six levels, or `/#esaldia/omen` for the C1 concert scene. The home recommendation resumes unfinished scenes before considering due lessons, unseen scenes and older attempts. Opening another level in this catalogue does not change the learner's profile.

The 24 scenes in `batu/esaldiak.js` each use an existing lesson ID. Two valid sentences express different intentions. A second control changes the speaker, setting or another detail. All four combinations are written out. Compare the highlighted changes, recall a form in a new sentence, then speak or write and compare with a model. Only the initial choice and gap count towards the two-item result. The three self-assessment checks remain separate. These are original practice activities, not official exams. Teacher review of the new language material is pending.

The existing per-user store keeps progress and drafts. The recording stays on the page. A workshop copy includes the scene ID and instructions. The workshop offers local scenarios independently of the remote examination catalogue. The two sources are labelled separately.

Run `node batu/build.mjs`, `npm test` and `node batu/browser.mjs`. For runners without access to jsDelivr, set `HB_TEST_SUPABASE_JS` to the absolute path of `dist/umd/supabase.js` from the exact npm package `@supabase/supabase-js@2.119.0`. This variable only affects the preview tests. Set `HB_VISUAL_DIR` to an existing scratch directory to inspect synthetic guest views. Do not commit generated files.
