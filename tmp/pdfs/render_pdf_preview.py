import fitz
pdf_path=r"C:\Users\admed\OneDrive\Documents\Playground\output\pdf\Montgomery_Pulse_OnePage_Summary.pdf"
out_path=r"C:\Users\admed\OneDrive\Documents\Playground\tmp\pdfs\Montgomery_Pulse_OnePage_Summary_page1.png"
doc=fitz.open(pdf_path)
page=doc[0]
pix=page.get_pixmap(matrix=fitz.Matrix(2,2), alpha=False)
pix.save(out_path)
print(out_path)
print('pages', len(doc))
