// Generic request/response models used across all carriers
// These act as a common contract and are mapped to/from carrier-specific formats

// Supported service levels (normalized across carriers)
export type ServiceLevel = 'ground' | 'express' | 'priority';

export interface Address {
    postalCode: string;
    countryCode: string;
}

export interface RateRequest {
    origin: Address;
    destination: Address;
    weight: number;
    unit: 'lbs' | 'kg';
    // Optional service preference
    // If not provided, carrier default service will be used
    // [UPS choses default - GROUND]
    service?: ServiceLevel;
}

// Generic rate response returned by all carriers after mapping
export interface Rate {
    // Normalized service level (mapped from carrier-specific service codes)
    service: ServiceLevel;
    // Price in the carrier's currency
    price: number;
    // Currency code
    currency: string;
    // Estimated transit days (can be null if not provided by carrier - ups has null option)
    estimatedDays: number | null;
}
