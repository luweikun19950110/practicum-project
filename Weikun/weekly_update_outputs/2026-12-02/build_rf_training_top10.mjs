import fs from "node:fs/promises";
import path from "node:path";
import {Presentation,PresentationFile} from "file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs";
const dir=path.resolve("Weikun/weekly_update_outputs/2026-12-02");
const data=JSON.parse(await fs.readFile(path.join(dir,"RF_Training_Top10_Source.json"),"utf8"));
const p=Presentation.create({slideSize:{width:960,height:540}});
const s=p.slides.add();s.background.fill="#EDF5FA";
function text(value,x,y,w,h,size,color="#15334F",bold=false,fill="none"){
 const a=s.shapes.add({geometry:"textbox",position:{left:x,top:y,width:w,height:h},fill,line:{fill:"none",width:0}});
 a.text=value;a.text.style={typeface:"Arial",fontSize:String(Math.round(size*0.75*2)/2)+'pt',color,bold,insets:{left:fill==='none'?0:7,right:0,top:0,bottom:0},verticalAlignment:"middle"};
}
text("Top 10 Features in 2020 Random Forest Training",48,38,864,49,32,"#FFFFFF",true,"#15334F");
text("Mean training split importance across 35 weekly fits and 3 horizons.",55,100,850,32,19,"#4D627A");
s.images.add({blob:await fs.readFile(path.join(dir,"RF_Training_Top10_Importance.png")),contentType:"image/png",position:{left:48,top:142,width:578,height:340},alt:"Top ten mean training split importances across 105 Random Forests fitted in 2020. Seven-day mean 59.2%, fourteen-day mean 21.4%, current cases 3.9%, fourteen-day rate 2.4%, seven-day commuting pressure 2.2%, prior-day cases 1.6%, fourteen-day variability 1.5%, fourteen-day commuting pressure 1.5%, seven-day rate 1.4%, current rate 0.8%."});
text("Main contributors",653,172,255,32,22,"#00847E",true);
text((100*data.two_averages_share).toFixed(1)+"%",653,216,255,69,51,"#00847E",true);
text("of training split importance\ncame from the 7-day and\n14-day case averages.",653,287,255,100,21);

text("Percentages reflect training error reduction. Correlated predictors can share credit.",55,498,850,23,14,"#4D627A");
s.speakerNotes.text="After choosing Random Forest, we examined which features contributed most during 2020 training. We averaged training split importance across 35 weekly fits and three forecast horizons. The seven-day case average ranked first at 59.2 percent, followed by the fourteen-day average at 21.4 percent and current-day cases at 3.9 percent. Together, the two averages accounted for 80.6 percent of importance. The forest therefore relied mainly on recent local case levels. These are impurity importances, and correlated predictors can share credit. Source: original training_impurity_importance.csv, 105 fit-horizon forests from Apr 29 through Dec 23, 2020, crosschecked against Notebook 33 summary. Zero importance entries retained. ZIP dummy importances combined before averaging. Denominator includes all inputs. These scores quantify training split usage; they do not estimate a causal effect.";
const image=await p.export({slide:s,format:"png",scale:1.5});
await fs.writeFile(path.join(dir,"RF_Training_Top10_Preview.png"),new Uint8Array(await image.arrayBuffer()));
await(await PresentationFile.exportPptx(p)).save(path.join(dir,".build/RF_Training_Top10_candidate.pptx"));
