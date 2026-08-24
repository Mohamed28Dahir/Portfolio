# Deploy the current portfolio to Netlify

This guide is for the current **light-default, image-led Home page**. The portfolio includes both `netlify.toml` and `client/public/_redirects`, so direct React routes and stored portfolio images are handled for either a repository build or a manual deployment.

| Netlify setting | Exact value |
| --- | --- |
| Base directory | Leave empty |
| Build command | `pnpm build` |
| Publish directory | `dist/public` |
| Production branch | The branch containing the latest portfolio files |

For a **repository deployment**, connect the project repository to Netlify and use the settings above. Netlify will read `netlify.toml` automatically.

For a **manual deployment**, run `pnpm install` once, then run `pnpm build`. Upload the **contents of `dist/public` only** in Netlify’s Deploys area. Do not upload the project root folder, `client`, or an earlier download.

> The current build was checked successfully. Its publish folder contains `index.html`, the compiled `assets` directory, and `_redirects`. The `_redirects` file is required for direct URLs such as `/about`, `/projects`, and `/projects/bagsense-ai`.

After Netlify deploys, use a private/incognito browser window and test the following pages:

| URL to test | Expected result |
| --- | --- |
| `/` | Light mode opens by default; the professional profile image is at the top. |
| `/about` | The About page loads without a 404. |
| `/projects/bagsense-ai` | The BagSense case study loads without a 404. |
| `/projects` | BagSense and MediClean images are visible. |

Dark mode should appear only after pressing the moon/sun switch.
