// Validation for Generic Request

import { ValidationError } from "../../errors/errors";
import { RateRequest } from "./rate.types";

// Since we are not using any Validation library like zod for example
// We will have to rely on good ol if else statements :(
export const validateRateRequest = (req: RateRequest) => {
    if (!req.origin?.postalCode) {
        throw new ValidationError("Missing origin postal code");
    }
    if (!req.origin?.countryCode) {
        throw new ValidationError("Missing origin country code");
    }
    if (!req.destination?.postalCode) {
        throw new ValidationError("Missing destination postal code");
    }
    if (!req.destination?.countryCode) {
        throw new ValidationError("Missing destination country code");
    }
    if (req.weight === undefined || req.weight === null) {
        throw new ValidationError("Missing weight");
    }
    if (req.weight <= 0) {
        throw new ValidationError("Weight must be greater than 0");
    }
    if (!req.unit) {
        throw new ValidationError("Missing unit");
    }
    if (!req.service) {
        // TODO: Add validation for service
        // Reason: Not enough information on various carrier service, carrier can add default service by self
        // even if one is not provided
        // throw new ValidationError("Missing service");
    }
}

