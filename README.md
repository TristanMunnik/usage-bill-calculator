# Usage Bill Calculator

Console app that calculates a mobile customer's monthly bill from a list of usage records.

## Run it

This is written in JavaScript with Node.js 24 . There is nothing to build or install.

- npm test     # will run the unit tests
- npm start    # will print the bill for the sample records


## How it works
| File | Job |
|---|---|
| `Tariff` | The rules for one usage type: included units, price and unit size |
| `PricePlan` | A plan's name, monthly fee and tariffs |
| `smartPricePlan` | The Smart plan's actual prices |
| `UsageRecord` | One usage record |
| `BillCalculator` | Applies the billing rules and creates a `MonthlyBill` |
| `MonthlyBill` | The finished bill: usage, charges, total and rejected records |
| `PrintBill` | Prints the bill to the console |

Calculation is separate from the printing, so the bill could be shown somewhere else without changing the billing rules.

## Choices and assumptions

- Money is stored in whole cents.
- The sample records are created in code (`sampleRecords.js`), which the brief allows.
- Part units are always rounded up for each record, for data as well as voice.
- If the quantity is zero then its still accepted and not billed
- The usage types have to be exact so using `voice` will be rejected
- the unknown type comes first so if a record is both negative and unknown, the unknown type error will come first
- I have a separate `PricePlan` and `smartPricePlan` so if there is ever a new plan then it can be added without changing the calculator

## How I used AI

I used AI (Claude Code) as a tutor and as a developer working alongside me: it helped with design decisions, explained code I did not understand, gave me outlines to complete and reviewed my work. I checked the result by running the unit tests and comparing the app's output with the sample bill in the brief.

## With more time

- reject quantities that are missing or not numbers.
- Add tests for the printed output.
- Print "None" when there are no rejected records.
- have the app read the records from a file instead of creating them in code so there can be more added and removed
