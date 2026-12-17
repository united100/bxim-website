# Architecture Decisions

- Use the uploaded BXIM logo through a Lovable Assets pointer so the exact approved brand artwork is shared by the header and footer.
- Keep request error handling in `src/start.ts` limited to APIs exported by the installed TanStack Start version, preventing application-wide startup failures.
- Use Lovable Cloud email/password authentication with separate profile and role records; administrator data functions require server-verified admin access.
