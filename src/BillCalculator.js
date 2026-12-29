export class BillCalculator {

    calculatePaidUnits(units, freeUnitsLeft) {
        const freeUnitsUsed = Math.min(units, freeUnitsLeft)

        return units - freeUnitsUsed
    }

}