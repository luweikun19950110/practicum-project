from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.ticker import PercentFormatter
import numpy as np
import pandas as pd

dest = Path(__file__).resolve().parent
root = dest.parents[1]
data = pd.read_csv(root / "random_forest_trajectory_outputs/frozen_rf_2020_test_2021_2023/metrics.csv").iloc[:4].copy()
assert data.iloc[0].detected == data.iloc[1:].detected.sum()
assert data.iloc[0].warnings == data.iloc[1:].warnings.sum()
plt.rcParams.update({"font.family":"Arial","font.size":12,"text.color":"#15334F","xtick.color":"#15334F","ytick.color":"#15334F"})
fig, ax = plt.subplots(figsize=(9,3.1),facecolor="#EDF5FA")
ax.set_facecolor("#EDF5FA")
ax.spines[:].set_visible(False)
ax.tick_params(length=0)
ax.set_axisbelow(True)
x = np.arange(4)
for col, label, color, offset in [
    ("event_recall","Event detection","#15334F",-.18),
    ("warning_precision","Warning precision","#00847E",.18)
]:
    bars=ax.bar(x+offset,data[col],.32,color=color,label=label)
    ax.bar_label(bars,labels=[f"{v:.1%}" for v in data[col]],padding=4)
ax.set(xticks=x,xticklabels=["2021–2023\nOverall","2021","2022","2023"],ylim=(0,1.03))
ax.set_yticks(np.arange(0,1.01,.2))
ax.yaxis.set_major_formatter(PercentFormatter(1))
ax.grid(axis="y",color="#C8DCE3")
ax.axvline(.5,color="#AAC6CF",linestyle="--",linewidth=.8)
ax.legend(loc="upper center",bbox_to_anchor=(.5,1.18),ncol=2,frameon=False)
fig.tight_layout(pad=1.1)
fig.savefig(dest/"RF_Detection_Precision_Overall_and_Years.png",dpi=300)
plt.close(fig)
data[["period","event_recall","warning_precision","events","detected","warnings","correct_warnings"]].to_csv(dest/"RF_chart_data.csv",index=False)
