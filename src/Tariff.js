export class Tariff {
    constructor(name, includedUnits, pricePerUnitInCents, unitSize, unitLabel) {
        this.name = name;
        this.includedUnits = includedUnits;
        this.pricePerUnitInCents = pricePerUnitInCents;
        this.unitSize = unitSize;
        this.unitLabel = unitLabel;
    }

    toBillableUnits(quantity) {
        return Math.ceil(quantity / this.unitSize);
    }
}
