// Map Generic RateRequest in services/rate/rate.types.ts to UPS specicfic UPSRateRequest

import { RateRequest } from "../../services/rate/rate.types";
import { unitMap } from "./ups.helper";
import { UPSRateRequest } from "./ups.types";

export const mapToUPSRateRequest = (req: RateRequest): UPSRateRequest => {
    return {
        RateRequest: {
            Shipment: {
                Shipper: {
                    Address: {
                        PostalCode: req.origin.postalCode,
                        CountryCode: req.origin.countryCode
                    }
                },
                ShipTo: {
                    Address: {
                        PostalCode: req.destination.postalCode,
                        CountryCode: req.destination.countryCode
                    }
                },
                Package: {
                    PackageWeight: {
                        UnitOfMeasurement: {
                            Code: unitMap[req.unit]
                        },
                        Weight: req.weight.toString()
                    }
                }
            }
        }
    }
}