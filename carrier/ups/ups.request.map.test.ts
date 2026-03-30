import { RateRequest } from "../../services/rate/rate.types";
import { mapToUPSRateRequest } from "./ups.request.map";

describe("UPS Request Mapping", () => {

    it("should map generic request to UPS format correctly", () => {
        const req: RateRequest = {
            origin: { postalCode: "10001", countryCode: "US" },
            destination: { postalCode: "90001", countryCode: "US" },
            weight: 2,
            unit: 'lbs',
        };

        const result = mapToUPSRateRequest(req);

        expect(result).toEqual({
            RateRequest: {
                Shipment: {
                    Shipper: {
                        Address: {
                            PostalCode: "10001",
                            CountryCode: "US",
                        },
                    },
                    ShipTo: {
                        Address: {
                            PostalCode: "90001",
                            CountryCode: "US",
                        },
                    },
                    Package: {
                        PackageWeight: {
                            UnitOfMeasurement: {
                                Code: "LBS",
                            },
                            Weight: "2",
                        },
                    },
                },
            },
        });
    });

    it("should map kg unit correctly", () => {
        const req: RateRequest = {
            origin: { postalCode: "10001", countryCode: "US" },
            destination: { postalCode: "90001", countryCode: "US" },
            weight: 5,
            unit: "kg",
        };

        const result = mapToUPSRateRequest(req);

        expect(
            result.RateRequest.Shipment.Package.PackageWeight.UnitOfMeasurement.Code
        ).toBe("KGS");
    });

    it("should convert weight number to string", () => {
        const req: RateRequest = {
            origin: { postalCode: "10001", countryCode: "US" },
            destination: { postalCode: "90001", countryCode: "US" },
            weight: 3,
            unit: "lbs",
        };

        const result = mapToUPSRateRequest(req);

        expect(
            result.RateRequest.Shipment.Package.PackageWeight.Weight
        ).toBe("3");
    });

});