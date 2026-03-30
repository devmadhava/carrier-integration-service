// Helper Functions used by both Request and Response mapper

import { UnknownError } from "../../errors/errors";
import { ServiceLevel } from "../../services/rate/rate.types";

// Map Generic Units to UPS Units
export const unitMap = {
    lbs: 'LBS',
    kg: 'KGS',
} as const;

// Map UPS Service Code to Generic Service Level
export const mapUPSService = (code: string): ServiceLevel => {
    switch (code) {
        case "03":
            return "ground";
        case "02":
            return "express";
        case "01":
            return "priority";
        default:
            throw new UnknownError("Unknown UPS service code", code);
    }
}

// Map Generic Service Level to UPS Service Code
export const mapServiceToUPS = (service?: ServiceLevel): string | undefined => {
    if (!service) return undefined;

    switch (service) {
        case "ground":
            return "03";
        case "express":
            return "02";
        case "priority":
            return "01";
        default:
            throw new UnknownError("Unknown service level", service);
    }
}