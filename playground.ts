// Use what we made
// Act as manual integration testing for RATE Service
import { getRates } from "./services/rate/rate.service";

async function run() {
    console.log("Running Carrier Integration Playground...\n");
    // --------------------------------------------
    // Scenario 1: Valid request (should succeed)
    // Expected: Array of rates with price, service, etc.
    // --------------------------------------------
    try {
        console.log("Scenario 1: Valid request");
        const rates = await getRates({
            origin: { postalCode: "10001", countryCode: "US" },
            destination: { postalCode: "90001", countryCode: "US" },
            weight: 2,
            unit: "lbs",
        });

        console.log("Result:", rates);
    } catch (error) {
        console.error("Error:", error);
    }

    // --------------------------------------------
    // Scenario 2: Invalid weight
    // Expected: ValidationError (weight must be > 0)
    // --------------------------------------------
    try {
        console.log("\n\nScenario 2: Invalid weight");
        const rates = await getRates({
            origin: { postalCode: "10001", countryCode: "US" },
            destination: { postalCode: "90001", countryCode: "US" },
            weight: 0,
            unit: "lbs",
        });

        console.log("Result:", rates);
    } catch (error) {
        console.error("Error:", error);
    }

    // --------------------------------------------
    // Scenario 3: Missing destination postal code
    // Expected: ValidationError
    // --------------------------------------------
    try {
        console.log("\n\nScenario 3: Missing destination postal code");
        const rates = await getRates({
            origin: { postalCode: "10001", countryCode: "US" },
            destination: { postalCode: "", countryCode: "US" },
            weight: 2,
            unit: "lbs",
        });

        console.log("Result:", rates);
    } catch (error) {
        console.error("Error:", error);
    }

    // --------------------------------------------
    // Scenario 4: Valid request (should succeed)
    // Expected: Array of rates with price, service, etc.
    // --------------------------------------------
    try {
        console.log("\n\nScenario 4: Valid request");
        const rates = await getRates({
            origin: { postalCode: "10001", countryCode: "US" },
            destination: { postalCode: "90001", countryCode: "US" },
            weight: 2,
            unit: "lbs",
        });

        console.log("Result:", rates);
    } catch (error) {
        console.error("Error:", error);
    }

    console.log("\n\nPlayground execution complete.");
}

run();