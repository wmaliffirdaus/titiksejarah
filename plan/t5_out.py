"""Writes docs/Titik_Sejarah_Pelan_Tingkatan5_2027.xlsx and plan/t5_plan.html. PDF: node plan/t5_pdf.mjs plan/t5_plan.html <out.pdf>"""
import os, sys, collections, html
from datetime import date, timedelta as td
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from t5_plan import *
R,span,LD,when,end = build(); check(R,span,LD,when,end); B = optionB()
OUT = ROOT+"/docs/Titik_Sejarah_Pelan_Tingkatan5_2027"
D = lambda d: f"{d:%a} {d.day} {d:%b}"
DY = lambda d: f"{d.day} {d:%b %Y}"
T12 = {"10:00":"10:00 AM","17:30":"5:30 PM","19:00":"7:00 PM","20:00":"8:00 PM","21:30":"9:30 PM"}
new = [r for r in R if r["status"]=="Proposed"]
monday = lambda d: d-td(d.weekday())
weeks = collections.OrderedDict()
for r in new: weeks.setdefault(monday(r["date"]),[]).append(r)
def wcount(rows,*f): return sum(r["format"] in f for r in rows)
tot = sum(r["credits"] for r in new); tot15 = round(tot*1.15,-3)
MO = collections.OrderedDict()
for r in new:
    m=max((r["date"]-td(14)).strftime("%Y-%m"),"2027-01"); MO[m]=MO.get(m,0)+r["credits"]
RAMP=[date(2027,1,11),date(2027,1,15),date(2027,1,20),date(2027,1,25),date(2027,1,29)]
READY={m:(RAMP[i] if i<5 else m-td(14)) for i,m in enumerate(weeks)}
# ---------- XLSX ----------
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter as L
NAVY,GOLD,RED,CREAM="172C63","F5C928","C93436","F3EBDD"
wb=Workbook(); thin=Side(style="thin",color="172C63")
def sheet(ws,head,rows,w,boldcol=None):
    ws.append(head)
    for c in ws[1]: c.font=Font(bold=True,color="FFFFFF",name="Arial"); c.fill=PatternFill("solid",fgColor=NAVY); c.alignment=Alignment(vertical="center",wrap_text=True)
    for r in rows: ws.append(r)
    for row in ws.iter_rows(min_row=2):
        for c in row: c.font=Font(name="Arial",size=10); c.alignment=Alignment(vertical="top",wrap_text=True); c.border=Border(bottom=Side(style="hair",color=NAVY))
    for i,x in enumerate(w,1): ws.column_dimensions[L(i)].width=x
    ws.freeze_panes="A2"; ws.auto_filter.ref=ws.dimensions; ws.row_dimensions[1].height=30
ws=wb.active; ws.title="Calendar"
W0=min(weeks)
rows=[[r["date"],f"{r['date']:%a}",T12[r["time"]],r["platform"],r["format"],r["title"],r["chapter"],r["subtopic"],r["topic"],r["source"],r["status"],r["credits"] or None] for r in R]
sheet(ws,["Date","Day","Time (MYT)","Platform","Format","Title (working)","Chapter","Subtopic","Topic","Material","Status","Est. credits"],rows,[12,6,11,10,17,58,15,13,46,11,18,10])
for row in ws.iter_rows(min_row=2):
    row[0].number_format="d mmm yyyy"
    f=row[4].value
    if row[10].value=="Already scheduled":
        for c in row: c.fill=PatternFill("solid",fgColor=CREAM)
    elif f in("Introduction","Chapter revision","Long-form"): row[4].fill=PatternFill("solid",fgColor=GOLD); row[4].font=Font(bold=True,name="Arial",size=10,color=NAVY)
    elif f in("Kertas 1","Kertas 2"): row[4].fill=PatternFill("solid",fgColor=RED); row[4].font=Font(bold=True,name="Arial",size=10,color="FFFFFF")
