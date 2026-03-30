// Types for UPS Rates API

// Request Type
interface Address {
    PostalCode: string;
    CountryCode: string;
}

interface Shipper {
    Address: Address
}

interface ShipTo {
    Address: Address
}

interface UnitOfMeasurement {
    Code: 'LBS' | 'KGS';
}

interface PackageWeight {
    UnitOfMeasurement: UnitOfMeasurement;
    Weight: string;
}

interface Package {
    PackageWeight: PackageWeight;
}

export interface UPSRateRequest {
    RateRequest: {
        Shipment: {
            Shipper: Shipper,
            ShipTo: ShipTo,
            Package: Package,
        }
    }
}

// Response Type
interface Service {
    Code: string;
    Description?: string;
}

interface Charges {
    CurrencyCode: string;
    MonetaryValue: string;
}

interface GuaranteedDelivery {
    BusinessDaysInTransit: string;
}

interface TimeInTransit {
    ServiceSummary: {
        EstimatedArrival: {
            BusinessDaysInTransit: string;
        }
    }
}

// We make these optional because there might be cases where a guaranteed delivery is not given
// Or Carrier can not make a delivery on time
interface RatedShipment {
    Service: Service,
    TotalCharges: Charges,
    GuaranteedDelivery?: GuaranteedDelivery,
    TimeInTransit?: TimeInTransit
}

interface RateResponse {
    RatedShipment: RatedShipment[]
}

export interface UPSRateResponse {
    RateResponse: RateResponse
}

interface UPSError {
    code: string;
    message: string;
}

export interface UPSErrorResponse {
    response: {
        errors: UPSError[]
    }
}