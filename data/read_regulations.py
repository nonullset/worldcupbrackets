import os
import sys

if hasattr(sys.stdout, 'reconfigure'):
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

filepath = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\data\extracted_text.txt"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

pages = content.split("--- PAGE ")

print("=== PAGE 79 END ===")
page79_lines = pages[79].split("\n")
for line in page79_lines[-20:]:
    safe_line = line.encode('ascii', 'replace').decode('ascii')
    print(safe_line)

print("\n=== PAGE 80 START ===")
page80_lines = pages[80].split("\n")
for line in page80_lines[:30]:
    safe_line = line.encode('ascii', 'replace').decode('ascii')
    print(safe_line)
