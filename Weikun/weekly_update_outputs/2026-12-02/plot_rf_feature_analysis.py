"""Read fixed RF checkpoints and plot normalized training impurity importance."""
from pathlib import Path
import hashlib,json
import numpy as np
import pandas as pd
import joblib
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
dest=Path(__file__).resolve().parent
root=dest.parents[1]
source=root/"random_forest_trajectory_outputs/rf60_weekly_development_20261027"
candidates=pd.read_csv(source/"candidate_features.csv")
features=candidates.feature.tolist()
values=[]
hashes={}
for horizon in [1,2,3]:
    filename=source/f"models/rf_2020-12-23_h{horizon}.joblib"
    with filename.open("rb") as stream:
        hashes[filename.name]=hashlib.file_digest(stream,"sha256").hexdigest()
    model=joblib.load(filename)
    assert model.n_features_in_==619 and model.n_estimators==200 and model.max_depth==8
    weights=model.feature_importances_
    np.testing.assert_allclose(weights.sum(),1)
    values.append(np.r_[weights[:34],weights[34:].sum()])
array=np.stack(values)
table=pd.DataFrame({"feature":features+["region_id_combined"],
                    "mean_importance":array.mean(axis=0),
                    **{f"day_{h}_importance":array[h-1] for h in [1,2,3]}})
np.testing.assert_allclose(table.mean_importance.sum(),1)
table=table.sort_values("mean_importance",ascending=False)
table.to_csv(dest/"RF_Frozen_Feature_Importance.csv",index=False)
labels={"cases_mean_7d":"7-day mean cases","cases_mean_14d":"14-day mean cases",
        "case_rate_7d_per_100k":"7-day cases per 100k",
        "case_rate_14d_per_100k":"14-day cases per 100k",
        "nj_covid_pressure_7d":"7-day commuting pressure",
        "nj_covid_pressure_14d":"14-day commuting pressure"}
top=table.head(6)
plt.rcParams.update({"font.family":"Arial","font.size":12,"text.color":"#15334F",
                    "axes.labelcolor":"#15334F","xtick.color":"#15334F","ytick.color":"#15334F"})
fig,ax=plt.subplots(figsize=(6.8,3.5),facecolor="#EDF5FA")
ax.set_facecolor("#EDF5FA")
ax.spines[:].set_visible(False)
ax.tick_params(length=0)
ax.set_axisbelow(True)
bars=ax.barh(np.arange(6),100*top.mean_importance,color=["#00847E","#00847E"]+["#15334F"]*4,height=.60)
ax.bar_label(bars,labels=[f"{v*100:.1f}%" for v in top.mean_importance],padding=5,fontsize=12)
ax.set(yticks=np.arange(6),yticklabels=[labels[f] for f in top.feature],xlim=(0,90),
       xlabel="Share of training split importance (%)")
ax.invert_yaxis()
ax.set_xticks([0,20,40,60,80])
ax.grid(axis="x",color="#C8DCE3",lw=.7)
fig.subplots_adjust(left=.35,right=.97,bottom=.20,top=.98)
fig.savefig(dest/"RF_Frozen_Feature_Importance.png",dpi=260)
plt.close(fig)
share=table.loc[table.feature.isin(["cases_mean_7d","cases_mean_14d"]),"mean_importance"].sum()
meta={"checkpoint_date":"2020-12-23","horizons":[1,2,3],"aggregation":"Equal mean of normalized impurity importance from the three saved forests",
      "two_averages_share":float(share),"top_features":table.head(6).to_dict("records"),
      "checkpoint_sha256":hashes,
      "interpretation":"Training split importance for case-count forecasts. Correlated predictors can share credit. It is not a causal effect or a percentage change in predictive accuracy."}
(dest/"RF_Feature_Analysis_Source.json").write_text(json.dumps(meta,indent=2),encoding="utf8")
print(table.head(6).to_string(index=False))
print("Top two total",share)
