import { getUPSRates } from "../../carrier/ups/ups.rates";
import { Rate, RateRequest } from "./rate.types";
import { validateRateRequest } from "./rate.validate";

export const getRates = async (req: RateRequest): Promise<Rate[]> => {
    // Validate the incoming req
    validateRateRequest(req);
    // If we reach here it means there was no validation error

    // In future we can add a Carrier enum to check which carrier the Request wants
    // Like if req.carrier === 'UPS' then call getUPSRates
    // if req.carrier === 'FedEx' then call getFedExRates
    // But since we only have a UPS for now we will just call getUPSRates

    // Here we are giving responsibility of chosing carriers to service layer but there are many other methods
    return getUPSRates(req);
}