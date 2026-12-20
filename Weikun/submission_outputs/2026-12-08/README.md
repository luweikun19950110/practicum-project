# DAFRE 2026 Fall Practicum — Project README

**Project:** Improved Surveillance and Prediction Methods for Contagion  
**Team:** Weikun Lu, Dhruvesh Chauhan, and Ayaan Ahmed  
**Project partner:** Rutgers University Department of Agricultural, Food, and Resource Economics (DAFRE)  
**Updated:** December 8, 2026

[Open the project Google Drive folder](https://drive.google.com/drive/folders/1qb-p1rITqVbJ5gBxveWtDUmjdKJHvgbZ)

## 1. Project overview

This project evaluates a framework for forecasting short-term local disease activity and converting forecasts into warnings of local case surges. The broader motivation is to support infectious disease surveillance at a finer geographic scale than statewide totals. Historical New Jersey COVID-19 illness-onset records from 2020–2023 provide the evaluation case study. Performance for other diseases or states has not been established.

The main analysis compares Dynamic Panel Fixed Effects, XGBoost, and Random Forest during 2020 rolling validation. Random Forest was retained for a frozen-parameter retrospective evaluation over 2021–2023. A mechanistic SEIR benchmark was evaluated on the same later-period panel and warning task. Supplementary work includes seven-day trajectories, pairwise and three-model warning combinations, feature diagnostics, and SEIR duration sensitivity.

## 2. Recommended starting points

1. Read the [project writeup](https://docs.google.com/document/d/1SkhVHpjswo2MrmjzLE1n8RzyOd8KA9h4gP08n-fmeg0/edit?usp=drivesdk) for the data, methods, results, interpretation, limitations, and additional work.
2. Review the [final presentation](https://docs.google.com/presentation/d/10PSear3UsD9uCbLeiEx9Dlanmd-QYr8y/edit?usp=drivesdk&ouid=118433764924463281747&rtpof=true&sd=true) for the visual summary. The Drive file is a PowerPoint (.pptx) opened through Google Slides.
3. Open the [dataset links document](https://docs.google.com/document/d/1pono9u953XQQZSV3ZHge-QISlIwVYc41fk7PA6_xQ1M/edit?usp=drivesdk) to locate the cleaned aggregate case panel and model feature panel.
4. Consult the code package README and reproduction notes before running any notebook. The code package is not a self-contained data or fitted-model archive.
5. Use the proposal and weekly updates for development history. Earlier experimental results may use different cohorts, dates, or specifications from the final analysis.

## 3. Google Drive organization

| Folder | Purpose and current materials |
|---|---|
| [Proposal](https://drive.google.com/drive/folders/1veHCV7Xua78IV7MPm_VQE6ZJToPUCHt1) | Original Practicum Project Proposal and Practicum Proposal Slide. These describe the initial scope. |
| [Project Work](https://drive.google.com/drive/folders/1cG177hVz3ANNezQksgFLU8KMduCWGGJc) | Designated working-materials folder. No child files were returned by the connected inventory at the time of this README. |
| [Handoff Materials](https://drive.google.com/drive/folders/1Lf4PcUBMM_QbFaPbrxuUBJlMNU2JVlbr) | Final Presentation.pptx, the visual overview for project handoff. |
| [Lightning Talk Slides](https://drive.google.com/drive/folders/1qqWplGm_lTgBD1NZm04GPapa-EhJOQDe) | DAFRE_Practicum_Lightning Talk, the short presentation. |
| [Writeup](https://drive.google.com/drive/folders/14LfodDjNigEP0eixv298qNQovSD6jC6C) | DAFRE_Practicum_Writeup and the dataset links document. |
| [Weekly Update](https://drive.google.com/drive/folders/1mRdzIzmgFm9GR-P3alypVjM9prfFKYFA) | 12/1 and 11/10 presentations, the 11/10 script, Feature Analysis Update, earlier weekly slides, and a slide template. These are historical progress materials. |
| [Data](https://drive.google.com/drive/folders/1VKA1pCGnSJFlHunCu_6c3tLeQpswHDrv) | 2021_Gaz_zcta_national.txt, the early Data souce notes, and an LEHD subfolder. Use the final code and writeup for the implemented processing definitions. |
| [FluViewPhase2Data](https://drive.google.com/drive/folders/1V0F8bSwYmuiocrmSRh4TfALyaGzSOHpj) | Folder retained in the project structure. No child files were returned by the connected inventory. It is not identified here as an input to the final NJ analysis. |
| [Course Assignments](https://drive.google.com/drive/folders/1IPJrXubdhTRdPV2-BuIqBEWmgPzm3UV5) | Project description, charter, journey map, human-subjects materials, and approval/confirmation PDFs. |
| [Certificate](https://drive.google.com/drive/folders/1eyS3gl-4EMJimNRJ5lHQhEIY_KDjFkBl) | Team research-training certificates and a certificate-links document. |

Folder and file links reflect the connected Drive inventory reviewed on December 8, 2026. Access depends on the recipient's existing permissions. A newly uploaded handoff ZIP visible in the owner's screenshot was not returned by the connected inventory, so its Drive location and contents are not asserted here.

## 4. Data and analysis scope

The cleaned aggregate case panel contains 598 retained postal ZIP identifiers over 1,461 days. After population and commuting-feature eligibility checks, the common modeling cohort contains 585 ZIP codes. Postal ZIP identifiers and Census ZCTAs are related geographic identifiers, and their correspondence is a limitation of the analysis.

Main inputs are:

- Recorded illness-onset counts from the New Jersey surveillance extract accessed through iPHD.
- Census ACS population estimates used to construct population-adjusted case rates.
- Census LEHD LODES residence-to-workplace employment connections used to construct commuting-weighted indicators.
- ZCTA geographic reference information used for spatial diagnostics.

The final statistical and machine-learning comparison uses 34 candidate predictors plus the applicable ZIP identity representation. The SEIR benchmark uses reconstructed epidemic states rather than the same engineered predictor set.

The dataset document links to the following repository files at a fixed commit:

- [Cleaned aggregate daily ZIP case panel](https://github.com/luweikun19950110/practicum-project/blob/542f7ddc547c80fe03c4d6c41cf0aca6940018ca/Weikun/real_nj_cleaning_outputs/Real%20NJ%20COVID%20Zip.csv)
- [Daily model feature panel](https://github.com/luweikun19950110/practicum-project/blob/542f7ddc547c80fe03c4d6c41cf0aca6940018ca/Weikun/rolling_trajectory_outputs/inputs/nj_daily_features.csv.gz)

These links were read from the dataset document; this README does not independently verify their current download availability. The original restricted workbook and any passwords must be obtained separately through authorized channels. A link to an aggregate file does not grant permission to redistribute the underlying source records.

## 5. Code and notebook navigation

[Project GitHub repository](https://github.com/luweikun19950110/practicum-project/tree/main)

The curated local code submission prepared on December 7 is named **Final_Results_Code_2026-12-07.zip**. It contains 21 numbered notebooks, 20 helper/figure scripts, selected aggregate tables and protocols, a file manifest, and reproduction notes. This describes the prepared local package, not the unverified contents of any differently named Drive upload.

| Notebook(s) | Role |
|---|---|
| 03, 04 | Commuting-network and population/geographic preparation |
| 07 | Clean surveillance records and export aggregate daily ZIP counts |
| 09 | Build daily case-history, population-adjusted, commuting, and calendar features |
| 21 | Upstream common-cohort and fixed-window trajectory setup |
| 24, 25, 26 | Dynamic Panel, XGBoost, and Random Forest rolling validation and comparisons |
| 27 | Case-surge rule, warning calibration, and 2020 warning assessment |
| 33 | Feature contribution and removal diagnostics |
| 34, 36 | Three-model and pairwise warning complementarity |
| 35, 37, 38 | Seven-day trajectories, horizon comparisons, and combined-warning lead time |
| 41 | Prior frozen RF 2021 replay used for verification by Notebook 42 |
| 42 | Main frozen RF 2021–2023 evaluation |
| 43, 44 | SEIR benchmark and matched RF–SEIR comparison |
| 45, 46 | Frozen RF importance and top-ten features across 2020 training fits |

For a fresh rebuild, follow the package's detailed instructions. The main dependency sequence is:

**03/04 → 07 → 09 → 21 → 24 → 25 → 26 → 27 → 41 → 42 → 43 → 44**

Run notebooks from the enclosed **Weikun** directory and preserve relative folder paths. The supplementary branches have additional dependencies described in the code package README. Some cells are configured to read existing artifacts rather than retrain automatically.

The package's **requirements_reference.txt** describes the preparation environment. It is not a fully locked environment. **INPUTS_AND_REPRODUCTION.md** explains required data, prediction archives, checkpoints, and sensitivity outputs. Notebook structure, Python syntax, and archive integrity were checked when the package was prepared; the complete pipeline was not rerun during packaging.

## 6. How to interpret the deliverables

- A three-day trajectory consists of forecasts for the next three daily counts, issued together for one ZIP and forecast date.
- Event detection measures the share of eligible rule-defined events warned about in advance.
- Warning precision measures the share of issued warnings matched to an event.
- Average Precision summarizes risk ranking across score thresholds.
- Mean lead time is calculated among detected events. Lead time is relative to confirmation under the project's case-surge rule, not the first infection or an official outbreak declaration.
- Residual Moran's I describes spatial clustering of forecast errors under the selected geographic weights. Lower positive values indicate less clustering, without establishing causation or independence.

The 2020 validation results and the frozen 2021–2023 results answer different questions and should remain clearly labeled. Supplementary seven-day comparisons also use different matching opportunities and, in some comparisons, different eligible-event denominators.

## 7. Limitations and recommended continuation

The framework was evaluated retrospectively using illness-onset records. Real-time reporting delays and incomplete data may reduce operational warning availability. The event rule is a research definition, and the SEIR states are approximations. The project has not established prospective public health impact or transferability to other states or pathogens.

Recommended next steps are to test realistic reporting delays, obtain comparable ZIP-level data from other states, and assess geographic transferability and cross-state forecasting. Future teams can also adapt event definitions to disease characteristics and local conditions, and calibrate warning thresholds to balance missed events, false alerts, and response capacity. Such changes should be developed on calibration data and evaluated separately.

## 8. Handoff notes

Keep the writeup, final presentation, code package, and data-access instructions together when distributing the handoff. Retain the historical weekly updates as development records. Verify that recipients can open each linked resource, and update this README when filenames, locations, or the scope of the handoff changes.
