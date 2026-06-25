import json
import os
import urllib.request

json_path = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\data\world_cup_2026.json"
js_path = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\web\data.js"
url = "https://raw.githubusercontent.com/openfootball/worldcup.json/master/2026/worldcup.json"

# Normalization dictionary for team names
of_to_local_teams = {
    'Bosnia & Herzegovina': 'Bosnia and Herzegovina',
    'Cape Verde': 'Cabo Verde',
    'Curaçao': 'Curacao',
    'Curaao': 'Curacao',
    'Czech Republic': 'Czechia',
    'DR Congo': 'Congo DR',
    'Iran': 'IR Iran',
    'Ivory Coast': "Cote d'Ivoire",
    'South Korea': 'Korea Republic',
    'Turkey': 'Turkiye',
    'USA': 'United States'
}

def normalize_team(team_name):
    return of_to_local_teams.get(team_name, team_name)

def sync_scores():
    print(f"Reading dataset from {json_path}...")
    if not os.path.exists(json_path):
        print(f"Error: dataset file not found at {json_path}")
        return

    with open(json_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    # Fetch live scores from openfootball
    print(f"Fetching latest scores from openfootball API...")
    req = urllib.request.Request(
        url, 
        headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
    )
    
    try:
        with urllib.request.urlopen(req) as response:
            of_data = json.loads(response.read().decode('utf-8'))
    except Exception as e:
        print(f"Error fetching live scores: {e}")
        return

    of_matches = of_data.get("matches", [])
    print(f"Loaded {len(of_matches)} matches from openfootball.")

    # 1. Update Group Stage Matches
    group_lookup = {}
    group_matches = [m for m in data["matches"] if m.get("stage") == "group-stage"]
    for m in group_matches:
        group_lookup[(m["homeTeam"], m["awayTeam"])] = m
        group_lookup[(m["awayTeam"], m["homeTeam"])] = m

    group_updates = 0
    for om in of_matches[:72]:
        t1 = normalize_team(om.get("team1"))
        t2 = normalize_team(om.get("team2"))
        score_data = om.get("score")
        if score_data and "ft" in score_data:
            ft = score_data["ft"]
            if (t1, t2) in group_lookup:
                m = group_lookup[(t1, t2)]
                if m["homeTeam"] == t1:
                    m["homeScore"] = ft[0]
                    m["awayScore"] = ft[1]
                else:
                    m["homeScore"] = ft[1]
                    m["awayScore"] = ft[0]
                group_updates += 1

    print(f"Updated {group_updates} group stage matches in dataset.")

    # Write changes to dataset file
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)
    print(f"Saved updated dataset to {json_path}")

    # 2. Export updated data to web/data.js
    print(f"Exporting updated dataset to {js_path}...")
    os.makedirs(os.path.dirname(js_path), exist_ok=True)
    with open(js_path, "w", encoding="utf-8") as f:
        f.write("// Preloaded 2026 FIFA World Cup Dataset\n")
        f.write("const WORLD_CUP_DATA = ")
        json.dump(data, f, indent=2)
        f.write(";\n")
    print("Export complete!")

if __name__ == "__main__":
    sync_scores()
