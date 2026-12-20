from pathlib import Path
import pandas as pd
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.ticker import PercentFormatter
dest=Path(__file__).resolve().parent
root=dest.parents[1]
data=pd.read_csv(root/"random_forest_trajectory_outputs/frozen_rf_2020_test_2021_2023/metrics.csv").iloc[:4]
navy,teal,bg="#15334F","#00847E","#EDF5FA"
plt.rcParams.update({"font.family":"Arial","font.size":15,"text.color":navy,"xtick.color":navy,"ytick.color":navy})
fig=plt.figure(figsize=(12,5.3),facecolor=bg)
ax=fig.add_axes([.07,.47,.91,.39],facecolor=bg)
ax.spines[:].set_visible(False)
ax.tick_params(length=0)
ax.set_axisbelow(True)
x=np.arange(4)
for col,label,color,offset in [("event_recall","Event detection",navy,-.18),("warning_precision","Warning precision",teal,.18)]:
    bars=ax.bar(x+offset,data[col],.32,color=color,label=label)
    ax.bar_label(bars,labels=[f"{v:.1%}" for v in data[col]],padding=5,fontsize=15)
ax.set(xticks=x,xticklabels=["2021–2023\nOverall","2021","2022","2023"],ylim=(0,1.03),xlim=(-.6,3.6))
ax.set_yticks(np.arange(0,1.01,.2))
ax.yaxis.set_major_formatter(PercentFormatter(1))
ax.grid(axis="y",color="#C8DCE3",lw=.8)
ax.axvline(.5,color="#AAC6CF",ls="--",lw=.9)
ax.legend(loc="upper center",bbox_to_anchor=(.5,1.35),frameon=False,ncol=2,fontsize=15)
for i,row in enumerate(data.itertuples()):
    center=fig.transFigure.inverted().transform(ax.transData.transform((i,0)))[0]
    fig.text(center,.315,f"AP  {row.average_precision:.3f}",ha="center",fontsize=15,fontweight="bold",color=navy)
    fig.text(center,.245,f"Mean lead  {row.mean_lead_days:.2f} days",ha="center",fontsize=14)
    fig.text(center,.175,"Residual Moran’s I",ha="center",fontsize=13,color="#4D627A")
    fig.text(center,.115,f"{row.moran_day_1:.3f} / {row.moran_day_2:.3f} / {row.moran_day_3:.3f}",ha="center",fontsize=14)
fig.text(.525,.035,"Residual Moran’s I values correspond to Days 1 / 2 / 3.",ha="center",fontsize=12,color="#4D627A")
fig.savefig(dest/"RF_Overall_Years_With_All_Metrics.png",dpi=300)
plt.close(fig)
