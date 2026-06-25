import urllib.request
import json

url = "https://raw.githubusercontent.com/openfootball/worldcup.json/master/2026/worldcup.json"
req = urllib.request.Request(
    url, 
    headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
)

try:
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read().decode('utf-8'))
        print("Name:", data.get("name"))
        rounds = data.get("rounds", [])
        print(f"Total rounds/stages: {len(rounds)}")
        
        # Let's inspect the first round
        if len(rounds) > 0:
            rnd = rounds[0]
            print("\nRound Name:", rnd.get("name"))
            matches = rnd.get("matches", [])
            print(f"Total matches in this round: {len(matches)}")
            if len(matches) > 0:
                print("First match sample:")
                print(json.dumps(matches[0], indent=2))
except Exception as e:
    print("Error fetching openfootball data:", e)
