# Frontend Architecture

## Folder Structure

```
frontend/src/
├── app/                    # Expo Router — file-based routing
│   ├── _layout.tsx         # Root layout (QueryClient, fonts, StatusBar)
│   ├── (auth)/             # Auth group — redirect if logged in
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── forgot-password.tsx
│   ├── (tabs)/             # Main tab bar — redirect if logged out
│   │   ├── index.tsx       → Home
│   │   ├── explore.tsx     → Restaurant search
│   │   ├── orders.tsx      → Order history
│   │   └── profile.tsx     → User profile
│   ├── restaurant/[id]/    # Restaurant detail + menu
│   ├── cart/               # Cart modal
│   ├── checkout/           # Checkout flow
│   └── order/[orderId]/    # Order tracking
│
├── features/               # Feature-based modules (co-located logic)
│   ├── auth/
│   │   ├── components/     # AuthButton, SocialLoginButton, etc.
│   │   ├── hooks/          # useFirebaseAuth, useCurrentUser
│   │   ├── screens/        # Screen components (UI)
│   │   ├── services/       # API calls for auth
│   │   ├── store/          # Auth-specific local state
│   │   └── types.ts
│   ├── home/
│   ├── menu/
│   ├── cart/
│   ├── orders/
│   ├── profile/
│   └── restaurant/
│
├── components/             # Truly shared, reusable UI components
│   ├── ui/                 # Button, Input, Card, Badge, etc.
│   └── layout/             # Container, SafeArea wrappers
│
├── hooks/                  # Global hooks (useDebounce, useLocation)
├── lib/                    # Low-level setup (api, firebase, queryClient, storage)
├── store/                  # Global Zustand stores (auth, cart)
├── theme/                  # Design tokens (colors, spacing, typography)
├── types/                  # Global TypeScript interfaces
├── utils/                  # Pure utility functions (formatPrice, etc.)
└── constants/              # App-wide constants
```

## State Management Strategy

```
┌─────────────────────────────────────┐
│           Server State              │
│   React Query — useQuery/useMutation│
│   (restaurants, menu, orders)       │
└─────────────────────────────────────┘
┌─────────────────────────────────────┐
│           Client State              │
│   Zustand — useAuthStore            │
│           — useCartStore            │
│   (user session, cart items)        │
└─────────────────────────────────────┘
┌─────────────────────────────────────┐
│         Persistent State            │
│   MMKV — fast sync storage          │
│   (cart persisted across sessions)  │
└─────────────────────────────────────┘
```

## Navigation Structure

```
/ (Root)
├── /(auth)
│   ├── /login
│   ├── /register
│   └── /forgot-password
├── /(tabs)
│   ├── / (Home)
│   ├── /explore
│   ├── /orders
│   └── /profile
├── /restaurant/[id]
│   └── /item/[itemId]
├── /cart
├── /checkout
└── /order/[orderId]/tracking
```

## Feature Module Convention

Each feature follows this pattern:

```
features/orders/
├── components/     # OrderCard, StatusBadge, TrackingTimeline
├── hooks/          # useOrderHistory, useOrderDetail, usePlaceOrder
├── screens/        # OrderHistoryScreen, OrderTrackingScreen, CheckoutScreen
├── services/       # API call wrappers (use React Query internally)
└── types.ts        # Feature-specific TypeScript types
```

Screens are thin — they delegate to hooks and components.  
Hooks contain all the business logic.  
Services contain raw API calls.
