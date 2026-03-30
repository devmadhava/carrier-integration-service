# Carrier Integration Service

A modular shipping rate integration service that can fetch and normalize rates from different carriers. Right now it supports UPS (mocked), but the whole point of the architecture is that adding another carrier (FedEx, DHL, etc.) should be straightforward - no need to touch existing logic.

---

## What This Is

This is an assignment project that demonstrates how to build a **clean, extensible carrier integration layer**. The idea is simple:

- A generic **Rate Service** accepts a shipping request (origin, destination, weight).
- Under the hood, it delegates to the appropriate **carrier adapter** (UPS for now).
- The adapter handles everything carrier-specific: request mapping, auth, API calls, response normalization.
- The rest of the app only ever sees a clean, generic `Rate[]` - never any UPS-specific structure.

Since real API credentials weren't provided, everything talks to a **mock client** that simulates latency, auth, and responses. But the structure is designed so swapping in real HTTP calls would be minimal work.

---

## Project Structure

```
├── services/
│   └── rate/
│       ├── rate.service.ts          # Generic rate service (entry point)
│       ├── rate.types.ts            # Generic request/response types
│       ├── rate.validate.ts         # Input validation
│       └── rate.service.test.ts     # Service-level tests
│
├── carrier/
│   ├── ups/
│   │   ├── ups.rates.ts             # UPS adapter (orchestrates the flow)
│   │   ├── ups.auth.ts              # OAuth token management (mocked)
│   │   ├── ups.mock-client.ts       # Simulated UPS API
│   │   ├── ups.request.map.ts       # Generic → UPS request mapping
│   │   ├── ups.response.map.ts      # UPS → Generic response mapping
│   │   ├── ups.validate.ts          # UPS-specific validation
│   │   ├── ups.helper.ts            # Small utilities (unit conversion, etc.)
│   │   ├── ups.types.ts             # UPS-specific types
│   │   ├── ups.auth.test.ts         # Auth tests
│   │   ├── ups.request.map.test.ts  # Request mapping tests
│   │   └── ups.response.map.test.ts # Response mapping tests
│   └── fedex/
│       └── fedex.rates.ts           # Placeholder for future FedEx support
│
├── errors/
│   └── errors.ts                    # Custom error classes
│
├── config/
│   └── env.ts                       # Environment variable loader + validation
│
├── infra/
│   └── httpclient.ts                # Notes on HTTP client design (not implemented)
│
├── playground.ts                    # Manual integration testing script
├── .env.example                     # Example environment config
└── STEPS.md                         # Detailed implementation walkthrough
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+)
- **npm**

### Setup

1. **Clone the repo and install dependencies:**

   ```bash
   git clone <repo-url>
   cd carrier-integration-service
   npm install
   ```

2. **Set up environment variables:**

   ```bash
   cp .env.example .env
   ```

   The `.env` file needs these:

   ```
   UPS_CLIENT_ID=your_client_id
   UPS_CLIENT_SECRET=your_client_secret
   UPS_BASE_URL=https://developer.ups.com
   ```

   For the mock setup, the values don't matter much they just need to exist. The app validates that they're present and will throw early if anything is missing.

---

## Usage

There's no build step. The project runs TypeScript directly using `ts-node`, so you can execute things without compiling to JS first.

### Quick Test (Playground)

The `playground.ts` file demonstrates multiple scenarios including success and error cases, acting as a manual test for the Rate Service. Just run:

```bash
npm run play
```

This uses `ts-node` under the hood to execute `playground.ts` directly. It runs through valid requests, invalid weight, missing postal codes, etc. and prints the results.

### Programmatic Usage

```typescript
import { getRates } from "./services/rate/rate.service";

// Basic request
const rates = await getRates({
   origin: { postalCode: "10001", countryCode: "US" },
   destination: { postalCode: "90001", countryCode: "US" },
   weight: 5,
   unit: "lbs",
   service: "ground",
});

// Returns normalized Rate[]
// [{ service: "ground", price: 12.5, currency: "USD", estimatedDays: 3 }]
```

The `service` field is optional. Supported values: `ground`, `express`, `priority`. If omitted, the carrier picks its default (UPS defaults to Ground).

---

## Running Tests

```bash
npm test
```

Tests cover:

- **Request mapping** - generic → UPS format conversion
- **Response mapping** - UPS → generic format conversion
- **Auth flow** - token fetching, caching, expiry
- **Service layer** - full pipeline (request → validation → mapping → mock API → response)
- **Error handling** - validation failures, carrier errors

Even though there's no real API, the service tests simulate the full pipeline end-to-end.

---

## How It Works

Here's the flow from request to response:

```
Client Request
   ↓
