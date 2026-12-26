"""Central progress tracker for the approved Form 5 plan.
  python3 plan/t5_track.py init                      create plan/t5_progress.json from the calendar (never overwrites finished steps)
  python3 plan/t5_track.py next [n]                  next unfinished posts with their missing steps
  python3 plan/t5_track.py set <id|prefix*> <step[,step]> done|todo [note]
  python3 plan/t5_track.py report                    rewrite docs/T5_Progress.md
IDs: t5_BB_00 intro, t5_BB_NN subtopic NN, t5_BB_uk revision, q5_BB_NN quiz, k5_1_NN / k5_2_NN weekend practice, r5_N holiday quiz, S049.. Shorts, T5BN / K2KBAT full videos."""
import json, os, sys, fnmatch, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from t5_plan import build, ROOT
F = ROOT + "/plan/t5_progress.json"
STEPS = ["script", "voice", "video", "thumbnail", "caption", "product_cta", "follow_cta", "checked", "scheduled"]
def ids(R):
    n = 48; out = []
    for r in R:
        if r["status"] != "Proposed": continue
        c = r["chapter"].replace("T5 Bab ", ""); f = r["format"]; s = r["subtopic"].split(".")[-1]
        if f == "Trailer": i = "t5_trailer"
        elif f == "Introduction": i = f"t5_{int(c):02d}_00"
        elif f == "Teaching": i = f"t5_{int(c):02d}_{int(s):02d}"
        elif f == "Chapter revision": i = f"t5_{int(c):02d}_uk"
        elif f == "Quiz": i = f"q5_{int(c):02d}_{int(s):02d}"
        elif f == "Holiday quiz": i = f"r5_{c}"
        elif f in ("Kertas 1", "Kertas 2"): i = f"k5_{f[-1]}_{int(r['title'].split('#')[1].split(':')[0]):02d}"
        elif f == "Long-form": i = "K2KBAT" if r["chapter"] == "Kertas 2" else f"T5B{c}"
        else: n += 1; i = f"S{n:03d}"
        out.append((i, r))
    assert len({i for i, _ in out}) == len(out); return out
def load(): return json.load(open(F)) if os.path.exists(F) else {}
def save(P): json.dump(P, open(F, "w"), ensure_ascii=False, indent=1)
def init():
    P = load(); N = {}
    for i, r in ids(build()[0]):
        o = P.get(i, {}); N[i] = dict(date=str(r["date"]), time=r["time"], platform=r["platform"], format=r["format"], chapter=r["chapter"], subtopic=r["subtopic"], topic=r["topic"],
            title=o.get("title") or r["title"], steps={s: o.get("steps", {}).get(s, "") for s in STEPS}, note=o.get("note", ""), zernio=o.get("zernio", ""))
    save(N); report(N); print(len(N), "posts")
def report(P):
    L = ["# Form 5 production progress", "", "Written by `plan/t5_track.py`. Do not edit by hand.", ""]
    tot = len(P); L.append(f"**{sum(p['steps']['scheduled']=='done' for p in P.values())} of {tot} posts scheduled.** " + " · ".join(f"{s.replace('_',' ')} {sum(p['steps'][s]=='done' for p in P.values())}/{tot}" for s in STEPS)); L.append("")
    G = collections.OrderedDict()
    for i, p in P.items():
        k = p["chapter"] if p["format"] not in ("Kertas 1", "Kertas 2", "Shorts", "Holiday quiz", "Trailer") else {"Shorts": "YouTube Shorts", "Trailer": "Extras", "Holiday quiz": "Extras"}.get(p["format"], "Weekend practice")
        G.setdefault(k, []).append((i, p))
    for k, v in G.items():
        d = sum(all(x == "done" for x in p["steps"].values()) for _, p in v); L += [f"## {k} – {d}/{len(v)} finished{' ✔' if d==len(v) else ''}", "", "| ID | Date | Title | " + " | ".join(s.replace("_", " ") for s in STEPS) + " |", "|---|---|---|" + "---|" * len(STEPS)]
        L += [f"| {i} | {p['date']} | {p['title'].replace('|','–')} | " + " | ".join("✔" if p["steps"][s] == "done" else "" for s in STEPS) + " |" for i, p in v] + [""]
    open(ROOT + "/docs/T5_Progress.md", "w").write("\n".join(L))
if __name__ == "__main__":
    a = sys.argv[1:] or ["next"]
    if a[0] == "init": init()
    elif a[0] == "report": report(load())
    elif a[0] == "set":
        P = load(); m = [i for i in P if fnmatch.fnmatch(i, a[1])]; assert m, "no such id"
        for i in m:
            for s in (STEPS if a[2] == "all" else a[2].split(",")): assert s in STEPS, s; P[i]["steps"][s] = "done" if a[3] == "done" else ""
            if len(a) > 4: P[i]["zernio" if a[2] == "scheduled" else "note"] = a[4]
        save(P); report(P); print(len(m), "updated")
    else:
        P = load(); k = 0
        for i, p in sorted(P.items(), key=lambda x: (x[1]["date"], x[1]["time"])):
            miss = [s for s in STEPS if p["steps"][s] != "done"]
            if miss: print(i, p["date"], p["format"], "|", p["title"], "| missing:", ",".join(miss)); k += 1
            if k >= int(a[1] if len(a) > 1 else 8): break
        print("remaining:", sum(any(v != "done" for v in p["steps"].values()) for p in P.values()))
