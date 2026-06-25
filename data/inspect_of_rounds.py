import urllib.request
import json

url = "https://raw.githubusercontent.com/openfootball/worldcup.json/master/2026/worldcup.json"
req = urllib.request.Request(
    url, 
    headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
)

try:
    with urllib.request.urlopen(req) as response:
        of_data = json.loads(response.read().decode('utf-8'))
        of_matches = of_data.get("matches", [])
        
        rounds_info = {}
        for idx, om in enumerate(of_matches):
            rnd = om.get("round", "Unknown")
            if rnd not in rounds_info:
                rounds_info[rnd] = []
            rounds_info[rnd].append(idx)
            
        print("Rounds in openfootball:")
        for rnd, indices in rounds_info.items():
            print(f"  Round: '{rnd}', Matches count: {len(indices)}, Index range: {indices[0]} to {indices[-1]}")
            # Print a sample match from this round
            sample = of_matches[indices[0]]
            print(f"    Sample: {sample.get('team1')} vs {sample.get('team2')}")
            
except Exception as e:
    print("Error:", e)
