import os

filepath = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\data\extracted_text.txt"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

# Let's split by pages
pages = content.split("--- PAGE ")
print(f"Total pages parsed: {len(pages) - 1}")

search_terms = ["annex c", "runners-up", "third-place", "combination"]
found = []

for page_data in pages:
    if not page_data.strip():
        continue
    lines = page_data.split("\n")
    header = lines[0]
    page_num = header.split(" ---")[0]
    
    page_text_lower = page_data.lower()
    matches = [term for term in search_terms if term in page_text_lower]
    if matches:
        found.append((page_num, matches, lines[1:5]))

print(f"\nFound matches in {len(found)} pages:")
for page_num, matches, snippet in found[:30]:
    print(f"Page {page_num}: contains {matches}")
    print("  Snippet:", " | ".join(s.strip() for s in snippet if s.strip()))
