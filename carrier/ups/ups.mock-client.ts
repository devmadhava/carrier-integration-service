// Mock client for UPS API calls
// In a real-world setup, this would use a configured HTTP client (e.g., axios/fetch wrapper)
// For this assignment, responses are mocked to simulate API behavior

import { UPSRateRequest, UPSRateResponse, UPSErrorResponse } from "./ups.types";

export const mockFetchUPSRates = async (req: UPSRateRequest, token: string): Promise<UPSRateResponse | UPSErrorResponse> => {
    // Simulate network latency (100ms – 3000ms)
    await new Promise((resolve) =>
        setTimeout(resolve, Math.random() * (3000 - 100) + 100)
    );

    // In a real API, the token would be validated server-side
    // Since this is a mock, we simulate basic token validation
    if (token !== "mock_ups_token") {
        throw new Error("Invalid token");
    }

    // Token expiry handling (real-world note):
    // OAuth tokens typically do not carry expiry metadata in a usable way like JWT or Adonis Tokens
    // Expiry is usually tracked separately, so we can not infer expiry from token itself
    // For this mock, expiry is handled client-side, so we skip server-side checks

    // Additional server-side validations (e.g., payload structure, weight limits, etc.)
    // could be added here, but are intentionally skipped for simplicity
    const weight = req.RateRequest.Shipment.Package.PackageWeight.Weight;
    const destinationPostalCode = req.RateRequest.Shipment.ShipTo.Address.PostalCode;

    // Return a static mocked UPS rate response
    return {
        RateResponse: {
            RatedShipment: [
                {
                    Service: {
                        Code: "03",
                        Description: "Ground"
                    },
                    TotalCharges: {
                        CurrencyCode: "USD",
                        MonetaryValue: "12.50"
                    },
                    GuaranteedDelivery: {
                        BusinessDaysInTransit: "3"
                    }
                }
            ]
        }
    };
}

export const mockFetchUPSToken = async () => {
    // Simulate network latency for token request
    await new Promise((resolve) =>
        setTimeout(resolve, Math.random() * (3000 - 100) + 100)
    );

    // Return a mock token with expiry (in seconds)
    return {
        access_token: "mock_ups_token",
        expires_in: 900,
    };
};