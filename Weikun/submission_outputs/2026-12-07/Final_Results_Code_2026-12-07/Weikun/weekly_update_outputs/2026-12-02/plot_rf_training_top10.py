from pathlib import Path
import hashlib,json
import numpy as np,pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
dest=Path(__file__).resolve().parent
root=dest.parents[1]
source=root/"random_forest_trajectory_outputs/rf60_weekly_development_20261027"
raw=pd.read_csv(source/"training_impurity_importance.csv")
raw["feature"]=raw.feature.where(~raw.feature.str.startswith("region_"),"region_id")
aggregated=raw.groupby(["fit_date","horizon","feature"],as_index=False).training_impurity_importance.sum()
features=pd.read_csv(source/"candidate_features.csv").feature.tolist()+["region_id"]
matrix=aggregated.pivot(index=["fit_date","horizon"],columns="feature",values="training_impurity_importance").reindex(columns=features).fillna(0)
np.testing.assert_allclose(matrix.sum(axis=1),1)
assert len(matrix)==105 and matrix.index.get_level_values("fit_date").nunique()==35
table=pd.DataFrame({"feature":matrix.columns,"mean_importance":matrix.mean().values}).sort_values("mean_importance",ascending=False)
existing=pd.read_csv(root/"feature_diagnostics_outputs/validation2020_20261102/training_importance_summary.csv")
existing=existing[existing.model.eq("Random Forest")].set_index("feature")
np.testing.assert_allclose(table.set_index("feature").mean_importance.sort_index(),existing["mean"].sort_index(),rtol=1e-10,atol=1e-12)
top=table.head(10)
labels={"cases_mean_7d":"7-day mean cases","cases_mean_14d":"14-day mean cases","cases_today":"Today's cases",
"case_rate_14d_per_100k":"14-day cases per 100k","case_rate_7d_per_100k":"7-day cases per 100k",
"case_rate_today_per_100k":"Today's cases per 100k","nj_covid_pressure_7d":"7-day commuting pressure",
"nj_covid_pressure_14d":"14-day commuting pressure","cases_lag_1":"Previous day's cases",
"case_std_14d":"14-day case variability"}
plt.rcParams.update({"font.family":"Arial","font.size":12,"text.color":"#15334F","axes.labelcolor":"#15334F","xtick.color":"#15334F","ytick.color":"#15334F"})
fig,ax=plt.subplots(figsize=(6.8,4.0),facecolor="#EDF5FA")
ax.set_facecolor("#EDF5FA")
ax.spines[:].set_visible(False)
ax.tick_params(length=0)
ax.set_axisbelow(True)
bars=ax.barh(np.arange(10),100*top.mean_importance,color=["#00847E"]*2+["#15334F"]*8,height=.63)
ax.bar_label(bars,labels=[f"{v*100:.1f}%" for v in top.mean_importance],padding=5,fontsize=11)
ax.set(yticks=np.arange(10),yticklabels=[labels[f] for f in top.feature],xlim=(0,70),xlabel="Share of training split importance (%)")
ax.invert_yaxis()
ax.set_xticks([0,20,40,60])
ax.grid(axis="x",color="#C8DCE3",lw=.7)
fig.subplots_adjust(left=.35,right=.98,bottom=.16,top=.99)
fig.savefig(dest/"RF_Training_Top10_Importance.png",dpi=260)
plt.close(fig)
table.to_csv(dest/"RF_Training_Feature_Importance_All.csv",index=False)
top.to_csv(dest/"RF_Training_Top10_Importance.csv",index=False)
share=table.set_index("feature").loc[["cases_mean_7d","cases_mean_14d"],"mean_importance"].sum()
metadata={"period":"2020 rolling training","fit_date_start":str(matrix.index.get_level_values("fit_date").min()),
"fit_date_end":str(matrix.index.get_level_values("fit_date").max()),
"weekly_fit_dates":35,"forests":105,"horizons":[1,2,3],"two_averages_share":float(share),
"aggregation":"Zero-fill omitted input importances, aggregate all ZIP dummy importance, then equally average 105 fit-horizon forests",
"source_path":str(source/"training_impurity_importance.csv"),"top_features":top.to_dict("records"),
"crosscheck":"Matches existing Notebook 33 training_importance_summary.csv",
"interpretation":"Normalized training impurity importance for case-count forecasts; correlated features can share credit."}
(dest/"RF_Training_Top10_Source.json").write_text(json.dumps(metadata,indent=2),encoding="utf8")
print(top.to_string(index=False))
print("Top two",share)
