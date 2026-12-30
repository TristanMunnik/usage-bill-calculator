import { BillCalculator } from './BillCalculator.js'
import { PrintBill } from './PrintBill.js'
import { sampleRecords } from './sampleRecords.js'
import { smartPricePlan } from './smartPricePlan.js'

const bill = new BillCalculator().calculateBill(smartPricePlan, sampleRecords)

new PrintBill().print(bill)
