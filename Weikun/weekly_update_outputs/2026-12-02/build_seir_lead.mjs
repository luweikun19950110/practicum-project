import fs from 'node:fs/promises';
import path from 'node:path';
import {Presentation,PresentationFile} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs';
import {makeSpeakerNotesParagraphs} from 'file:///C:/Users/41240/.codex/plugins/cache/openai-primary-runtime/presentations/26.1130.10127/skills/presentations/container_tools/artifact_tool_utils.mjs';
const dir=path.resolve('Weikun/weekly_update_outputs/2026-12-02');
const d=JSON.parse(await fs.readFile(path.join(dir,'SEIR_Lead_Time_Data.json'),'utf8'));
const p=Presentation.create({slideSize:{width:960,height:540}}),s=p.slides.add();s.background.fill='#EDF5FA';
const colors=['#A8BFCC','#15334F','#00847E','#5C738A'];
function rect(x,y,w,h,fill){return s.shapes.add({geometry:'rect',position:{left:x,top:y,width:w,height:h},fill,line:{fill:'none',width:0}});}
function txt(v,x,y,w,h,size=18,color='#15334F',bold=false,align='left',name=''){
const a=s.shapes.add({geometry:'textbox',name,position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:'none',width:0}});a.text=v;a.text.style={typeface:'Arial',fontSize:(Math.round(size*.75*2)/2)+'pt',color,bold,alignment:align,verticalAlignment:'middle',insets:{left:0,right:0,top:0,bottom:0}};return a;}
rect(48,38,864,49,'#15334F');
txt('SEIR Warnings Usually Gave One Day of Lead Time',55,38,850,49,30,'#FFFFFF',true,'left','Title');
txt('Lead-time distribution as a share of all eligible events',55,102,850,32,20,'#4D627A',false,'left','Subtitle');
['Missed','1 day','2 days','3 days'].forEach((v,i)=>{rect(255+i*140,176,27,12,colors[i]);txt(v,292+i*140,168,95,28,17);});
for(const [i,r] of d.rows.entries()){
 const y=224+i*80;txt(String(r.year),50,y,54,34,18,'#15334F',false,'right');let x=110;
 r.pct.forEach((v,j)=>{const w=v*7.6;rect(x,y,w,34,colors[j]);
 if(j<3)txt(v.toFixed(1)+'%',x,y,w,34,17,j===0?'#15334F':'#FFFFFF',true,'center');
 else {rect(x+w/2,y-14,1,14,colors[j]);txt(v.toFixed(1)+'%',x+w/2-30,y-39,60,23,15,colors[j],true,'center');}
 x+=w;});
}
for(let i=0;i<=5;i++)txt(i*20+'%',75+i*152,425,70,25,16,'#15334F',false,'center');
txt('841 of 4,891 events (17.2%) were detected at least two days early.',55,474,850,30,22,'#00847E',true);
txt('Source: frozen SEIR test records, 2021–2023. Denominator includes missed events.',55,513,850,18,12,'#4D627A');
const script='This chart shows how much advance notice SEIR provided, including the events it missed. In each year, about 71 to 72 percent of all eligible events received a warning one day before confirmation. Across 2021 to 2023, 17.2 percent received at least two days of warning, compared with 15.5 percent for Random Forest. SEIR detected more events overall, but most warnings still provided only one day of preparation time.';
s.speakerNotes.text=makeSpeakerNotesParagraphs({cues:[script,'Each row sums to 100%. Denominator is all eligible events, including misses, rather than only successful warnings. The small outside labels identify the three-day segments. One decimal rounding can make displayed percentages sum to 99.9% or 100.1%.'],sources:['Weikun/seir_outputs/frozen_2020_test_2021_2023/event_detection.csv. 2021 counts missed/1/2/3 days = 336/1941/404/71, n=2752. 2022 = 206/1384/300/34, n=1924. 2023 = 30/153/31/1, n=215. Total 4891, two or three days 841 (17.195%).','RF comparison: 756/4891 = 15.5%, original frozen RF event detection archive.']});
await fs.writeFile(path.join(dir,'SEIR_Lead_Time_Script.txt'),script);
const png=await p.export({slide:s,format:'png',scale:2});await fs.writeFile(path.join(dir,'SEIR_Lead_Time_By_Year.png'),new Uint8Array(await png.arrayBuffer()));
await(await PresentationFile.exportPptx(p)).save(path.join(dir,'.build/SEIR_Lead_candidate.pptx'));

