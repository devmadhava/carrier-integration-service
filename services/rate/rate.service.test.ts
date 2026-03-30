import { getRates } from "./rate.service";
import { ValidationError, RateLimitError } from "../../errors/errors";

describe("Rate Service", () => {

    it("should return rates for valid request", async () => {
        const result = await getRates({
            origin: { postalCode: "10001", countryCode: "US" },
            destination: { postalCode: "90001", countryCode: "US" },
            weight: 2,
            unit: "lbs",
        });

        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty("price");
        expect(result[0]).toHaveProperty("service");
    });

    it("should throw ValidationError for invalid weight (service validation)", async () => {
        await expect(
            getRates({
                origin: { postalCode: "10001", countryCode: "US" },
                destination: { postalCode: "90001", countryCode: "US" },
                weight: 0,
                unit: "lbs",
            })
        ).rejects.toThrow("Weight must be greater than 0");
    });
});