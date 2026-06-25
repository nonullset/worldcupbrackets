import urllib.request
import json
import os

url = "https://raw.githubusercontent.com/openfootball/worldcup.json/master/2026/worldcup.json"
req = urllib.request.Request(
    url, 
    headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
)

local_path = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\data\world_cup_2026.json"
with open(local_path, "r", encoding="utf-8") as f:
    local_data = json.load(f)
local_matches = local_data["matches"]

try:
    with urllib.request.urlopen(req) as response:
        of_data = json.loads(response.read().decode('utf-8'))
        of_matches = of_data.get("matches", [])
        
        print(f"Local matches: {len(local_matches)}")
        print(f"Openfootball matches: {len(of_matches)}")
        
        # Let's check alignment for the first 10 matches
        aligned = 0
        mismatched = []
        for idx in range(min(len(local_matches), len(of_matches))):
            lm = local_matches[idx]
            om = of_matches[idx]
            
            # Check if team1 and team2 are the same (home and away)
            l_home = lm["homeTeam"]
            l_away = lm["awayTeam"]
            o_t1 = om["team1"]
            o_t2 = om["team2"]
            
            # Group stage matches have fixed team names
            if lm["stage"] == "group-stage":
                if l_home == o_t1 and l_away == o_t2:
                    aligned += 1
                elif l_home == o_t2 and l_away == o_t1:
                    print(f"Row {idx+1} (Match {lm['matchNumber']}) reversed order: Local={l_home} vs {l_away}, Openfootball={o_t1} vs {o_t2}")
                    aligned += 1
                else:
                    mismatched.append((lm['matchNumber'], l_home, l_away, o_t1, o_t2))
            else:
                # Knockout stage
                # Local matches will have placeholders like "Group A runners-up"
                # while openfootball might have the actual teams or placeholders
                pass
                
        print(f"Aligned Group Stage Matches (in index order): {aligned} / 72")
        if len(mismatched) > 0:
            print("Mismatched group stage matches:")
            for m_num, lh, la, ot1, ot2 in mismatched[:5]:
                print(f"  Match {m_num}: Local='{lh}' vs '{la}', Openfootball='{ot1}' vs '{ot2}'")
                
except Exception as e:
    print("Error:", e)