n=len(rows)+1
ws2=wb.create_sheet("Weekly targets")
h=["Week starting","Teaching + intro + revision","Quizzes","Kertas 1 + 2","Long videos","Shorts","Total posts","Est. credits","Finish making by"]
sheet(ws2,h,[[m]+[None]*7+[READY[m]] for m in weeks],[14,16,10,12,11,9,11,12,16])
for i,m in enumerate(weeks,2):
    def cf(*fs): return "+".join(f'COUNTIFS(Calendar!$A$2:$A${n},">="&$A{i},Calendar!$A$2:$A${n},"<"&$A{i}+7,Calendar!$K$2:$K${n},"Proposed",Calendar!$E$2:$E${n},"{f}")' for f in fs)
    ws2[f"B{i}"]="="+cf("Teaching","Introduction","Chapter revision","Trailer"); ws2[f"C{i}"]="="+cf("Quiz","Holiday quiz")
    ws2[f"D{i}"]="="+cf("Kertas 1","Kertas 2"); ws2[f"E{i}"]="="+cf("Long-form"); ws2[f"F{i}"]="="+cf("Shorts"); ws2[f"G{i}"]=f"=SUM(B{i}:F{i})"
    ws2[f"H{i}"]=f'=SUMIFS(Calendar!$L$2:$L${n},Calendar!$A$2:$A${n},">="&$A{i},Calendar!$A$2:$A${n},"<"&$A{i}+7)'
    for c in "AI": ws2[f"{c}{i}"].number_format="d mmm yyyy"
    ws2[f"H{i}"].number_format="#,##0"
k=len(weeks)+2; ws2[f"A{k}"]="Total"
for c in "BCDEFGH": ws2[f"{c}{k}"]=f"=SUM({c}2:{c}{k-1})"; ws2[f"{c}{k}"].number_format="#,##0"
for c in "ABCDEFGH": ws2[f"{c}{k}"].font=Font(bold=True,name="Arial",size=10); ws2[f"{c}{k}"].border=Border(top=thin)
ws3=wb.create_sheet("Chapter dates")
sheet(ws3,["Chapter","Name","Subtopics","TikTok starts","TikTok finishes","Full YouTube video","If only 1 post a day: finishes"],[[c,CH[c][0],len(CH[c][2]),span[c][0],span[c][1],LD[c],B[c]] for c in CH],[9,46,10,14,15,18,20])
for row in ws3.iter_rows(min_row=2):
    for c in row[3:]: c.number_format="d mmm yyyy"
