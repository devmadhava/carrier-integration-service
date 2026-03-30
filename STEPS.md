# Implementation Strategy: Carrier Integration Service

This document outlines the architectural approach and implementation steps taken for the Carrier Integration Service assignment. The goal of this service is to provide a robust, generic interface for interacting with various shipping carriers, starting with UPS.

## 1. Core Objectives & Constraints
* **Extensibility:** The architecture must seamlessly accommodate additional carriers in the future without modifying core business logic.
* **Simulated Environment:** As per requirements, no live API calls are made. External carrier APIs are mocked to simulate real-world networking and data exchange.

## 2. Technical Approach
* **Type Safety:** Leverage TypeScript to define explicit request and response contracts. For UPS, we replicate only the necessary sub-set of the voluminous [UPS Rating API Types](https://developer.ups.com/tag/Rating?loc=en_US#operation/Rate) to keep the domain model clean and focused.
* **Mock HTTP Client:** Build a dedicated, fake HTTP client layer that intercepts outbound requests to simulate carrier responses, ensuring deterministic unit tests.

## 3. Implementation Steps

### Phase 1: Domain Modeling
1. **Define Carrier-Specific Types:** Implement TypeScript interfaces for UPS Rate Request and Response payloads, strictly adhering to the external API specifications.
2. **Scoping Payload Size:** Filter the UPS data model to include only the essential properties required for rating packages (e.g., origin zip code, destination zip code, weight, and unit of measurement).

### Phase 2: Request Normalization
3. **Generic Request Contract:** Formulate a structured, generic rate request interface that the core application uses internally.
4. **Data Adapters (Request Mappers):** Develop adapter functions to transform the internal generic rate request into a UPS-specific request at runtime, determined by the selected carrier routing.

### Phase 3: Response Normalization & Error Handling
5. **Domain Exception Hierarchy:** Implement a robust, custom error handling system using explicit TypeScript Error classes (e.g., `RateError`, `ValidationError`, `NetworkError`, `RateLimitError`) rather than returning a simple generic success/failure object.
6. **Error Mapping & Translation:** Construct mappers to translate successful UPS payloads into our generic domain representation. For failures, parse the carrier-specific error messages and conditions, mapping them to corresponding, deeply-typed application-level domain exceptions that bubble up appropriately.

### Phase 4: Service Configurations
7. **Service Level Mapping:** Implement configuration for carrier-specific shipping services (e.g., abstracting UPS Next Day Air, UPS Ground, and UPS Express). Map these proprietary options to standardized service parameters for the consumer.
