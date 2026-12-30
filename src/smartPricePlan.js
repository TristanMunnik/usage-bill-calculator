import { PricePlan } from "./PricePlan.js";
import { Tariff } from "./Tariff.js";

export const smartPricePlan = new PricePlan('Smart', 9900, {
    VOICE: new Tariff('Voice', 30, 150, 60, ' min'),
    DATA: new Tariff('Data', 500, 10, 1, ' MB'),
    SMS: new Tariff('SMS', 0, 45, 1, '')
})