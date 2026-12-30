import { test } from 'node:test'
import assert from 'node:assert/strict'
import { BillCalculator } from '../src/BillCalculator.js'
import { sampleRecords } from '../src/sampleRecords.js'
import { smartPricePlan } from '../src/smartPricePlan.js'

test('the sample records give the bill from the assessment', () => {
    
    const bill = new BillCalculator().calculateBill(smartPricePlan, sampleRecords)

    assert.equal(bill.extraUsageInCents(), 1585)
    assert.equal(bill.totalInCents(), 11485)
    assert.equal(bill.rejectedRecords.length, 2)
})
