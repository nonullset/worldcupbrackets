import urllib.request
import json

local_path = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\data\world_cup_2026.json"
with open(local_path, "r", encoding="utf-8") as f:
    local_data = json.load(f)

local_teams = set()
for grp, teams in local_data["groups"].items():
    for team in teams:
        local_teams.add(team)

url = "https://raw.githubusercontent.com/openfootball/worldcup.json/master/2026/worldcup.json"
req = urllib.request.Request(
    url, 
    headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
)

try:
    with urllib.request.urlopen(req) as response:
        of_data = json.loads(response.read().decode('utf-8'))
        of_matches = of_data.get("matches", [])
        
        of_teams = set()
        for om in of_matches:
            if "team1" in om:
                of_teams.add(om["team1"])
            if "team2" in om:
                of_teams.add(om["team2"])
                
        print(f"Local teams count: {len(local_teams)}")
        print(f"Openfootball teams count: {len(of_teams)}")
        
        # Check mismatches
        missing_in_of = local_teams - of_teams
        missing_in_local = of_teams - local_teams
        
        print("\nMissing in openfootball:", sorted(list(missing_in_of)))
        print("Missing in local (but in openfootball):", sorted(list(missing_in_local)))
        
except Exception as e:
    print("Error:", e)
