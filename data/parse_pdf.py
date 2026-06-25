import os
import pypdf

pdf_path = r"C:\Users\mugeeth\.gemini\antigravity-cli\brain\25eb2416-0ecd-4751-bcad-e42e94fdf11e\scratch\FWC2026_regulations_EN.pdf"
output_path = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\data\extracted_text.txt"

print(f"Reading PDF from {pdf_path}...")
if not os.path.exists(pdf_path):
    print("PDF not found!")
    exit(1)

reader = pypdf.PdfReader(pdf_path)
total_pages = len(reader.pages)
print(f"Total pages: {total_pages}")

with open(output_path, "w", encoding="utf-8") as out:
    for idx in range(total_pages):
        page = reader.pages[idx]
        text = page.extract_text()
        out.write(f"--- PAGE {idx + 1} ---\n")
        out.write(text)
        out.write("\n\n")

print(f"Done. Extracted text saved to {output_path}")
