// Generic Request
// This can be mapped / translated to carrier specific requests

// Services are classified as 'ground' | 'express' | 'priority'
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
    // Optional Service level - defaults to carrier specific default
    service?: ServiceLevel;
}

// Generic Response
// This can be mapped / translated from carrier specific responses

export interface Rate {
    service: ServiceLevel;
    price: number;
    currency: string;
    estimatedDays: number;
}
