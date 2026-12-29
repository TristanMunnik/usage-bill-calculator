import { test } from 'node:test'
import assert from 'node:assert/strict'
import { BillCalculator } from '../src/BillCalculator.js'

test('Only minutes greater than the free ones are paid for', () => {
    const calculator = new BillCalculator()

    assert.equal(calculator.calculatePaidUnits(4, 1), 3)
})

test('minutes less than the free minutes left must be free', () => {
    const calculator = new BillCalculator()

    assert.equal(calculator.calculatePaidUnits(4, 10), 0)
})