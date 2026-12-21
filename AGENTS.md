<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All visitor-facing copy lives in `src/content/en.ts` and `src/content/fr.ts` (same shape, `Dict`); components read it with `useT()`. Why: the site is bilingual and copy must never be hard-coded in one language.
- The visitor's language is a cookie read by the root route loader (`src/lib/lang.functions.ts`), so pages are server-rendered in the right language. Why: no hydration mismatch, localized head().
- Service identity (slug, route colour, photo) lives in `src/content/site.ts`; set `--route` on a wrapper and use `bg-route`/`border-route`. Why: one source for the five route colours.
- Animation: Motion (`motion/react`) for interactive/stateful motion; CSS keyframes in `src/styles.css` for entrance, SVG line drawing and the preloader so content renders without JS. No other animation library.
- Images are real files in `src/assets`, imported directly (`import x from "@/assets/x.jpg"`), not `.asset.json` pointers. Why: the owner wants every image stored in the project.
