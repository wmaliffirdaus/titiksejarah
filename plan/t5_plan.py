"""Builds the dated calendar from t5_data.py, checks it, and returns rows. Run: python3 plan/t5_plan.py"""
import json, os, sys, collections
from datetime import date, timedelta as td
sys.path.insert(0, os.path.dirname(__file__))
from t5_data import *
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
START = date(2027,1,14); BREAK = (date(2027,3,8), date(2027,3,12)); RAMADAN = (date(2027,2,8), date(2027,3,9))
YT_FROM = date(2027,2,14)
CRED = {"Introduction":350,"Teaching":650,"Quiz":250,"Chapter revision":550,"Kertas 1":1580,"Kertas 2":1000,"Trailer":120,"Holiday quiz":0,"Long-form":800,"Shorts":60}
def wd(d):  # next weekday outside the break
    while d.weekday() > 4 or BREAK[0] <= d <= BREAK[1]: d += td(1)
    return d
def nextwk(d):  # next Mon-Fri (the break week may carry a quiz)
    d += td(1)
    while d.weekday() > 4: d += td(1)
    return d
def main_time(d): return "21:30" if RAMADAN[0] <= d <= RAMADAN[1] else "20:00"
def build():
    R = []
    def add(d, t, plat, fmt, title, ch, sub, topic, status="Proposed", src="New"):
        R.append(dict(date=d, time=t, platform=plat, format=fmt, title=title, chapter=ch, subtopic=sub, topic=topic, status=status, source=src, credits=CRED.get(fmt,0) if status=="Proposed" else 0))
    for d,t in TT_OLD:
        k = "Kertas 1"; add(date.fromisoformat(d),"20:00","TikTok",k,("Latihan Kertas 1: "+t) if t.startswith("Set") else t,"T4 + T5","-","Kertas 1 practice for the 13 Jan paper","Already scheduled","Finished")
    for s in json.load(open(ROOT+"/youtube/shorts.json")):
        add(date.fromisoformat(s["date"]),"19:00","YouTube","Shorts",s["title"],"T4 / Kertas 1","-","Repurposed Short "+s["id"][:4],"Already scheduled","Finished")
    for d,b,n in YT_OLD: add(date.fromisoformat(d),"10:00","YouTube","Long-form",f"Bab {b} Tingkatan 4 penuh: {n}","T4 Bab "+b,"All",n,"Already scheduled","Finished")
    add(date(2027,1,13),"20:00","TikTok","Trailer","Tingkatan 5 bermula esok: 10 bab, satu siri","T5","-","Series trailer, after the Kertas 1 repeat paper")
    d = wd(START); span = {}; when = {}
    for c,(name,intro,subs) in CH.items():
        s0 = d; lab = f"T5 Bab {c}"
        add(d, main_time(d), "TikTok","Introduction",intro,lab,"-",name); d = wd(d+td(1))
        for no,sn,tt,qt in subs:
            add(d, main_time(d),"TikTok","Teaching",tt,lab,no,sn); when[(c,no)] = d
            q = nextwk(d); add(q,"17:30","TikTok","Quiz",qt,lab,no,sn); d = wd(d+td(1))
        add(d, main_time(d),"TikTok","Chapter revision",f"Ulang Kaji Bab {c} dalam 3 minit + kuiz",lab,"All",name); when[(c,"UK")] = d
        span[c] = (s0,d); d = wd(d+td(1))
    end = span[10][1]
    for i in range(5):
        x = BREAK[0]+td(i); c=i+1
        add(x, main_time(x),"TikTok","Holiday quiz",f"Kuiz Raya: 5 soalan Bab {c}, boleh dapat 5/5?",f"T5 Bab {c}","All",CH[c][0]+" (recut, no new voice)",src="Recut")
    sat = date(2027,1,16); n = 0
    while sat <= end+td(1):
        mon = sat-td(5)
        got = [(c,no) for (c,no),w in when.items() if mon <= w < sat and no!="UK"]
        if not got: cov, sub, lab = "Bab 1–5 (campuran)", "Mixed", "T5 Bab 1–5"
        else:
            by = collections.OrderedDict()
            for c,no in got: by.setdefault(c,[]).append(no)
            sub = ", ".join(v[0] if len(v)==1 else f"{v[0]}–{v[-1]}" for v in by.values()); lab = "T5 Bab "+" + ".join(map(str,by)); cov = sub
        h,kt,kp = WK[n]
        add(sat, main_time(sat),"TikTok","Kertas 1",f"Kertas 1 #{n+1}: {h}",lab,sub,"8 objective questions, topical paper")
        su = sat+td(1); add(su, main_time(su),"TikTok","Kertas 2",f"Kertas 2 #{n+1}: cara jawab {kp}",lab,sub,kt+", step-by-step answer")
        sat += td(7); n += 1
    assert n == len(WK), n
    longs = [1,2,3,"K2",4,5,6,7,8,9,10]; s = date(2027,2,20); LD = {}
    for c in longs:
        if c=="K2": add(s,"10:00","YouTube","Long-form","Kertas 2 Sejarah SPM: cara menjawab soalan KBAT","Kertas 2","-","Existing 17-minute special in a wide layout",src="Recut"); R[-1]["credits"]=0
        else: add(s,"10:00","YouTube","Long-form",f"Bab {c} Tingkatan 5 penuh: {CH[c][0]}",f"T5 Bab {c}","All","All subtopics in textbook order, with keywords and quiz",src="Combined"); LD[c]=s
        s += td(7)
    d = YT_FROM
    for c,sub,ty,ti,src in SH:
        add(d,"19:00","YouTube","Shorts",ti,f"T5 Bab {c}" if isinstance(c,int) else c,sub.replace("UK","All"),ty,src=src)
        if isinstance(c,int):
            assert when[(c,sub)] < d, (d,ti); assert LD[c] <= d, ("long video not live yet",d,ti)
        d += td(1)
    R.sort(key=lambda r:(r["date"],r["time"],r["platform"]))
    return R, span, LD, when, end
