from pathlib import Path
import json,re,hashlib,shutil,zipfile,ast,importlib.metadata,sys
root=Path.cwd();src=root/'Weikun';dest=src/'submission_outputs/2026-12-07';pkg=dest/'Final_Results_Code_2026-12-07';w=pkg/'Weikun';w.mkdir(parents=True,exist_ok=True)
nums=[3,4,7,9,21,24,25,26,27,33,34,35,36,37,38,41,42,43,44,45,46]
records=[];syntax=[]
def put(p):
 rel=p.relative_to(src);q=w/rel;q.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(p,q)
 records.append({'path':'Weikun/'+rel.as_posix(),'source_sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'changes':'none'})
for p in sorted(src.glob('*.ipynb')):
 if int(p.name[:2]) not in nums:continue
 n=json.loads(p.read_text(encoding='utf-8'));changes=['cleared execution outputs and execution counts']
 for c in n['cells']:
  if c['cell_type']!='code':continue
  code=''.join(c['source']);original=code
  # Replace only machine-specific input/project path literals in submission copies.
  if p.name.startswith(('03_','04_')):
   code=re.sub(r'Path\(\s*r["\']C:\\[^"\']*["\']\s*\)',"Path.cwd() / 'external_inputs'",code)
  if p.name.startswith('07_'):
   code=re.sub(r'SOURCE_DEFAULT = Path\(r"[^"\n]*"\)',"SOURCE_DEFAULT = Path.cwd() / 'external_inputs' / 'NJ_COVID_2020_2023.xlsx'",code)
   code=re.sub(r'REGIONS_DEFAULT = Path\(r"[^"\n]*"\)',"REGIONS_DEFAULT = Path.cwd() / 'regional_attributes_outputs' / 'njny_zcta_regional_attributes_2021.csv'",code)
  if p.name.startswith('09_'):
   code=re.sub(r"REPO = Path\(r'[^'\n]*'\)","REPO = Path.cwd()",code)
  if code!=original:changes.append('replaced machine-specific paths with local external_inputs/project paths')
  c['source']=code.splitlines(keepends=True);c['outputs']=[];c['execution_count']=None
  c.get('metadata',{}).pop('execution',None)
  filtered='\n'.join(l for l in code.splitlines() if not l.lstrip().startswith(('%','!')))
  try:ast.parse(filtered)
  except SyntaxError as e:syntax.append({'notebook':p.name,'error':str(e)})
 q=w/p.name;q.write_text(json.dumps(n,ensure_ascii=False,indent=1),encoding='utf-8')
 records.append({'path':'Weikun/'+p.name,'source_sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'changes':'; '.join(sorted(set(changes)))})
# Local modules imported by the selected notebooks, plus analysis/figure scripts used in final results.
scriptdirs=['later_time_evaluation_outputs/evaluation_2021_20261101/support','feature_diagnostics_outputs','mentor_followup_outputs/2026-11-04','weekly_update_outputs/2026-11-14','weekly_update_outputs/2026-11-20','weekly_update_outputs/2026-12-02']
for d in scriptdirs:
 for p in sorted((src/d).glob('*.py')):put(p)
# Small public structural inputs; excludes health records and case-feature panels.
for rel in ['fixed60_trajectory_outputs/fixed60_20261027/common_regions.csv','rolling_trajectory_outputs/inputs/2021_Gaz_zcta_national.txt','random_forest_trajectory_outputs/rf60_weekly_development_20261027/residual_moran/spatial_weights_knn8.csv','later_time_evaluation_outputs/evaluation_2021_20261101/frozen_plan.json']:
 p=src/rel
 if p.exists():put(p)
# Concise result references for checking reported tables without re-training.
refs={
'random_forest_trajectory_outputs/rf60_weekly_development_20261027':['candidate_features.csv','model_parameters.json','training_impurity_importance.csv','protocol.json'],
'random_forest_trajectory_outputs/rf60_weekly_development_20261027/comparison':['three_model_overall.csv','residual_moran_comparison.csv'],
'outbreak_task_outputs/case_surge_v1_20261101':['warning_metrics.csv','task_definition.json'],
'random_forest_trajectory_outputs/frozen_rf_2020_test_2021_2023':['metrics.csv','protocol.json'],
'seir_outputs/frozen_2020_test_2021_2023':['metrics.csv','protocol.json'],
'seir_outputs/frozen_2020_sensitivity_L2_D4':['metrics.csv','protocol.json'],
'seir_outputs/frozen_2020_sensitivity_L5_D7':['metrics.csv','protocol.json'],
'feature_diagnostics_outputs/validation2020_20261102':['group_ablation_summary.csv','training_importance_summary.csv'],
'mentor_followup_outputs/2026-11-04/seven_day_trajectory':['horizon_metrics.csv','matched_3_vs_7_day_paths.csv','protocol.json'],
'mentor_followup_outputs/2026-11-04/seven_day_warnings':['warning_horizon_metrics.csv','protocol.json'],
'mentor_followup_outputs/2026-11-04/combined_warning_lead':['combined_warning_metrics_3_vs_7.csv','same_detected_event_lead_comparison.csv','protocol.json']}
for folder,names in refs.items():
 for name in names:
  p=src/folder/name
  if p.exists():put(p)
# README, kept at archive root to make scope and prerequisites explicit.
readme='''# Final results code submission — Weikun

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
'''
(pkg/'README.md').write_text(readme,encoding='utf-8')
inputs='''# Inputs and reproduction notes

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
'''
(pkg/'INPUTS_AND_REPRODUCTION.md').write_text(inputs,encoding='utf-8')
packages=['numpy','pandas','scipy','scikit-learn','xgboost','joblib','matplotlib','openpyxl','nbformat','ipython','jupyterlab','msoffcrypto-tool']
versions=[]
for name in packages:
 try:versions.append(name+'=='+importlib.metadata.version(name))
 except importlib.metadata.PackageNotFoundError:versions.append(name+'  # required by relevant notebook; not installed in packaging interpreter')
(pkg/'requirements_reference.txt').write_text('# Environment reference, not a lockfile.\n'+'\n'.join(versions)+'\n',encoding='utf-8')
import nbformat,warnings
notebooks=list(w.glob('*.ipynb'))
for p in notebooks:
 with warnings.catch_warnings():
  warnings.simplefilter('ignore');nbformat.validate(nbformat.read(p,as_version=4))
for p in w.rglob('*.py'):
 try:ast.parse(p.read_text(encoding='utf-8-sig'))
 except SyntaxError as e:syntax.append({'script':str(p.relative_to(pkg)),'error':str(e)})
assert not syntax,syntax
for r in records:r['packaged_sha256']=hashlib.sha256((pkg/r['path']).read_bytes()).hexdigest()
(pkg/'MANIFEST.json').write_text(json.dumps(records,ensure_ascii=False,indent=2),encoding='utf-8')
validation={'notebooks':len(notebooks),'python_scripts':len(list(w.rglob('*.py'))),'included_source_files':len(records),'notebook_structure':'passed','python_syntax':'passed','outputs_cleared':True,'models_retrained':False,'restricted_case_data_included':False}
(pkg/'VALIDATION.json').write_text(json.dumps(validation,indent=2),encoding='utf-8')
zpath=dest/'Final_Results_Code_2026-12-07.zip'
with zipfile.ZipFile(zpath,'w',zipfile.ZIP_DEFLATED,compresslevel=7) as z:
 for p in sorted(pkg.rglob('*')):
  if p.is_file():z.write(p,p.relative_to(dest))
with zipfile.ZipFile(zpath) as z:
 assert z.testzip() is None
 assert not any(x.endswith(('.joblib','.npz','.xlsx','.csv.gz')) for x in z.namelist())
print(json.dumps(dict(validation,zip=str(zpath),size_MB=round(zpath.stat().st_size/1024**2,2)),indent=2))
