import json
import os
import urllib.request
import openpyxl

excel_path = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\world_cup_2026_simulator.xlsx"
dataset_path = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\data\world_cup_2026.json"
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

def update_scores():
    print(f"Reading spreadsheet from {excel_path}...")
    if not os.path.exists(excel_path):
        print(f"Error: Excel file not found at {excel_path}. Please build it first.")
        return

    # Load local dataset to match group stage pairs
    with open(dataset_path, "r", encoding="utf-8") as f:
        local_data = json.load(f)
    local_matches = local_data["matches"]

    # Map group stage matchups: (Home, Away) -> Row Number in Excel
    # In Excel, Match 1 starts at Row 2, Match 72 is at Row 73
    group_lookup = {}
    for idx, lm in enumerate(local_matches[:72]):
        h = lm["homeTeam"]
        a = lm["awayTeam"]
        row = idx + 2
        group_lookup[(h, a)] = row
        group_lookup[(a, h)] = row # handle reversed order if any

    # Fetch live scores from openfootball
    print(f"Fetching latest scores from openfootball...")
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
    print(f"Loaded {len(of_matches)} matches from the API.")

    wb = openpyxl.load_workbook(excel_path)
    ws_matches = wb["Group Stage Matches"]
    ws_knockout = wb["Knockout Brackets"]

    group_updates = 0
    ko_updates = 0

    # 1. Update Group Stage Matches (first 72 matches in openfootball array)
    for idx, om in enumerate(of_matches[:72]):
        t1 = normalize_team(om.get("team1"))
        t2 = normalize_team(om.get("team2"))
        
        score_data = om.get("score")
        if score_data and "ft" in score_data:
            ft_score = score_data["ft"]
            h_score, a_score = ft_score[0], ft_score[1]
            
            # Find the row in Excel
            if (t1, t2) in group_lookup:
                row = group_lookup[(t1, t2)]
                
                # Check Excel home/away order to write scores correctly
                excel_home = ws_matches.cell(row=row, column=6).value
                if excel_home == t1:
                    ws_matches.cell(row=row, column=7, value=h_score)
                    ws_matches.cell(row=row, column=8, value=a_score)
                else:
                    ws_matches.cell(row=row, column=7, value=a_score)
                    ws_matches.cell(row=row, column=8, value=h_score)
                group_updates += 1

    # 2. Update Knockout Matches (indices 72 to 103 in openfootball array)
    # R32 is rows 5-20, R16 is 22-29, QF is 31-34, SF is 36-37, Bronze is 39, Gold Final is 41
    # We map indices 72-103 to these exact rows
    def index_to_ko_row(of_idx):
        if 72 <= of_idx <= 87:   # R32 (Matches 73 to 88)
            return 5 + (of_idx - 72)
        elif 88 <= of_idx <= 95: # R16 (Matches 89 to 96)
            return 22 + (of_idx - 88)
        elif 96 <= of_idx <= 99: # QF (Matches 97 to 100)
            return 31 + (of_idx - 96)
        elif 100 <= of_idx <= 101: # SF (Matches 101 to 102)
            return 36 + (of_idx - 100)
        elif of_idx == 102:      # Bronze (Match 103)
            return 39
        elif of_idx == 103:      # Final (Match 104)
            return 41
        return None

    for idx in range(72, len(of_matches)):
        om = of_matches[idx]
        row = index_to_ko_row(idx)
        if row is None:
            continue
            
        score_data = om.get("score")
        if score_data and "ft" in score_data:
            ft_score = score_data["ft"]
            h_score, a_score = ft_score[0], ft_score[1]
            
            # Write scores to columns E and F
            ws_knockout.cell(row=row, column=5, value=h_score)
            ws_knockout.cell(row=row, column=6, value=a_score)
            
            # If draw, check for shootout (pso) score to populate Pen Winner
            if h_score == a_score and "pso" in score_data:
                pso_score = score_data["pso"]
                t1 = normalize_team(om.get("team1"))
                t2 = normalize_team(om.get("team2"))
                
                # Check Excel team order to assign winner
                excel_t1 = ws_knockout.cell(row=row, column=4).value
                p_win = t1 if pso_score[0] > pso_score[1] else t2
                ws_knockout.cell(row=row, column=8, value=p_win)
            else:
                # Clear penalty winner cell if not a draw
                ws_knockout.cell(row=row, column=8, value="")
                
            ko_updates += 1

    wb.save(excel_path)
    print(f"Spreadsheet updated successfully!")
    print(f"  -> Group Stage matches updated with scores: {group_updates}")
    print(f"  -> Knockout matches updated with scores: {ko_updates}")

if __name__ == "__main__":
    update_scores()
