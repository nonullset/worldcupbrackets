import urllib.request
import json

local_path = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\data\world_cup_2026.json"
with open(local_path, "r", encoding="utf-8") as f:
    local_data = json.load(f)
local_matches = local_data["matches"]

local_ko = [m for m in local_matches if m["stage"] != "group-stage"]

url = "https://raw.githubusercontent.com/openfootball/worldcup.json/master/2026/worldcup.json"
req = urllib.request.Request(
    url, 
    headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
)

try:
    with urllib.request.urlopen(req) as response:
        of_data = json.loads(response.read().decode('utf-8'))
        of_matches = of_data.get("matches", [])
        of_ko = [m for m in of_matches if m.get("round") in ['Round of 32', 'Round of 16', 'Quarter-final', 'Semi-final', 'Match for third place', 'Final']]
        
        print(f"Local knockout matches: {len(local_ko)}")
        print(f"Openfootball knockout matches: {len(of_ko)}")
        
        for idx in range(min(len(local_ko), len(of_ko))):
            lm = local_ko[idx]
            om = of_ko[idx]
            print(f"Index {idx} (Match {lm['matchNumber']}):")
            print(f"  Local: {lm['homeTeam']} vs {lm['awayTeam']} ({lm['stage']})")
            print(f"  Openfootball: {om['team1']} vs {om['team2']} ({om.get('round')})")
            
except Exception as e:
    print("Error:", e)
