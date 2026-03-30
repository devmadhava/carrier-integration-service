// Maps UPS-specific responses (success + error) into generic domain responses
import { AuthError, RateLimitError, UnknownError, ValidationError } from "../../errors/errors";
import { Rate } from "../../services/rate/rate.types";
import { mapUPSService } from "./ups.helper";
import { UPSErrorResponse, UPSRateResponse } from "./ups.types";

// Type guard to safely identify a UPS error response shape
// Ensures we only attempt error mapping when structure matches expected UPS error format
function isUPSErrorResponse(error: unknown): error is UPSErrorResponse {
    return (
        typeof error === 'object' &&
        error !== null &&
        'response' in error &&
        typeof error.response === 'object' &&
        error.response !== null &&
        'errors' in error.response &&
        Array.isArray(error.response.errors)
    )
}

// Maps UPS error response into domain-specific error types
export const mapUPSError = (error: UPSErrorResponse): never => {
    const errors = error.response.errors;
    // Combine all error messages into a single readable string
    const message = errors.map(e => e.message).join(", ");

    // Use the first error code as the primary classification signal
    // Assumes UPS always returns at least one error entry
    const code = errors[0]?.code;
    if (!code) {
        // Fallback for unexpected/malformed error responses
        throw new UnknownError("Missing UPS error code", error);
    }

    switch (code) {
        case "400":
            throw new ValidationError(message, error);
        case "401":
        case "403":
            throw new AuthError(message, error);
        case "429":
            throw new RateLimitError(message, error);
        case "500":
            throw new UnknownError(message, error);
        default:
            // Catch-all for unmapped/unknown UPS error codes
            throw new UnknownError(message, error);
    }
}

// Maps successful UPS rate response into generic Rate[] format
export const mapUPSSuccessResponse = (res: UPSRateResponse): Rate[] => {
    return res.RateResponse.RatedShipment.map((shipment) => {
        // For estimated dats prefer GuaranteedDelivery, fallback to TimeInTransit if unavailable
        const estimatedDays =
            shipment.GuaranteedDelivery?.BusinessDaysInTransit ??
            shipment.TimeInTransit?.ServiceSummary.EstimatedArrival.BusinessDaysInTransit ??
            "0";

        return {
            // Normalize UPS service code into internal service enum/string
            service: mapUPSService(shipment.Service.Code),
            // Convert monetary value (string) → number
            price: parseFloat(shipment.TotalCharges.MonetaryValue),
            currency: shipment.TotalCharges.CurrencyCode,
            // Convert estimated delivery days (string) → number
            estimatedDays: parseInt(estimatedDays),
        };
    });
}

// Entry point mapper that handles both success and error responses
export const mapUPSResponse = (res: UPSRateResponse | UPSErrorResponse): Rate[] => {
    // Basic validation before processing further
    if (!res || typeof res !== "object") {
        throw new UnknownError("Invalid UPS response", res);
    }

    // If response matches UPS error format, map and throw appropriate error
    if (isUPSErrorResponse(res)) {
        mapUPSError(res); // throws
    }

    // If response is not an error, treat as success and map to Rate[]
    // res as UPSRateResponse - typescript quirk :)|(:
    return mapUPSSuccessResponse(res as UPSRateResponse);
}