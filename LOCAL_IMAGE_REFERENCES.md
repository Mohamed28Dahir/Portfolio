# Local Image References

The portfolio uses image files only from the user-provided lowercase folder:

```text
client/src/images
```

Vite bundles these imports into `dist/public/assets` during `pnpm build`, so Netlify serves local bundled image files rather than relying on `/manus-storage` URLs.

| # | Local file | Imported in | Visible use |
|---:|---|---|---|
| 1 | `mohamed-dahir-linkedin-profile.png` | `client/src/pages/Home.tsx` | Home-page profile introduction. |
| 2 | `bagsense-ai-summary.png` | `client/src/pages/Projects.tsx` | BagSense project card. |
| 3 | `bagsense-ai-summary.png` | `client/src/pages/BagSenseDetail.tsx` | BagSense case-study hero image. |
| 4 | `bagsense-ai-workflow.png` | `client/src/pages/BagSenseDetail.tsx` | BagSense workflow section. |
| 5 | `ebook-library-management-system.png` | `client/src/pages/Projects.tsx` | E-Book project card. |
| 6 | `ebook-library-management-system.png` | `client/src/pages/EbookDetail.tsx` | E-Book case-study hero visual. |
| 7 | `drivex-premium-rental.png` | `client/src/pages/Projects.tsx` | DriveX project card. |
| 8 | `drivex-premium-rental.png` | `client/src/pages/DriveXDetail.tsx` | DriveX case-study hero visual. |
| 9 | `mediclean-hospital-data-cleaning.png` | `client/src/pages/Projects.tsx` | MediClean project card. |
| 10 | `mediclean-hospital-data-cleaning.png` | `client/src/pages/MediCleanDetail.tsx` | MediClean case-study hero image. |
| 11 | `nexevent-ems.png` | `client/src/pages/Projects.tsx` | NexEvent project card. |
| 12 | `nexevent-ems.png` | `client/src/pages/NexEventDetail.tsx` | NexEvent case-study hero visual. |

## Build verification

`pnpm check` and `pnpm build` completed after these imports were added. The production build contains seven hashed PNG image assets under `dist/public/assets`.

## Visual verification

The Home, Projects, BagSense, MediClean, E-Book, DriveX, and NexEvent pages were checked in the running portfolio preview after the local-import migration. Desktop checks confirmed the Home and three generated project-detail images; mobile checks confirmed the Home, Projects, BagSense, and MediClean layouts. The exact MediClean route is `/projects/mediclean-hospital-data-cleaning`.
