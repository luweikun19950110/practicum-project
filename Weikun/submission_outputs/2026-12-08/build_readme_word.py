from pathlib import Path
import re
from docx import Document
from docx.shared import Inches,Pt,RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT
p=Path('Weikun/submission_outputs/2026-12-08');lines=(p/'README.md').read_text(encoding='utf-8-sig').splitlines();doc=Document();sec=doc.sections[0];sec.page_width=Inches(8.5);sec.page_height=Inches(11)
sec.top_margin=sec.bottom_margin=sec.left_margin=sec.right_margin=Inches(1)
for name in ['Normal','Title','Heading 1','Heading 2','List Bullet','List Number']:
 s=doc.styles[name];s.font.name='Times New Roman';s.font.color.rgb=RGBColor(0,0,0);s.font.size=Pt(12 if name not in ['Title','Heading 1'] else 18 if name=='Title' else 15)
 s.paragraph_format.space_after=Pt(6);s.paragraph_format.line_spacing=1.1
for name in ['Heading 1','Heading 2']:doc.styles[name].paragraph_format.keep_with_next=True
for b in doc.styles['Title'].element.xpath('./w:pPr/w:pBdr/w:bottom'):b.set(qn('w:val'),'nil')
def inline(p,s):
 pattern=r'(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)';pos=0
 for m in re.finditer(pattern,s):
  p.add_run(s[pos:m.start()]);v=m.group()
  if v.startswith('**'):p.add_run(v[2:-2]).bold=True
  else:
   label,url=re.match(r'\[([^\]]+)\]\(([^)]+)\)',v).groups();h=OxmlElement('w:hyperlink');h.set(qn('r:id'),p.part.relate_to(url,RT.HYPERLINK,is_external=True));r=OxmlElement('w:r');pr=OxmlElement('w:rPr');color=OxmlElement('w:color');color.set(qn('w:val'),'0563C1');pr.append(color);u=OxmlElement('w:u');u.set(qn('w:val'),'single');pr.append(u);r.append(pr);t=OxmlElement('w:t');t.text=label;r.append(t);h.append(r);p._p.append(h)
  pos=m.end()
 p.add_run(s[pos:])
i=0
while i<len(lines):
 l=lines[i].strip();i+=1
 if not l:continue
 if l.startswith('|'):
  rows=[l]
  while i<len(lines) and lines[i].strip().startswith('|'):rows.append(lines[i].strip());i+=1
  vals=[[v.strip() for v in row.strip('|').split('|')] for row in rows if not re.match(r'^\|[\s:|-]+\|$',row)]
  table=doc.add_table(rows=0,cols=len(vals[0]));table.style='Table Grid';table.autofit=False
  widths=[1.8,4.7] if len(vals[0])==2 else [6.5/len(vals[0])]*len(vals[0])
  for n,row in enumerate(vals):
   cells=table.add_row().cells
   for j,v in enumerate(row):
    cells[j].width=Inches(widths[j]);inline(cells[j].paragraphs[0],v)
    for r in cells[j].paragraphs[0].runs:r.font.size=Pt(11);r.bold=n==0
   if n==0:
    pr=table.rows[n]._tr.get_or_add_trPr();repeat=OxmlElement('w:tblHeader');pr.append(repeat)
    for c in cells:shade=OxmlElement('w:shd');shade.set(qn('w:fill'),'E7E6E6');c._tc.get_or_add_tcPr().append(shade)
   pr=table.rows[n]._tr.get_or_add_trPr();pr.append(OxmlElement('w:cantSplit'))
  continue
 if l.startswith('# '):par=doc.add_paragraph(style='Title');inline(par,'DAFRE Practicum — Project README')
 elif l.startswith('## '):par=doc.add_paragraph(style='Heading 1');inline(par,l[3:])
 elif l.startswith('- '):inline(doc.add_paragraph(style='List Bullet'),l[2:])
 elif re.match(r'^\d+\. ',l):inline(doc.add_paragraph(style='List Number'),re.sub(r'^\d+\. ','',l))
 else:inline(doc.add_paragraph(),l)
f=sec.footer.paragraphs[0];f.alignment=1;field=OxmlElement('w:fldSimple');field.set(qn('w:instr'),'PAGE');f._p.append(field)
doc.save(p/'README.docx');print(p/'README.docx')