for s in wb: s.sheet_view.zoomScale=100; s.page_setup.orientation="landscape"; s.page_setup.fitToWidth=1; s.page_setup.fitToHeight=0; s.sheet_properties.pageSetUpPr.fitToPage=True
wb.save(OUT+".xlsx")
# ---------- HTML ----------
E=html.escape
def tbl(head,rows,cls=""): return f'<table class="{cls}"><thead><tr>'+"".join(f"<th>{h}</th>" for h in head)+"</tr></thead><tbody>"+"".join("<tr>"+"".join(f"<td>{c}</td>" for c in r)+"</tr>" for r in rows)+"</tbody></table>"
P=[]
def page(title,body,cls=""): P.append(f'<section class="{cls}"><h2>{title}</h2>{body}</section>')
nT=wcount(new,"Teaching"); cnt=collections.Counter(r["platform"] for r in new)
P.append(f'''<section class="cover"><img src="../assets/brand/titik-sejarah-dp-square.jpg"><h1>Tingkatan 5:<br>10 chapters by 30 April</h1><p class="lead">Content strategy and posting calendar for TikTok and YouTube, 14 January to 2 May 2027</p>
<div class="kp"><div><b>30 Apr 2027</b>last chapter ends on TikTok</div><div><b>1 May 2027</b>last full chapter video on YouTube</div><div><b>{cnt["TikTok"]}</b>new TikTok posts</div><div><b>{cnt["YouTube"]}</b>new YouTube posts</div></div>
<p class="note">Proposal for your approval. Nothing in it has been made, uploaded or scheduled. The 73 posts already in Zernio stay as they are.</p></section>''')
page("The plan on one page",f'''<ul>
<li><b>TikTok, Monday to Friday:</b> one chapter at a time. Introduction, every subtopic in textbook order, then a chapter revision. A short quiz follows on the next weekday.</li>
<li><b>TikTok, every weekend:</b> Kertas 1 on Saturday and Kertas 2 on Sunday, using only subtopics already taught.</li>
<li><b>YouTube, Saturday 10:00 AM:</b> one full chapter in one video.</li>
<li><b>YouTube, every day 7:00 PM:</b> one Short that leads to that week's full video.</li></ul>
<h3>Three things I added, and why</h3><ul>
<li><b>A chapter revision episode.</b> You did not list it, but it has been your strongest format for gaining followers.</li>
<li><b>A light week, 8 to 12 March.</b> School break and Hari Raya. Five recut quizzes keep the channel active while production catches up.</li>
<li><b>A series trailer on 13 January,</b> the evening after the Kertas 1 repeat paper.</li></ul>
<h3>One change to your current rule</h3><p>Today every subtopic episode ends with a 2-question mini quiz. In this plan the quiz becomes its own post with 3 new questions, and the teaching episode ends on one unanswered question that leads to it. Episodes get shorter, and viewers have a reason to return.</p>''')
page("What your numbers say",tbl(["TikTok format","Videos","Median views","New followers per 1,000 views"],[
["Whole-chapter revision, before 30 Nov","6","46,957","<b>10.7</b>"],["Tips and other, before 30 Nov","20","28,018","2.9"],["Subtopics and intros, before 30 Nov","19","3,994","3.4"],
["Kertas 1 practice, after 30 Nov","15","3,330","<b>4.4</b>"],["Tips and other, after 30 Nov","17","1,385","1.6"],["Whole-chapter revision, after 30 Nov","4","935","3.3"],["Subtopics and intros, after 30 Nov","17","495","1.5"]],"num")+'''
<p class="small">Zernio data read on 26 December 2026. Groups are small, so treat them as a guide.</p><ul>
<li><b>Views fell after about 30 November,</b> as the main SPM season was ending. The likely reason is the exam season, not one format failing.</li>
<li><b>The new audience is the 2027 Form 5 class.</b> They start school in January, so the series starts with them.</li>
<li><b>Average watch time was 5 to 18 seconds.</b> The first seconds and the length matter more than anything else we can change.</li>
<li><b>Plain subtopic episodes are the weakest format.</b> That is the main risk in this plan, so we review it after two chapters (page "Checkpoints").</li>
<li><b>YouTube is at the very start:</b> 5 subscribers and 3 videos. Expect slow growth first.</li></ul>''')
page("TikTok formats",tbl(["Format","When","Length","What it does"],[
["Introduction","First day of a chapter","45–75 s","One big question and a map of the chapter. Not a list of subtopics."],
["Teaching","Mon–Fri, main slot","1:45–2:45","One subtopic. Hook, 3 to 5 textbook points, keywords, one open question."],
["Quiz","Next weekday, 5:30 PM","40–60 s","3 new questions: one easy, one common mix-up, one SPM-style. Reveals the open question."],
["Chapter revision","Last day of a chapter","2:30–3:00","Whole chapter plus 3 questions. Made to be saved and shared."],
["Kertas 1","Saturday, main slot","7–9 min","8 objective questions. Score out of 8, reasons why wrong answers are wrong."],
["Kertas 2","Sunday, main slot","3–5 min","One question answered step by step: point, explanation, example. 10 marks one week, 20 marks the next."]])+
'''<h3>Practice papers are ready</h3><p>Your Drive has a topical set for every Form 5 chapter: 40 objective, 10 structured and 6 essay questions, with answer schemes. The weekends use at most 128 of the 400 objective questions, so your paid bundle keeps its value.</p>
<h3>Selling</h3><p>The bundle appears only in weekend practice, after the first four questions and at the end. Teaching, quiz and revision posts do not sell.</p><p><b>Price to confirm:</b> your RM17.45 offer was set to run until SPM 2026 ends, and the History repeat paper is on 13 January. No price will be recorded until you confirm the new one.</p>''')
page("YouTube formats",'''<h3>Full chapter video, Saturday 10:00 AM</h3><ul><li>Every subtopic of the chapter in textbook order, about 12 to 20 minutes, 16:9 at 1440p.</li><li>Opens with one question that is answered at the end.</li><li>Keywords on screen, chapter markers, a running quiz score, and the next chapter named at the end.</li><li>Not a plain join of the TikToks: scenes are laid out again for the wide screen.</li></ul><h3>Shorts, every day 7:00 PM</h3>'''+
tbl(["Day","Theme","Opens with"],[["Saturday","Surprising fact","A fact that sounds wrong, then the proof"],["Sunday","60-second revision","The whole chapter, one line per subtopic"],["Monday","Quick quiz","A question on frame 1, 3 seconds to answer"],["Tuesday","Common mistake","Two terms that are easily mixed up"],["Wednesday","Surprising fact or why","A person, place or number from the chapter"],["Thursday","SPM-style question","One objective question and its trap"],["Friday","KBAT in 1 minute","One opinion question, one full answer"]])+
'''<p>The full video goes live on Saturday morning. The seven Shorts that follow are about the same chapter, so each one can link to a video that already exists.</p>
<p><b>Two exceptions:</b> 14 to 19 February uses Form 4 questions as a bridge, and 13 to 19 March is a Kertas 2 skills week.</p>''')
page("Repurposing without repeating",tbl(["From TikTok","To YouTube","What must change"],[
["Teaching episodes","Full chapter video","Wide layout, linking lines, one central question"],["Teaching episode","Fact, why or mistake Short","New first line, one idea only, under 60 seconds"],["Quiz","Quiz Short","One question instead of three"],["Chapter revision","60-second revision Short","Cut to one line per subtopic"],["Kertas 1 and 2","SPM-style and KBAT Shorts","One question, answer shown at once"]])+
'''<ul><li>A scene is used in one Short only. The existing record (youtube/shorts.json) keeps track.</li><li>No Short goes out before its TikTok source.</li><li>Prices and "follow on TikTok" lines are removed for YouTube.</li></ul>
<h3>Hooks: five types, mixed through the week</h3><ul><li><b>Question with a trap:</b> "Daulah atau daulat?"</li><li><b>Number that needs explaining:</b> "49.3% menjadi 7.2%"</li><li><b>Unexpected link:</b> "Apa kaitan Olimpik 1972 dengan kedaulatan?"</li><li><b>Changed plan:</b> "Asalnya 31 Ogos 1963. Kenapa berubah?"</li><li><b>Challenge:</b> "5 prinsip anda hafal. 5 matlamat pula?"</li></ul>
<p>The hook is on frame 1 and spoken at once. No greeting and no channel name first.</p>''')
hrs=[["10:00 AM","","","","","","<b>YouTube</b> Full chapter",""],["5:30 PM","<i>Quiz</i>","<i>Quiz</i>","<i>Quiz</i>","<i>Quiz</i>","<i>Quiz</i>","",""],["7:00 PM"]+["Short"]*7,["8:00 PM","<b>Chapter</b>","<b>Chapter</b>","<b>Chapter</b>","<b>Chapter</b>","<b>Chapter</b>","<b>Kertas 1</b>","<b>Kertas 2</b>"]]
page("The weekly rhythm",tbl(["","Mon","Tue","Wed","Thu","Fri","Sat","Sun"],hrs,"grid")+'''<p class="small">Malaysia time. Quiz posts appear only on the weekday after a subtopic, so some days have none.</p>
<h3>Ramadan (expected 8 February to 9 March)</h3><p>The TikTok main slot moves to <b>9:30 PM</b>, after breaking fast and prayers. All other times stay. This is a sensible guess, not a finding from your data. The start date depends on the official announcement.</p>
<h3>About the times</h3><p>Your data shows no clear best hour yet, because most time slots have only a few posts. 8:00 PM stays because it is familiar. 5:30 PM is a test for the after-school crowd.</p>
<h3>Working week</h3>'''+tbl(["Day","Work, 2 weeks ahead from February"],[["Mon","Scripts for the week, checked against the textbook page by page"],["Tue","Your review of the scripts, then voice recording"],["Wed–Thu","Build episodes, quizzes, covers and captions"],["Fri","Weekend practice, Shorts and full-video scenes"],["Sat","Quality check. You watch the week's videos"],["Sun","Spare day for fixes"]])+'<p><b>Your part:</b> one script review and one viewing a week, plus approval before each batch is scheduled.</p>')
W=(date(2027,5,3)-START).days
def bar(c):
    a,b=span[c]; x=(a-START).days/W*100; w=((b-a).days+1)/W*100; y=(LD[c]-START).days/W*100
    return f'<div class="g"><span>{c}</span><div><i style="left:{x:.1f}%;width:{w:.1f}%"></i><em style="left:{y:.1f}%"></em></div></div>'
