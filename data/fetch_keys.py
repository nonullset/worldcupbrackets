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
        print("Keys in JSON:", list(data.keys()))
        for k in list(data.keys())[:5]:
            v = data[k]
            print(f"  Key: {k}, Type: {type(v)}")
            if isinstance(v, (list, dict)):
                print(f"    Size/Length: {len(v)}")
                if len(v) > 0 and isinstance(v, list):
                    print(f"    First item sample: {v[0]}")
except Exception as e:
    print("Error fetching openfootball data:", e)
