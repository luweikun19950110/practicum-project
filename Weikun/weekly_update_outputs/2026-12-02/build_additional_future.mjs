import fs from 'node:fs/promises';
import path from 'node:path';
import {Presentation,PresentationFile} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs';
import {makeNativeBulletParagraphs,makeSpeakerNotesParagraphs} from 'file:///C:/Users/41240/.codex/plugins/cache/openai-primary-runtime/presentations/26.1130.10127/skills/presentations/container_tools/artifact_tool_utils.mjs';
const dir=path.resolve('Weikun/weekly_update_outputs/2026-12-02');
const p=Presentation.create({slideSize:{width:960,height:540}}),s=p.slides.add();s.background.fill='#EDF5FA';
function box(x,y,w,h,fill='none'){return s.shapes.add({geometry:'textbox',position:{left:x,top:y,width:w,height:h},fill,line:{fill:'none',width:0}});}
function txt(v,x,y,w,h,size,color='#15334F',bold=false,name=''){const a=box(x,y,w,h);a.name=name;a.text=v;a.text.style={typeface:'Arial',fontSize:size+'pt',color,bold,verticalAlignment:'middle',insets:{left:0,right:0,top:0,bottom:0}};return a;}
const title=box(48,38,864,49,'#15334F');title.name='Title';title.text='Additional Research and Future Work';title.text.style={typeface:'Arial',fontSize:'24pt',bold:true,color:'#FFFFFF',verticalAlignment:'middle',insets:{left:8,right:0,top:0,bottom:0}};
txt('Additional Research Completed',55,130,395,35,18,'#15334F',true,'Panel heading');
txt('Future Work and Recommendations',488,130,420,35,18,'#15334F',true,'Panel heading');
function bullets(items,x,y,w,h,size,space){
 const a=box(x,y,w,h);const paras=makeNativeBulletParagraphs(items,{marginLeftPoints:16,hangingPoints:11,spaceAfterPoints:space});
 for(const p of paras)p.paragraphStyle={...(p.paragraphStyle||{}),bulletCharacter:'•',bulletSizePercent:110000};
 a.text=paras;a.text.style={typeface:'Arial',fontSize:size+'pt',color:'#15334F',autoFit:'none',insets:{left:0,right:0,top:0,bottom:0}};
}
bullets(['Seven-day forecast trajectories','Two-model and three-model warning combinations','Detection, lead-time, and false-warning tradeoffs'],55,190,385,250,17,25);
bullets(['Obtain comparable ZIP-level data from other states for cross-state forecasting.','Test warnings with reporting delays and incomplete data.','Adapt the outbreak rule to disease characteristics and local conditions.','Calibrate warning thresholds to balance missed events, false alerts, and response capacity.'],488,190,420,290,15,15);
txt('Supplementary analyses used 2020 development and validation data.',55,488,850,22,12,'#00847E',true);
txt('Source: project supplementary analyses. Future directions are proposed recommendations.',55,515,850,17,9,'#4D627A');
s.speakerNotes.text=makeSpeakerNotesParagraphs({cues:['Beyond the main analysis, we tested seven-day trajectories and combined warnings from two or three models. Future work could add comparable ZIP-level data from other states and test performance under reporting delays. We also recommend adapting the outbreak rule to the disease and local conditions, and calibrating warning thresholds to balance missed events, false alerts, and available response capacity.','The outbreak rule defines what counts as an event. The warning threshold determines when the model issues an alert. Any changes should be specified and calibrated using development data, then assessed on a separate evaluation period. Cross-state work depends on obtaining compatible case definitions, dates and geographic identifiers.'],sources:['Weikun/mentor_followup_outputs/2026-11-04/seven_day_trajectory/RESULTS.md; seven_day_warnings/RESULTS.md; combined_warning_lead/RESULTS.md and protocol.json.','Future recommendations reflect project limitations and the user’s requested directions. No cross-state data availability is assumed.']});
const png=await p.export({slide:s,format:'png',scale:2});await fs.writeFile(path.join(dir,'Additional_Research_Future_Work_Preview.png'),new Uint8Array(await png.arrayBuffer()));
await(await PresentationFile.exportPptx(p)).save(path.join(dir,'.build/Additional_Research_Future_Work_candidate.pptx'));