Rate Service (Generic)
   ↓ validateRateRequest
   ↓
UPS Adapter
   ↓ mapToUPSRequest
   ↓ validateUPSRequest
   ↓ getAccessToken (cached)
   ↓
Mock UPS Client
   ↓
Response Mapper
   ↓
Normalized Rate[]
```

### Key Design Decisions

- **Two-layer validation:** The service layer validates the generic request (missing fields, invalid weight). The carrier adapter validates again after mapping, just in case something slips through. Belt and suspenders.

- **Mocked OAuth:** Token fetching is simulated with caching and expiry tracking. The token gets reused until it expires, then a fresh one is fetched - same as real OAuth, minus the actual HTTP call.

- **Proper error hierarchy:** Instead of passing raw error objects around, there's a custom error system (`RateError`, `AuthError`, `ValidationError`, `NetworkError`, etc.) so errors are meaningful and consistent across carriers.

- **Carrier-owned fetching:** Each carrier module handles its own API calls rather than routing everything through a central client. This keeps carrier-specific logic isolated - different carriers have wildly different auth mechanisms, and trying to abstract that away in one place gets messy quickly.

---

## Error Handling

The app uses a structured error hierarchy:

| Error Class       | Code               | When                                      |
|-------------------|--------------------|--------------------------------------------|
| `RateError`       | *(base)*           | Base class for all rate-related errors      |
| `AuthError`       | `AUTH_ERROR`       | Invalid credentials or token issues         |
| `ValidationError` | `VALIDATION_ERROR` | Bad input (missing fields, invalid weight)  |
| `CarrierError`    | `CARRIER_ERROR`    | Carrier API returned an error               |
| `RateLimitError`  | `RATE_LIMIT_ERROR` | Too many requests                           |
| `NetworkError`    | `NETWORK_ERROR`    | Connection/timeout failures                 |
| `UnknownError`    | `UNKNOWN_ERROR`    | Unexpected errors                           |

All errors extend `RateError` and carry a `code` and optional `rawResponse` for debugging.

---

## Adding a New Carrier

This is where the modularity pays off. To add FedEx (or any other carrier):

1. **Create the carrier module** in `carrier/fedex/`:
 - `fedex.types.ts` - FedEx-specific request/response types
 - `fedex.request.map.ts` - map generic `RateRequest` → FedEx format
 - `fedex.response.map.ts` - map FedEx response → generic `Rate[]`
 - `fedex.validate.ts` - FedEx-specific validation
 - `fedex.auth.ts` - FedEx auth (could be API key, OAuth, whatever)
 - `fedex.rates.ts` - orchestrate the flow (like `ups.rates.ts`)

2. **Wire it up** in `rate.service.ts`:
   ```typescript
   // Add carrier selection logic
   if (req.carrier === 'fedex') return getFedExRates(req);
   return getUPSRates(req);  // default
   ```

3. **Map FedEx errors** into the existing error classes.

That's it. No changes to existing UPS logic, no changes to the generic types or validation.

---

## Tech Stack

- **TypeScript** - type safety across the board
- **ts-node** - run TypeScript directly, no build step needed
- **Jest + ts-jest** - testing framework
- **dotenv** - loads `.env` variables at runtime
- **Node.js** - runtime

There's intentionally no build/compile step. Everything runs through `ts-node` (for `npm run play`) or `ts-jest` (for `npm test`). No `dist/` folder, no `tsc` — just run and go.

No external HTTP libraries are used since everything is mocked. In a real setup, you'd plug in something like `axios` or a `fetch` wrapper in the `infra/` layer.

---

## Notes

- The `infra/httpclient.ts` file is intentionally left as documentation - it explains the HTTP client design approach without implementing it, since everything is mock-based.
- The `carrier/fedex/` directory exists as a placeholder to show where FedEx support would go.
- Mock responses are deterministic so tests stay reliable and predictable.

For a detailed walkthrough of how everything was built step-by-step, check out [STEPS.md](./STEPS.md).
