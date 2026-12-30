export class PrintBill {
    formatMoney(cents) {
        return 'R' + (cents / 100).toFixed(2)
    }

    print(bill) {

        console.log(bill.planName + ' plan: monthly bill')
        console.log()

        for(const line of bill.usageLines) {
            console.log(line.tariff.name + ': used ' + line.usage.usedUnits + line.tariff.unitLabel +
                ', charged for ' + line.usage.paidUnits + line.tariff.unitLabel +
                ', ' + this.formatMoney(line.usage.chargeInCents))
        }

        console.log()
        console.log('Monthly fee: ' + this.formatMoney(bill.monthlyFeeInCents))
        console.log('Extra Usage: ' + this.formatMoney(bill.extraUsageInCents()))
        console.log('Total: ' + this.formatMoney(bill.totalInCents()))

        console.log()
        console.log('Rejected Records')
        for (const rejected of bill.rejectedRecords) {
            console.log('Record ' + rejected.record.recordNumber + ': ' + rejected.record.type +
                ',' + rejected.record.quantity +
                ' (' + rejected.reason + ')'
            )
            
        }


    }



}
