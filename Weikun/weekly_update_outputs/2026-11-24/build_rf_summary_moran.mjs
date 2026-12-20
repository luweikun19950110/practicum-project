import fs from "node:fs/promises";
import {Presentation,PresentationFile} from "file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs";
const dir="Weikun/weekly_update_outputs/2026-11-24";
const source="Weikun/random_forest_trajectory_outputs/frozen_rf_2020_test_2021_2023/metrics.csv";
const [keys,...lines]=(await fs.readFile(source,"utf8")).trim().split(/\r?\n/).map(x=>x.split(","));
const rows=lines.slice(0,4).map(r=>Object.fromEntries(keys.map((k,i)=>[k,r[i]])));
const deck=Presentation.create({slideSize:{width:960,height:540}});
const s=deck.slides.add();s.background.fill="#EDF5FA";
function text(v,x,y,w,h,size,color="#15334F",bold=false,fill="none"){
 const a=s.shapes.add({geometry:"textbox",position:{left:x,top:y,width:w,height:h},fill,line:{fill:"none",width:0}});
 a.text=v;a.text.style={typeface:"Arial",fontSize:size,color,bold,insets:{left:5,right:5,top:0,bottom:0},verticalAlignment:"middle"};
}
text("The Frozen Random Forest Model Detected 83% of Events",48,38,864,49,29,"#FFFFFF",true,"#15334F");
const pct=x=>(100*Number(x)).toFixed(1)+"%";
const count=x=>Number(x).toLocaleString("en-US");
const values=[["Test period","Event\ndetection","Warning\nprecision","AP","Mean lead\n(days)","Residual Moran’s I\nDays 1 / 2 / 3"],...rows.map((r,i)=>[
i===0?"2021–2023\noverall":r.period,
pct(r.event_recall)+"\n"+count(r.detected)+" / "+count(r.events),
pct(r.warning_precision)+"\n"+count(r.correct_warnings)+" / "+count(r.warnings),
Number(r.average_precision).toFixed(3),Number(r.mean_lead_days).toFixed(2),
[1,2,3].map(h=>Number(r["moran_day_"+h]).toFixed(3)).join(" / ")
])];
const t=s.tables.add({rows:5,columns:6,left:48,top:145,width:864,height:280,columnWidths:[165,151,151,63,110,224],values});
t.borders.assign({style:"solid",fill:"#AAC6CF",width:.6});
for(let r=0;r<5;r++)for(let c=0;c<6;c++){
 const cell=t.getCell(r,c);cell.fill=r===1?"#CCE2E5":"#DBEBED";
 cell.text.style={typeface:"Arial",fontSize:r===0?16:(c===5?16:17),color:"#15334F",bold:r===0||c===0,verticalAlignment:"middle"};
}
text("Residual Moran’s I measures spatial clustering of forecast errors.",48,445,864,28,17,"#4D627A");
text("Values are daily means by forecast horizon across the matched 585 ZIPs.",48,475,864,25,15,"#4D627A");
s.speakerNotes.text="Source: "+source+". Same frozen 2020 RF, 2021–2023 test dates and original row-standardized geographic KNN8 weights. AP abbreviates Average Precision.";
const png=await deck.export({slide:s,format:"png",scale:1.5});
await fs.writeFile(dir+"/RF_Summary_With_Residual_Moran.png",new Uint8Array(await png.arrayBuffer()));
await(await PresentationFile.exportPptx(deck)).save(dir+"/RF_Summary_With_Residual_Moran.pptx");
