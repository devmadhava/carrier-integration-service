// Maps a generic RateRequest (services layer) to UPS-specific UPSRateRequest format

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
                            // Map internal unit representation to UPS-supported unit codes
                            Code: unitMap[req.unit]
                        },
                        // UPS API expects weight as a string value
                        Weight: req.weight.toString()
                    }
                }
            }
        }
    }
}