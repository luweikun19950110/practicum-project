import fs from 'node:fs/promises';
import path from 'node:path';
import {Presentation,PresentationFile} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs';
import {makeSpeakerNotesParagraphs} from 'file:///C:/Users/41240/.codex/plugins/cache/openai-primary-runtime/presentations/26.1130.10127/skills/presentations/container_tools/artifact_tool_utils.mjs';
const dir=path.resolve('Weikun/weekly_update_outputs/2026-12-07');
const d=JSON.parse(await fs.readFile(path.join(dir,'Three_Model_Lead_Data.json'),'utf8'));
const p=Presentation.create({slideSize:{width:960,height:540}}),s=p.slides.add();s.background.fill='#EDF5FA';
const colors=['#A8BFCC','#15334F','#00847E','#5C738A'];
function rect(x,y,w,h,fill){return s.shapes.add({geometry:'rect',position:{left:x,top:y,width:w,height:h},fill,line:{fill:'none',width:0}});}
function txt(v,x,y,w,h,size=18,color='#15334F',bold=false,align='left',name=''){
const a=s.shapes.add({geometry:'textbox',name,position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:'none',width:0}});a.text=v;a.text.style={typeface:'Arial',fontSize:(Math.round(size*.75*2)/2)+'pt',color,bold,alignment:align,verticalAlignment:'middle',insets:{left:0,right:0,top:0,bottom:0}};return a;}
rect(48,38,864,49,'#15334F');
txt('Most Successful Warnings Came One Day Early',55,38,850,49,30,'#FFFFFF',true,'left','Title');
txt('2020 validation, share of all 1,131 eligible events per model',55,102,850,32,20,'#4D627A',false,'left','Subtitle');
['Missed','1 day','2 days','3 days'].forEach((v,i)=>{rect(255+i*140,176,27,12,colors[i]);txt(v,292+i*140,168,95,28,17);});
for(const [i,r] of d.rows.entries()){
 const y=224+i*80;txt(String(r.year),48,y,142,34,17,'#15334F',false,'right');let x=210;
 r.pct.forEach((v,j)=>{const w=v*6.7;rect(x,y,w,34,colors[j]);
 if(j<3)txt(v.toFixed(1)+'%',x,y,w,34,17,j===0?'#15334F':'#FFFFFF',true,'center');
 else {rect(x+w/2,y-14,1,14,colors[j]);txt(v.toFixed(1)+'%',x+w/2-30,y-39,60,23,15,colors[j],true,'center');}
 x+=w;});
}
for(let i=0;i<=5;i++)txt(i*20+'%',175+i*134,425,70,25,16,'#15334F',false,'center');
txt('At least 2 days early: Dynamic Panel 20.2%, XGBoost 8.8%, RF 15.9%.',55,474,850,30,22,'#00847E',true);
txt('Source: Sep 1–Dec 28, 2020 validation. Denominator includes missed events.',55,513,850,18,12,'#4D627A');
const script='This chart includes all eligible events, including those each model missed. Most successful warnings came one day before confirmation. Dynamic Panel detected 20.2 percent of all eligible events at least two days early, compared with 8.8 percent for XGBoost and 15.9 percent for Random Forest. Dynamic Panel provided more longer-lead detections, while Random Forest missed fewer events overall. Lead time therefore needs to be considered together with detection and warning precision.';
s.speakerNotes.text=makeSpeakerNotesParagraphs({cues:[script,'Median lead time among detected events was one day for all models. Shares use all 1131 eligible events, not just detected events. Lead refers to project-rule confirmation.'],sources:['Weikun/outbreak_task_outputs/case_surge_v1_20261101/*_assessment_event_detection.csv and *_assessment_warning_episodes.csv. Sep 1–Dec 28, 2020. Counts missed/1/2/3 days: DP 242/661/185/43; XGBoost 306/725/88/12; RF 234/717/153/27. Two-plus-day counts 228,100,180. Percentages rounded to one decimal.']});
await fs.writeFile(path.join(dir,'Three_Model_Lead_Script.txt'),script);
const png=await p.export({slide:s,format:'png',scale:2});await fs.writeFile(path.join(dir,'Three_Model_Lead_Time.png'),new Uint8Array(await png.arrayBuffer()));
await(await PresentationFile.exportPptx(p)).save(path.join(dir,'.build/Three_Model_Lead_candidate.pptx'));

