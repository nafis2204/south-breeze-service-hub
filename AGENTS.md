## Project rules

- Company facts (name, phone, emails, address, links) and the service list live in `src/lib/site.ts`; pages read from it. Why: one place to update contact details.
- The shared header and footer live in `src/components/site/` and wrap `<Outlet />` in `src/routes/__root.tsx`. Why: every page gets the same chrome.
- Contact form routing (client vs vendor recipient) lives in `src/lib/contact.ts` with a test in `src/test/contact.test.ts`. Why: the recipient rule must not drift from the UI.
