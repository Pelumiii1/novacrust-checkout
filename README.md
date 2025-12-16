# Novacrust Crypto Checkout Widget

A small crypto checkout widget built with Next.js (App Router), TypeScript, and Tailwind CSS based on the Novacrust frontend assessment Figma design. [https://www.figma.com/design/FRfbMHys4JINX4V9qBxgbf/Frontend-Assessment?node-id=1-5&t=ZmMR2DXUP2GRP47P-0]

## Tech Stack

- Next.js (App Router) with TypeScript
- Tailwind CSS
- React client components for form handling

## Screens Implemented

- **/checkout** – Main crypto-to-cash widget:
  - Tabs for flow selection
  - “You pay / You receive” amounts with token chips
  - “Pay from / Pay to” selectors
  - Basic amount validation and loading state

- **/success** – Transaction processing screen:
  - Shows status, amount, currencies, and transaction ID
  - Reads data from URL search parameters

## Assumptions & Trade-offs

- Focused on UI fidelity, component structure, and a simple flow; no real blockchain or backend integration.
- Validation kept intentionally light (amount > 0 only) to stay within the suggested 4–6 hour scope.
