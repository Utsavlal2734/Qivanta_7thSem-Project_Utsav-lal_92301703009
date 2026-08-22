from docx import Document
from docx.shared import Pt, Inches, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT

doc = Document()

# Set Margins
for section in doc.sections:
    section.top_margin = Cm(2.5)
    section.bottom_margin = Cm(2.5)
    section.left_margin = Cm(2.5)
    section.right_margin = Cm(2.5)

# Helper functions
def add_para(text, bold=False, size=12, align=WD_ALIGN_PARAGRAPH.LEFT, space_after=12):
    p = doc.add_paragraph()
    p.alignment = align
    p.paragraph_format.space_after = Pt(space_after)
    run = p.add_run(text)
    run.bold = bold
    run.font.name = 'Times New Roman'
    run.font.size = Pt(size)
    return p

# Header
add_para("MARWADI UNIVERSITY", bold=True, size=16, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=4)
add_para("Department of Computer Engineering", bold=False, size=12, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=24)

# Title
add_para("PROJECT OUTCOME & PROTOTYPE AVAILABILITY DOCUMENT", bold=True, size=14, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=24)

# Project Info
add_para("1. Project Details", bold=True, size=12, space_after=6)
table = doc.add_table(rows=4, cols=2)
table.style = 'Table Grid'
table.alignment = WD_TABLE_ALIGNMENT.LEFT

details = [
    ("Project Title:", "Qivanta — Gesture-to-Text Converter"),
    ("Developer / Student:", "Utsav Lal (Enrollment: 21010301001)"),
    ("Semester & Course:", "7th Semester, Major Project – I (01CE0716)"),
    ("Availability Status:", "Publicly Live / Open-Source Web Application")
]

for i, (key, val) in enumerate(details):
    row = table.rows[i].cells
    row[0].text = key
    row[0].paragraphs[0].runs[0].bold = True
    row[0].paragraphs[0].runs[0].font.name = 'Times New Roman'
    row[1].text = val
    row[1].paragraphs[0].runs[0].font.name = 'Times New Roman'

doc.add_paragraph() # Spacer

# Proof of Availability
add_para("2. Proof of Public Availability (POC)", bold=True, size=12, space_after=6)
add_para("The software prototype for Qivanta has been fully developed as a client-side Web Application. To ensure it is publicly live, open to all, and permanently accessible for faculty review, the complete working prototype and source code have been published to a public global repository.", size=11, align=WD_ALIGN_PARAGRAPH.JUSTIFY)

add_para("Live Public Access Link:", bold=True, size=12, space_after=4)
link_para = add_para("https://github.com/Utsavlal2734/Qivanta_7thSem-Project_Utsav-lal_92301703009", bold=True, size=11, align=WD_ALIGN_PARAGRAPH.CENTER)
link_para.runs[0].font.color.rgb = docx.shared.RGBColor(0, 0, 255) # Blue link
link_para.runs[0].underline = True

add_para("3. Verification Details", bold=True, size=12, space_after=6)
add_para("• Platform: GitHub (Public Global Access)\n"
         "• Contents Hosted: Full React Web Application, TensorFlow Machine Learning Models, and Project Documentation.\n"
         "• Execution: The prototype is functional and can be instantly executed on any local browser environment via the provided link.", size=11, align=WD_ALIGN_PARAGRAPH.LEFT)

add_para("4. Declaration", bold=True, size=12, space_after=6)
add_para("I hereby declare that the prototype linked above represents the genuine outcome of the Major Project-I. The link provided is active, public, and fulfills the requirement for a publicly available Proof of Concept (POC) and software prototype.", size=11, align=WD_ALIGN_PARAGRAPH.JUSTIFY, space_after=40)

# Signatures
sig_table = doc.add_table(rows=2, cols=2)
sig_table.alignment = WD_TABLE_ALIGNMENT.CENTER
sig_table.rows[0].cells[0].text = "_________________________"
sig_table.rows[0].cells[1].text = "_________________________"
sig_table.rows[1].cells[0].text = "Signature of Student\n(Utsav Lal)"
sig_table.rows[1].cells[1].text = "Signature of Guide\n(Prof. Sweta Khatana)"

for row in sig_table.rows:
    for cell in row.cells:
        cell.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
        for run in cell.paragraphs[0].runs:
            run.font.name = 'Times New Roman'

out_path = r"d:\1. Major Project\Qivanta_POC_Availability_Document.docx"
doc.save(out_path)
print(f"Saved DOCX to {out_path}")
