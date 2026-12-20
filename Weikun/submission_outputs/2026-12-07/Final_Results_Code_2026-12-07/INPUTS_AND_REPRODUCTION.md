# Inputs and reproduction notes

## Restricted / separately supplied inputs
- Weikun/external_inputs/NJ_COVID_2020_2023.xlsx: original authorized encrypted source workbook for Notebook 07. Supply its password interactively if requested. No credentials or workbook are included.
- Notebooks 03/04: place the Census/LODES/population/area files named in their setup cells in Weikun/external_inputs/. These files are not downloaded by this package.
- Notebook 09 requires the outputs of 03/04/07, notably regional_attributes_outputs/njny_zcta_regional_attributes_2021.csv, njny_commute_outputs/njny_commute_zcta_flows_2021.csv and real_nj_cleaning_outputs/Real NJ COVID Zip.csv.
- Main model input: Weikun/rolling_trajectory_outputs/inputs/nj_daily_features.csv.gz. Notebook 09 produces nj_daily_feature_outputs/nj_daily_features.csv.gz. Copy that output to the former location after verifying it is the intended feature definition/version. Both case-data files are deliberately excluded.

## Rebuilding derived artifacts
- Notebook 21 creates the common cohort setup; the final common_regions.csv is included to preserve the exact final cohort.
- Run 24–26 to generate 2020 prediction archives and RF model checkpoints. Full historical checkpoints are not bundled.
- Notebook 27 generates historical labels and calibrated warning archives used downstream.
- Notebook 41 generates the prior RF 2021 archive checked by Notebook 42. Included support modules and frozen_plan.json are retained at their original locations.
- Notebook 42 requires the December 23, 2020 RF checkpoints, 2020 prediction archive, Notebook 41 prior predictions/protocol/risk archive, Notebook 27 labels and the included spatial weights.
- Notebook 43 requires RF predictions from 42 and the feature panel with population. Notebook 44 also reads the two SEIR duration-sensitivity result folders. Their aggregate metrics/protocols are included, but their full archives are not. Rebuilding sensitivity runs requires applying the alternative duration specifications with the same fitting/test protocol; the default Notebook 43 run builds the principal 3/5-day specification.
- Notebook 35 has RUN_TRAINING=False by default because its historical checkpoints already existed. Set it True when rebuilding seven-day trajectories in a fresh extraction. Its checkpoint outputs must exist before 37 and 38.
- Some helper/plot scripts assume outputs already exist. They are downstream analysis scripts, not standalone launchers. Read the associated notebook before running them.

## Changes in submission copies
Only output removal and machine-specific path replacement were applied. No forecasting, fitting, feature, threshold, event-label or metric calculations were changed. Open 03/04/07/09 setup cells to confirm local paths. Original project notebooks were preserved.

## Verification scope
Notebook JSON/nbformat structure, Python syntax (excluding notebook magics), copied file hashes and ZIP CRC were checked. No end-to-end execution or numerical rerun was performed. This is a code submission, not an executable environment or data handoff.
