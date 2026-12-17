# Publishing MixLab to Google Play

Status as of **17 December 2026**: **v7 is live on Google Play production; v1.1.0 (8) has been submitted and is in review.**
Production access was granted on 15 Dec 2026; the v7 release was promoted from
Closed testing -> Alpha to Production, submitted for review, approved and
published the same day. Production track shows "Active - Latest release:
MixLab 1.0.0 (7), 178 countries/regions". On 17 Dec 2026, MixLab 1.1.0 (8) was
built, uploaded to the Production track and sent for review. Store page:
https://play.google.com/store/apps/details?id=com.steliosgee.cocktailapp

## Account and app

| | |
|---|---|
| Developer account | Personal, ID `7987554624690760960`, signed in as `stelios.galegalidis@gmail.com` |
| Store name | **MixLab: Cocktail Recipes** |
| Package | `com.steliosgee.cocktailapp` |
| App ID | `4974821254805335469` |
| Closed testing track | Alpha, track ID `4699715204065579980` |
| Trader status | Declared **non-trader** on 9 Dec 2026 (free app, no ads, no IAP) |

## Current release

| | |
|---|---|
| Version code | **7** (versionCode 6 was built but never uploaded) |
| Release name | `MixLab 1.0.0 (7)` |
| Rollout | 100 %, 178 countries/regions |
| Status | **Live for testers** - "Available to selected testers" since 9 Dec 2026 03:10 |
| Build | https://expo.dev/accounts/stelios_gee/projects/cocktail-app/builds/26b03205-0868-4891-8118-5c53ae069fc8 |
| Artifact | https://expo.dev/artifacts/eas/PUdm7hsB0m-0JtGan2ljMw-FDGTliPpwXgUwWIEKklY.aab |
| Local copy | `C:\Users\steli\AppData\Local\Temp\opencode\cocktailapp-v7.aab` (59.6 MB) |
| SHA-256 | `CB05825B12DFE798933A210B2CAE02E97942AB50F23F3F24D416287199548A1F` |
| Change | Launcher label renamed CocktailApp -> **MixLab** to match the store listing |

`versionCode` 1-4 were earlier uploads, 5 was cancelled, 6 was built but skipped.
`appVersionSource: remote` + `autoIncrement: true` in `eas.json` keeps the
numbers increasing (next build is 8).

## What was updated in the store listing (9 Dec 2026)

- App icon -> `play-icon-512.png` (new teal coupe, 512x512, no alpha)
- Feature graphic -> `feature-graphic-1024x500.png`
- Phone screenshots -> `screenshots/01-cocktails.png` ... `05-filters.png` (780x1520)
- Full description rewritten for accuracy: 100 recipes (92 with alcohol, 8
  alcohol-free), "custom illustration" instead of "SVG"

All submitted together with the v7 release in a single review; the Store
listings page now shows **Live** (12-character title, 69-char short description,
1546-char full description, new icon/graphics/screenshots).

## App content (all actioned, nothing outstanding)

Advertising ID, Health apps, Financial features, Government apps, Data safety,
Target audience and content, Content ratings, Ads, Sign-in details, Privacy
policy - 10 of 10 declarations actioned.

Privacy policy URL: **https://tangerine-caramel-ab171d.netlify.app**

> Updated and re-deployed on 13 Dec 2026 from `store/netlify/index.html` (single
> HTML file uploaded to the Netlify project `tangerine-caramel-ab171d`). The
> live page now says MixLab, shows `steliosgee@gmail.com`, the 18+ note and
> "Last updated: December 13, 2026".

## Production access - applied 13 Dec 2026

The account is personal and created after 13 Nov 2023, so Google requires a
closed test first. On 13 Dec the dashboard marked **all three tasks as
completed** (aria-label "Completed task"):

| Criterion | State |
|---|---|
| Publish a closed testing release | done - v7 live since 9 Dec 03:10 |
| At least 12 testers opted in | done - 16 addresses in the `Testers` email list |
| Closed test with 12 testers for 14 continuous days | done - console accepts the elapsed test window |

The application form was therefore submitted on **13 Dec 2026 21:27**. The
dashboard now shows "We have your application for production access ... We'll
email the account owner with an update. This usually takes seven days or less."

A previous application from **21 Aug 2026** had been rejected with "your app
requires more testing"; this one was submitted only after the console cleared
all three tasks itself.

### Answers submitted (4 steps, all under 300 characters)

1. About your closed test
   - Recruited: invited friends, family and personal contacts by sharing the
     Play opt-in link; 16 testers joined the Alpha test.
   - Ease: *Neither difficult nor easy*.
   - Engagement: all features used (browsing 100 recipes, search, filters,
     favourites, recipe details), repeat visits across the 14 days.
   - Feedback: messages, social media, face-to-face; bugs, translation fixes,
     recipe requests.
