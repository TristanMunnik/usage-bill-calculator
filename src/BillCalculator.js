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

        return {usedUnits, paidUnits}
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

}