import fs from "node:fs/promises";
import path from "node:path";
import {Presentation,PresentationFile} from "file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs";
const dir=path.resolve("Weikun/weekly_update_outputs/2026-12-02");
const data=JSON.parse(await fs.readFile(path.join(dir,"RF_Feature_Analysis_Source.json"),"utf8"));
const p=Presentation.create({slideSize:{width:960,height:540}});
const s=p.slides.add();s.background.fill="#EDF5FA";
function text(value,x,y,w,h,size,color="#15334F",bold=false,fill="none"){
 const a=s.shapes.add({geometry:"textbox",position:{left:x,top:y,width:w,height:h},fill,line:{fill:"none",width:0}});
 a.text=value;a.text.style={typeface:"Arial",fontSize:String(Math.round(size*0.75*2)/2)+'pt',color,bold,insets:{left:fill==='none'?0:7,right:0,top:0,bottom:0},verticalAlignment:"middle"};
}
text("Recent Case Averages Drove the Random Forest",48,38,864,49,32,"#FFFFFF",true,"#15334F");
text("Frozen Dec 23, 2020 models. Importance averaged across Days 1–3.",55,100,850,32,19,"#4D627A");
s.images.add({blob:await fs.readFile(path.join(dir,"RF_Frozen_Feature_Importance.png")),contentType:"image/png",position:{left:48,top:153,width:578,height:297.5},alt:"Top six normalized training split importances from the frozen Random Forest. Seven-day mean 77.9%, fourteen-day mean 17.4%, seven-day rate 0.7%, fourteen-day rate 0.7%, seven-day commuting pressure 0.5%, fourteen-day commuting pressure 0.4%."});
text("Main contributors",653,172,255,32,22,"#00847E",true);
text((100*data.two_averages_share).toFixed(1)+"%",653,216,255,69,51,"#00847E",true);
text("of training split importance\ncame from the 7-day and\n14-day case averages.",653,287,255,100,21);
text("Importance reflects each feature’s share of training error reduction in tree splits.",55,462,850,25,15,"#4D627A");
text("Correlated predictors can share credit. These scores describe model use.",55,490,850,23,15,"#4D627A");
s.speakerNotes.text="After selecting Random Forest, we examined which inputs it used most. The seven-day average accounted for 77.9 percent of training split importance, and the fourteen-day average accounted for 17.4 percent. Together, they accounted for 95.3 percent across the three forecast horizons. The model therefore relied mainly on recent local case levels. These importance values describe model use, and correlated features can share credit. Source: Dec 23, 2020 RF checkpoints, same SHA256 as the frozen RF test protocol. Full 35-row importance table aggregates the 585 ZIP indicators into one ZIP identity row. Percentages use all inputs as the denominator.";
const image=await p.export({slide:s,format:"png",scale:1.5});
await fs.writeFile(path.join(dir,"RF_Feature_Analysis_Preview.png"),new Uint8Array(await image.arrayBuffer()));
await(await PresentationFile.exportPptx(p)).save(path.join(dir,".build/RF_Feature_Analysis_candidate_v2.pptx"));
