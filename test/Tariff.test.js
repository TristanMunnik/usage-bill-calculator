import { test } from "node:test";
import assert from "node:assert/strict";
import { Tariff } from "../src/Tariff.js";

test('60 second call is billed as 1 minute', () => {
    const voice = new Tariff('Voice', 30, 150, 60);

    assert.equal(voice.toBillableUnits(60), 1)
})

test('61 second call is billed at 2 minutes', () => {
    const voice = new Tariff('Voice', 30, 150, 60)

    assert.equal(voice.toBillableUnits(61), 2)
})

test('data should be in billed per MB', () => {
    const data = new Tariff('Data', 500, 10, 1)

    assert.equal(data.toBillableUnits(350), 350)
})

