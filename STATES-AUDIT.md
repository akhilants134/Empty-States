# STATES AUDIT - ShopDash

Date: 2026-05-04

## Move 1 + Move 2: Gaps and Missing States

| Screen                   | Current Loading Behavior                                   | Current Error Behavior                           | Current Empty Behavior                                    | Missing States        |
| ------------------------ | ---------------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------------- | --------------------- |
| Dashboard (`/`)          | Blank section where stats should appear until data arrives | No visible error feedback if stats request fails | If stats object is empty, cards area stays visually blank | Loading, Error, Empty |
| Orders (`/orders`)       | Orders grid area is blank during fetch                     | No user-facing message on failure                | Empty container with no guidance when list is empty       | Loading, Error, Empty |
| Products (`/products`)   | Product grid area is blank during fetch                    | No user-facing message on failure                | Empty grid with no context or action                      | Loading, Error, Empty |
| Customers (`/customers`) | Table body appears empty while data loads                  | No user-facing error state                       | Empty table body with no explanation or next step         | Loading, Error, Empty |

## Move 3: Loading Plan

Decision: use a reusable skeleton component (`SkeletonCard`) across screens because all missing states are list/card-heavy and skeletons preserve layout context better than spinners.

Orders skeleton plan: render 4 placeholders using Tailwind utilities that mirror `OrderCard` structure.

Planned utilities:

- Container: `animate-pulse bg-white p-4 rounded-lg shadow-sm border border-gray-100`
- Line 1: `h-4 bg-gray-200 rounded w-1/3 mb-3`
- Line 2: `h-3 bg-gray-100 rounded w-1/2`
- Price/status area: `h-4 bg-gray-200 rounded w-16 mb-2 ml-auto` and `h-5 bg-gray-100 rounded-full w-20 ml-auto`

## Move 4: Error Copy Plan

- Dashboard: "We couldn't load your dashboard metrics. Check your connection and try again."
- Orders: "We couldn't load your recent orders. Check your connection and try again."
- Products: "We couldn't load your product inventory. Refresh and try again."
- Customers: "We couldn't load customer records right now. Please try again in a moment."

All error states include a visible Retry button wired to each hook `refetch` function.

## Move 5: Empty State Plan

- Dashboard
  - Title: "No metrics to display"
  - Message: "Your dashboard will populate after orders and customer activity start coming in."
  - CTA: "View orders" -> navigate to `/orders`

- Orders
  - Title: "No orders yet"
  - Message: "When customers place their first order, it will appear here."
  - CTA: "Browse products" -> navigate to `/products`

- Products
  - Title: "No products in inventory"
  - Message: "Add your first product to start receiving orders."
  - CTA: "View dashboard" -> navigate to `/`

- Customers
  - Title: "No customers found"
  - Message: "Customer profiles appear here after users place an order."
  - CTA: "Go to orders" -> navigate to `/orders`

## Move 6: Sketch/Prototype Note

Planned sketch for PR: one frame each for Orders loading skeleton, Orders error card with retry, and Orders empty state with CTA.

Implementation follows Moves 7-9 in codebase files under `src/components/states/` and all page containers.
