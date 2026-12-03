/* ================= GOVERNMENT OF CANADA · FEDERAL DEPARTMENTS SCORECARD =================
   Data: Treasury Board Secretariat, GC InfoBase open data (Departmental Plans and Departmental Results Reports),
   loaded on demand from fedscore.json. Overviews and report links: ParliVue 31-department source guide (Nov 1, 2026). */
const FSC_SRC={
  rbpo:["TBS GC InfoBase: Expenditures and FTEs by Program and by Organization (DP and DRR)","https://open.canada.ca/data/en/dataset/a35cf382-690c-4221-a971-cf0fd189a46f"],
  pipo:["TBS GC InfoBase: Performance Information by Program and by Organization (DP and DRR)","https://open.canada.ca/data/en/dataset/a35cf382-690c-4221-a971-cf0fd189a46f"],
  ai:["Government of Canada: AI Strategy for the Federal Public Service 2025–2027","https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/responsible-use-ai/gc-ai-strategy-full-text.html"]
};
let FSC=null;
function fedSwitch(cur){
  const b=(id,t,sub)=>`<button class="vsw ${cur===id?"on":""}" data-go="${id}" ${cur===id?'aria-current="page"':""}><span class="vswk">Government of Canada</span><b>${t}</b><span class="vsws">${sub}</span></button>`;
  return `<nav class="vswitch v3" aria-label="Government of Canada pages">${b("fedscore","Departments","31 departments and agencies: budgets, spending and results")}${b("fedbudget","Budget 2026","Tabled Nov 5, 2026: fiscal outlook, new measures and departments named")}</nav>`;
}
/* every federal amount is shown in millions so amounts compare directly ($4,685.2M next to $537.5M) */
let F_M=true;
const fB=n=>n==null?"—":F_M?"$"+(n/1e6).toLocaleString("en-CA",{minimumFractionDigits:1,maximumFractionDigits:1})+"M":Math.abs(n)>=1e9?"$"+(n/1e9).toLocaleString("en-CA",{minimumFractionDigits:2,maximumFractionDigits:2})+"B":"$"+(n/1e6).toLocaleString("en-CA",{minimumFractionDigits:1,maximumFractionDigits:1})+"M";
const fBk=n=>n!=null&&Math.abs(n)>=1e10?(n<0?"−":"")+"$"+Math.round(Math.abs(n)/1e6).toLocaleString("en-CA")+"M":fB(n);
const fN=n=>n==null?"—":Math.round(n).toLocaleString("en-CA");
const fPf=x=>{const t=x.toFixed(1);return t.endsWith(".0")?t.slice(0,-2):t;};
const fPill=(c,t)=>`<span class="dpill ${c}">${t}</span>`;
const fGcap=lab=>/goal/i.test(lab)?"of goals rated":/staff/i.test(lab)?"of planned staff":/total approved/i.test(lab)?"of total approved":"of starting budget";
const fGauge=(pct,cls,lab,cap)=>{cap=cap||fGcap(lab||"");const r=34,L=Math.PI*r,f=Math.max(0,Math.min(pct,100))/100;return `<span class="dgauge ${cls}" role="img" aria-label="${lab}: ${fPf(pct)}%"><svg viewBox="0 0 84 46"><path d="M8 42a34 34 0 0 1 68 0" class="gt"/><path d="M8 42a34 34 0 0 1 68 0" class="gf" stroke-dasharray="${(f*L).toFixed(1)} ${L.toFixed(1)}"/>${pct>100?`<path d="M8 42a34 34 0 0 1 68 0" class="go" stroke-dasharray="0 ${(L*0.985).toFixed(1)} ${(L*0.015).toFixed(1)}"/>`:""}</svg><b>${fPf(pct)}%</b>${cap?`<small class="dgcap">${cap}</small>`:""}</span>`;};
const fGaugeNone=`<span class="dgauge none" aria-hidden="true"><svg viewBox="0 0 84 46"><path d="M8 42a34 34 0 0 1 68 0" class="gt"/></svg><b>—</b><small class="dgcap">no percentage</small></span>`;
const fCard=k=>`<div class="dkpi"><span class="dk-l">${k[0]}</span><b class="dk-v">${k[1]}</b><span class="dk-p">${k[2]}</span><span class="dk-s">${k[3]}</span>${k[4]||fGaugeNone}</div>`;
const fA=s=>`<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`;
const fEsc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* spending vs plan: over = red, under = green (same rule as the city scorecards) */
const fSpend=(p,a)=>{if(!p) return {pc:null,cls:"",pill:fPill("neu","No budget figure")};const pc=(a-p)/p*100;return {pc,cls:vplan("exp",pc),pill:fPill(pc>0.05?"off":"ok",(pc>0.05?"Over budget +":"Under budget −")+fB(Math.abs(a-p)))};}; /* the gauge already shows the %, so the tag shows the dollar difference */
/* targets: share met of those assessed (met + not met) */
const fTgt=c=>{const n=c["met"]+c["not met"];return n?{pct:c["met"]/n*100,n,cls:c["met"]/n>=.75?"ok":c["met"]/n>=.5?"watch":"off"}:{pct:null,n:0,cls:"neu"};};
const fLast=d=>d.hist.find(h=>h[0]==="2024–25");
/* display formatting only: "170000.0" → "170,000", "3.0/2025" → "Mar 2025"; the values themselves are unchanged */
const fVal=s=>{s=String(s??"").trim(); if(!/^-?\d+(\.\d+)?$/.test(s)) return fEsc(s); const n=Number(s), dec=(s.split(".")[1]||"").replace(/0+$/,"").length; return n.toLocaleString("en-CA",{minimumFractionDigits:dec,maximumFractionDigits:dec});};
const FMON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fBy=s=>{const m=String(s||"").match(/^(\d+)(?:\.0)?\/(\d{4})$/); return m&&+m[1]>=1&&+m[1]<=12?FMON[+m[1]-1]+" "+m[2]:fEsc(s);};
/* fiscal years are named by the year they start: 2024 = April 1, 2024 to March 31, 2025 (written 2024–25 by the Government of Canada) */
const FY=y=>String(y).slice(0,4);
const FYR=y=>{const a=+FY(y);return `FY ${a}–${String(a+1).slice(2)}: April 1, ${a} – March 31, ${a+1}`;};
const FYS=y=>{const a=+FY(y);return `Apr ${a} – Mar ${a+1}`;};
const FY_NOTE=`<p class="fynote fyhead"><b>Two kinds of dates appear here.</b> <b>Fiscal years</b> run April 1 to March 31 and are always written with “FY”: FY 2026–27 means April 1, 2026 to March 31, 2027. <b>Any year without “FY” is a calendar year</b>, such as Nov 5, 2026 or fall 2027. Budget 2026 is named for the calendar year it was tabled (Nov 5, 2026), not for a fiscal year. In text quoted from the Government of Canada, a range such as 2027-28 is a fiscal year. <b>Budgeted</b> is the planned spending in each department's Departmental Plan.</p>`;
/* unit from the goal's wording only: % for percentages, $ for dollars, hours/days where stated; otherwise the plain count */
const fUnit=t=>{t=String(t||"");
  if(/percentage points?/i.test(t)) return " pts";
  if(/^\s*%|%\s*(of|increase|decrease|change)\b|\bpercent(age)?\b|\(%\)/i.test(t)) return "%";
  if(/\$\s*billions?|billions of dollars|\(\$B\)/i.test(t)) return "$B";
  if(/\$\s*millions?|millions of dollars|\(\$M\)/i.test(t)) return "$M";
  if(/per dollar|per (each )?\$\d|\(in dollars\)|\(\$\)/i.test(t)) return "$";
  if(/\$|\bdollars?\b/i.test(t)) return "$?";
  if(/\(in hours\)|\(hours\)|\bnumber of hours\b|#\s*of hours/i.test(t)) return " hours";
  if(/\(in days\)|\(days\)|\bnumber of days\b|#\s*of days/i.test(t)) return " days";
  return "";};
/* adds the unit to a plain number only; the number itself is shown exactly as published (with separators) */
const fValU=(v,u)=>{const x=fVal(v); if(!u||!/^[-–−]?[\d,]+(\.\d+)?$/.test(x)) return x;
  const neg=/^[-–−]/.test(x), m=neg?x.slice(1):x, sg=neg?"−":"", n=Number(m.replace(/,/g,""));
  if(u==="$?") u=n>=1000?"$":""; if(!u) return x;
  if(u==="$") return sg+"$"+m; if(u==="$B") return sg+"$"+m+"B"; if(u==="$M") return sg+"$"+m+"M";
  return x+u;};
const fRep=(d,y,cat)=>(d.src||[]).find(s=>s.y===y&&s.cat===cat);
/* reporting transparency: share of large variances with an explanation; share of due indicators with a result */
const fRatio=(a,b)=>b?{pct:a/b*100,txt:a+" of "+b,cls:a/b>=.9?"dn":a/b>=.5?"cau":"up",kc:a/b>=.9?"ok":a/b>=.5?"watch":"off"}:{pct:null,txt:"—",cls:"",kc:"neu"};

function renderFedScorePage(){
  const el=document.getElementById("ch-fedscore"); if(!el) return;
  if(el.dataset.built) return; el.dataset.built="1";
  el.innerHTML=fedSwitch("fedscore")+`<section id="fedscore" class="nsec vicscore" aria-label="Federal departments scorecard"><p class="muted">Loading the departments…</p></section>`;
  el.querySelectorAll(".vswitch [data-go]").forEach(b=>b.onclick=()=>{ if(!b.classList.contains("on")){ show(b.dataset.go); window.scrollTo(0,0); } });
  Promise.all([fetch("fedscore.json").then(r=>{if(!r.ok) throw new Error(r.status); return r.json();}),loadB26().catch(()=>null)]).then(([j])=>{FSC=j; fedOverview();})
   .catch(()=>{document.getElementById("fedscore").innerHTML=`<p class="note">The department data could not be loaded. Please refresh the page.</p>`; el.dataset.built="";});
}
function fedHead(sub,intro){
  return `<header class="dsh-head"><div><div class="kicker">Government of Canada · Department dashboard</div><h2 class="nh">${sub||"Federal Departments Scorecard"}</h2>
     ${intro||`<p class="pagelede">Federal departments deliver the national laws, policies and services that affect the whole country. Each is led by a Cabinet minister and staffed by the Public Service of Canada. This page compares each department's plan and budget with what it spent and achieved, for 31 departments and agencies, using Treasury Board open data and the audited Public Accounts.</p>`}</div></header>
    ${FED_HOW}`;
}
/* "How to read this page": same show/hide style as the City of Victoria page ("How power flows in Victoria"); collapsed on page open */
const FED_HOW=`<details class="flowdd fedhow"><summary><span><h2>How to read this page</h2><span class="ddhint">Click to see how plans, budgets and results fit together</span></span><span class="ddarrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 6l4 4 4-4"/></svg></span></summary>
  <ol class="steps">
   <li class="yrhl"><b>Fiscal years, not calendar years.</b> The federal government's year runs April 1 to March 31 and is written with “FY”: FY 2024–25 means April 1, 2024 to March 31, 2025. Dates without “FY” are calendar dates, such as Nov 5, 2024. Budget 2026 is named for the day it was presented, Nov 5, 2026. In Government of Canada quotes, a range such as 2027-28 is a fiscal year. City scorecards use calendar years (January to December).</li>
   <li><b>Financials and goals.</b> Before each year starts, a department sets a budget (the funding it needs) and goals (what it plans to do). After the year ends, it reports what it spent and what it achieved.</li>
   <li><b>Financials.</b> The <b>budget</b> is set before the year starts. The <b>actuals</b> are what was really spent, audited in the Public Accounts. The <b>variance</b> is the difference. Funding approved but not spent by March 31 is <b>lapsed</b>. <b>All amounts are in millions of dollars ($M).</b> $1,000M is $1 billion, so $4,685.2M is $4.69 billion. Large totals are rounded to the nearest million.</li>
   <li><b>Goals.</b> After the year ends, the department compares its results with its goals, showing what was done and what was not. Each department sets and rates its own goals, so results are not comparable between departments.</li>
   <li><b>Timing.</b> Results for a year come out the following fall. The FY 2025–26 Public Accounts and Departmental Results Reports were tabled on Nov 6, 2026, so FY 2025–26 is the latest audited year. Budget 2026 (Nov 5, 2026) is not in the FY 2026–27 figures; each department's Budget 2026 section lists the measures that name it.</li>
  </ol>
  <div class="fhowkey"><b>Words used on this page</b>
   <dl class="fgloss">
    <dt>Starting budget</dt><dd>The amount in the Main Estimates, which Parliament is asked to approve before the fiscal year starts on April 1.</dd>
    <dt>Additional funding</dt><dd>Funding Parliament approves during the year through the Supplementary Estimates (A), (B) and (C), usually in spring, fall and winter.</dd>
    <dt>Total approved</dt><dd>Everything a department was allowed to spend in the year: its starting budget, additional funding, transfers and carry-overs. The Public Accounts call these authorities.</dd>
    <dt>Unspent (lapsed)</dt><dd>Funding approved but not spent by March 31. Some of it can be carried into the next year.</dd>
    <dt>Transfer</dt><dd>Funding moved between departments during the year, for example when a program changes departments.</dd>
    <dt>Vote</dt><dd>A spending category Parliament approves separately, such as operating, capital, or grants and contributions.</dd>
    <dt>Statutory</dt><dd>Spending already required by another law, such as Old Age Security or transfers to provinces. Parliament does not vote on it each year.</dd>
    <dt>Main area of work</dt><dd>What the Government of Canada calls a core responsibility: one of the few broad areas a department's programs are grouped under.</dd>
    <dt>Full-time staff</dt><dd>Staff counted as full-time equivalents: two half-time employees count as one.</dd>
    <dt>Departmental Plan</dt><dd>Published before the year starts: the department's planned spending, staff and goals.</dd>
    <dt>Departmental Results Report</dt><dd>Published the fall after the year ends: what the department spent and whether it met its goals.</dd>
    <dt>Public Accounts of Canada</dt><dd>The government's audited financial statements, tabled each fall for the fiscal year just ended.</dd>
    <dt>Goals met</dt><dd>Goals the department rated “met”, out of those it rated “met” or “not met”. Goals due later or not reported are left out.</dd>
    <dt>Not comparable</dt><dd>The department's plan says its amounts cannot be compared directly with the year before, for example after the Coast Guard's move to National Defence.</dd>
    <dt>Large statutory payments</dt><dd>Transfers to provinces (Finance Canada) and Old Age Security (Employment and Social Development Canada) make up most of those departments' totals.</dd>
   </dl></div>
  <div class="fhowkey"><b>Colours</b>
   <div class="dkey"><span><i class="blk"></i>Budget and totals</span><span><i class="watch"></i>Funding added; 50–74% of goals met</span><span><i class="off"></i>Over budget; under 50% of goals met</span><span><i class="ok"></i>Within budget or unspent; 75%+ of goals met</span><span class="muted">Gauge: the line under each gauge says what the % is measured against</span></div></div>
</details>`;
/* Public Accounts (audited): spending vs Parliament's total approval */
const paCell=a=>a?`<td class="vcell ${a.used<=a.auth?"dn":"up"}">${fPf(a.used/a.auth*100)}% <small>${fB(a.lapsed)} unspent</small></td>`:`<td><span class="muted">—</span></td>`;
/* FY 2024–25 line items behind the Public Accounts totals, by department id. Amounts in dollars, as published.
   supp: Supplementary Estimates (B), 2024–25 (Treasury Board Secretariat), voted items and the statutory item.
   adj and prev: Public Accounts of Canada 2025, Volume II, Ministry summary (Table 1). Each list adds up exactly to the department's total. */
const PA24_DETAIL={
 12:{srcSupp:["Treasury Board Secretariat: Supplementary Estimates (B), 2024–25, Department of Fisheries and Oceans","https://www.canada.ca/en/treasury-board-secretariat/services/planned-government-spending/supplementary-estimates/supplementary-estimates-b-2024-25.html"],
  srcPA:["Public Accounts of Canada 2025, Volume II, Section 12: Fisheries, Oceans and the Canadian Coast Guard, Ministry summary","https://www.tpsgc-pwgsc.gc.ca/recgen/cpc-pac/2025/vol2/pogcc-foccg/spm-ms-eng.html"],
  /* [description, {vote: dollars}]; votes: "1" operating, "5" capital, "10" grants and contributions, "S" statutory */
  supp:[["Great Bear Sea Project Finance for Permanence",{"10":200000000}],
   ["Repair and maintain small craft harbours (Budget 2024)",{"1":30920776,"5":79723421,"10":2200000}],
   ["Continue implementing the right to fish in pursuit of a moderate livelihood",{"1":381628,"10":65944858}],
   ["Advance reconciliation on Indigenous rights and fisheries issues",{"10":60053221}],
   ["Recapitalize the Canadian Coast Guard's small vessel fleet",{"1":653977,"5":28368844}],
   ["Operational requirements of the future Canadian Coast Guard fleet (Budget 2024)",{"1":27207557,"5":907241}],
   ["Increased marine fuel costs",{"1":20000000}],
   ["Implement the fish stocks provisions in the Fisheries Act (Budget 2024)",{"1":4705751,"5":63199,"10":552074}],
   ["Strengthen environmental protections for the Trans Mountain Expansion Project",{"10":2851620}],
   ["Reinvestment of royalties from intellectual property",{"1":2733586}],
   ["Reinvestment of revenue from polluters or the Ship-source Oil Pollution Fund",{"1":1273607}],
   ["Canadian Shellfish Sanitation Program (Budget 2024)",{"1":965777}],
   ["Canada's Extended Continental Shelf Program",{"1":920608,"5":7371}],
   ["Support Indigenous Advisory and Monitoring Committees (Budget 2024)",{"1":387575}],
   ["Engage Inuit organizations on traditional and country food options (Budget 2024)",{"1":318747}],
   ["Contributions to employee benefit plans",{"S":6381831}]],
  adj:[["Capital Budget Carry Forward (Treasury Board Vote 35): unspent capital funding carried in from FY 2023–24",{"5":178490340}],
   ["Operating Budget Carry Forward (Treasury Board Vote 25): unspent operating funding carried in from FY 2023–24",{"1":50021773}],
   ["Compensation Adjustments (Treasury Board Vote 15): pay changes from collective bargaining",{"1":34674151,"5":114835}],
   ["Contributions to employee benefit plans: adjustment",{"S":25095961}],
   ["Paylist Requirements (Treasury Board Vote 30): for example parental benefits and severance pay",{"1":12760577}],
   ["Spending of proceeds from the sale of surplus Crown assets",{"S":2699527}],
   ["From National Defence: Interdepartmental Maritime Command, Control and Communications program",{"1":2085790}],
   ["From Treasury Board Secretariat: reducing greenhouse gas emissions in federal operations",{"1":404995}],
   ["Refunds of amounts credited to revenues in previous years",{"S":31724}],
   ["Government-wide Initiatives (Treasury Board Vote 10)",{"1":29390}],
   ["Losses on foreign exchange",{"S":18631}],
   ["Minister's salary and motor car allowance",{"S":466}],
   ["Polar Icebreaker project: moved from capital (Vote 5) to operating (Vote 1); no change in the total",{"1":14327629,"5":-14327629}],
   ["To RCMP: law enforcement record checks",{"1":-41300}],
   ["To Environment and Climate Change Canada: Canada Centre for Inland Waters",{"5":-1091600}],
   ["To Atlantic Canada Opportunities Agency: Keir's Shore Landing project",{"10":-2750000}],
   ["To Agriculture and Agri-Food Canada and Environment and Climate Change Canada: Federal Contaminated Sites Action Plan",{"1":-5000000}]],
  prev:[["Proceeds from the sale of surplus Crown assets, received in earlier years and not yet spent",{"S":2037058}]]}
};
/* amounts under $50,000 are shown in dollars so they don't read as $0.0M */
const fSm=v=>v!==0&&Math.abs(v)<5e4?"$"+Math.round(v).toLocaleString("en-CA"):fB(v);
/* a section row in the FY 2024–25 list: letter badge, title, one-line description, key amount on the right; collapsed on open */
const fRoll=(badge,bcls,title,sub,amt,acls,body)=>`<details class="roll frow"><summary><span class="fbadge ${bcls}">${badge}</span><span class="frt"><b>${title}</b>${sub?`<small>${sub}</small>`:""}</span><span class="framt ${acls||""}">${amt}</span><span class="rollc" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 6l4 4 4-4"/></svg></span></summary><div class="rollb">${body}</div></details>`;
const fSg=v=>v<0?"−"+fSm(-v):fSm(v);
const VOTE_N={"1":"Vote 1 · Operating","5":"Vote 5 · Capital","10":"Vote 10 · Grants and contributions","S":"Statutory · set by other laws"};
/* colours used in the money tables: black = budget and totals, yellow = money added during the year, red = spent over the budget, green = approved but not spent */
const fCol=(v,c)=>`<td class="${c||""}">${fSg(v)}</td>`;
/* a line-item table: Vote | Description | Amount, with a total row */
function paItems(rows,tot,cap,suf){ const S=r=>Object.values(r[1]).reduce((t,v)=>t+v,0), sum=(rows||[]).reduce((t,r)=>t+S(r),0), ok=rows&&rows.length&&Math.abs(sum-tot)<5000; /* Table 5 totals are rounded to thousands */
    const vl=r=>Object.keys(r[1]).map(k=>k==="S"?"Statutory":k+(suf&&/^\d+$/.test(k)?suf:"")).join(", ");
  return `<div class="sctwrap"><table class="sct fitems"><caption>${cap}</caption><thead><tr><th scope="col">Vote</th><th scope="col">Description</th><th scope="col">Amount</th></tr></thead><tbody>${ok?rows.map(r=>`<tr><td class="fvote">${vl(r)}</td><td>${fEsc(r[0])}</td>${fCol(S(r),S(r)>0?"cau":"")}</tr>`).join(""):Math.abs(tot)<5000?`<tr><td colspan="3" class="muted">None this year.</td></tr>`:`<tr><td colspan="3" class="muted">The line-by-line detail for this department has not been added yet.</td></tr>`}
   <tr class="tot"><th scope="row" colspan="2">Total</th>${fCol(ok?sum:Math.abs(tot)<5000?0:tot,"cau")}</tr>
</tbody></table></div>`; }
/* Goals met card for a department's year row: K = {m: met, n: not met, u: other}; note when results are not out yet */
/* the three result cards for a year still under way: shown at zero so every year has the same graphs */
const fZeroCards=(n,unit,when)=>[["Spent · FY 2026–27","$0.0M",fPill("watch","Not known yet"),"Reported after the year ends, "+when,fGauge(0,"neu","Spent vs budget")],["Over budget · FY 2026–27","0 of "+n,fPill("watch","Not known yet"),"Counted once spending is reported",fGauge(0,"neu","Over budget","of "+unit.split(" ")[0])],["Goals met · FY 2026–27","0 of 0",fPill("watch","Not known yet"),"Results for FY 2026–27 are reported after the year ends",fGauge(0,"neu","Goals met")]];
function fGoalsCard(K,note){ if(!K||!(K.m+K.n)) return ["Goals met","—",fPill("neu",note||"Not in open data"),K&&K.u?K.u+" goals not yet measurable or not rated":"",""];
  const q=K.m/(K.m+K.n)*100, c=q>=75?"ok":q>=50?"watch":"off"; return ["Goals met",K.m+" of "+(K.m+K.n),fPill(c,K.n+" not met"),K.u+" more not yet measurable or not rated",fGauge(q,c,"Goals met","of goals rated")]; }
function paBlock(d,h,Y){ Y=Y||{a:d.pa24,X:PA24_DETAIL[d.id]||(typeof se24X==="function"?se24X(d.id):(typeof PA24_DATA!=="undefined"&&PA24_DATA[d.id]))||{},src:FSC.pa24&&FSC.pa24.src,pp:" (Volume II, pp. 41–47)",fy:"FY 2024–25"}; if(!Y.a||!Y.src) return null; const X=Y.X||{};
  /* Table 5 totals are rounded to thousands; where the line items add up, show their exact sum so the summary and the sections match to the dollar */
  const a={...Y.a}; ["supp","adj","prev"].forEach(k=>{ const L=X[k]; if(!L) return; const sm=L.reduce((t,r)=>t+Object.values(r[1]).reduce((u,v)=>u+v,0),0); if(Math.abs(sm-a[k])<5000) a[k]=sm; else if(!L.length&&Math.abs(a[k])<5000) a[k]=0; });
  const diff=h&&Math.abs(a.used-h[2])/a.used>0.005, over=a.used-a.main;
  const src=`<div class="src">Source: ${fA(Y.src)}${Y.pp||""}</div>`, srcPA=X.srcPA?`<div class="src">Source: ${fA(X.srcPA)}${X.srcPA2?" · "+fA(X.srcPA2):""}</div>`:src;
  const bd=(l,c)=>`<span class="fbadge sm ${c}">${l}</span>`;
  const R=[[bd("A","bk")+"Budget",a.main,""],[bd("B","by")+"Additional funding",a.supp,"cau"],[bd("C","by")+"Changes and transfers",a.adj,"cau"],[bd("D","by")+"Carry over",a.prev,"cau"],[bd("E","bk")+"Total approved by Parliament",a.auth,"","tot"],[bd("","fsp")+"Less: spent during the year",-a.used,""],[bd("","fsp")+"Approved but not spent (lapsed)",a.lapsed,"dn","tot"],[bd("","fsp")+"Carried to later years",a.next,"dn"]];
  const moneyTbl=`<div class="sctwrap"><table class="sct fmoney"><thead><tr><th scope="col">Item</th><th scope="col">Amount</th></tr></thead><tbody>${R.map(r=>`<tr${r[3]?' class="tot"':""}><th scope="row">${r[0]}</th>${fCol(r[1],r[2])}</tr>`).join("")}
     <tr class="tot fover"><th scope="row">${bd("","fsp")}Spent compared with the budget</th><td class="${over>0?"up":"dn"}">${over>0?"+":"−"}${fB(Math.abs(over))} <small>${vsP(over/a.main*100)}</small></td></tr></tbody></table></div>`;
  const fund=fRoll("$","bs","Financial Summary","Where the funding came from and what was spent",fB(a.used)+" spent",over>0?"up":"dn",moneyTbl+src);
  const NOTE=X.srcSupp&&Array.isArray(X.srcSupp[0])?`<p class="note">The letter after each vote number shows which release approved the item: a for Supplementary Estimates (A), b for (B) and c for (C). Vote 1 is operating, 5 capital, 10 grants and contributions; other numbers are the department's own votes. Statutory lines are updated forecasts of spending already allowed by law. Transfers between departments are under C · Changes and transfers.</p>`:"";
  const supp=fRoll("B","by","Additional funding","Supplementary Estimates approved during the year","+"+fB(a.supp),"cau",paItems(X.supp,a.supp,"B · Additional funding (Supplementary Estimates), "+Y.fy,"b")+NOTE+(X.srcSupp?`<div class="src">Sources: ${(Array.isArray(X.srcSupp[0])?X.srcSupp:[X.srcSupp]).map(fA).join(" · ")} · ${fA(X.srcPA)}</div>`:srcPA));
  const adj=fRoll("C","by","Changes and transfers","Carry-forwards, pay changes and transfers",(a.adj<0?"−":"+")+fB(Math.abs(a.adj)),"cau",paItems(X.adj,a.adj,"C · Changes and transfers, "+Y.fy)+NOTE+srcPA);
  const prev=fRoll("D","by","Carry over","Approved in earlier years, still available","+"+fB(a.prev),"cau",paItems(X.prev,a.prev,"D · Carry over from previous years, "+Y.fy)+srcPA);
  const tot=fRoll("E","bk","Totals","Approved, spent and left over",fB(a.auth)+" approved","",moneyTbl+src);
  const add=a.supp+a.adj+a.prev, opc=over/a.main*100;
  /* summary graphs: few words, gauges show each amount against the budget */
  const cards=`<div class="dsh-kpis k5">${[
    ["A · Budget",fB(a.main),fPill("neu","Main Estimates"),"",fGauge(100,"neu","Budget")],
    [add<0?"B–D · Net change":"B–D · Added",(add<0?"−":"+")+fB(Math.abs(add)),fPill("watch",add<0?"Net reduction during the year":"Funding added during the year"),"",fGauge(Math.abs(add)/a.main*100,"watch","Change vs budget")],
    ["E · Total approved",fB(a.auth),fPill("neu",fB(a.main)+(add<0?" − ":" + ")+fB(Math.abs(add))),"",fGauge(a.auth/a.main*100,"neu","Approved vs budget")],
    ["Spent",fB(a.used),fPill(over>0?"off":"ok",(over>0?"Over budget +":"Under budget −")+fB(Math.abs(over))),"",fGauge(a.used/a.main*100,over>0?"off":"ok","Spent vs budget")],
    fGoalsCard(Y.g!==undefined?Y.g:(d.c24?{m:d.c24["met"],n:d.c24["not met"],u:d.c24["not available"]+d.c24["to be achieved"]+d.c24[""]}:null))].map(fCard).join("")}</div>`;
  return {cards,fund,supp,adj,prev,tot}; }
/* FY 2026–27: estimates to date, same layout as FY 2024–25 (no spending yet) */
const EST26_SRC={me:["Treasury Board: 2026–27 Main Estimates, organization summary (CSV)","https://www.canada.ca/content/dam/tbs-sct/documents/planned-government-spending/main-estimates/2026-27/organization-summary.csv"],sa:["Treasury Board: Supplementary Estimates (A), 2026–27, organization summary (CSV)","https://www.canada.ca/content/dam/tbs-sct/documents/planned-government-spending/supplementary-estimates/organization-summary-a-2026-27.csv"],sb:["Treasury Board: Supplementary Estimates (B), 2026–27, organization summary (CSV)","https://www.canada.ca/content/dam/tbs-sct/documents/planned-government-spending/supplementary-estimates/organization-summary-b-2026-27.csv"]};
function estItems(rows,cap,none){ const sum=(rows||[]).reduce((t,r)=>t+r[2],0), vl=v=>v==="S"?"Statutory":v;
  return `<div class="sctwrap"><table class="sct fitems"><caption>${cap}</caption><thead><tr><th scope="col">Vote</th><th scope="col">Description</th><th scope="col">Amount</th></tr></thead><tbody>${rows&&rows.length?rows.map(r=>`<tr><td class="fvote">${vl(r[0])}</td><td>${fEsc(r[1])}</td>${fCol(r[2],r[2]>0&&none!=="A"?"cau":"")}</tr>`).join(""):`<tr><td colspan="3" class="muted">${none||"None so far this year."}</td></tr>`}
   <tr class="tot"><th scope="row" colspan="2">Total</th>${fCol(sum,none==="A"?"":"cau")}</tr></tbody></table></div>`; }
function est26Block(d){ const X=typeof EST26!=="undefined"&&EST26[d.id]; if(!X) return null;
  const S=k=>(X[k]||[]).reduce((t,r)=>t+r[2],0), a=S("A"), b=S("B"), c=S("C"), tot=a+b+c, add=b+c;
  const bd=(l,cl)=>`<span class="fbadge sm ${cl}">${l}</span>`, sM=`<div class="src">Source: ${fA(EST26_SRC.me)}</div>`, sA=`<div class="src">Source: ${fA(EST26_SRC.sa)} · ${fA(EST26_SRC.sb)}</div>`;
  const R=[[bd("A","bk")+"Budget (Main Estimates)",a,""],[bd("B","by")+"Additional funding (Supplementary Estimates (A) and (B))",b,"cau"],[bd("C","by")+"Changes and transfers",c,"cau"],[bd("E","bk")+"Total approved so far",tot,"","tot"]];
  const moneyTbl=`<div class="sctwrap"><table class="sct fmoney"><thead><tr><th scope="col">Item</th><th scope="col">Amount</th></tr></thead><tbody>${R.map(r=>`<tr${r[3]?' class="tot"':""}><th scope="row">${r[0]}</th>${fCol(r[1],r[2])}</tr>`).join("")}
     <tr><th scope="row">${bd("","fsp")}Spent during the year</th><td class="muted" style="text-align:right">Known after the year ends</td></tr></tbody></table></div><p class="note">Includes the Supplementary Estimates (A) and (B), 2026–27 (Supplementary Estimates (B) tabled Nov 6, 2026). Statutory amounts in (B) are updated forecasts. Supplementary Estimates (C) usually come in late winter. Spending is reported in the Public Accounts after the year ends on Mar 31, 2027.</p>`;
  const sg=v=>v===0?fB(0):(v<0?"−":"+")+fB(Math.abs(v));
  return {
   cards:`<div class="dsh-kpis k5">${[
    ["A · Budget",fB(a),fPill("neu","Main Estimates"),"",fGauge(100,"neu","Budget")],
    ["B–C · Added",sg(add),fPill("watch","Supplementary Estimates (A) and (B)"),"",fGauge(Math.abs(add)/a*100,"watch","Added vs budget")],
    ["E · Total approved so far",fB(tot),fPill("neu",fB(a)+" "+(add<0?"−":"+")+" "+fB(Math.abs(add))),"",fGauge(tot/a*100,"neu","Approved vs budget")],
    ["Spent","$0.0M",fPill("watch","Not known yet"),"Reported after the year ends, in the Public Accounts (fall 2027)",fGauge(0,"neu","Spent vs budget")],
    ["Goals met","0 of 0",fPill("watch","Not known yet"),"Results for FY 2026–27 come out in fall 2027",fGauge(0,"neu","Goals met")]].map(fCard).join("")}</div>`,
   fund:fRoll("$","bs","Financial Summary","Where the funding comes from so far",fB(tot)+" approved","",moneyTbl+sM.replace("</div>"," · "+fA(EST26_SRC.sa)+" · "+fA(EST26_SRC.sb)+"</div>")),
   bud:fRoll("A","bk","Budget","Main Estimates, by vote",fB(a),"",estItems(X.A,"A · Budget (Main Estimates), FY 2026–27","A")+sM),
   supp:fRoll("B","by","Additional funding","Supplementary Estimates (A), May 2026, and (B), Nov 2026",sg(b),"cau",(()=>{const R=typeof se26Rows==="function"?se26Rows(d.id):null; return R?estItems(R,"B · Additional funding by initiative (Supplementary Estimates (A) and (B)), FY 2026–27")+`<p class="note">The letter after each vote number shows which release approved the item: a for Supplementary Estimates (A), b for (B). Vote 1 is operating, 5 capital, 10 grants and contributions. Statutory lines are updated forecasts of spending already allowed by law. Transfers between departments are under C · Changes and transfers.</p><div class="src">Sources: ${SE26_SRC.map(fA).join(" · ")} · ${fA(EST26_SRC.sa)} · ${fA(EST26_SRC.sb)}</div>`:estItems(X.B,"B · Additional funding (Supplementary Estimates (A) and (B)), FY 2026–27")+sA;})()),
   adj:fRoll("C","by","Changes and transfers","Transfers with other departments in Supplementary Estimates (A) and (B)",sg(c),"cau",estItems(X.C,"C · Changes and transfers, FY 2026–27")+sA),
   tot:fRoll("E","bk","Totals","Approved so far this year",fB(tot)+" approved","",moneyTbl+sM.replace("</div>"," · "+fA(EST26_SRC.sa)+" · "+fA(EST26_SRC.sb)+"</div>"))}; }
/* FY 2025–26: estimates by round, same layout; not audited yet */
const EST25_SRC={me:["Treasury Board: 2025–26 Main Estimates, organization summary (CSV)","https://www.canada.ca/content/dam/tbs-sct/documents/planned-government-spending/main-estimates/2025-26/organization-summary.csv"],a:["Treasury Board: Supplementary Estimates (A), 2025–26, organization summary (CSV)","https://www.canada.ca/content/dam/tbs-sct/documents/planned-government-spending/supplementary-estimates/organization-summary-a-2025-26.csv"],b:["Treasury Board: Supplementary Estimates (B), 2025–26, organization summary (CSV)","https://www.canada.ca/content/dam/tbs-sct/documents/planned-government-spending/supplementary-estimates/organization-summary-b-2025-26.csv"],c:["Treasury Board: Supplementary Estimates (C), 2025–26, organization summary (CSV)","https://www.canada.ca/content/dam/tbs-sct/documents/planned-government-spending/supplementary-estimates/organization-summary-c-2025-26.csv"]};
const RND={a:"Supplementary Estimates (A)",b:"Supplementary Estimates (B), tabled Nov 7, 2025",c:"Supplementary Estimates (C), tabled Feb 12, 2026"};
function est25Block(d){ const X=typeof EST25!=="undefined"&&EST25[d.id]; if(!X) return null;
  const S=a=>a.reduce((t,r)=>t+r[r.length-1],0), a=S(X.A), b=S(X.B), tr=S(X.C), oth=X.O.reduce((t,v)=>t+v,0), c=tr+oth, tot=a+b+c, add=b+c;
  const bd=(l,cl)=>`<span class="fbadge sm ${cl}">${l}</span>`, sg=v=>v===0?fB(0):(v<0?"−":"+")+fB(Math.abs(v));
  const srcAll=`<div class="src">Sources: ${fA(EST25_SRC.me)} · ${fA(EST25_SRC.a)} · ${fA(EST25_SRC.b)} · ${fA(EST25_SRC.c)}</div>`;
  const byRound=(rows,cap,none)=>{const L="abc".split("").filter(l=>rows.some(r=>r[0]===l)); return L.length?L.map(l=>estItems(rows.filter(r=>r[0]===l).map(r=>r.slice(1)),cap+" · "+RND[l])).join(""):estItems([],cap,none);};
  const R=[[bd("A","bk")+"Budget (Main Estimates)",a,""],[bd("B","by")+"Additional funding (Supplementary Estimates)",b,"cau"],[bd("C","by")+"Changes and transfers",c,"cau"],[bd("E","bk")+"Total approved through Supplementary Estimates (C)",tot,"","tot"]];
  const moneyTbl=`<div class="sctwrap"><table class="sct fmoney"><thead><tr><th scope="col">Item</th><th scope="col">Amount</th></tr></thead><tbody>${R.map(r=>`<tr${r[3]?' class="tot"':""}><th scope="row">${r[0]}</th>${fCol(r[1],r[2])}</tr>`).join("")}
     <tr><th scope="row">${bd("","fsp")}Spent during the year</th><td class="muted" style="text-align:right">Not audited yet</td></tr></tbody></table></div><p class="note">The year ended Mar 31, 2026. Funding approved after Supplementary Estimates (C) and the amount spent will come with the audited Public Accounts, due by Dec 31, 2026.</p>`;
  const othRows=[["Before (A)",X.O[0]],["Between (A) and (B)",X.O[1]],["Between (B) and (C)",X.O[2]]].filter(r=>r[1]!==0);
  const othTbl=othRows.length?`<div class="sctwrap"><table class="sct fitems"><caption>Other changes between Supplementary Estimates: Treasury Board central votes and transfers by Order in Council</caption><thead><tr><th scope="col">When</th><th scope="col">Amount</th></tr></thead><tbody>${othRows.map(r=>`<tr><td>${r[0]}</td>${fCol(r[1],"cau")}</tr>`).join("")}<tr class="tot"><th scope="row">Total</th>${fCol(oth,"cau")}</tr></tbody></table></div>`:"";
  return {
   cards:`<div class="dsh-kpis k4">${[
    ["A · Budget",fB(a),fPill("neu","Main Estimates"),"",fGauge(100,"neu","Budget")],
    [add<0?"B–C · Net change":"B–C · Added",sg(add),fPill("watch",add<0?"Net reduction during the year":"Funding added during the year"),"",fGauge(Math.abs(add)/a*100,"watch","Change vs budget")],
    ["E · Total approved",fB(tot),fPill("neu",fB(a)+" "+(add<0?"−":"+")+" "+fB(Math.abs(add))),"",fGauge(tot/a*100,"neu","Approved vs budget")],
    ["Spent","—",fPill("watch","Not audited yet"),"",""]].map(fCard).join("")}</div>`,
   fund:fRoll("$","bs","Financial Summary","Where the funding came from",fB(tot)+" approved","",moneyTbl+srcAll),
   bud:fRoll("A","bk","Budget","Main Estimates, by vote",fB(a),"",estItems(X.A,"A · Budget (Main Estimates), FY 2025–26","A")+`<div class="src">Source: ${fA(EST25_SRC.me)}</div>`),
   supp:fRoll("B","by","Additional funding","Supplementary Estimates approved during the year",sg(b),"cau",byRound(X.B,"B · Additional funding")+srcAll),
   adj:fRoll("C","by","Changes and transfers","Transfers, central votes and Orders in Council",sg(c),"cau",byRound(X.C,"C · Transfers","None in the Supplementary Estimates.")+othTbl+srcAll),
   tot:fRoll("E","bk","Totals","Approved by Parliament through Supplementary Estimates (C)",fB(tot)+" approved","",moneyTbl+srcAll)}; }
function fedCycle(){
  const R=[
   ["Federal budget","Fall (since Budget 2025)","The government's economic priorities, projections and proposed new measures. It does not itself authorise spending.","Budget 2026 page"],
   ["Economic and fiscal update","Spring (since 2026)","Updated economic and fiscal projections.","Referenced on the Budget 2026 page"],
   ["Main Estimates","Tabled by March 1, before the fiscal year starts on April 1","The amounts Parliament is asked to approve for the coming fiscal year.","Basis of the “budgeted” amounts"],
   ["Departmental Plans","Shortly after the Main Estimates, before the fiscal year starts","Each department's priorities, expected results and resources over three years.","Budgeted spending, staff and goals"],
   ["Interim supply bill","Introduced by March 26","Funds the first three months of the fiscal year from the Main Estimates.","—"],
   ["Full supply bill","Introduced by June 23","Funds the rest of the Main Estimates.","—"],
   ["Supplementary Estimates","Usually spring, fall and winter (bills by June 23, Dec 10 and March 26)","Spending needs that were not ready for the Main Estimates or have since changed.","Not shown yet; the reason spending can exceed the “budgeted” amount"],
   ["Public Accounts of Canada","Fall, no later than Dec 31 after the fiscal year ends","Audited financial statements and actual spending by department.","Actual spending (FY 2025–26 tabled Nov 6, 2026)"],
   ["Departmental Results Reports","Fall, after the Public Accounts","Each department's actual results compared with its Departmental Plan.","Goals and results"]];
  return vRoll("Federal reporting cycle","When plans, approvals and results are published",`<div class="sctwrap"><table class="sct b26t"><thead><tr><th scope="col">Document</th><th scope="col">When</th><th scope="col">What it contains</th><th scope="col">On ParliVue</th></tr></thead><tbody>${R.map(r=>`<tr><th scope="row">${r[0]}</th><td class="b26x">${r[1]}</td><td class="b26x">${r[2]}</td><td class="b26x">${r[3]}</td></tr>`).join("")}</tbody></table></div>
    <div class="note">The fiscal year runs April 1 to March 31. Parliament approves spending through appropriation acts based on the Estimates; budgets and economic updates set out plans and projections but do not authorise spending.</div>
    <div class="src">Source: ${fA(["Treasury Board of Canada Secretariat: Reporting cycle (updated Aug 24, 2026)","https://www.canada.ca/en/treasury-board-secretariat/services/planned-government-spending/expenditure-management-system/reporting-cycle.html"])}</div>`,false);
}
const FED_AFR26=["Department of Finance: Annual Financial Report of the Government of Canada, Fiscal Year 2025–2026","https://www.canada.ca/en/department-finance/services/publications/annual-financial-report/2026.html"];
const FED_OAG26=["Office of the Auditor General of Canada: Commentary on the 2025–2026 Financial Audits (Nov 9, 2026)","https://www.canada.ca/en/auditor-general/our-work/audit-reports/27-202611-commentary-financial-audits-2025-2026.html"];
/* Audited government-wide results, $ millions, from the Annual Financial Report 2025–26 (published Nov 6, 2026; amounts published in billions to one decimal). */
const FED_GOV26={y:"FY 2025–26",p:"FY 2024–25",rows:[
 ["Revenues",526400,511000],["Program expenses, excluding net actuarial losses",498500,489900],["Public debt charges",53500,53400],
 ["Net actuarial losses",13600,4000],["Total expenses",565700,547300],["Budgetary balance (deficit)",-39300,-36300],["Federal debt (accumulated deficit)",1306100,1266500]],
 gdp:["40.2%","40.7%"]};
/* Budget 2025 Comprehensive Expenditure Review: planned reductions for one department (fed_cer25.js). Newest year first. */
/* Finance Canada's own Quarterly Financial Report for the quarter ended Dec 31, 2025 (unaudited), set beside the audited year-end (PA25_TOT). Thousands of dollars as published. */
const QFR25={11:{src:["Department of Finance Canada: Quarterly Financial Report for the quarter ended December 31, 2025 (unaudited)","https://publications.gc.ca/collections/collection_2026/fin/F12-14-2025-3-eng.pdf"],
  auth:149731891, ytd:112286770, q3:37034647, prevYtd:109104171, prevAuth:144967340,
  lines:[["Program expenditures (Vote 1)",514190,305097],["Major transfers to other governments",96005975,72638895],["Interest on debt and other liabilities",49060000,36761876],["Direct program expenses",4151726,2580902]]}};
function qfrBlock(d){
  if(typeof QFR25==="undefined"||!QFR25[d.id]||typeof PA25_TOT==="undefined"||!PA25_TOT[d.id]) return "";
  const q=QFR25[d.id], T=PA25_TOT[d.id], k=v=>fB(v*1000);
  const body=`<p class="fynote">Each quarter, departments publish an unaudited report on their spending so far. This compares the department's report for April 1 to December 31, 2025 (three quarters of FY 2025–26) with its audited year-end figures in the Public Accounts. Budgetary spending only; amounts in millions.</p>
   <div class="sctwrap"><table class="sct nodesc"><caption>${fEsc(d.name)} · FY 2025–26</caption><thead><tr><th scope="col"></th><th scope="col">Year-end, March 31, 2026<small class="fth">audited Public Accounts</small></th><th scope="col">At December 31, 2025<small class="fth">quarterly report, unaudited</small></th></tr></thead>
   <tbody><tr><th scope="row">Total approved for the year</th><td>${fB(T.auth)}</td><td>${k(q.auth)}</td></tr>
   <tr><th scope="row">Spent</th><td>${fB(T.used)} <small>full year</small></td><td>${k(q.ytd)} <small>April to December</small></td></tr>
   <tr><th scope="row">Not spent</th><td>${fB(T.lapsed)}</td><td><span class="muted">—</span></td></tr></tbody></table></div>
   <div class="sctwrap"><table class="sct nodesc"><caption>Quarterly report, by type of spending · at December 31, 2025</caption><thead><tr><th scope="col">Type</th><th scope="col">Approved for the year</th><th scope="col">Spent April to December</th></tr></thead>
   <tbody>${q.lines.map(r=>`<tr><th scope="row">${r[0]}</th><td>${k(r[1])}</td><td>${k(r[2])}</td></tr>`).join("")}<tr class="tot"><th scope="row">Total budgetary</th><td>${k(q.auth)}</td><td>${k(q.ytd)}</td></tr></tbody></table></div>
   <p class="note">A year earlier, at December 31, 2024, the department had spent ${k(q.prevYtd)} of ${k(q.prevAuth)} approved for FY 2024–25; its audited full-year spending for FY 2024–25 was ${fB(T.usedPrev)}. Total approved can change after December as Parliament approves more funding and statutory amounts, such as interest on the debt, are updated. The quarterly report covers this department only, not the whole Government of Canada.</p>
   <div class="src">Sources: ${fA(q.src)} · ${fA(PA25_SRC)}</div>`;
  return fRoll("Q","bs","Quarterly report compared with year-end","Spending to December 31, 2025, and the audited full year",fB(T.used)+" spent","",body);
}
function cerBlock(d){
  if(typeof CER25==="undefined"||!CER25[d.id]) return "";
  const c=CER25[d.id], ord=[4,3,2,1,0], m=v=>v==null?"—":(v<0?"−":"")+"$"+Math.abs(v).toLocaleString("en-CA",{minimumFractionDigits:1,maximumFractionDigits:1})+"M";
  const head=`<tr><th scope="col">Planned reduction</th>${ord.map(i=>`<th scope="col">${CER25_YRS[i]}</th>`).join("")}</tr>`;
  const line=(lab,v,cls)=>`<tr${cls?` class="${cls}"`:""}><th scope="row">${lab}</th>${ord.map(i=>`<td>${m(v[i])}</td>`).join("")}</tr>`;
  let rows=c.rows.map(r=>line(r[0],r.slice(1))).join("");
  if(c.tot) rows+=line(c.totLab||"Total",c.tot,"tot");
  if(c.extra) rows+=c.extra.map(r=>line(r[0],r.slice(1))).join("");
  if(c.shared) rows+=line(c.shared[0],c.shared[1]);
  const y1=c.tot?c.tot[0]:null;
  const body=`<p class="fynote">Budget 2025 (Nov 4, 2025) set out the Comprehensive Expenditure Review: planned reductions in spending by organisation, starting in FY 2026–27. Amounts are in millions, on an accrual basis, as published; they may not add up exactly because of rounding. Reductions for FY 2026–27 are to be reflected in that year's Estimates.</p>
    <div class="sctwrap"><table class="sct nodesc"><caption>${fEsc(c.org)} · planned reductions</caption><thead>${head}</thead><tbody>${rows}</tbody></table></div>
    ${c.note?`<p class="note">${fEsc(c.note)}</p>`:""}
    <p class="note">Themes, as Budget 2025 names them: modernising government operations (running the department more efficiently), streamlining program delivery, and recalibrating government programs (changing or ending programs).</p>
    <div class="src">Source: ${fA(CER25_SRC)}</div>`;
  return fRoll("−","bs","Budget 2025 planned reductions","Comprehensive Expenditure Review, FY 2026–27 onward",y1!=null?m(y1)+" in FY 2026–27":"Shared amount","",body);
}
function fedYearPanel(D){
  if(typeof pvYear!=="function"||typeof PA25_TOT==="undefined") return "";
  const T=D.map(d=>[d,PA25_TOT[d.id]]).filter(x=>x[1]);
  const over=T.filter(x=>x[1].used>x[1].main), overT=T.filter(x=>x[1].lapsed<0);
  const dnd=PA25_TOT[20], lap=T.reduce((t,x)=>t+x[1].lapsed,0), top=[...T].sort((a,b)=>b[1].lapsed-a[1].lapsed).slice(0,2);
  const G=typeof DRR25!=="undefined"?Object.values(DRR25).flatMap(x=>x.goals):[], gm=G.filter(z=>z.s==="met").length, gn=G.filter(z=>z.s==="not met").length;
  const bn=v=>"$"+(v/1e9).toFixed(1)+" billion";
  const body=pvYear([
   ["Key events",[
    ["Federal election","A federal election was held on April 28, 2025, early in the fiscal year.",""],
    ["Consumer carbon price","The federal fuel charge stopped applying on April 1, 2025. Revenue from pollution pricing and the Canada Carbon Rebate payments wound down.",""],
    ["Defence and the Coast Guard",`National Defence spent ${bn(dnd.used)}, against a starting budget of ${bn(dnd.main)}, after large increases approved during the year. The Canadian Coast Guard moved from Fisheries and Oceans Canada to National Defence on Sept 2, 2025.`,""],
    ["Budget 2025","The federal budget was tabled on November 4, 2025, partway through the year.",""]]],
   ["Met or beat the plan",[
    ["Deficit","The deficit was $39.3 billion. The Government reports this was $27.5 billion lower than projected in the Spring Economic Update 2026, citing lower program spending and stronger revenues.",""],
    ["Within budget",`${T.length-over.length} of ${T.length} departments spent no more than their starting budget${overT.length?"":", and none spent more than Parliament approved"}.`,""],
    ["Goals",G.length?`Departments rated ${gm.toLocaleString("en-CA")} of ${(gm+gn).toLocaleString("en-CA")} assessed goals as met.`:"",""]].filter(r=>r[1])],
   ["Audited results for the whole government",[
    ["Clean audit opinion","The Auditor General gave an unmodified (clean) audit opinion on the Government of Canada's consolidated financial statements for FY 2025–26, the 28th year in a row.",fA(FED_OAG26)],
    ...FED_GOV26.rows.map(r=>{const w=v=>(v<0?"−":"")+"$"+Math.abs(v).toLocaleString("en-CA")+"M";return [r[0],`${w(r[1])} in FY 2025–26; ${w(r[2])} in FY 2024–25.`,""];}),
    ["Federal debt as a share of the economy",`${FED_GOV26.gdp[0]} of GDP at March 31, 2026; ${FED_GOV26.gdp[1]} a year earlier.`,"Amounts were published in billions to one decimal and are shown here in millions. "+fA(FED_AFR26)]]],
   ["Auditor General's observations",[
    ["National Defence inventory","Concerns about National Defence's inventory accounting were raised for the 23rd year in a row. The errors understated the annual deficit by an estimated $751M.",""],
    ["Operating expenses","Errors in operating expenses overstated the annual deficit by an estimated $1,000M.",""],
    ["Public Service Pension Fund","For the second year, the surplus was reduced to the maximum allowed by law: $904M was moved to the Consolidated Revenue Fund, for a two-year total of $2,800M.",""],
    ["COVID-19 programs","About $4,500M in COVID-19 benefits were written off as not recoverable. $7,200M in Canada Emergency Business Account loans remained outstanding, of which $5,600M is identified as likely uncollectable.",""],
    ["Pay","18% of employees tested had an error in their basic or acting pay; 70% of those errors came from delays in processing pay changes.",""],
    ["System access","The audit found recurring weaknesses in controls over access to key government financial systems.",fA(FED_OAG26)]]],
   ["Did not meet the plan",[
    ["Spending over budget",`${over.length} of ${T.length} departments spent more than their starting budget, led by National Defence.`,""],
    ["Unspent funding",`${bn(lap)} approved for these departments went unspent, including ${top.map(x=>bn(x[1].lapsed)+" at "+fEsc(x[0].name)).join(" and ")}.`,""],
    ["Goals not met",G.length?`${gn.toLocaleString("en-CA")} goals were rated not met by the departments themselves.`:"",""]].filter(r=>r[1])]
  ],[fA(PA25_SRC),fA(FED_AFR26),fA(FED_OAG26)].concat(typeof DRR25_SRC!=="undefined"?[fA(DRR25_SRC)]:[]).join(" · "));
  return `<div class="fstack">${fRoll("i","bs","What happened in FY 2025–26","Highlights: key events and results against plan",over.length+" of "+T.length+" over starting budget","up",body)}</div>`;
}
function fedOverview(){
  const el=document.getElementById("fedscore"), D=FSC.depts;
  const have=D.filter(d=>fLast(d)), P=have.reduce((s,d)=>s+fLast(d)[1],0), A=have.reduce((s,d)=>s+fLast(d)[2],0);
  const PA=D.every(d=>d.pa24)?D.reduce((t,d)=>({auth:t.auth+d.pa24.auth,used:t.used+d.pa24.used,lapsed:t.lapsed+d.pa24.lapsed}),{auth:0,used:0,lapsed:0}):null;
  const C=D.reduce((c,d)=>{c.m+=d.c24["met"];c.n+=d.c24["not met"];c.u+=d.c24["not available"]+d.c24["to be achieved"]+d.c24[""];return c;},{m:0,n:0,u:0});
  const TX=D.reduce((t,d)=>{t.x+=d.tr.bigx;t.b+=d.tr.big;return t;},{x:0,b:0});
  const T25=id=>(typeof PA25_TOT!=="undefined"&&PA25_TOT[id])||null;
  const G25=id=>{const K={m:0,n:0,u:0};((typeof DRR25!=="undefined"&&DRR25[id])||{goals:[]}).goals.forEach(g=>{if(g.s==="met")K.m++;else if(g.s==="not met")K.n++;else K.u++;});return K;};
  const S5=D.reduce((t,d)=>{const x=T25(d.id)||{};return {main:t.main+(x.main||0),auth:t.auth+(x.auth||0),used:t.used+(x.used||0),lapsed:t.lapsed+(x.lapsed||0)};},{main:0,auth:0,used:0,lapsed:0});
  const over5=D.filter(d=>T25(d.id)&&T25(d.id).used>T25(d.id).main).length, overAuth5=D.filter(d=>T25(d.id)&&T25(d.id).used>T25(d.id).auth).length;
  const K5=D.reduce((t,d)=>{const k=G25(d.id);return {m:t.m+k.m,n:t.n+k.n,u:t.u+k.u};},{m:0,n:0,u:0}), q5=K5.m/(K5.m+K5.n)*100, cl5=q5>=75?"ok":q5>=50?"watch":"off";
  const p26=D.reduce((s,d)=>s+(d.plan.y26||0),0), p25=D.reduce((s,d)=>s+(d.plan.y25||0),0), f26=D.reduce((s,d)=>s+(d.plan.f26||0),0), tp=C.m/(C.m+C.n)*100, sp=fSpend(P,A), sp5=fSpend(S5.main,S5.used);
  /* one section per fiscal year, all built the same way: heading, summary cards, (What happened), table */
  const over24=have.filter(d=>fLast(d)[2]>fLast(d)[1]).length, overAuth24=D.filter(d=>d.pa24&&d.pa24.used>d.pa24.auth).length;
  const KP={
   y26:`<div class="dsh-kh">FY 2026–27 · this year (April 1, 2026 – March 31, 2027)<span>Plans only: results for this year come out in fall 2027.</span></div>
   <div class="dsh-kpis k4f" aria-label="FY 2026–27 summary">${[
    ["Budget · FY 2026–27",fBk(p26),fPill("neu",(p26>=p25?"+":"−")+Math.abs((p26-p25)/p25*100).toFixed(1)+"% vs FY 2025–26 plans"),"Planned spending in the 2026–27 Departmental Plans of all "+D.length+" departments, with "+fN(f26)+" full-time staff planned. Does not include Budget 2026 (Nov 5, 2026) proposals.",fGauge(100,"neu","Budget","planned")],
    ["Spent · FY 2026–27","$0M",fPill("watch","Not known yet"),"Reported after the year ends, in the Public Accounts (fall 2027)",fGauge(0,"neu","Spent vs starting budget")],
    ["Over budget · FY 2026–27","0 of "+D.length,fPill("watch","Not known yet"),"Known once the year's spending is audited",fGauge(0,"neu","Departments over starting budget","of departments")],
    ["Goals met · FY 2026–27","0 of 0",fPill("watch","Not known yet"),"From the 2026–27 Departmental Results Reports (fall 2027)",fGauge(0,"neu","Goals met")]
   ].map(fCard).join("")}</div>`,
   y25:`<div class="dsh-kh">FY 2025–26 · latest results (April 1, 2025 – March 31, 2026)<span>Audited Public Accounts and 2025–26 Departmental Results Reports, both tabled Nov 6, 2026.</span></div>
   <div class="dsh-kpis k4f" aria-label="FY 2025–26 summary">${[
    ["Spent · FY 2025–26",fBk(S5.used),fPill(S5.used>S5.main?"off":"ok",(S5.used>S5.main?"Over starting budget +":"Under starting budget −")+fB(Math.abs(S5.used-S5.main))),"Starting budget "+fB(S5.main)+" (Main Estimates) · all "+D.length+" departments",fGauge(S5.used/S5.main*100,S5.used>S5.main?"off":"ok","Spent vs starting budget","of starting budget")],
    ["Over budget · FY 2025–26",over5+" of "+D.length,fPill(over5>D.length/2?"off":"watch",overAuth5?overAuth5+" over total approved":"None over total approved"),"Spent more than the budget set at the start of the year. Parliament can approve more funding during the year.",fGauge(over5/D.length*100,over5>D.length/2?"off":"watch","Departments over starting budget","of departments")],
    ["Approved but not spent · FY 2025–26",fBk(S5.lapsed),fPill("neu",fPf(S5.used/S5.auth*100)+"% of total approved was spent"),"Parliament approved "+fB(S5.auth)+" in total, including funding added during the year",fGauge(S5.used/S5.auth*100,"ok","Spent vs total approved","of total approved")],
    ["Goals met · FY 2025–26",fN(K5.m)+" of "+fN(K5.m+K5.n),fPill(cl5,fN(K5.n)+" not met"),fN(K5.u)+" more not yet measurable or not rated",fGauge(q5,cl5,"Goals met","of goals rated")]
   ].map(fCard).join("")}</div>`,
   y24:`<div class="dsh-kh">FY 2024–25 · final results (April 1, 2024 – March 31, 2025)<span>Treasury Board open data and the audited Public Accounts of Canada 2025.</span></div>
   <div class="dsh-kpis k4f" aria-label="FY 2024–25 summary">${[
    ["Spent · FY 2024–25",fBk(A),fPill(A>P?"off":"ok",(A>P?"Over budget +":"Under budget −")+fB(Math.abs(A-P))),"Start-of-year budget "+fB(P)+" · "+have.length+" departments in the open data",fGauge(A/P*100,A>P?"off":"ok","Spent vs budget","of starting budget")],
    ["Over budget · FY 2024–25",over24+" of "+have.length,fPill(over24>have.length/2?"off":"watch",overAuth24?overAuth24+" over total approved":"None over total approved"),"Spent more than the budget set at the start of the year. Parliament can approve more funding during the year.",fGauge(over24/have.length*100,over24>have.length/2?"off":"watch","Departments over budget","of departments")],
    PA?["Approved but not spent · FY 2024–25",fBk(PA.lapsed),fPill("neu",fPf(PA.used/PA.auth*100)+"% of total approved was spent"),"Parliament approved "+fB(PA.auth)+" in total, including funding added during the year",fGauge(PA.used/PA.auth*100,"ok","Spent vs total approved","of total approved")]:["Approved but not spent · FY 2024–25","—",fPill("neu","Not available"),"",""],
    ["Goals met · FY 2024–25",fN(C.m)+" of "+fN(C.m+C.n),fPill(tp>=75?"ok":tp>=50?"watch":"off",fN(C.n)+" not met"),fN(C.u)+" more not yet measurable or not rated",fGauge(tp,tp>=75?"ok":tp>=50?"watch":"off","Goals met","of goals rated")]
   ].map(fCard).join("")}</div>`
  };
  /* the table: one fiscal year at a time; every column is sortable */
  const td=(v,html,cls)=>`<td data-v="${v==null?"":v}"${cls?` class="${cls}"`:""}>${html}</td>`;
  const nm=d=>`<th scope="row" data-v="${fEsc(d.name)}"><button class="linkbtn fdgo" data-id="${d.id}">${d.name}</button></th>`;
  const paC=a=>a?td(a.used/a.auth*100,`${fPf(a.used/a.auth*100)}% <small>${fB(a.lapsed)} unspent</small>`,"vcell dn"):td(null,'<span class="muted">—</span>');
  const gC=(m,n)=>{const k=m+n,q=k?m/k*100:null;return k?td(q,`${fPf(q)}% <small>${m} of ${k}</small>`,"vcell "+(q>=75?"dn":q<50?"up":"cau")):td(null,'<span class="muted">—</span>');};
  const dC=(p,a)=>{if(!p) return td(null,'<span class="muted">Not in open data</span>');const s=fSpend(p,a);return td(a-p,vsSgn(a-p,fB)+` <small>${vsP(s.pc)}</small>`,"vcell "+s.cls);};
  const V={
   y25:{lab:"FY 2025–26",sub:"latest results",
    cols:[["Starting budget","Main Estimates"],["Spent","audited"],["Difference","from starting budget"],["Share of total approved spent","audited"],["Goals met","as rated by the department"]],
    row:d=>{const x=T25(d.id),k=G25(d.id);return x?td(x.main,fB(x.main))+td(x.used,fB(x.used))+dC(x.main,x.used)+paC(x)+gC(k.m,k.n):td(null,"—")+td(null,"—")+td(null,"—")+td(null,"—")+gC(k.m,k.n);},
    tot:`<td>${fB(S5.main)}</td><td>${fB(S5.used)}</td><td class="vcell ${sp5.cls}">${vsSgn(S5.used-S5.main,fB)} <small>${vsP(sp5.pc)}</small></td><td class="vcell dn">${fPf(S5.used/S5.auth*100)}% <small>${fB(S5.lapsed)} unspent</small></td><td>${fPf(q5)}% <small>${fN(K5.m)} of ${fN(K5.m+K5.n)}</small></td>`,
    totLab:`all ${D.length} departments`,
    notes:`<li><b>Starting budget</b> is the Main Estimates amount in the Public Accounts. <b>Difference</b> compares spending with it, so a department shows as over its starting budget even when Parliament approved extra funding during the year.</li>
      <li><b>Share of total approved spent:</b> spending against all funding Parliament approved during the year, including Supplementary Estimates and transfers. Government-wide: ${fB(PA25_GOV.auth)} approved, ${fB(PA25_GOV.used)} spent, ${fB(PA25_GOV.lapsed)} not spent (${fA(PA25_SRC)}).</li>
      <li><b>Transfers between departments</b> can make a department look over or under its starting budget. The Canadian Coast Guard moved from Fisheries and Oceans Canada to National Defence on Sept 2, 2025. Each department's FY 2025–26 section lists its transfers.</li>
      <li><b>Goals met:</b> goals rated “met” out of those rated “met” or “not met”, from the 2025–26 Departmental Results Reports. Goals due later or not reported are left out.</li>`},
   y24:{lab:"FY 2024–25",sub:"final results",
    cols:[["Budget","start of year"],["Spent","actual"],["Difference","from budget"],["Share of total approved spent","audited"],["Goals met","as rated by the department"],["Reasons published","for big program differences"]],
    row:d=>{const h=fLast(d),t=fTgt(d.c24);return (h?td(h[1],fB(h[1]))+td(h[2],fB(h[2])):td(null,"—")+td(null,"—"))+dC(h&&h[1],h&&h[2])+paC(d.pa24)+gC(d.c24["met"],d.c24["not met"])+(d.tr.big?td(d.tr.bigx/d.tr.big*100,fRatio(d.tr.bigx,d.tr.big).txt):td(null,'<span class="muted">—</span>'));},
    tot:`<td>${fB(P)}</td><td>${fB(A)}</td><td class="vcell ${sp.cls}">${vsSgn(A-P,fB)} <small>${vsP(sp.pc)}</small></td>${PA?`<td class="vcell dn">${fPf(PA.used/PA.auth*100)}% <small>${fB(PA.lapsed)} unspent</small></td>`:"<td></td>"}<td>${fPf(tp)}% <small>${fN(C.m)} of ${fN(C.m+C.n)}</small></td><td>${TX.x} of ${TX.b}</td>`,
    totLab:`${have.length} departments with results in the open data${D.length>have.length?" (excludes "+D.filter(d=>!fLast(d)).map(d=>d.name).join(", ")+"; the share-of-approved column includes it)":""}`,
    notes:`<li><b>Budget, Spent and Difference</b> come from the Treasury Board's open data for FY 2024–25.</li>
      ${PA?`<li><b>Share of total approved spent:</b> from the audited Public Accounts. Government-wide: ${fB(FSC.pa24.tot.auth)} approved, ${fB(FSC.pa24.tot.used)} spent, ${fB(FSC.pa24.tot.lapsed)} not spent (${fA(FSC.pa24.src)}).</li>`:""}
      <li><b>Reasons published:</b> programs that were off budget by at least 10% and $1M, and how many of them include the department's reason in the open data. A department may still explain them in its Departmental Results Report.</li>`},
   y26:{lab:"FY 2026–27",sub:"this year: plans",
    cols:[["Budget","2026–27 Departmental Plan"],["Change","from FY 2025–26 plan"],["Staff planned","full-time staff"],["Planned reduction","Budget 2025, for FY 2026–27"]],
    row:d=>{const ch=d.plan.y25&&!d.plan.cmp26?(d.plan.y26-d.plan.y25)/d.plan.y25*100:null, cr=typeof CER25!=="undefined"&&CER25[d.id]&&CER25[d.id].tot?CER25[d.id].tot[0]:null;return td(d.plan.y26,fB(d.plan.y26))+(ch!=null?td(ch,vsP(ch)):td(null,`<span class="muted">${d.plan.cmp26?"Not comparable":"—"}</span>`))+td(d.plan.f26,fN(d.plan.f26))+(cr!=null?td(cr,"$"+cr.toLocaleString("en-CA",{minimumFractionDigits:1,maximumFractionDigits:1})+"M"):td(null,'<span class="muted">Shared</span>'));},
    tot:`<td>${fB(p26)}</td><td>${vsP((p26-p25)/p25*100)}</td><td>${fN(f26)}</td><td>${typeof CER25_GOV!=="undefined"?"$"+CER25_GOV.tot[0].toLocaleString("en-CA")+"M <small>all organisations</small>":""}</td>`,
    totLab:`all ${D.length} departments`,
    notes:`<li><b>Budget</b> is planned spending in each department's 2026–27 Departmental Plan. It does not include Budget 2026 (Nov 5, 2026) proposals or funding added during the year; each department's FY 2026–27 section shows the Supplementary Estimates approved so far.</li>
      <li><b>Not comparable:</b> the department's plan says its FY 2026–27 amounts cannot be compared directly with FY 2025–26, for example because of the Coast Guard's move to National Defence.</li>
      <li><b>Planned reduction:</b> the department's own planned reduction for FY 2026–27 from Budget 2025's Comprehensive Expenditure Review (accrual basis). The Canada Revenue Agency figure is net of savings it reinvests. Veterans Affairs is much smaller on a cash basis ($88.0M). "Shared": the regional development agencies have one combined amount. The total row is Budget 2025's total for all organisations reviewed, including agencies and Crown corporations not listed here. ${typeof CER25_SRC!=="undefined"?fA(CER25_SRC):""}</li>`}
  };
  const tbl=k=>{const v=V[k];return `<div class="sctwrap"><table class="sct fedtbl"><caption>${D.length} departments · ${v.lab} · select a name for its dashboard, or a heading to sort</caption><thead><tr><th scope="col"><button class="fsort" data-c="0">Department</button></th>${v.cols.map((c,i)=>`<th scope="col"><button class="fsort" data-c="${i+1}">${c[0]}<small class="fth">${c[1]}</small></button></th>`).join("")}</tr></thead><tbody>${D.map(d=>`<tr>${nm(d)}${v.row(d)}</tr>`).join("")}</tbody>
     <tfoot><tr class="tot"><th scope="row">Total<small class="fcr">${v.totLab}</small></th>${v.tot}</tr></tfoot></table></div>
`;};
  const yrs=[["y26","FY 2026–27","this year: plans"],["y25","FY 2025–26","latest results"],["y24","FY 2024–25","final results"]];
  const SRC=`<div class="src">Sources: ${fA(PA25_SRC)} · ${typeof DRR25_SRC!=="undefined"?fA(DRR25_SRC)+" · ":""}${fA(FSC_SRC.rbpo)} · ${fA(FSC_SRC.pipo)}</div>`;
  const view=k=>KP[k]+(k==="y25"?fedYearPanel(D):"")+tbl(k)+SRC;
  el.innerHTML=fedHead()+`
    <div class="fyr" role="group" aria-label="Fiscal year shown"><span class="fyrl">Show</span>${yrs.map((y,i)=>`<button type="button" data-y="${y[0]}" aria-pressed="${y[0]==="y25"?"true":"false"}"><span class="fyy">${y[1]}</span><small>${y[2]}</small></button>`).join("")}</div>
    <div id="fedtblbox">${view("y25")}</div>
    ${fedCycle()}`;
  const box=el.querySelector("#fedtblbox");
  const wire=()=>{
    box.querySelectorAll(".fdgo").forEach(b=>b.onclick=()=>{fedDept(+b.dataset.id); window.scrollTo(0,el.offsetTop-10);});
    box.querySelectorAll(".fsort").forEach(b=>b.onclick=()=>{
      const c=+b.dataset.c, dir=b.dataset.dir==="desc"?"asc":b.dataset.dir==="asc"?"desc":(c?"desc":"asc"), tb=box.querySelector("tbody");
      box.querySelectorAll(".fsort").forEach(x=>{delete x.dataset.dir; x.closest("th").removeAttribute("aria-sort");});
      b.dataset.dir=dir; b.closest("th").setAttribute("aria-sort",dir==="asc"?"ascending":"descending");
      const val=r=>r.children[c].dataset.v, rows=[...tb.rows];
      rows.sort((x,y)=>{const a=val(x),z=val(y); if(a===""&&z!=="") return 1; if(z===""&&a!=="") return -1; const r=c?(+a)-(+z):a.localeCompare(z,"en-CA"); return dir==="asc"?r:-r;});
      rows.forEach(r=>tb.appendChild(r));});
  };
  wire();
  el.querySelectorAll(".fyr button").forEach(b=>b.onclick=()=>{el.querySelectorAll(".fyr button").forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false")); box.innerHTML=view(b.dataset.y); wire();});
}
function fedDept(id,tab0){
  const el=document.getElementById("fedscore"), d=FSC.depts.find(x=>x.id===id), h=fLast(d), t=fTgt(d.c24);
  const sp=h?fSpend(h[1],h[2]):null;
  const ftep=h&&h[3]?h[4]/h[3]*100:null;
  const R5=typeof DRR25!=="undefined"&&DRR25[d.id], H5=R5&&R5.h, K5=(R5?R5.goals:[]).reduce((c,g)=>{if(g.s==="met")c.m++;else if(g.s==="not met")c.n++;else c.u++;return c;},{m:0,n:0,u:0}), q5=K5.m+K5.n?K5.m/(K5.m+K5.n)*100:null, c5=q5==null?"neu":q5>=75?"ok":q5>=50?"watch":"off";
  const cards=`<div class="dsh-kh"><span>Amounts in millions of dollars ($M). Pick a year below to see more.</span></div>`;
  const x26=`<div class="dsh-kpis k2">${[
    ["Budget · FY 2026–27",fB(d.plan.y26),fPill("neu",d.plan.cmp26||"Planned spending"),(d.plan.s26?"From the department's 2026–27 Departmental Plan":"Estimate in the department's 2025–26 plan")+". Budget 2026 changes (Nov 5, 2026) not included.",""],
    ["Staff planned · FY 2026–27",fN(d.plan.f26),fPill("neu","Full-time staff"),d.plan.s26?"From the department's 2026–27 Departmental Plan":"",""]
   ].map(fCard).join("")}</div>`;
  const x25=`<div class="dsh-kpis k2">${[
    ["Staff · FY 2025–26",H5&&H5[3]?fN(H5[3]):"—",H5&&H5[2]?fPill(H5[3]>H5[2]?"watch":"ok",(H5[3]>H5[2]?"Above plan +":"Below plan −")+fN(Math.abs(H5[3]-H5[2]))+" staff"):fPill("neu","Not in open data"),H5&&H5[2]?"Planned "+fN(H5[2])+" full-time staff":"",H5&&H5[2]?fGauge(H5[3]/H5[2]*100,H5[3]>H5[2]?"watch":"ok","Staff vs plan","of planned staff"):""],
    ["Goals met · FY 2025–26",q5!=null?K5.m+" of "+(K5.m+K5.n):"—",q5!=null?fPill(c5,K5.n+" not met"):fPill("neu","Not in open data"),K5.u+" more not yet measurable or not rated",q5!=null?fGauge(q5,c5,"Goals met","of goals rated"):""]
   ].map(fCard).join("")}</div>`;
  /* programs */
  const pr=d.progs.filter(p=>p.p||p.a).map(p=>({...p,v:p.a-p.p,pc:p.p?(p.a-p.p)/p.p*100:null}));
  const big=[...pr].sort((a,b)=>Math.abs(b.v)-Math.abs(a.v)).slice(0,6).filter(p=>Math.abs(p.v)>0);
  /* A · Budget: programs grouped under the department's core responsibilities, with a subtotal for each and a grand total */
  const progTbl=(()=>{const vc=(A,P)=>P?vplan("exp",(A-P)/P*100):"", cells=(P,A)=>`<td>${fB(P)}</td><td class="vcell ${vc(A,P)}">${fB(A)}</td><td class="vcell ${vc(A,P)}">${vsSgn(A-P,fB)}</td>`, sum=(L,k)=>L.reduce((t,p)=>t+p[k],0);
    const groups=[...new Set(pr.map(p=>p.cr||"Other"))];
    return `<div class="sctwrap"><table class="sct fgrpt"><caption>FY 2024–25 · start-of-year budget and spending, grouped by core responsibility</caption><thead><tr><th scope="col">Program</th><th scope="col">Budget</th><th scope="col">Spent</th><th scope="col">Difference</th></tr></thead><tbody>${groups.map(g=>{const G=pr.filter(p=>(p.cr||"Other")===g);
      return `<tr class="fgh"><th scope="rowgroup" colspan="4">${fEsc(g)}</th></tr>${G.map(p=>`<tr><th scope="row" class="fgp">${fEsc(p.n)}</th>${cells(p.p,p.a)}</tr>`).join("")}<tr class="fgs"><th scope="row">Subtotal, ${fEsc(g)}</th>${cells(sum(G,"p"),sum(G,"a"))}</tr>`;}).join("")}
      <tr class="tot"><th scope="row">Total, all ${pr.length} programs</th>${cells(sum(pr,"p"),sum(pr,"a"))}</tr></tbody></table></div>`;})();
  /* links the program totals (start-of-year budget) to Parliament's total approval in the Public Accounts */
  /* biggest differences, totalled: the six largest, all other programs, and the total, which equals the department's overall difference */
  const budTbl=`<div class="sctwrap"><table class="sct"><caption>FY 2024–25 · budget at the start of the year, by program</caption><thead><tr><th scope="col">Program</th><th scope="col">Budget</th></tr></thead><tbody>${pr.map(p=>`<tr><th scope="row">${fEsc(p.n)}<small class="fcr">${fEsc(p.cr)}</small></th><td>${fB(p.p)}</td></tr>`).join("")}<tr class="tot"><th scope="row">Total, all ${pr.length} programs</th><td>${fB(pr.reduce((t,p)=>t+p.p,0))}</td></tr></tbody></table></div>`;
  const why=big.length?(()=>{const sum=(L,k)=>L.reduce((t,p)=>t+p[k],0), rest=pr.filter(p=>!big.includes(p)), TP=sum(pr,"p"), TA=sum(pr,"a"), vc=(v,b)=>b?vplan("exp",v/b*100):"";
    const row=(n,P,A,x,cls)=>`<tr${cls?` class="${cls}"`:""}><th scope="row">${n}</th><td class="fwhy2">${x}</td><td>${fB(P)}</td><td class="vcell ${vc(A-P,P)}">${fB(A)}</td><td class="vcell ${vc(A-P,P)}">${vsSgn(A-P,fB)}${P?` <small>${vsP((A-P)/P*100)}</small>`:""}</td></tr>`;
    return `<div class="sctwrap"><table class="sct fexp"><caption>Biggest differences · in the department's own words</caption><thead><tr><th scope="col">Program</th><th scope="col">The department's reason</th><th scope="col">Budget</th><th scope="col">Spent</th><th scope="col">Difference</th></tr></thead><tbody>${big.map(p=>row(fEsc(p.n),p.p,p.a,p.x?fEsc(p.x):'<span class="muted">No reason given in the open data. See the 2024–25 Departmental Results Report under Sources.</span>')).join("")}
      ${row("All other programs <small class=\"fcr\">"+rest.length+" programs; see section A</small>",sum(rest,"p"),sum(rest,"a"),"")}
      ${row("Total, all "+pr.length+" programs",TP,TA,"","tot")}</tbody></table></div>`;})():"";
  /* goals: one line per indicator, grouped by program area, with the department's own rating */
  const ST={"met":["Met","g-d"],"not met":["Not met","g-b"],"to be achieved":["Due later","g-x"],"not available":["Not reported","g-n"],"":["No rating","g-n"]};
  const after=(by,y)=>{const m=String(by||"").match(/^(\d+)(?:\.0)?\/(\d{4})$/); if(!m) return false; const yr=+m[2],mo=+m[1]; return yr>y+1||(yr===y+1&&mo>3);};
  const goalsHtml=(()=>{ const L=d.i24; if(!L.length) return `<p class="note">The FY 2024–25 goals for this organization are not in the open data. ${d.c23["met"]+d.c23["not met"]?`In FY 2023–24 it reported ${d.c23["met"]} of ${d.c23["met"]+d.c23["not met"]} assessed targets met.`:""}</p>`;
    const order=["met","not met","to be achieved","not available",""], cnt=order.map(k=>[k,L.filter(z=>z.s===k).length]).filter(x=>x[1]);
    const sum=`<div class="fgoal"><div class="fgoal-n"><b>${L.length}</b><span>goals for FY 2024–25</span></div>
       <div class="fgoal-r"><div class="fgoal-chips">${cnt.map(([k,n])=>`<span class="fgc"><span class="grade ${ST[k][1]}">${ST[k][0]}</span> <b>${n}</b></span>`).join("")}</div>
       <span class="dgrades" aria-hidden="true">${cnt.map(([k,n])=>`<i class="${ST[k][1]}" style="flex:${n}" title="${ST[k][0]}: ${n}"></i>`).join("")}</span></div></div>`;
    const areas=[...new Set(L.map(z=>z.act||"Other"))];
    const rows=areas.map(ar=>{const G=L.filter(z=>(z.act||"Other")===ar);return G.map((z,k)=>`<tr>${k?"":`<th scope="rowgroup" rowspan="${G.length}" class="farea">${fEsc(ar)}</th>`}<td class="fgd">${fEsc(z.i)}</td><td class="num">${z.t?fValU(z.t,fUnit(z.i)):'<span class="muted">—</span>'}${after(z.by,2024)?`<small>due ${fBy(z.by)}</small>`:""}</td><td class="num">${z.r?fValU(z.r,fUnit(z.i)):'<span class="muted">—</span>'}</td><td><span class="grade ${ST[z.s]?ST[z.s][1]:"g-n"}">${ST[z.s]?ST[z.s][0]:fEsc(z.s)}</span></td></tr>`).join("");}).join("");
    return sum+vRoll("Every goal, by program area",L.length+" goals · the target, the result and whether it was met",`<div class="sctwrap"><table class="sct fgoals"><caption>${L.length} goals · grouped by program area</caption><thead><tr><th scope="col">Program area</th><th scope="col">Goal</th><th scope="col" class="num">Target</th><th scope="col" class="num">Result</th><th scope="col">Status</th></tr></thead><tbody>${rows}</tbody></table></div>
      <div class="note"><b>The department grades itself.</b> Each department picks its own goals (the Government of Canada calls them performance indicators), sets its own targets and says whether it met them. Treasury Board publishes them as they are. <i>Due later</i> means the department set a deadline after this year. Goals are worded and numbered exactly as published; %, $ and time units are added only where the goal's wording says so.</div>
      <div class="src">Source: ${fA(FSC_SRC.pipo)}</div>`); })();
  /* history */
  const hist=`<div class="sctwrap"><table class="sct"><caption>Budget vs. spent, and staff planned vs. actual, as published · newest year first</caption><thead><tr><th scope="col">Fiscal year<small class="fth">April 1 to March 31</small></th><th scope="col">Budget</th><th scope="col">Spent</th><th scope="col">Difference</th><th scope="col">Staff planned</th><th scope="col">Staff actual</th></tr></thead><tbody><tr><th scope="row">FY 2026–27 <small>budget</small></th><td>${fB(d.plan.y26)}</td><td></td><td></td><td>${fN(d.plan.f26)}</td><td></td></tr>
    <tr><th scope="row">FY 2025–26 <small>budget from the plan</small></th><td>${fB(d.plan.y25)}</td><td class="muted">${typeof PA25_TOT!=="undefined"&&PA25_TOT[d.id]?"See FY 2025–26":"—"}</td><td></td><td>${fN(d.plan.f25)}</td><td></td></tr>
    ${[...d.hist].reverse().map(x=>{const pc=x[1]?(x[2]-x[1])/x[1]*100:null;return `<tr><th scope="row">FY ${fEsc(x[0])}</th><td>${fB(x[1])}</td><td>${fB(x[2])}</td><td class="vcell ${pc!=null?vplan("exp",pc):""}">${vsSgn(x[2]-x[1],fB)}${pc!=null?` <small>${vsP(pc)}</small>`:""}</td><td>${fN(x[3])}</td><td>${fN(x[4])}</td></tr>${x[5]&&x[5].v?`<tr class="fwhy"><td colspan="6"><b>Largest change: ${fEsc(x[5].n)} (${vsSgn(x[5].v,fB)}).</b> ${x[5].x?fEsc(x[5].x):'<span class="muted">No explanation in the open data.</span>'}</td></tr>`:""}`;}).join("")}</tbody></table></div>
    <div class="note">Each row's budget is the one published with that year's results. Big differences can come from funding added during the year (Supplementary Estimates), programs moved between departments, or one-time payments set by law. The department's own reasons for FY 2024–25 are in the FY 2024–25 section.</div>`;
  const srcTbl=`<div class="sctwrap"><table class="sct fsrc"><thead><tr><th scope="col">Report</th><th scope="col">Fiscal year</th><th scope="col">Used for</th></tr></thead><tbody>${[...new Map(d.src.map(s=>[s.u+s.y,s])).values()].sort((a,b)=>String(b.y).localeCompare(String(a.y))).map(s=>`<tr><th scope="row">${s.u?`<a href="${s.u}" target="_blank" rel="noopener">${fEsc(s.txt)}</a>`:fEsc(s.txt)}</th><td>${s.y}</td><td>${d.src.filter(z=>z.u===s.u&&z.y===s.y).map(z=>z.cat).join(", ")}</td></tr>`).join("")}</tbody></table></div>`;
  const tabs=[["b26","Budget 2026","Nov 5, 2026 · what's new"],["y26","FY 2026–27","this year: plans"],["y25","FY 2025–26","latest results"],["y24","FY 2024–25","final results"],["hist","Spending history","FY 2020–21 to FY 2024–25"],["src","Sources","documents used"]];
  const unexpl=(()=>{const e=fRatio(d.tr.bigx,d.tr.big);const un=pr.filter(p=>Math.abs(p.v)>=1e6&&(p.p===0||Math.abs(p.v)/Math.max(p.p,1)>=.1)&&!p.x).sort((a,b)=>Math.abs(b.v)-Math.abs(a.v));
     return `${un.length?vRoll("Big differences with no reason given",un.length+" programs, FY 2024–25",`<div class="sctwrap"><table class="sct"><thead><tr><th scope="col">Program</th><th scope="col">Budget</th><th scope="col">Spent</th><th scope="col">Difference</th></tr></thead><tbody>${un.map(p=>`<tr><th scope="row">${fEsc(p.n)}</th><td>${fB(p.p)}</td><td>${fB(p.a)}</td><td class="vcell ${p.pc!=null?vplan("exp",p.pc):""}">${vsSgn(p.v,fB)}${p.pc!=null?` <small>${vsP(p.pc)}</small>`:""}</td></tr>`).join("")}</tbody></table></div><div class="note">The department may explain these in its 2024–25 Departmental Results Report. See Sources.</div>`,true):""}`;})();
  const sel=tabs.some(t=>t[0]===tab0)?tab0:"y26";
  const rep=(y,cat,lab)=>{const s=fRep(d,y,cat);return s&&s.u?`<a href="${s.u}" target="_blank" rel="noopener">${fEsc(s.txt)}</a>`:lab;};
  const crpTbl=(cols,cap,rows)=>(rows=rows||d.crp,rows.length)?`<div class="sctwrap"><table class="sct"><caption>${cap}</caption><thead><tr><th scope="col">Main area of work<small class="fth">core responsibility</small></th>${cols.map(c=>`<th scope="col">${c[0]}</th>`).join("")}</tr></thead><tbody>${rows.map(c=>`<tr><th scope="row">${fEsc(c[0])}</th>${cols.map(k=>`<td>${k[1](c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:"";
  const intro=`<p class="pagelede">${fEsc(d.ov)}</p>${d.ai||d.ai26?`<div class="why aibox"><b>AI and digital.</b> ${fEsc(d.ai)}${d.ai26&&d.ai26.length?`<ul class="aiu">${d.ai26.map(x=>`<li>${fEsc(x[0])} <span class="muted">(${fEsc(x[1])}${x[2]?", p. "+x[2]:""})</span></li>`).join("")}</ul>`:`<span class="muted"> Budget 2026 (Nov 5, 2026) names no AI measure for this department.</span>`}<div class="src">Source: ${rep("2025","Goals","2025–26 Departmental Plan")} · ${fA(FSC_SRC.ai)}${typeof B26_SRC!=="undefined"?" · "+fA(B26_SRC):""}</div></div>`:""}`;
  const panes={

   y26:(()=>{const e=est26Block(d); return `<p class="fynote">${FYR(2026)}. Click a section to open it.</p>`+(e?e.cards+`<h4 class="fgrp">Financials</h4><div class="fstack">`+e.fund+e.bud+e.supp+e.adj+e.tot+cerBlock(d)+`</div><h4 class="fgrp">Plan</h4>`:(cerBlock(d)?`<div class="fstack">`+cerBlock(d)+`</div><h4 class="fgrp">Plan</h4>`:""))+`${d.tabNotes&&d.tabNotes.y26?`<div class="why"><b>${fEsc(d.tabNotes.y26[0])}.</b> ${fEsc(d.tabNotes.y26[1])}</div>`:""}<div class="dsh-kpis k2">${[
       ["Budget",fB(d.plan.y26),fPill("neu",d.plan.cmp26?d.plan.cmp26:d.plan.y25?vsP((d.plan.y26-d.plan.y25)/d.plan.y25*100)+" vs FY 2025–26 budget":"Budget"),d.plan.s26?"From the "+d.plan.s26:"Estimate in the 2025–26 Departmental Plan",""],
       ["Staff planned",fN(d.plan.f26),fPill("neu",d.plan.cmp26?"Not comparable with FY 2025–26":d.plan.f25?vsP((d.plan.f26-d.plan.f25)/d.plan.f25*100)+" vs FY 2025–26":"Budget"),"Counted as full-time staff",""]].map(fCard).join("")}</div>
     ${crpTbl([["FY 2026–27 budget",c=>fB(c[2])],["Change from FY 2025–26",c=>d.crpNote&&d.crpNote[c[0]]?`<span class="fcrn">${fEsc(d.crpNote[c[0]])}</span>`:c[1]?vsP((c[2]-c[1])/c[1]*100):"—"]],"FY 2026–27 · budget by main area of work",d.crp26)}${d.crp26note?`<p class="note">${fEsc(d.crp26note)}</p>`:""}${(()=>{const X=typeof EST26!=="undefined"&&EST26[d.id];if(!X||!d.plan.s26)return "";const me=X.A.reduce((t,r)=>t+r[2],0);return Math.abs(me-d.plan.y26)/me>0.005?`<p class="note">The ${fEsc(d.plan.s26)} counts ${fB(d.plan.y26)} as planned spending for FY 2026–27. The Main Estimates (section A above) show ${fB(me)}. The two documents count some items differently.</p>`:"";})()}
     ${d.plan.y27&&d.plan.s26?`<div class="sctwrap"><table class="sct"><caption>Funding and staff planned for the next three years, from the ${d.plan.s26}</caption><thead><tr><th scope="col">Fiscal year</th><th scope="col">Funding planned</th><th scope="col">Staff planned</th></tr></thead><tbody>${[["FY 2026–27",d.plan.y26,d.plan.f26],["FY 2027–28",d.plan.y27,d.plan.f27],["FY 2028–29",d.plan.y28,d.plan.f28]].map(r=>`<tr><th scope="row">${r[0]}</th><td>${fB(r[1])}</td><td>${fN(r[2])}</td></tr>`).join("")}</tbody></table></div>`:""}
     <p class="fynote">This year's results come out in fall 2027, in the 2026–27 Departmental Results Report. ${d.plan.s26?`The amounts above are from the ${d.plan.s26}. ${d.chg?fEsc(d.chg):""}`:"The amounts above are the estimate in the 2025–26 Departmental Plan. The 2026–27 plan's spending tables are not in the open data yet."} They do not include the changes in Budget 2026 (Nov 5, 2026). See the Budget 2026 section.</p>
     <div class="src">Source: ${fA(FSC_SRC.rbpo)} · ${rep("2026","Goals","2026–27 Departmental Plan")}</div>`;})(),
   y25:(()=>{const e=est25Block(d), T=typeof PA25_TOT!=="undefined"&&PA25_TOT[d.id];
     const X25=Object.assign({},PA25_DATA[d.id]||{}), s25=typeof se25Supp==="function"?se25Supp(d.id):null; if(s25){ X25.supp=s25; X25.srcSupp=SE25_SRC; X25.srcPA=X25.srcPA||PA25_SRC; }
     const R5g=typeof DRR25!=="undefined"&&DRR25[d.id]?DRR25[d.id].goals.reduce((c,g)=>{if(g.s==="met")c.m++;else if(g.s==="not met")c.n++;else c.u++;return c;},{m:0,n:0,u:0}):null;
     const pa=T?paBlock(d,null,{a:T,X:X25,src:PA25_SRC,pp:"",fy:"FY 2025–26",g:R5g}):null;
     const meA=e&&typeof EST25!=="undefined"&&EST25[d.id]?EST25[d.id].A.reduce((t,r)=>t+r[r.length-1],0):null, nb=T&&meA!=null?meA-T.main:0;
     const bud=e?e.bud.replace("</div></details>",(Math.abs(nb)>=5e4?`<p class="note">The Main Estimates above also include ${fB(nb)} for loans, investments and advances (non-budgetary). The Public Accounts count these separately, so the budget used on this page is ${fB(T.main)}.</p>`:"")+"</div></details>"):"";
     return `<p class="fynote">${FYR(2025)}. Final results: audited Public Accounts, tabled Nov 6, 2026. Click a section to open it.</p>`+(d.id===20?`<div class="why"><b>Auditor General.</b> For the 23rd year in a row, the audit of the Government of Canada's FY 2025–26 financial statements raised concerns about National Defence's inventory accounting. The errors understated the government's annual deficit by an estimated $751M. ${fA(FED_OAG26)}</div>`:"")+(pa?pa.cards+`<h4 class="fgrp">Financials</h4><div class="fstack">`+pa.fund+bud+pa.supp+pa.adj+pa.prev+pa.tot+qfrBlock(d)+`</div>`:(e?e.cards+`<h4 class="fgrp">Financials</h4><div class="fstack">`+e.fund+e.bud+e.supp+e.adj+e.tot+`</div>`:""))+`<h4 class="fgrp">Plan</h4>${d.tabNotes&&d.tabNotes.y25?`<div class="why"><b>${fEsc(d.tabNotes.y25[0])}.</b> ${fEsc(d.tabNotes.y25[1])}</div>`:""}<div class="dsh-kpis k2">${[
       ["Budget in the plan",fB(d.plan.y25),fPill("neu","2025–26 Departmental Plan"),"Planned spending at the start of the year",""],
       ["Staff planned",fN(d.plan.f25),fPill("neu","Plan"),"Counted as full-time staff",""]].map(fCard).join("")}</div>
     ${crpTbl([["FY 2025–26 budget",c=>fB(c[1])]],"FY 2025–26 · budget by main area of work")}
     ${typeof fedY25Results==="function"?fedY25Results(d):""}
     <div class="src">Sources: ${fA(PA25_SRC)} · ${typeof DRR25_SRC!=="undefined"?fA(DRR25_SRC)+" · ":""}${rep("2025","Goals","2025–26 Departmental Plan")}</div>`;})(),
   y24:(()=>{const pa=paBlock(d,h);
     const bud=h?fRoll("A","bk","Budget","Start-of-year budget by program area",fB(h[1]),"",progTbl+`<div class="src">Source: ${fA(FSC_SRC.rbpo)}</div>`):`<p class="note">The FY 2024–25 spending for this organization is not in the open data. See its 2024–25 Departmental Results Report under Sources.</p>`;
     const spent=h?fRoll(`<svg viewBox="0 0 20 20" fill="currentColor"><rect x="2.5" y="10" width="3.5" height="7.5" rx="1"/><rect x="8.25" y="5" width="3.5" height="12.5" rx="1"/><rect x="14" y="2.5" width="3.5" height="15" rx="1"/></svg>`,"bp","Program totals","Biggest differences, in the department's own words",(h[2]>h[1]?"+":"−")+fB(Math.abs(h[2]-h[1])),h[2]>h[1]?"up":"dn",`${why}${unexpl}<div class="src">Source: ${fA(FSC_SRC.rbpo)}</div>`):"";
     return `<p class="fynote">Click a section to open it.</p>`+(pa?pa.cards:"")+`<h4 class="fgrp">Financials</h4><div class="fstack">`+(pa?pa.fund:"")+bud+(pa?pa.supp+pa.adj+pa.prev+pa.tot:"")+`</div><h4 class="fgrp">Goals</h4><div class="fstack">`+
     fRoll(`<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7.5"/><circle cx="10" cy="10" r="4"/><circle cx="10" cy="10" r="1" fill="currentColor"/></svg>`,"bg","Goals and results",d.i24.length?d.i24.length+" goals the department set":"Not in the open data",t.n?d.c24["met"]+" of "+t.n+" met":"—",t.n?(t.cls==="ok"?"dn":t.cls==="off"?"up":"cau"):"",goalsHtml)+spent+`</div>`;})(),
   b26:typeof fedBudgetPane==="function"?fedBudgetPane(d):"",
   hist:hist+`<div class="src">Source: ${fA(FSC_SRC.rbpo)}</div>`,
   src:`${srcTbl}<div class="note">Spending and goals come from the Treasury Board's open data, where this department is listed as ${fEsc(d.org)}. Some links open a list of reports; pick the named report and year there.</div><div class="src">Source: ${fA(FSC_SRC.rbpo)} · ${fA(FSC_SRC.pipo)}</div>`
  };
  el.innerHTML=`<button class="chipbtn fback">← All 31 departments</button>`+fedHead(d.name,intro)+cards+`<div class="dsh">
    <nav class="dsh-rail" role="tablist" aria-label="Department sections"><div class="dsh-rl">Sections</div>${tabs.map((t,i)=>`<button role="tab" id="fdt-${t[0]}" aria-controls="fdp-${t[0]}" aria-selected="${t[0]===sel?"true":"false"}" tabindex="${t[0]===sel?0:-1}" data-k="${t[0]}"><span>${t[1]}</span><small>${t[2]}</small></button>`).join("")}</nav>
    <div class="dsh-main">${tabs.map((t,i)=>`<div role="tabpanel" id="fdp-${t[0]}" aria-labelledby="fdt-${t[0]}" class="vspane" ${t[0]===sel?"":"hidden"}><h3 class="dsh-ph">${t[1]}<small>${t[2]}</small></h3>${panes[t[0]]}</div>`).join("")}</div></div>`;
  el.querySelector(".fback").onclick=()=>{fedOverview(); window.scrollTo(0,el.offsetTop-10);};
  el.querySelectorAll(".b26go").forEach(b=>b.onclick=()=>{ show(b.dataset.go); window.scrollTo(0,0); });
  const bs=[...el.querySelectorAll(".dsh-rail button")];
  const pick=b=>bs.forEach(x=>{const on=x===b; x.setAttribute("aria-selected",on); x.tabIndex=on?0:-1; document.getElementById("fdp-"+x.dataset.k).hidden=!on;});
  bs.forEach((b,i)=>{ b.onclick=()=>pick(b); b.onkeydown=e=>{ const k=(e.key==="ArrowDown"||e.key==="ArrowRight")?1:(e.key==="ArrowUp"||e.key==="ArrowLeft")?-1:0; if(k){ const n=bs[(i+k+bs.length)%bs.length]; pick(n); n.focus(); e.preventDefault(); } }; });
}