ticks="".join(f'<u style="left:{(d-START).days/W*100:.1f}%">{d:%b}</u>' for d in (date(2027,2,1),date(2027,3,1),date(2027,4,1),date(2027,5,1)))
page("Chapter completion dates",tbl(["","Chapter","Sub.","TikTok","Full video"],[[c,E(CH[c][0]),len(CH[c][2]),f"{span[c][0].day} {span[c][0]:%b} – <b>{span[c][1].day} {span[c][1]:%b}</b>",f"{LD[c].day} {LD[c]:%b}"] for c in CH],"tight")+
f'<div class="gantt"><div class="ticks">{ticks}</div>'+"".join(bar(c) for c in CH)+'</div><p class="small">Gold bar: chapter on TikTok. Red mark: full video on YouTube. Chapter 6 is split by the light week of 8 to 12 March.</p>'
f'<p>The first YouTube videos come later than TikTok because your Saturdays are already filled with Form 4 until 13 February.</p><h3>If you prefer one TikTok post a day</h3><p>Quizzes then take their own evenings. The last chapter finishes on <b>{DY(B[10])}</b>, about 10 weeks later, and most Saturdays between chapters would need other long videos.</p>')
tr=[]
for m,rs in weeks.items():
    a=wcount(rs,"Teaching","Introduction","Chapter revision","Trailer");q=wcount(rs,"Quiz","Holiday quiz");k=wcount(rs,"Kertas 1","Kertas 2");l=wcount(rs,"Long-form");s=wcount(rs,"Shorts")
    tr.append([f"{m.day} {m:%b}",a,q,k,l or "–",s or "–",f"<b>{a+q+k+l+s}</b>",f"{sum(r['credits'] for r in rs):,}",f"{READY[m].day} {READY[m]:%b}"])
