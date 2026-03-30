// Map Specific UPS Response to Generic Response

import { AuthError, NetworkError, RateLimitError, UnknownError, ValidationError } from "../../errors/errors";
import { Rate } from "../../services/rate/rate.types";
import { mapUPSService } from "./ups.helper";
import { UPSErrorResponse, UPSRateResponse } from "./ups.types";

// Map UPS Error
// Guard against non UPSErrorResponse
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

export const mapUPSError = (error: UPSErrorResponse): never => {
    const errors = error.response.errors;
    const message = errors.map(e => e.message).join(", ");
    // We will only think about the very first code, cause it will alwasy exist
    // if it doesn't then we have an error we do not know about
    const code = errors[0]?.code;

    if (!code) {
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
            throw new UnknownError(message, error);
    }
}

// Successful Rate Response Mapper, map UPSResponse to Generic Response
export const mapUPSSuccessResponse = (res: UPSRateResponse): Rate[] => {
    return res.RateResponse.RatedShipment.map((shipment) => {
        const estimatedDays =
            shipment.GuaranteedDelivery?.BusinessDaysInTransit ??
            shipment.TimeInTransit?.ServiceSummary.EstimatedArrival.BusinessDaysInTransit ??
            "0";

        return {
            service: mapUPSService(shipment.Service.Code),
            price: parseFloat(shipment.TotalCharges.MonetaryValue),
            currency: shipment.TotalCharges.CurrencyCode,
            estimatedDays: parseInt(estimatedDays),
        };
    });
}

// Main Respone Wrapper that handles both success and error
export const mapUPSResponse = (res: UPSRateResponse | UPSErrorResponse): Rate[] => {
    if (!res || typeof res !== "object") {
        throw new UnknownError("Invalid UPS response", res);
    }

    if (isUPSErrorResponse(res)) {
        mapUPSError(res); // throws
    }

    return mapUPSSuccessResponse(res as UPSRateResponse);
}