def optionB():
    d = START; out={}
    def nx(d):
        d+=td(1); return wd(d)
    d = wd(d)
    for c,(_,_,subs) in CH.items():
        n = 2+2*len(subs)
        for i in range(n): last=d; d=nx(d)
        out[c]=last
    return out
def check(R, span, LD, when, end):
    slots = collections.Counter((r["date"],r["time"],r["platform"]) for r in R); assert max(slots.values())==1, [k for k,v in slots.items() if v>1]
    t = collections.Counter(r["title"].lower() for r in R); assert max(t.values())==1, [k for k,v in t.items() if v>1]
    subs = [no for _,_,s in CH.values() for no,*_ in s]; assert len(subs)==52
    tr = [r["subtopic"] for r in R if r["format"]=="Teaching"]; assert tr==subs, "order"
    qz = {r["subtopic"]:r["date"] for r in R if r["format"]=="Quiz"}; assert set(qz)==set(subs)
    for r in R:
        if r["format"]=="Teaching": assert qz[r["subtopic"]]>r["date"]; assert r["date"].weekday()<5
        if r["format"]=="Kertas 1" and r["status"]=="Proposed": assert r["date"].weekday()==5
        if r["format"]=="Kertas 2": assert r["date"].weekday()==6
    for c,x in LD.items(): assert x>span[c][1], c
    for c in range(1,10): assert span[c][1]<span[c+1][0]
    days = {p:{r["date"] for r in R if r["platform"]==p} for p in ("TikTok","YouTube")}
    d=date(2026,12,26)
    while d<=date(2027,5,2):
        assert d in days["TikTok"], ("no TikTok",d)
        if d>=date(2026,12,28): assert d in days["YouTube"], ("no YT",d)
        d+=td(1)
    sh=[r for r in R if r["format"]=="Shorts"]; assert len({r["date"] for r in sh})==len(sh)==126
    old=[r for r in R if r["status"]=="Already scheduled"]; assert len(old)==73, len(old)
    return True
if __name__=="__main__":
    R,span,LD,when,end = build(); print("checks", check(R,span,LD,when,end), len(R))
    new=[r for r in R if r["status"]=="Proposed"]
    print(len(new), collections.Counter((r["platform"],r["format"]) for r in new))
    for c in span: print(c,CH[c][0],span[c][0],span[c][1],"YT",LD[c])
    print("option B", {c:str(d) for c,d in optionB().items()})
    print("credits", sum(r["credits"] for r in new)); m=collections.Counter()
    for r in new: m[(r["date"]-td(14)).strftime("%Y-%m")]+=r["credits"]
    print("by voice month, 14 days ahead", dict(m))
    w=collections.Counter()
    for r in new: w[r["date"]-td(r["date"].weekday())]+=r["credits"]
    print({str(k):v for k,v in sorted(w.items())})
