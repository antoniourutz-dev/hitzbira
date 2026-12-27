# HitzBira · Batu

Production and preview use node batu/build.mjs (Node 26). Serve dist/ at the origin root. The unified home is available at / and /batu/. Retired /laborategia/ URLs forward to Batu. Only learning data from legacy/ and aditzak/data/ is included. The old interface remains outside the published output. Supporting pages are assembled from sustrai/. No source checkout is fetched at build time.

Source of the migrated modules: antoniourutz-dev/sustrai-irakurmena@b44f7a40e02ea5d6796f62e510c021a581680602. Keep book scans, answer keys and private data outside Git. Only original activities and bibliographic locators belong here.

The PWA is generated from brand/, batu/worker.txt and the assembled file list. For a new symbol update both the SVG and raster drawing, then bump the icon query token. Release builds run the content checks. Vercel previews also run the Chromium suite, including both entry points, the icon set, practice and teacher review.

## Esaldi bizia

Open `/#esaldiak` for the six levels, or `/#esaldia/omen` for the C1 concert scene. The home recommendation resumes unfinished scenes before considering due lessons, unseen scenes and older attempts. Opening another level in this catalogue does not change the learner's profile.

The 144 scenes in `batu/esaldiak.js` each link to an existing lesson. The original 24 retain their keys. The 120 new ones use independent keys for progress and a shared grammar unit for remediation. Two valid sentences express different intentions. A second control changes the speaker, setting or another detail. All four combinations are authored, expanding the paired forms in braces before the meaning choices in brackets. Compare the highlighted changes, recall a form in a new sentence, then speak or write and compare with a model. Only the initial choice and gap count towards the two-item result. The three self-assessment checks remain separate. These are original practice activities, not official exams. Teacher review of the new language material is pending.

The existing per-user store keeps progress and drafts. The recording stays on the page. A workshop copy includes the scene ID and instructions. The workshop offers local scenarios independently of the remote examination catalogue. The two sources are labelled separately.

Run `node batu/build.mjs`, `npm test` and `node batu/browser.mjs`. For runners without access to jsDelivr, set `HB_TEST_SUPABASE_JS` to the absolute path of `dist/umd/supabase.js` from the exact npm package `@supabase/supabase-js@2.119.0`. This variable only affects the preview tests. Set `HB_VISUAL_DIR` to an existing scratch directory to inspect synthetic guest views. Do not commit generated files.

## Idazten ikasi and exam practice

The workshop at /idazlanak/tailerra/?eskola= includes 24 original C1 briefs with five controlled activities and two self-assessed responses each. The 4 full texts are annotated models. The other cases show excerpts. Counts in the editor are approximate. Phrase detection is local and gives no mark. Keep c1–c24 and the order of the seven skills stable because the learner's progress, examples, and simulations refer to those identifiers.

Open /idazlanak/tailerra/?simulazioa=C1 or choose A1, A2, B1, B2, C2, IVAP or EOI. Only the writing component is simulated. The HABE open-call B1–C2, IVAP C1C1 and Basque HEO C1 source links are in simulazioa.js. A1 and A2 are HitzBira portfolio exercises. The 46 sets are combinations of original prompts, some shared with the workshop. The shared clock runs across reloads. A C2 first part cannot be edited once the second starts. The last attempt for each set is retained and a learner can save a separate workshop copy before replacing it. No results are sent to a teacher by these controls.

Run tests/hb-eskola.cjs with Node for data checks. batu/browser.mjs also runs the synthetic guest journey and layout checks. Human linguistic review remains advisable.

## Writing tutor
Open /idazlanak/tailerra/?tutorea=B2. The editor offers offline hints and recall from A1 through C2. Gemini Live remains separate. Only a deliberate confirmation of the displayed payload submits writing to OpenAI. Draft persistence follows the workshop's existing account settings. Two fixed samples shared by all viewers never accept a custom text. The authenticated phases are plan, explain, review and retry. A comparison uses the previous reviewed fragment in editor memory only.

The hb-irakasle Supabase function requires JWT verification, the two 20261226 migrations and HB_OPENAI_API_KEY (preferred) or OPENAI_API_KEY. Never store secrets here. Update pricing in tutor.mjs before changing models. The $5 UTC month guard covers this endpoint only, at standard text rates, before taxes. It includes open reservations. Daily account limits reset at Madrid midnight. A timeout can leave a conservative reservation for the month. Administrators can see monthly totals under OpenAI. There is no automatic top-up. Never treat model feedback as an official grade.

Full reviews for B2, C1 and C2 now return a qualitative observation for every writing criterion. C2 mediation uses a different set and requires the source with the prompt. Terra is the default final review. The optional Luna draft review has the same output format and uses the same daily review quota. Both versions in retry may now have up to 5,200 characters each. No automatic escalation or second paid pass. Cached input pricing is applied to usage before rounding up to microdollars.

See [the evaluation](../docs/HABE_TUTOR_2026-12-26.md) for costs, limits of the sample and practice material. Run node tests/hb-tutor.cjs for offline regression tests. No real API calls are made by CI.

## Ikasgela

See [the classroom guide](../docs/IKASGELA.md) for role boundaries, assignment, reviews and practice. Deploy the hb_ikasgela migration before hb-student-session. The build reuses the pure workflow module for the guest tour.
