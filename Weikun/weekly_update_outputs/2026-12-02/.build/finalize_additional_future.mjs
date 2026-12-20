import fs from "node:fs/promises";
import {constants} from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import {pathToFileURL} from "node:url";
const skill="C:/Users/41240/.codex/plugins/cache/openai-primary-runtime/presentations/26.1130.10127/skills/presentations";
const runtime="C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies";
process.env.RUNTIME_NODE_MODULES=path.join(runtime,"node/node_modules");
const dir=path.resolve("Weikun/weekly_update_outputs/2026-12-02");
const nativeLink=fs.link;
fs.link=async(source,target)=>{
 try {await nativeLink(source,target);}
 catch(error){if(error.code!=="EPERM")throw error; await fs.copyFile(source,target,constants.COPYFILE_EXCL);}
};
const {finalizePresentation}=await import(pathToFileURL(path.join(skill,"container_tools/artifact_tool_utils.mjs")).href);
const referencePath=path.resolve("Weikun/weekly_update_outputs/2026-11-14/Frozen_RF_Final_Testing_Slide_Options.pptx");
await fs.mkdir(path.join(dir,".delivery"),{recursive:true});
const result=await finalizePresentation({
 explicitTotalSlideCount:1,workspaceDir:dir,candidatePath:path.join(dir,".build/Additional_Research_Future_Work_candidate.pptx"),
 finalPath:path.join(dir,".delivery/Additional_Research_Future_Work.pptx"),
 pythonExecutable:path.join(runtime,"python/python.exe"),
 integrityValidatorPath:path.join(skill,"container_tools/inspect_presentation_package_integrity.py"),
 layoutValidatorPath:path.join(skill,"container_tools/inspect_presentation_layout_geometry.py"),
 layoutArgs:["--expected-slide-size-emu","9144000,5143500","--cover-role","none","--validate-bullet-geometry"],
 requiredNativeTableOwnerSlides:[],requiredNativeChartOwnerSlides:[],
 fontPolicy:{basis:"reference",families:["Arial"],referencePath,referenceSha256:crypto.createHash("sha256").update(await fs.readFile(referencePath)).digest("hex")},
 verifyArtifactToolImport:true,receiptPath:path.join(dir,".build/additional_future_validation.json")
});
await fs.copyFile(result.finalPath,path.join(dir,"Additional_Research_Future_Work.pptx"));
console.log("Validated slide",result.packageIntegrity.status);



