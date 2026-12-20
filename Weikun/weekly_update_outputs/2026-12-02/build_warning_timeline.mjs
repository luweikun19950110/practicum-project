import fs from 'node:fs/promises';
import path from 'node:path';
import {Presentation,PresentationFile} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs';
import {makeSpeakerNotesParagraphs} from 'file:///C:/Users/41240/.codex/plugins/cache/openai-primary-runtime/presentations/26.1130.10127/skills/presentations/container_tools/artifact_tool_utils.mjs';
const dir=path.resolve('Weikun/weekly_update_outputs/2026-12-02');
const p=Presentation.create({slideSize:{width:960,height:540}}),s=p.slides.add();
s.background.fill='#EDF5FA';
const navy='#15334F',teal='#00847E',orange='#C65422',muted='#4D627A',gray='#A4B5C0';
function shape(g,x,y,w,h,fill,line='none',lw=0){return s.shapes.add({geometry:g,position:{left:x,top:y,width:w,height:h},fill,line:{fill:line,width:lw}});}
function txt(v,x,y,w,h,size=18,color=navy,bold=false,align='left',name=''){
 const a=shape('textbox',x,y,w,h,'none');if(name)a.name=name;
 a.text=v;a.text.style={typeface:'Arial',fontSize:(Math.round(size*.75*2)/2)+'pt',color,bold,alignment:align,verticalAlignment:'middle',insets:{left:0,right:0,top:0,bottom:0}};return a;
}
shape('rect',48,38,864,49,navy);
txt('A Successful Warning and a Missed Event',56,38,850,49,32,'#FFFFFF',true,'left','Title');
txt('Two real events in ZIP 07003, 2022. Check the three days before confirmation',55,102,850,32,19,muted,false,'left','Subtitle');
shape('rect',480,163,1,280,'#C9DCE6');
for(const [base,success] of [[55,true],[504,false]]){
 txt(success?'Successful warning':'Missed event',base,157,400,34,25,navy,true,'left','Panel heading');
 txt(success?'Warning within the 1–3 day window':'No warning in the 1–3 day window',base,197,400,28,18,muted);
 const xs=[base+30,base+131,base+232,base+333], y=310;
 shape('rect',base+8,241,267,111,'#DBEBED');
 txt('3-day warning window',base+16,244,250,25,16,muted,false,'center');
 shape('rect',xs[0],y-1,303,2,gray);
 xs.forEach((x,i)=>{
  const c=i===3?orange:success&&i===1?teal:gray;
  shape('ellipse',x-7,y-7,14,14,i===3||success&&i===1?c:'#EDF5FA',c,2);
  txt((success?['Mar 30','Mar 31','Apr 1','Apr 2']:['Mar 19','Mar 20','Mar 21','Mar 22'])[i],x-42,356,84,25,17,navy,i===3||success&&i===1,'center');
 });
 if(success){
  txt('Warning',xs[1]-45,279,90,24,18,teal,true,'center');
  // Span starts at the actual issued warning and ends at confirmation.
  shape('rect',xs[1],y+15,202,2,teal);shape('rect',xs[1],y+9,2,13,teal);shape('rect',xs[3]-1,y+9,2,13,teal);
  txt('2 days early',xs[1]+45,330,125,23,17,teal,true,'center');
 }else{
  txt('No warning',base+16,278,250,26,18,muted,true,'center');
 }
 txt('Event\nconfirmed',xs[3]-48,257,96,43,17,orange,true,'center');
 txt(success?'Mar 31 warning, Apr 2 confirmation':'Mar 19–21: all warning scores ≤ 0',base,399,400,29,18,success?teal:muted,success);
}
txt('Both events occurred. The difference is whether we warned beforehand.',55,457,850,34,23,navy,true);
txt('Confirmation follows our case-surge rule. Source: frozen Random Forest test records, 2022.',55,503,850,20,13,muted);
const script='Here is what we count as a successful warning or a missed event. We check the three days before an event is confirmed. On the left, the model issued a warning on March 31, and the event was confirmed on April 2. That gives two days of lead time. On the right, the event was confirmed on March 22, but the model issued no warning during the previous three days. We therefore count it as a missed event. Both events occurred. The distinction is whether the model warned us beforehand.';
s.speakerNotes.text=makeSpeakerNotesParagraphs({cues:[script,'Point first to the shaded window, then to the warning and confirmation markers. Confirmation means the date our retrospective case-surge rule is satisfied. It does not mean the first infection date. The examples illustrate the warning rule, not representative model performance.'],sources:['Frozen RF 2020 / test 2021–2023: warnings.csv and event_detection.csv, ZIP 07003, warning March 31 2022 matched to April 2 with lead 2. Missed March 22.','risk_scores.npz: eligible March 19,20,21 scores -1.1553117102, -0.2612209075, -0.0094865229. March 31 score 0.1307419729. April 1 also positive, but no new issued warning during the seven-day cooldown. Only the actual issued March 31 warning appears here.']});
await fs.writeFile(path.join(dir,'Successful_Warning_Speaker_Script.txt'),script+'\n\n中文讲解：先指向阴影区域，解释事件确认前的三天是预警窗口。左边3月31日发出预警，4月2日确认事件，所以提前两天。右边3月22日确认事件，但3月19到21日没有发出预警，因此是漏报。两边事件都发生了，区别在于是否提前预警。这里的确认日期指满足项目病例激增规则的日期。\n');
const png=await p.export({slide:s,format:'png',scale:2});
await fs.writeFile(path.join(dir,'Successful_Warning_Clear_Timeline.png'),new Uint8Array(await png.arrayBuffer()));
await(await PresentationFile.exportPptx(p)).save(path.join(dir,'.build/Warning_Timeline_candidate.pptx'));
