import json
import os

json_path = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\data\world_cup_2026.json"
js_path = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\web\data.js"

print("Exporting data to JS...")
if not os.path.exists(json_path):
    print("Error: world_cup_2026.json not found.")
    exit(1)

with open(json_path, "r", encoding="utf-8") as f:
    data = json.load(f)

os.makedirs(os.path.dirname(js_path), exist_ok=True)

with open(js_path, "w", encoding="utf-8") as f:
    f.write("// Preloaded 2026 FIFA World Cup Dataset\n")
    f.write("const WORLD_CUP_DATA = ")
    json.dump(data, f, indent=2)
    f.write(";\n")

print(f"Data successfully exported to {js_path}")
