export class MonthlyBill {
    constructor(planName, monthlyFeeInCents, usageLines, rejectedRecords) {
        this.planName = planName
        this.monthlyFeeInCents = monthlyFeeInCents
        this.usageLines = usageLines
        this.rejectedRecords = rejectedRecords
    }

    extraUsageInCents() {
        let total = 0;
        
        for (const line of this.usageLines ) {
            
            total += line.usage.chargeInCents
            
        }

        return total
    }

    totalInCents() {
        return this.monthlyFeeInCents + this.extraUsageInCents()
    }

}