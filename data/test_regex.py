import os
import re
import json

filepath = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\data\extracted_text.txt"
output_path = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\data\annex_c_matrix.json"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

pages = content.split("--- PAGE ")

# Pattern to match a row:
# Number followed by 8 entries of the format "3X" where X is A-L (or a question mark due to encoding if any, but let's be careful)
# Wait, let's see. In the previous output we saw "3E", "3J", etc. Let's look for "3[A-L]" or "3[A-L\?]"
# Let's write a flexible regex: a number followed by 8 tokens starting with 3.
row_pattern = re.compile(r'^\s*(\d+)\s+(3[A-L\?])\s+(3[A-L\?])\s+(3[A-L\?])\s+(3[A-L\?])\s+(3[A-L\?])\s+(3[A-L\?])\s+(3[A-L\?])\s+(3[A-L\?])\s*$')

matrix = []

for idx in range(80, len(pages)):
    page_text = pages[idx]
    for line in page_text.split("\n"):
        line_clean = line.strip()
        # Replace non-breaking spaces or weird hyphens if any
        # But here we just want the tokens
        m = row_pattern.match(line_clean)
        if m:
            option_num = int(m.group(1))
            assignments = [m.group(i) for i in range(2, 10)]
            # Clean any '?' to make sure they are correct group letters
            # Wait, let's verify if there are any '?'
            matrix.append({
                "option": option_num,
                "assignments": assignments
            })

print(f"Total rows matched: {len(matrix)}")

# Let's see if we have duplicate or missing options
options_found = sorted([r["option"] for r in matrix])
print("First 10 options:", options_found[:10])
print("Last 10 options:", options_found[-10:])
print("Total unique options:", len(set(options_found)))

# Find missing options
all_options = set(range(1, 496))
missing = all_options - set(options_found)
print("Missing options:", sorted(list(missing)))

# Let's print some sample rows
print("\nSample rows:")
for row in matrix[:5]:
    print(row)