2. About your app
   - Audience: home cocktail enthusiasts and amateur bartenders, 18+.
   - Value: 100 recipes (92 alcoholic, 8 alcohol-free) with illustrations,
     quantities and steps, plus search and filters.
   - Expected installs: 0 - 10K.
3. Production readiness
   - Changes made: bug and translation fixes, missing recipes added, new name,
     icon, feature graphic and screenshots.
   - Ready because: no known crashes, every screen and all 100 recipes work,
     16 testers used the build for the full 14 days.
4. Additional testing
   - What was different: full 14-day rerun with 16 opted-in testers, fixes from
     their feedback, renamed to MixLab, new store graphics.

Opt-in link (keep sharing it, extra testers only help):

```
https://play.google.com/apps/testing/com.steliosgee.cocktailapp
```

Ask each tester to open the link, accept, and install/open the app once, then
leave it installed. Leaving the test resets the clock.

## Production release - submitted 15 Dec 2026

1. Production access granted by Google on 15 Dec 2026 (application submitted
   13 Dec 2026 21:27).
2. Closed testing -> Alpha -> release menu -> **Promote release** -> Production
   -> Next -> Save. Console created production release `MixLab 1.0.0 (7)` in
   track `4697454459058134622` (release ID 1).
3. Publishing overview -> **Submit 1 change for review** -> Send changes for
   review. Quick checks completed and Google approved the release the same day;
   the console published it ("App update published").
4. Rollout is full (100 %, 178 countries/regions). Store page is public.
5. The tester list stays attached to the Alpha track; it is no longer needed
   for production access on this app.

### Future apps on this account (personal account -> rule applies per app)

Google's rule (Play Console Help 14151465) applies to **personal** accounts
created after 13 Nov 2023 and is enforced **per app**: each new app needs its
own closed test with 12 testers opted in continuously for 14 days before its
own production-access application. Options considered 15 Dec 2026:

- **Convert the account to an organization account** (official flow: new
  Google Payments profile of type organization + D-U-N-S number, verify, link).
  The 12-tester/14-day rule is written for personal accounts; Reddit reports of
  org accounts created in 2026 show no hard testing gate. Do this only after
  MixLab's production release is live, and confirm current wording in Play
  Console during the conversion. Not possible to convert back to personal.
- **Stay personal but reuse a standing tester pool**: keep the ~16 testers from
  MixLab in a Google Group for closed testing, start each new app's closed test
  on day 1 of development, and run tests for several apps in parallel (same
  testers can opt into more than one app; each app still needs 14 days).
- Do not buy/swap fake testers or use own accounts - policy risk for the
  account.

## Never lose

- **Keystore `KiW8UxHfit`** (EAS-managed). After the first Play upload it
  becomes the upload key; losing it means you can no longer update the app.
- The `com.steliosgee.cocktailapp` package name; it is permanent.
- `versionCode` must always increase.

## Notes

- Alcohol policy: this is a reference/recipe app, not a store or delivery
  service, so no licence is needed. Target audience stays 18+.
- Automated `eas submit` needs a Play Developer API service account. Everything
  above was done through the Play Console web UI instead.
- The v7 bundle predates no functional changes - only the app label changed.

## Version 1.1.0 (versionCode 8) - submitted 17 Dec 2026

| | |
|---|---|
| Version | **1.1.0** |
| Version code | **8** |
| Release name | `MixLab 1.1.0 (8)` |
| Track | Production (100 % rollout, 178 countries/regions) |
| Status | **In review** (submitted 17 Dec 2026) |
| Build | https://expo.dev/accounts/stelios_gee/projects/cocktail-app/builds/acb4c2a5-ff8b-432f-a219-a770d3f12746 |
| Artifact | https://expo.dev/artifacts/eas/EVh5-oYPb1EIIkR6P67M4YepFxiXpCdz81LYLJH5tQ8.aab |
| Local copy | `C:\Users\steli\AppData\Local\Temp\opencode\mixlab-1.1.0.aab` (62.6 MB) |
| SHA-256 | `3E0FE90063602F1F4495D80C996E07B5AE64F204026D8C671DBFC4F36A8EEDE9` |
| Changes | Custom cocktail builder ("Your creations"), branded image/text sharing, refreshed recipe detail, ml/oz fractional conversions, new splash screen |

Uploaded via the Play Console web UI. Quick checks passed and the changes moved
from "Changes in review" to Google review. Once approved, verify the Production
track shows `MixLab 1.1.0 (8)` live at 100 % rollout.
