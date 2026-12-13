# Project memory

## Product intent & audience

- Customer-facing menu display website for a food/drink business with multiple branches.
- Customers browse the menu, filter by category, search, and tap an item to see a popup with photo, price, calories, prep time, and details.
- No ordering, cart, or checkout — purely informational.

## Brand personality & voice

- Practical, simple, editable-by-the-owner tone for the codebase.
- Production-quality visuals expected, but code should remain simple enough for the owner to adjust manually.

## Visual design & UX direction

- Next.js + Tailwind CSS + shadcn/ui + lucide-react icons.
- Pages should render fully static (○ in build output).
- Images served from `public/` and referenced by absolute path (e.g. `/my-photo.jpg`).
- Product popup shows item details; "close" button only, no add-to-cart action.
- Hero section includes a "Browse the menu" button that jumps to the menu; story, branches, footer sections remain.
- Client components using `useState`/`useEffect` must include `"use client"`; avoid hydration attribute mismatches (`class`/`style`).

## Decisions, constraints & rationale

- **Fully static site**: no database, no API routes, no server. Rationale: owner wants to edit data and images by hand and keep the code simple.
- **Single editable data source**: `lib/data.ts` holds categories, products, and branches in plain text with comments so the owner can copy/paste blocks to add items.
- **Product shape**: `name`, `description`, `price`, `image`, optional `calories`, `prepTime`, `details`.
- Removed: Supabase client, API routes, migration files, online menu fetching, order saving, cart drawer, checkout page.
- No extra UI/icon packages beyond the template defaults.

## Open questions & assumptions

- Hero text may still contain "Order ahead" wording; owner has not yet confirmed whether to remove it.
- Assumes the owner will manually keep `lib/data.ts` image paths in sync with files dropped into `public/`.
- "Use client" directive placement and hydration hygiene are assumed to be enforced per global instructions.