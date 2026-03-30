import { mapUPSResponse } from "./ups.response.map";
import { ValidationError, RateLimitError } from "../../errors/errors";
import { Rate } from "../../services/rate/rate.types";
import { UPSErrorResponse, UPSRateResponse } from "./ups.types";

describe("UPS Response Mapping", () => {

    it("should map successful UPS response to generic Rate[]", () => {
        const mockResponse: UPSRateResponse = {
            RateResponse: {
                RatedShipment: [
                    {
                        Service: { Code: "03", Description: "Ground" },
                        TotalCharges: {
                            CurrencyCode: "USD",
                            MonetaryValue: "10.50",
                        },
                        GuaranteedDelivery: {
                            BusinessDaysInTransit: "3",
                        },
                    },
                ],
            },
        };

        const result = mapUPSResponse(mockResponse);

        expect(result).toHaveLength(1);
        expect(result[0]).toEqual({
            service: "ground",
            price: 10.5,
            currency: "USD",
            estimatedDays: 3,
        });
    });

    it("should throw ValidationError for UPS error response", () => {
        const errorResponse: UPSErrorResponse = {
            response: {
                errors: [
                    {
                        code: "400",
                        message: "Invalid weight",
                    },
                ],
            },
        };

        expect(() => mapUPSResponse(errorResponse)).toThrow("Invalid weight");
    });

    it("should throw RateLimitError for rate limit response", () => {
        const errorResponse: UPSErrorResponse = {
            response: {
                errors: [
                    {
                        code: "429",
                        message: "Rate limit exceeded",
                    },
                ],
            },
        };

        expect(() => mapUPSResponse(errorResponse)).toThrow("Rate limit exceeded");
    });

});