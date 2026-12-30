export class PrintBill {
    print(bill) {
        console.log(bill.planName + ' plan: monthly bill')
        console.log()
        this.printUsage(bill)
        console.log()
        this.printTotals(bill)
        console.log()
        this.printRejectedRecords(bill)
    }

    printUsage(bill) {
        this.printRow('Usage', 'Used', 'Charged for', 'Amount')

        for (const { tariff, usage } of bill.usageLines) {
            this.printRow(
                tariff.name,
                usage.usedUnits + tariff.unitLabel,
                usage.paidUnits + tariff.unitLabel,
                this.formatMoney(usage.chargeInCents)
            )
        }
    }

    printTotals(bill) {
        this.printRow('Monthly fee', '', '', this.formatMoney(bill.monthlyFeeInCents))
        this.printRow('Extra usage', '', '', this.formatMoney(bill.extraUsageInCents()))
        this.printRow('TOTAL', '', '', this.formatMoney(bill.totalInCents()))
    }

    printRejectedRecords(bill) {
        console.log('Rejected records')

        for (const { record, reason } of bill.rejectedRecords) {
            console.log(`  Record ${record.recordNumber}: ${record.type},${record.quantity} (${reason})`)
        }
    }

    printRow(name, used, charged, amount) {
        console.log(name.padEnd(12) + used.padStart(10) + charged.padStart(15) + amount.padStart(12))
    }

    formatMoney(cents) {
        return 'R' + (cents / 100).toFixed(2)
    }
}
