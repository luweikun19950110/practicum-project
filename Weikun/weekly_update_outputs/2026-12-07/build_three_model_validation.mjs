import fs from 'node:fs/promises';
import path from 'node:path';
import {Presentation,PresentationFile} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs';
import {makeSpeakerNotesParagraphs} from 'file:///C:/Users/41240/.codex/plugins/cache/openai-primary-runtime/presentations/26.1130.10127/skills/presentations/container_tools/artifact_tool_utils.mjs';
const dir=path.resolve('Weikun/weekly_update_outputs/2026-12-07');

const p=Presentation.create({slideSize:{width:960,height:540}}),s=p.slides.add();s.background.fill='#EDF5FA';
const colors=['#A8BFCC','#15334F','#00847E','#5C738A'];
function rect(x,y,w,h,fill){return s.shapes.add({geometry:'rect',position:{left:x,top:y,width:w,height:h},fill,line:{fill:'none',width:0}});}
function txt(v,x,y,w,h,size=18,color='#15334F',bold=false,align='left',name=''){
const a=s.shapes.add({geometry:'textbox',name,position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:'none',width:0}});a.text=v;a.text.style={typeface:'Arial',fontSize:(Math.round(size*.75*2)/2)+'pt',color,bold,alignment:align,verticalAlignment:'middle',insets:{left:0,right:0,top:0,bottom:0}};return a;}
rect(48,38,864,49,'#15334F');
txt('Three-Model Performance During 2020 Validation',55,38,850,49,30,'#FFFFFF',true,'left','Title');
rect(280,117,26,10,'#15334F');txt('Event detection',317,108,175,27,16);
rect(525,117,26,10,'#00847E');txt('Warning precision',562,108,195,27,16);
const rows=[{name:'Dynamic Panel',det:78.6,prec:67.9,ap:'0.520',lead:'1.30',moran:'0.025 / 0.032 / 0.039'},{name:'XGBoost',det:72.9,prec:83.7,ap:'0.542',lead:'1.14',moran:'0.027 / 0.033 / 0.038'},{name:'Random Forest',det:79.3,prec:76.7,ap:'0.540',lead:'1.23',moran:'0.020 / 0.024 / 0.028'}];
const base=316,scale=1.55;
for(let v=0;v<=100;v+=20){const y=base-v*scale;rect(108,y,785,1,'#C9DEE8');txt(v+'%',56,y-10,45,22,14,'#15334F',false,'right');}
rows.forEach((r,i)=>{const c=242+i*260;
 [[r.det,c-65,'#15334F'],[r.prec,c+2,'#00847E']].forEach(([v,x,color])=>{rect(x,base-v*scale,59,v*scale,color);txt(v.toFixed(1)+'%',x-10,base-v*scale-27,79,25,16,'#15334F',false,'center');});
 txt(r.name,c-112,326,224,29,19,'#15334F',true,'center');
 txt('AP  '+r.ap,c-112,369,224,25,17,'#15334F',true,'center');
 txt('Mean lead  '+r.lead+' days',c-118,400,236,25,16,'#15334F',false,'center');
 txt('Residual Moran’s I',c-112,430,224,23,14,'#4D627A',false,'center');
 txt(r.moran,c-120,455,240,24,15,'#15334F',false,'center');
});
txt('Residual Moran’s I corresponds to Days 1 / 2 / 3. Median lead time was one day for all models.',55,493,850,22,12,'#4D627A',false,'center');
txt('Warning metrics: Sep–Dec 2020. Residual Moran’s I: Apr–Dec 2020 validation.',55,519,850,16,10,'#4D627A',false,'center');
s.speakerNotes.text=makeSpeakerNotesParagraphs({cues:['During 2020 validation, Random Forest detected the largest share of events, while XGBoost produced the most reliable warnings. Their Average Precision scores were nearly tied. Random Forest also had the lowest positive residual spatial clustering at all three horizons. Dynamic Panel provided slightly longer mean lead time, but the median was one day for all models. Together, these results supported selecting Random Forest for the subsequent frozen-model evaluation.','AP assesses risk ranking across thresholds. Mean lead measures advance notice among detected events. Residual Moran’s I describes spatial clustering of forecast errors under the selected geographic weights. Values are descriptive.'],sources:['User-supplied 2020 validation slides: detection DP 78.6%, XGBoost 72.9%, RF 79.3%; precision 67.9%,83.7%,76.7%. AP 0.520,0.542,0.540. Mean lead 1.30,1.14,1.23 days. Residual Moran I values transcribed exactly from source slide.','Warning metrics use September 1–December 28, 2020, 1131 eligible events. Moran I uses the full April 30–December 28 validation forecast period. These periods differ intentionally, as in the original slides.']});
const png=await p.export({slide:s,format:'png',scale:2});await fs.writeFile(path.join(dir,'Three_Model_Validation_Combined.png'),new Uint8Array(await png.arrayBuffer()));
await(await PresentationFile.exportPptx(p)).save(path.join(dir,'.build/Three_Model_Validation_candidate.pptx'));
