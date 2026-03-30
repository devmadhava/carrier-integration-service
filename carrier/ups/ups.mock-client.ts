// Mock Client Fetching
// In real project a configured http client like axios would be made to be used here
// However here we are just mocking the response

import { UPSRateRequest, UPSRateResponse, UPSErrorResponse } from "./ups.types";

export const mockFetchUPS = async (req: UPSRateRequest): Promise<UPSRateResponse | UPSErrorResponse> => {
    // Simulate Network time delay
    await new Promise((resolve) => setTimeout(resolve, Math.random() * (3000 - 100) + 100));

    const weight = req.RateRequest.Shipment.Package.PackageWeight.Weight;
    const destinationPostalCode = req.RateRequest.Shipment.ShipTo.Address.PostalCode;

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