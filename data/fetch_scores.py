import urllib.request
import json

url = "https://thestatsapi.com/world-cup/data/fixtures.json"
req = urllib.request.Request(
    url, 
    headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
)

try:
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read().decode('utf-8'))
        fixtures = data.get("fixtures", [])
        
        # Check first 20 matches to see if scores are present
        scored_matches = []
        for fix in fixtures[:40]:
            home_score = fix.get("homeScore")
            away_score = fix.get("awayScore")
            # Or check if there are other keys like score, goals, homeScore, awayScore
            if home_score is not None or away_score is not None:
                scored_matches.append(fix)
                
        print(f"Total fixtures checked: {len(fixtures)}")
        print(f"Sample matches with scores: {len(scored_matches)}")
        if len(scored_matches) > 0:
            print(json.dumps(scored_matches[0], indent=2))
        else:
            print("No scores found in the first 40 fixtures. Let's inspect the keys of a few fixtures:")
            if len(fixtures) > 0:
                print(json.dumps(fixtures[0], indent=2))
except Exception as e:
    print("Error fetching fixtures:", e)
