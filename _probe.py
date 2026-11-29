import urllib.request, json
queries = ["wedding reception hall","catering buffet wedding","wedding dj","wedding photographer","wedding floral arch","bridal makeup","wedding videographer","wedding car","wedding cake","wedding dress","bridal hairstyle","wedding invitation"]
for q in queries:
    u = "https://api.openverse.org/v1/images/?q=" + urllib.parse.quote(q) + "&license=cc0,pdm&page_size=4&category=photograph"
    r = urllib.request.Request(u, headers={"User-Agent":"3aresli-demo/1.0"})
    try:
        d = json.load(urllib.request.urlopen(r, timeout=30))
        print("\n###", q, "|", d.get("result_count"))
        for x in d.get("results", []):
            print("  -", x["title"][:60], "|", x.get("width"), "x", x.get("height"), "|", x["license"])
    except Exception as e:
        print(q, "ERR", e)
