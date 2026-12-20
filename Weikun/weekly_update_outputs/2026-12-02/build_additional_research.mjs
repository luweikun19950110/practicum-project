import fs from 'node:fs/promises';
import path from 'node:path';
import {Presentation,PresentationFile} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs';
import {makeNativeBulletParagraphs,makeSpeakerNotesParagraphs} from 'file:///C:/Users/41240/.codex/plugins/cache/openai-primary-runtime/presentations/26.1130.10127/skills/presentations/container_tools/artifact_tool_utils.mjs';
const dir=path.resolve('Weikun/weekly_update_outputs/2026-12-02');
const p=Presentation.create({slideSize:{width:960,height:540}}),s=p.slides.add();s.background.fill='#EDF5FA';
function box(x,y,w,h,fill='none'){return s.shapes.add({geometry:'textbox',position:{left:x,top:y,width:w,height:h},fill,line:{fill:'none',width:0}});}
function txt(v,x,y,w,h,size,color='#15334F',bold=false,name=''){const a=box(x,y,w,h);a.name=name;a.text=v;a.text.style={typeface:'Arial',fontSize:size+'pt',color,bold,verticalAlignment:'middle',insets:{left:0,right:0,top:0,bottom:0}};return a;}
const title=box(48,38,864,49,'#15334F');title.name='Title';title.text='Additional Research';title.text.style={typeface:'Arial',fontSize:'24pt',bold:true,color:'#FFFFFF',verticalAlignment:'middle',insets:{left:8,right:0,top:0,bottom:0}};
txt('Additional analyses beyond the primary three-day evaluation',55,104,850,30,15,'#4D627A',false,'Subtitle');
const items=[['Seven-day trajectories','Extended all three models to seven days to assess forecast accuracy and warning lead time.'],['Combined model warnings','Tested all two-model combinations and all three together, issuing a signal when any included model flagged risk.'],['Detection and false-warning tradeoffs','Assessed whether longer horizons and combined signals captured more events or warned earlier, alongside false warnings.']];
const body=box(55,165,845,280);
const paras=makeNativeBulletParagraphs(items.map(([a,b])=>a+'\n'+b),{marginLeftPoints:20,hangingPoints:14,spaceAfterPoints:22});
for(let i=0;i<paras.length;i++){paras[i].paragraphStyle={...(paras[i].paragraphStyle||{}),bulletCharacter:'•',bulletSizePercent:110000};}
body.text=paras;body.text.style={typeface:'Arial',fontSize:'17pt',color:'#15334F',autoFit:'none',insets:{left:0,right:0,top:0,bottom:0}};
txt('Supplementary analyses used 2020 development and validation data.',55,469,850,30,15,'#00847E',true);
txt('Source: project supplementary trajectory and warning-combination analyses',55,510,850,18,10,'#4D627A');
s.speakerNotes.text=makeSpeakerNotesParagraphs({cues:['Beyond the main analysis, we extended all three models to seven-day forecasts and tested every two-model combination, as well as all three together. We examined whether these approaches detected more events or provided earlier warnings, while also tracking additional false warnings. These supplementary analyses used our 2020 development and validation data.','Approximately 20–25 seconds. The three models are Dynamic Panel Fixed Effects, XGBoost and Random Forest. Combinations use OR warning signals, rather than a newly fitted ensemble.'],sources:['Weikun/mentor_followup_outputs/2026-11-04/seven_day_trajectory/RESULTS.md; seven_day_warnings/RESULTS.md; combined_warning_lead/RESULTS.md and protocol.json.']});
const png=await p.export({slide:s,format:'png',scale:2});await fs.writeFile(path.join(dir,'Additional_Research_Preview.png'),new Uint8Array(await png.arrayBuffer()));
await(await PresentationFile.exportPptx(p)).save(path.join(dir,'.build/Additional_Research_candidate.pptx'));
