from pathlib import Path
import json
from docx import Document
from docx.shared import Inches,Pt,RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
p=Path('Weikun/submission_outputs/2026-12-08');data=json.loads((p/'folder_inventory.json').read_text(encoding='utf-8'))
d=Document();s=d.sections[0];s.page_width=Inches(8.5);s.page_height=Inches(11);s.top_margin=s.bottom_margin=Inches(.75);s.left_margin=s.right_margin=Inches(.85)
for name in ['Normal','Title','Heading 1','List Bullet']:
 st=d.styles[name];st.font.name='Times New Roman';st.font.color.rgb=RGBColor(0,0,0);st.font.size=Pt(12 if name not in ['Title','Heading 1'] else 18 if name=='Title' else 14);st.paragraph_format.space_after=Pt(4);st.paragraph_format.line_spacing=1.0
st=d.styles['Heading 1'];st.paragraph_format.space_before=Pt(10);st.paragraph_format.keep_with_next=True
for b in d.styles['Title'].element.xpath('./w:pPr/w:pBdr/w:bottom'):b.set(qn('w:val'),'nil')
d.add_paragraph('DAFRE 2026 Fall Practicum',style='Title');d.add_paragraph('README — Folder and File Guide')
d.add_paragraph('Team: Weikun Lu, Dhruvesh Chauhan, and Ayaan Ahmed')
d.add_paragraph('This guide lists the project folders and files for the externship handoff. Updated December 8, 2026.')
order=['Weekly Update','Course Assignments','Lightning Talk Slides','Handoff Materials','Project Work(Code)','Writeup','Data','Proposal','FluViewPhase2Data','Certificate']
for i,name in enumerate(order,1):
 d.add_paragraph(str(i)+'. '+name,style='Heading 1');entry=next(x for x in data if x['folder']==name)
 for f in entry['files']:d.add_paragraph(f,style='List Bullet')
 if name=='Data':d.add_paragraph('The LEHD item is a subfolder.',style=None)
 if not entry['files']:d.add_paragraph('No files were returned in the connected Drive listing.')
# Only an inventory, not a compliance attestation or new requirement.
d.add_paragraph('Checklist note',style='Heading 1')
d.add_paragraph('A separately named Project Charter slide deck, Concept Map, and NDA folder were not identified in the current listing. This does not establish whether those materials appear within other files or whether an NDA applies.')
foot=s.footer.paragraphs[0];foot.alignment=1;field=OxmlElement('w:fldSimple');field.set(qn('w:instr'),'PAGE');foot._p.append(field)
d.save(p/'README_Folder_Guide.docx')
print('Saved simplified Word folder guide.')
