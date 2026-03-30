# Implementation Strategy: Carrier Integration Service

This document describes how I approached building the Carrier Integration Service. The goal was to create a clean, generic system that can work with different shipping carriers (starting with UPS), without tightly coupling everything to one provider.

---

## 1. Core Objectives & Constraints

* **Extensibility:** I wanted to make sure adding another carrier later (like FedEx) would be easy without changing existing logic.
* **Separation of Concerns:** Keep generic logic separate from carrier-specific logic.
* **No Real API Calls:** Since credentials weren’t provided, everything was mocked to simulate real API behavior.
* **Predictability:** Mocked responses were kept deterministic so tests are reliable.

---

## 2. Technical Approach
* **Layered Structure:**
  * Generic logic lives in `services/rate`
  * UPS-specific logic lives in `carriers/ups`
  * Shared utilities and errors are separated out
* **Mock Client:** Instead of real HTTP calls, I created a mock client that simulates latency, success responses, and errors.
* **Defensive Design:** Even though I added validation in the service layer, I also added carrier-level validation just in case bad data slips through.

---

## 3. Implementation Steps

### Phase 1: Domain Modeling

1. **UPS Types:**
   Defined only the required UPS request/response types (kept it minimal).

2. **Kept It Sweet and Small:**
   Only included:

   * postal codes
   * country codes
   * weight + unit

---

### Phase 2: Request Normalization

3. **Generic Request:**
   Created a `RateRequest` interface used across the app.

4. **Mapping to UPS:**
   Built `mapToUPSRateRequest` to convert generic requests into UPS format.

---

### Phase 3: Response Normalization & Errors

5. **Custom Errors:**
   Created a proper error system instead of returning plain objects:

   * `RateError`
   * `ValidationError`
   * `AuthError`
   * `RateLimitError`
   * `NetworkError`
   * `UnknownError`

6. **Response Mapping:**
   UPS responses are converted into a simple `Rate[]` so the rest of the app never deals with UPS-specific structure.

7. **Error Mapping:**
   UPS errors are translated into meaningful app-level errors.

---

### Phase 4: Service Levels & Helpers

8. **Service Abstraction:**
   Used generic service names like `ground`, `express`, `priority` instead of relying on UPS codes directly.

9. **Helpers:**
   Centralized small things like:

   * unit conversion (`lbs → LBS`)
   * service mapping

---

### Phase 5: Validation

10. **Generic Validation:**
    Validated incoming requests (missing fields, invalid weight, etc.).

11. **UPS Validation:**
    Added a second validation layer after mapping, just to be safe.

---

### Phase 6: Authentication (Mocked OAuth)

12. **Token Fetching:**
    Simulated UPS OAuth using a mock function.

13. **Token Caching:**
    Cached the token in memory so it’s reused.

14. **Expiry Handling:**
    Used `expires_in` to track when the token should be refreshed.

15. **Token Usage:**
    Passed the token into the mock UPS client to simulate real authenticated requests.

16. **Basic Token Validation:**
    The mock client checks if the token exists / is valid.

---

### Phase 7: Mock Layer

17. **Mock UPS Client:**
    Simulates:

    * network delay
    * success responses
    * auth errors

18. **Deterministic Behavior:**
    Made sure responses are predictable for testing.

---

### Phase 8: Testing

19. **Unit Tests:**

    * request mapping
    * response mapping
    * error handling

20. **Service Tests:**

    * full flow (request → mapping → mock → response)
    * validation failures
    * carrier errors

21. **Integration Simulation:**
    Even though there’s no real API, the service tests simulate the full pipeline.

---

### Phase 9: Config

22. **Environment Variables:**

    * `UPS_CLIENT_ID`
    * `UPS_CLIENT_SECRET`
    * `UPS_BASE_URL`

23. **Validation:**
    App throws early if required env variables are missing.

24. **.env.example:**
    Added for easier setup.

---

## 4. Final Flow

```text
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

---

## 5. Summary

What I focused on:

* keeping the system modular and easy to extend
* hiding carrier-specific complexity behind clean interfaces
* handling errors properly instead of passing raw responses
* simulating real-world behavior (auth, latency, etc.)

Overall, the system is structured so adding another carrier would mostly just involve:

* adding a new adapter
* mapping request/response
* plugging it into the same flow

without touching existing logic.
