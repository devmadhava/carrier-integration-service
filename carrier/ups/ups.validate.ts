// Validate Request parameters

import { ValidationError } from "../../errors/errors";
import { UPSRateRequest } from "./ups.types";

// While there is a risk for duplication of code since we are validating 
// the same parameters in rate.validate.ts
// It is necessary to validate the parameters here as well
// Because the parameters are specific to UPS
// Furthermore if the developer forgets to use Generic rate request
// validation this will act as a safety net
export const validateUPSRequest = (req: UPSRateRequest) => {
    const shipment = req?.RateRequest?.Shipment;

    if (!shipment) {
        throw new ValidationError("UPS: Missing Shipment object");
    }

    // Validate Shipper
    if (!shipment.Shipper?.Address?.PostalCode) {
        throw new ValidationError("UPS: Missing Shipper PostalCode");
    }

    // Validate ShipTo
    if (!shipment.ShipTo?.Address?.PostalCode) {
        throw new ValidationError("UPS: Missing ShipTo PostalCode");
    }

    // Validate Package
    const pkg = shipment.Package;
    if (!pkg) {
        throw new ValidationError("UPS: Missing Package");
    }

    const weight = pkg.PackageWeight;
    if (!weight) {
        throw new ValidationError("UPS: Missing PackageWeight");
    }

    if (!weight.UnitOfMeasurement?.Code) {
        throw new ValidationError("UPS: Missing Weight UnitOfMeasurement");
    }

    if (!weight.Weight) {
        throw new ValidationError("UPS: Missing Weight Value");
    }

    // Validate weight value
    const weightValue = Number(weight.Weight);
    if (isNaN(weightValue) || weightValue <= 0) {
        throw new ValidationError("UPS: Invalid weight value");
    }

    // Validate weight unit
    const unitCode = weight.UnitOfMeasurement.Code.toUpperCase();
    if (unitCode !== "LBS" && unitCode !== "KGS") {
        throw new ValidationError("UPS: Invalid weight unit. Use LBS or KGS");
    }

    // Validate postal codes
    const postalCodeRegex = /^[A-Za-z0-9\s-]+$/;

    if (!postalCodeRegex.test(shipment.Shipper.Address.PostalCode)) {
        throw new ValidationError("UPS: Invalid Shipper PostalCode format");
    }

    if (!postalCodeRegex.test(shipment.ShipTo.Address.PostalCode)) {
        throw new ValidationError("UPS: Invalid ShipTo PostalCode format");
    }
}