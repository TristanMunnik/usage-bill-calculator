import { test } from 'node:test'
import assert from 'node:assert/strict'
import { BillCalculator } from '../src/BillCalculator.js'
import { UsageRecord } from '../src/UsageRecord.js'
import { smartPricePlan } from '../src/smartPricePlan.js'

test('Only minutes greater than the free ones are paid for', () => {
    const calculator = new BillCalculator()

    assert.equal(calculator.calculatePaidUnits(4, 1), 3)
})

test('minutes less than the free minutes left must be free', () => {
    const calculator = new BillCalculator()

    assert.equal(calculator.calculatePaidUnits(4, 10), 0)
})

test('free minutes must be used up over multiple calls', () => {
    const calculator = new BillCalculator()
    const calls = [
        new UsageRecord(1, 'VOICE', 125),
        new UsageRecord(4, 'VOICE', 60),
        new UsageRecord(5, 'VOICE', 1500),
        new UsageRecord(6, 'VOICE', 185),
        new UsageRecord(11, 'VOICE', 61),
    ]

    const usage = calculator.calculateUsage(smartPricePlan.tariffs.VOICE, calls)

    assert.equal(usage.usedUnits, 35)
    assert.equal(usage.paidUnits, 5)

})

test('unknown usage type must be rejected', () => {
    const calculator = new BillCalculator()
    const record = new UsageRecord(8,'FAX', 1)

    assert.equal(calculator.findRejectionReason(smartPricePlan, record), 'unknown usage type')
    
})