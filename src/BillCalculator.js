import { MonthlyBill } from "./MonthlyBill.js"

export class BillCalculator {

    calculatePaidUnits(units, freeUnitsLeft) {
        const freeUnitsUsed = Math.min(units, freeUnitsLeft)

        return units - freeUnitsUsed
    }

    calculateUsage(tariff, records) {
        let freeUnitsLeft = tariff.includedUnits
        let usedUnits = 0
        let paidUnits = 0

        for (const record of records) {
        const units = tariff.toBillableUnits(record.quantity)
        const paid = this.calculatePaidUnits(units, freeUnitsLeft)

        usedUnits += units
        paidUnits += paid
        freeUnitsLeft -= units - paid
        }

        const chargeInCents = paidUnits * tariff.pricePerUnitInCents

        return {usedUnits, paidUnits, chargeInCents}
    }

    findRejectionReason(plan, record) {
        if (!plan.tariffs[record.type]) {
            return 'unknown usage type'
        }
        if (record.quantity < 0) {
            return 'negative quantity'
        }
        return null
    }

    separateRecords(plan, records) {
        const accepted = []
        const rejected = []

        for (const record of records) {

            const reason = this.findRejectionReason(plan, record)

            if(reason === null) {
                accepted.push(record)
            } else {
                rejected.push({record, reason})
            }
        }

        return { accepted, rejected }

    }

    calculateBill(plan, records) {
        const { accepted, rejected } = this.separateRecords(plan, records)
        const usageLines = []

        for (const type of Object.keys(plan.tariffs)) {
            const tariff = plan.tariffs[type]
            const recordsOfType = accepted.filter(record => record.type === type)
            const usage = this.calculateUsage(tariff, recordsOfType)

            usageLines.push({tariff, usage})

        }
        
        return new MonthlyBill(plan.name, plan.monthlyFeeInCents, usageLines, rejected)

    }

}