page("Weekly production targets",tbl(["Week of","Main","Quiz","K1 + K2","Long","Shorts","Posts","Credits","Ready by"],tr,"num")+'<p class="small">Main = introduction, teaching and chapter revision. Shorts are cut from finished videos, with one new spoken hook line each. "Ready by" builds up to a 2-week buffer by 1 February. The first weeks are tighter, because recording can only start after your approval and a credit top-up.</p>')
page("Accuracy and look",'''<ul><li><b>Source:</b> every fact is checked against the KSSM textbook page before voice recording. Titles in this calendar are working titles and can change after that check.</li>
<li><b>Old facts:</b> the textbook is from 2020. Where something has changed since, such as the current Yang di-Pertuan Agong or party coalitions, the video says "mengikut buku teks" on screen.</li>
<li><b>13 May 1969:</b> calm tone, textbook wording, no dramatic hook and no sound effects for shock. The focus is what the country learned.</li>
<li><b>Wording:</b> always "gaya SPM" or "soalan latihan". Never "soalan sebenar" or "ramalan".</li>
<li><b>Look:</b> the same doodle notebook, four brand colours, voice and pace as now. The new sounds (Version B) start with this series only.</li></ul>
<h3>Reasons to stay and return</h3><ul><li>Each teaching post ends on an open question, answered in the next day's quiz.</li><li>Weekend practice asks for a score in the comments.</li><li>Each chapter ends with a revision worth saving.</li><li>One new visual idea in every chapter, so the series does not feel like a template.</li></ul>''')
page("Automation with Zernio",'<p>After approval, each batch follows the same steps:</p><ol><li>Finish and check the videos, covers and captions.</li><li>You watch them and approve the batch.</li><li>I schedule 1 to 2 weeks at a time, with cover, caption and at most 5 hashtags. #SPM2027 replaces #SPM2026.</li><li>I read each post back to confirm date, time, account and thumbnail.</li><li>We check for failed posts and results once a week, when you open a session. I can also set this as a scheduled task if you approve it.</li></ol>'
'<h3>Date to note: 7 March 2027</h3><p>Zernio ends support for its older connection (version 1) that day. Its guide says the old version keeps working, and that the address we use will switch to version 2. We test this in the week of 22 February, before the switch. You may need to reconnect Zernio once.</p>'
'<h3>What Zernio does not do for us</h3><ul><li>TikTok Stories</li><li>The "related video" link from a Short to the full video, set in YouTube Studio</li><li>Pinned comments</li></ul>')
page("Checkpoints",tbl(["Date","We compare","What may change"],[["Sun 31 Jan","Chapters 1–2: teaching, quiz, revision, weekend practice","If quizzes stay under half the views of teaching posts, they move to YouTube Shorts only and TikTok returns to one post a day"],["Sun 7 Mar","Chapters 3–5, 9:30 PM slot, first three full videos","Keep the better hour. Shorten episodes if viewers leave early"],["Sun 4 Apr","Chapters 6–7, best and weakest Shorts themes","Replace the two weakest Shorts themes"],["Sun 2 May","Whole series","Plan the revision season for SPM 2027"]])+'<p>We judge by median views, saves, new followers per 1,000 views and average watch time. I give no view forecast, because the data does not support one.</p>'
'<h3>After 2 May</h3><p>The syllabus is complete with months left before SPM 2027, whose timetable is not published yet. That leaves time for full Kertas 1 and Kertas 2 sets, combined Form 4 and 5 revision, and new versions of the best posts.</p>')
CR=[("Introduction",10,350),("Teaching",52,650),("Quiz",52,250),("Chapter revision",10,550),("Kertas 1",16,1580),("Kertas 2",16,1000),("Full video linking lines",10,800),("Trailer",1,120),("Shorts, one new hook line",78,60)]
assert sum(a*b for _,a,b in CR)==tot
mm={"2027-01":"Jan","2027-02":"Feb","2027-03":"Mar","2027-04":"Apr"}
mo=" · ".join(f"{mm[k]} {round(v*1.15,-2):,.0f}" for k,v in MO.items())
page("Voice credits",tbl(["Item","Number","Each","Total"],[[n,a,f"{b:,}",f"{a*b:,}"] for n,a,b in CR]+[["<b>Total</b>","","",f"<b>{tot:,}</b>"],["<b>With 15% spare</b>","","",f"<b>{tot15:,.0f}</b>"]],"num")+f'''<p class="small">Based on 0.4 credit per character, measured on your past episodes. The Kertas 2 figure is a guess until the first one is made. Linking lines for your Bab 6 to 10 full videos used about 380 to 670 credits each.</p>
<p><b>Need by month, with spare:</b> {mo}</p><p><b>Your balance is about 2,800 by my count,</b> which covers the first few episodes only. Please check it in the ElevenLabs dashboard.</p>''')
page("Which ElevenLabs plan",tbl(["Plan","Price a month","Credits a month","Fit"],[["Starter","US$6","30,000","<b>Recommended.</b> Four months, January to April, about US$24 in total"],["Creator","US$22 (first month US$11)","121,000","Backup for one month if retakes use up the spare"]])+'<p>Four Starter months give 120,000 credits. That covers the planned total, but not all of the 15% spare, and March needs some lines recorded in February. If your account already gives 30,000 or more a month, you need nothing new.</p><p>Unused credits do not carry over. Prices come from two outside review sites, so confirm them on the ElevenLabs page before paying.</p>')
page("Risks and decisions",tbl(["Risk","What we do"],[["Credits arrive late","The start moves by whole weeks. The order stays the same"],["Two posts on some days feel like too much","Checkpoint on 31 January decides"],["Subtopic episodes get few views","Shorter episodes, stronger hooks, more weight on revision and practice"],["Chapter 9 and 10 full videos are due soon after TikTok ends","They are assembled two weeks ahead, from finished scenes"],["Official dates change (Raya, school, SPM)","Checked again at each checkpoint"]])+
'<h3>Your decisions</h3><ol><li><b>Pace:</b> quiz as a second short post, finishing 30 April (recommended), or one post a day, finishing 13 July. You told me before that you prefer one a day. I suggest the second post only because it is under a minute and lets every chapter reach YouTube weekly.</li><li><b>Quiz rule:</b> move the mini quiz out of the teaching episode into its own post.</li><li><b>Credits:</b> which ElevenLabs plan, and by when. Recording has to start by about 4 January to post on 14 January.</li><li><b>Bundle price</b> to use in videos after 13 January.</li></ol>')
# calendar pages
old=[r for r in R if r["status"]=="Already scheduled"]
page("Already scheduled: TikTok",tbl(["Date","Time","Post"],[[D(r["date"]),"8:00 PM",E(r["title"])] for r in old if r["platform"]=="TikTok"]))
page("Already scheduled: YouTube","<h3>Full chapter videos</h3>"+tbl(["Date","Time","Post"],[[D(r["date"]).replace(" ","&nbsp;"),"10:00&nbsp;AM",E(r["title"])] for r in old if r["format"]=="Long-form"])+"<h3>Shorts</h3><p>48 Shorts, one a day at 7:00 PM from 28 December to 13 February. Their titles are in the spreadsheet.</p>")
FC={"Introduction":"gold","Chapter revision":"gold","Trailer":"gold","Teaching":"navy","Quiz":"line","Holiday quiz":"line","Kertas 1":"red","Kertas 2":"red","Long-form":"gold","Shorts":"line"}
for i,(m,rs) in enumerate(weeks.items(),1):
    chs=[c for c in CH if any(r["chapter"]==f"T5 Bab {c}" and r["format"] in("Teaching","Introduction","Chapter revision") for r in rs)]
    ph=[]; last=None
    for r in rs:
        dd=D(r["date"]) if r["date"]!=last else ""; last=r["date"]
        cs=r["chapter"].replace("T5 ","")+("" if r["subtopic"] in("-",) else " · "+("all" if r["subtopic"]=="All" else r["subtopic"].lower() if r["subtopic"]=="Mixed" else r["subtopic"]))
        if r["format"] in("Kertas 1","Kertas 2") : cs=r["chapter"].replace("T5 ","")+" · "+r["subtopic"].lower()
        top = r["topic"] if r["format"]!="Shorts" else r["topic"]
        ph.append(f'<tr class="{"nd" if dd else ""}{" yt" if r["platform"]=="YouTube" else ""}"><td class="d">{dd}</td><td class="t">{T12[r["time"]]}</td><td><span class="tag {FC[r["format"]]}">{r["format"]}</span><small>{r["platform"]}</small></td><td><b>{E(r["title"])}</b><small>{E(cs)}{" · "+E(top) if top else ""}</small></td></tr>')
    note = " (light week)" if m==BREAK[0] else ""
    a=len(rs)
    extra = "" if m>=date(2027,2,15) else '<p class="small">YouTube this week: posts already scheduled.</p>' if m<date(2027,2,8) else '<p class="small">Other YouTube posts this week are already scheduled.</p>'
    page(f"Week {i}: {m.day} {m:%b} – {(m+td(6)).day} {(m+td(6)):%b}{note}",f'<p class="wk">Bab {" and ".join(map(str,chs)) or "1–5 revision"} · {a} new posts</p><table class="cal"><thead><tr><th>Date</th><th>Time</th><th>Format</th><th>Title and topic</th></tr></thead><tbody>'+"".join(ph)+"</tbody></table>"+extra,"calp")
