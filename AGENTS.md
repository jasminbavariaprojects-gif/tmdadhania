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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->
- Site content/data lives in src/lib/site.ts so pages stay reusable; phase 2 moves it to Cloud for the admin.
- Serve the header logo from public/logo.png with fixed dimensions so it works on both Lovable and Vercel; derive the local favicon from the same mark to keep branding consistent.
- Public enquiry and booking forms save through server functions into Cloud tables; submission tables remain service-role only until the authenticated admin area is added.
- Admin access requires both a public.user_roles admin row and the approved email checked by public.is_approved_admin(); requireSupabaseAuth server functions repeat that check, and roles are never stored on profiles or decided only in the browser.
- The app has exactly one supabase.auth.onAuthStateChange listener, in src/routes/__root.tsx, which feeds the src/lib/auth-session.ts snapshot store that header/footer affordances read.
