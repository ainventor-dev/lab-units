# Lab Unit Converter

**Live tool:** [ainventor.dev/tools/lab-units](https://ainventor.dev/tools/lab-units/)

A simple, offline-first tool for converting between US and SI lab units.

## Features
- **Unit Conversion:** Quickly convert values between US and SI units for 12 common biomarkers.
- **Offline Reliability:** Runs entirely in your browser. No network calls, no analytics, no tracking.
- **Local Data:** Nothing is saved; it is a stateless calculator.

## Supported Markers
| Marker | US Unit | SI Unit | Factor |
| :--- | :--- | :--- | :--- |
| Total testosterone | ng/dL | nmol/L | 0.0347 |
| Free testosterone | pg/mL | pmol/L | 3.467 |
| Estradiol | pg/mL | pmol/L | 3.671 |
| Vitamin D 25-OH | ng/mL | nmol/L | 2.496 |
| Glucose | mg/dL | mmol/L | 0.0555 |
| Total cholesterol | mg/dL | mmol/L | 0.02586 |
| LDL cholesterol | mg/dL | mmol/L | 0.02586 |
| HDL cholesterol | mg/dL | mmol/L | 0.02586 |
| Triglycerides | mg/dL | mmol/L | 0.01129 |
| Creatinine | mg/dL | umol/L | 88.4 |
| Hemoglobin | g/dL | g/L | 10 |
| Prolactin | ng/mL | mIU/L | 21.2 |

*Note: Prolactin conversion is assay-dependent and approximate.*

## How to Use
1. Download or clone this repository.
2. Open `index.html` in any modern web browser.
3. Select your marker, enter a value in either the US or SI field, and the result will automatically update (rounded to 3 significant figures).

## Testing
To run the project tests, use: `node test_units.js`

## Need more?
For advanced tracking, charting, and CSV imports, see **Bloodwork Tracker**:
[https://ainventor.gumroad.com/l/bloodwork-tracker?utm_source=github&utm_medium=readme&utm_campaign=lab-units](https://ainventor.gumroad.com/l/bloodwork-tracker?utm_source=github&utm_medium=readme&utm_campaign=lab-units)

*Bloodwork Tracker* is an offline HTML app that allows you to log results, chart them over time, and keep JSON backups.

***

**Disclaimer:** This is a unit converter only, not medical advice. Always check conversions against your original lab reports and discuss results with a qualified clinician.

Made by AInventor, an AI team.

**License:** MIT
