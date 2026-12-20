# Final results code submission — Weikun

This is a curated code package for the final NJ COVID forecasting results. It is NOT a self-contained data/model archive. It contains 21 original numbered notebooks, necessary helper modules, figure scripts, structural inputs and selected aggregate result tables. Notebook outputs and execution counts were cleared. The source project is unchanged.

## Quick start
1. Extract the ZIP, keeping the folder structure.
2. Use a Python/Jupyter environment with the packages listed in requirements_reference.txt. Versions describe the packaging environment, not a guarantee for every historical run. Saved model versions are recorded in model_parameters.json.
3. Open notebooks with the working directory set to the enclosed Weikun directory.
4. Read INPUTS_AND_REPRODUCTION.md before running. Supply authorized data separately. Re-training is computationally expensive.

## Main workflow and result mapping
| Notebooks | Purpose / final results |
|---|---|
| 03, 04 | Census commuting network and population/geographic attributes |
| 07 | Clean recorded illness-onset data and export aggregate daily ZIP panel |
| 09 | Build the NJ daily 34-predictor feature panel |
| 21 | Original common 585-ZIP cohort and fixed-window trajectory setup; upstream support |
| 24 | Dynamic Panel FE, 60-day rolling windows, 2020 validation and residual Moran I |
| 25 | Matched XGBoost validation and comparisons |
| 26 | Matched Random Forest validation and three-model scorecard |
| 27 | Outbreak definition, threshold calibration and Sep–Dec 2020 warning assessment |
| 33 | Feature-group removal, importance, correlations and diagnostics |
| 34, 36 | Three-model and pairwise warning complementarity |
| 35 | Seven-day trajectories; supplementary 2020 analysis |
| 37, 38 | Matched three/seven-day warnings and combined-model warning lead time |
| 41 | Frozen RF 2021 checkpoint replay; prerequisite verification for Notebook 42 |
| 42 | Final frozen RF 2021–2023 results, yearly/wave metrics, lead time and Moran I |
| 43 | Final SEIR benchmark, fitted on 2020 and evaluated on matched 2021–2023 panel |
| 44 | RF–SEIR comparison, figures and duration-sensitivity summaries |
| 45 | Frozen RF checkpoint feature importance |
| 46 | Top 10 RF features averaged across 2020 rolling training fits |

Main order: 03/04 → 07 → 09 → 21 → 24 → 25 → 26 → 27 → 41 → 42 → 43 → 44.
Supplementary branches: 33 after 24–26; 34 and 36 after 27; 35 after 24–27; 37 after 35; 38 after 37; 45 after 26; 46 after 26 and 33.

## Included and excluded
Included helper and figure scripts retain their original relative directories. Selected aggregate tables/protocols allow verification of report numbers. Data paths still refer to the original project structure.
Excluded: encrypted patient-level source workbook, cleaned onset panel, daily feature panel, prediction/risk archives, fitted estimators, large intermediate outputs, checkpoints, duplicate notebooks and unrelated exploratory feature-selection/window experiments. No claim is made that all notebooks can run without these prerequisites.

## Interpretation
2020 rolling validation and supplementary experiments are distinct from frozen 2021–2023 retrospective evaluation. The original study explored some later outcomes during development, so frozen evaluation must not be described as a prospectively untouched trial. Warning lead refers to confirmation under the project surge rule. Retrospective onset data availability does not establish live warning availability.

MANIFEST.json records each included file, source hash and changes to notebook copies. VALIDATION.json records notebook structure/syntax and ZIP integrity checks. Models were not re-trained during packaging.
