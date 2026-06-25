import json
import os
import re

fixtures_path = r"C:\Users\mugeeth\.gemini\antigravity-cli\brain\25eb2416-0ecd-4751-bcad-e42e94fdf11e\scratch\fixtures.json"
text_path = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\data\extracted_text.txt"
output_path = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\data\world_cup_2026.json"

# 1. Load Fixtures
with open(fixtures_path, "r", encoding="utf-8") as f:
    fixtures_data = json.load(f)

fixtures = fixtures_data["fixtures"]

# 2. Extract Groups and Teams
groups = {}
for fix in fixtures:
    if fix.get("stage") == "group-stage":
        grp = fix.get("group")
        home = fix.get("homeTeam")
        away = fix.get("awayTeam")
        
        if grp not in groups:
            groups[grp] = set()
        
        groups[grp].add(home)
        groups[grp].add(away)

# Convert sets to sorted lists
groups_json = {k: sorted(list(v)) for k, v in sorted(groups.items())}

# 3. Parse Annex C Matrix
with open(text_path, "r", encoding="utf-8") as f:
    text_content = f.read()

pages = text_content.split("--- PAGE ")
row_pattern = re.compile(r'^\s*(\d+)\s+(3[A-L])\s+(3[A-L])\s+(3[A-L])\s+(3[A-L])\s+(3[A-L])\s+(3[A-L])\s+(3[A-L])\s+(3[A-L])\s*$')

annex_c_lookup = {}
column_headers = ["1A", "1B", "1D", "1E", "1G", "1I", "1K", "1L"]

for idx in range(80, len(pages)):
    page_text = pages[idx]
    for line in page_text.split("\n"):
        line_clean = line.strip()
        m = row_pattern.match(line_clean)
        if m:
            assignments = [m.group(i) for i in range(2, 10)]
            
            # The letters of the third place teams in this combination
            group_letters = [val[1] for val in assignments]
            sorted_combination = "".join(sorted(group_letters))
            
            # Build the mapping for this combination
            mapping = {column_headers[i]: assignments[i] for i in range(8)}
            
            annex_c_lookup[sorted_combination] = {
                "option": int(m.group(1)),
                "assignments": mapping
            }

# 4. Save Consolidated Dataset
dataset = {
    "tournament": fixtures_data["tournament"],
    "groups": groups_json,
    "matches": fixtures,
    "annex_c": annex_c_lookup
}

with open(output_path, "w", encoding="utf-8") as f:
    json.dump(dataset, f, indent=2)

print("Dataset creation complete!")
print(f"Total groups extracted: {len(groups_json)}")
print(f"Total matches: {len(fixtures)}")
print(f"Total Annex C combinations: {len(annex_c_lookup)}")
print(f"Dataset saved to: {output_path}")
