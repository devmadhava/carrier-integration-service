// Error for rate service

export class RateError extends Error {
    public code: string;
    public rawResponse?: unknown;

    constructor(
        message: string,
        code: string,
        rawResponse?: unknown
    ) {
        super(message);
        this.code = code;
        this.rawResponse = rawResponse;
        // Fixes instance of functionality
        Object.setPrototypeOf(this, RateError.prototype);
    }
}

// Extended / Specific type of Rate Errors
export class AuthError extends RateError {
    constructor(message: string, rawResponse?: unknown) {
        super(message, 'AUTH_ERROR', rawResponse);
    }
}

export class ValidationError extends RateError {
    constructor(message: string, rawResponse?: unknown) {
        super(message, 'VALIDATION_ERROR', rawResponse);
    }
}

export class CarrierError extends RateError {
    constructor(message: string, rawResponse?: unknown) {
        super(message, 'CARRIER_ERROR', rawResponse);
    }
}

export class RateLimitError extends RateError {
    constructor(message: string, rawResponse?: unknown) {
        super(message, 'RATE_LIMIT_ERROR', rawResponse);
    }
}

export class NetworkError extends RateError {
    constructor(message: string, rawResponse?: unknown) {
        super(message, 'NETWORK_ERROR', rawResponse);
    }
}

export class UnknownError extends RateError {
    constructor(message: string, rawResponse?: unknown) {
        super(message, 'UNKNOWN_ERROR', rawResponse);
    }
}