def a(u,t): return f'<li>{t}<br><span class="u">{u}</span></li>'
page("Sources",'<ul class="src">'+a("https://online.fliphtml5.com/llasu/dxpb/","Subtopics and order: Buku Teks Sejarah Tingkatan 5 KSSM (DBP, 2020), contents pages")+"<li>Facts for titles: your Peta Minda T5 notes, Bab 1 to 10. Practice papers: your T5 topical sets, Kertas 1 and 2</li><li>Views, followers and queue: Zernio, 26 December 2026</li>"
+a("https://halatuju.my/artikel/kalendar-persekolahan-2027","2027 school dates (not the official circular)")+a("https://ecentral.my/cuti-umum-2027/awal-ramadan-2027/","Expected Ramadan date (final date follows the official announcement)")+a("https://tuisyenspm.my/","SPM 2027 timetable not published at the time of checking")
+a("https://support.google.com/youtube/answer/15424877","Shorts can be up to 3 minutes")+a("https://www.activepieces.com/blog/elevenlabs-pricing-2026-plans-credits-and-costs","ElevenLabs prices (outside review)")+a("https://magichour.ai/blog/elevenlabs-pricing","ElevenLabs prices (outside review)")+"<li>Zernio guide: Migrate from API v1 to v2</li></ul>")
CSS='''@page{size:150mm 250mm;margin:0}@font-face{font-family:M;src:url(../engine/fonts/PermanentMarker.woff2)}@font-face{font-family:H;src:url(../engine/fonts/PatrickHand.woff2)}
*{box-sizing:border-box}body{margin:0;font:14pt/1.34 H,Arial;color:#172C63;background:#F3EBDD;-webkit-print-color-adjust:exact}
section{width:150mm;height:250mm;padding:10mm 9mm 9mm;page-break-after:always;overflow:hidden;position:relative;background:#F3EBDD}
h1{font:30pt/1.12 M;margin:8mm 0 4mm}h2{font:20pt/1.15 M;margin:0 0 4mm;padding-bottom:2mm;border-bottom:1.2mm solid #F5C928}h3{font:13.5pt/1.2 M;margin:4mm 0 1.2mm;color:#C93436}
p{margin:0 0 2.4mm}ul,ol{margin:0 0 2.4mm;padding-left:5.5mm}li{margin-bottom:1.3mm}b{font-weight:bold}.small{font-size:11.5pt}
.cover{text-align:center;padding-top:20mm}.cover img{width:46mm;border-radius:50%}.lead{font-size:16pt}.kp{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin:8mm 0}.kp div{background:#fff;border:.6mm solid #172C63;border-radius:3mm;padding:4mm 2mm}.kp b{display:block;font:17pt/1.2 M;color:#C93436}.note{border-top:.5mm solid #172C63;padding-top:4mm}
table{border-collapse:collapse;width:100%;font-size:12pt;line-height:1.2;margin:0 0 3mm;background:#fff}th{background:#172C63;color:#fff;text-align:left;padding:1.3mm 1.6mm;font-weight:normal}td{padding:1.15mm 1.6mm;border-bottom:.2mm solid #172C63;vertical-align:top}
.num td:not(:first-child),.num th:not(:first-child){text-align:right}.grid{font-size:10pt;text-align:center}.grid td,.grid th{text-align:center;padding:2mm .6mm;border:.2mm solid #172C63}
.cal{font-size:9.8pt;line-height:1.12}.cal td{padding:.62mm 1.2mm;border-bottom:none}.cal .nd td{border-top:.35mm solid #172C63}.cal .d,.cal .t{white-space:nowrap}.cal .d{font-weight:bold}.cal small{display:block;font-size:8.4pt}.cal .yt{background:#F3EBDD}
.tag{display:inline-block;border-radius:1.2mm;padding:.1mm 1.3mm;white-space:nowrap;border:.25mm solid #172C63}.tag.gold{background:#F5C928}.tag.navy{background:#172C63;color:#fff}.tag.red{background:#C93436;color:#fff}.tag.line{background:#fff}
.tight{font-size:10.6pt}.wk{margin-top:-1.5mm}.gantt{position:relative;margin:5mm 0 2mm;padding-top:5mm}.g{display:flex;align-items:center;height:4.2mm;font-size:10pt}.g span{width:7mm}.g div{position:relative;flex:1;height:3mm;background:#fff}.g i{position:absolute;top:0;height:100%;background:#F5C928;border:.25mm solid #172C63}.g em{position:absolute;top:-.5mm;width:1.5mm;height:4mm;background:#C93436}.ticks{position:absolute;top:0;left:7mm;right:0}.ticks u{position:absolute;text-decoration:none;font-size:10pt}
.src{font-size:11pt}.u{font-size:9.5pt;word-break:break-all}.pg{position:absolute;bottom:4mm;right:9mm;font-size:9pt}'''
tot_p=len(P); P=[p.replace("</section>",f'<div class="pg">Titik Sejarah · {i}/{tot_p}</div></section>') for i,p in enumerate(P,1)]
open(ROOT+"/plan/t5_plan.html","w").write(f'<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>Titik Sejarah – Pelan Tingkatan 5 2027</title><style>{CSS}</style><body>'+"".join(P)+"</body></html>")
print("pages",tot_p,"credits",tot,tot15,mo)
