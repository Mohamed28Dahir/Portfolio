# MediClean Hospital Data Cleaning & Analysis — Repository Notes

## Repository source

- Repository: https://github.com/mohameddahir57/mediclean-hospital-data-cleaning

## Verified project purpose

MediClean demonstrates a complete MySQL data-cleaning workflow: raw import to an analysis-ready hospital admissions table. It intentionally uses imperfect source data to practise cleaning work that resembles real analytics preparation.

## Verified source data

The project uses a synthetic hospital admissions dataset with **15,000 patient records** and **39 columns**. The raw source includes inconsistent formatting, mixed dates, typos, duplicates, missing values, and invalid entries. The repository contains the raw CSV and a SQL cleaning script.

## Verified cleaning workflow

1. Create a working copy of the raw dataset.
2. Remove blank and duplicate records.
3. Standardize text formatting, capitalization, categories, and city names.
4. Replace blank fields with explicit labels and correct invalid ages.
5. Clean currency and unit text, converting values to numeric columns.
6. Correct mixed date formats and logically impossible date combinations.
7. Convert raw text fields into appropriate numbers, decimals, and date types.
8. Verify consistency and readiness for analysis.

## Verified analysis outputs

The cleaned data supports queries for patient trends, common diagnoses, average length of stay, cost patterns, and outcomes.

## Verified tools

- MySQL and MySQL Workbench for database creation, cleaning, and querying.
- Excel for initial raw-data formatting.

## Supplied image use

The user-supplied MediClean image must be used as the main project-card visual and the detail-page hero background. Do not generate a replacement image.
