// In a real-world setup, this would be a configured HTTP client (e.g., axios/fetch wrapper)
// responsible for making external API calls to different carriers.

// There are a couple of approaches for handling carrier-specific requests:

// 1. Centralized client routing:
//    A single helper/client decides which carrier API to call (UPS, FedEx, etc.)
//    based on the request.
//    - Pro: abstracts carrier selection logic away from services
//    - Con: can become hard to manage as carrier-specific logic grows

// 2. Carrier-owned fetching (preferred here):
//    Each carrier module (UPS, FedEx, etc.) is responsible for its own API calls,
//    while sharing a common HTTP client for low-level request handling.
//    - Pro: keeps carrier logic isolated and easier to maintain
//    - Con: some duplication across carriers

// A key challenge is authentication differences:
// Different carriers may use OAuth, API keys, JWTs, etc.
// Abstracting this cleanly at a single layer can get messy quickly.

// So the flow we follow is:
// User → Service → Carrier → HTTP Client → External API

// The HTTP client can still be shared and configured (timeouts, retries, headers),
// while leaving carrier-specific logic (auth, payloads, endpoints) inside each carrier.

// For this assignment, we leave this unimplemented (mock-based),
// but the structure is designed to support scaling to multiple carriers cleanly.