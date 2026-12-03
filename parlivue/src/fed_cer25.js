/* Budget 2025 (Nov 4, 2025), Annex 3: Comprehensive Expenditure Review, planned reductions by organisation.
   $ millions, accrual basis, as published. Columns: FY 2026–27, FY 2027–28, FY 2028–29, FY 2029–30, ongoing.
   Each entry is the department's own lines from its portfolio table (agencies in the same portfolio are left out unless they are one of the 31 departments).
   Read from https://budget.canada.ca/2025/report-rapport/anx3-en.html on Dec 2, 2026. */
const CER25_SRC=["Budget 2025, Annex 3: Comprehensive expenditure review: Planned reductions by organisation (Nov 4, 2025)","https://budget.canada.ca/2025/report-rapport/anx3-en.html"];
const CER25_YRS=["FY 2026–27","FY 2027–28","FY 2028–29","FY 2029–30","Ongoing"];
const CER25_GOV={tot:[8553,10381,12842,12442,11363],cra:[655,887,1171,1107,1107],grand:[9208,11268,14012,13550,12471]};
const MGO="Modernising government operations", SPD="Streamlining program delivery", RGP="Recalibrating government programs";
const CER25={
 1:{org:"Agriculture and Agri-Food Canada",rows:[[MGO,33.7,45.0,80.5,75.8,76.0],[RGP,78.6,35.0,74.2,78.9,78.8]],tot:[112.2,80.1,154.7,154.7,154.7]},
 2:{org:"Atlantic Canada Opportunities Agency",rows:[],tot:null,shared:["Regional development agencies (all, combined)",[104.9,135.5,203.5,193.3,193.3]],note:"Budget 2025 gives one combined amount for all regional development agencies, under modernising government operations; it does not show this agency's share."},
 3:{org:"Canada Border Services Agency",rows:[[MGO,52.0,52.0,52.0,52.0,52.0]],tot:[52.0,52.0,52.0,52.0,52.0]},
 4:{org:"Canada Revenue Agency",rows:[[MGO,118.1,179.0,235.1,235.1,235.1],["Savings to be reinvested",-74.2,-115.5,-148.7,-154.8,-121.6]],tot:[43.9,63.5,86.4,80.2,113.5],totLab:"Total (net)",
    extra:[["Strengthening tax compliance and debt collection: new revenues or lower expenses",655,887,1171,1107,1107],["Net fiscal impact",699.0,950.3,1257.3,1187.6,1220.9]]},
 5:{org:"Canadian Heritage",rows:[[MGO,3.7,7.2,17.2,17.2,17.2],[RGP,31.0,42.0,75.9,75.9,75.9]],tot:[34.7,49.2,93.1,93.1,93.1]},
 6:{org:"Canadian Space Agency",rows:[],tot:[6.7,11.9,14.4,8.3,8.3]},
 7:{org:"Correctional Service of Canada",rows:[[MGO,75.6,104.9,132.2,132.2,132.2]],tot:[75.6,104.9,132.2,132.2,132.2]},
 8:{org:"Crown-Indigenous Relations and Northern Affairs Canada",rows:[],tot:[69.3,69.3,69.3,69.3,69.3],note:"Budget 2025 says the split between review themes was to be decided after the budget."},
 9:{org:"Employment and Social Development Canada",rows:[[MGO,86.4,103.9,101.7,101.7,101.7],[SPD,0.6,50.4,50.4,50.4,50.4],[RGP,69.7,365.5,628.5,628.5,628.5]],tot:[156.8,519.8,780.5,780.5,780.5]},
 10:{org:"Environment and Climate Change Canada",rows:[[MGO,236.8,244.4,282.6,282.6,302.9]],tot:[236.8,244.4,282.6,282.6,302.9]},
 11:{org:"Department of Finance",rows:[[MGO,10.7,14.2,21.3,21.3,21.3]],tot:[10.7,14.2,21.3,21.3,21.3],note:"Includes $5M a year from changes to risk management for the Exchange Fund Account."},
 12:{org:"Department of Fisheries and Oceans",rows:[[MGO,54.5,101.9,193.8,193.8,192.7]],tot:[54.5,101.9,193.8,193.8,192.7]},
 13:{org:"Global Affairs Canada",rows:[[MGO,90.4,156.6,259.0,259.0,259.0],[RGP,470.4,590.5,861.3,861.8,861.8]],tot:[560.8,747.0,1120.3,1120.9,1120.9]},
 14:{org:"Health Canada",rows:[[MGO,21.7,74.3,132.9,135.7,135.9],[RGP,66.1,78.2,65.2,75.0,75.0]],tot:[87.8,152.5,198.2,210.7,210.9]},
 15:{org:"Housing, Infrastructure and Communities Canada",rows:[[MGO,16.3,16.3,15.9,15.9,15.9],[SPD,6.3,23.4,23.4,23.4,23.4],[RGP,466.1,609.0,932.7,776.1,776.1]],tot:[488.7,648.8,972.0,815.4,815.4],note:"Canada Mortgage and Housing Corporation, in the same portfolio, has separate planned reductions that are not included here."},
 16:{org:"Immigration, Refugees and Citizenship Canada",rows:[[MGO,140.4,255.1,278.2,259.1,259.1],[SPD,121.1,198.3,245.3,258.8,259.5],[RGP,21.0,93.6,95.6,95.6,95.6]],tot:[282.3,546.9,619.1,613.5,614.2]},
 17:{org:"Indigenous Services Canada",rows:[],tot:[494.0,494.0,494.0,494.0,494.0],note:"Budget 2025 says the split between review themes was to be decided after the budget."},
 18:{org:"Innovation, Science and Economic Development Canada",rows:[[MGO,16.0,30.0,51.3,51.3,51.3],[SPD,11.4,12.6,46.5,26.5,26.5],[RGP,696.3,752.4,838.7,838.7,838.7]],tot:[723.8,795.0,936.5,916.5,916.5]},
 19:{org:"Department of Justice",rows:[[MGO,22.8,30.9,43.5,43.5,43.5]],tot:[22.8,30.9,43.5,43.5,43.5]},
 20:{org:"Department of National Defence",rows:[[MGO,459.4,459.7,460.3,460.3,457.3]],tot:[459.4,459.7,460.3,460.3,457.3]},
 21:{org:"National Research Council of Canada",rows:[[MGO,17.5,34.3,48.3,49.4,49.4],[RGP,77.8,92.8,142.4,141.2,141.2]],tot:[95.3,127.1,190.6,190.6,190.6]},
 22:{org:"Natural Resources Canada",rows:[[MGO,59.6,42.0,84.6,84.6,84.6],[SPD,13.0,48.7,94.4,143.3,143.3],[RGP,193.8,341.1,378.9,438.5,468.0]],tot:[266.4,431.7,557.9,666.4,695.9]},
 23:{org:"Privy Council Office",rows:[[MGO,14.9,19.9,29.8,29.8,29.8]],tot:[14.9,19.9,29.8,29.8,29.8]},
 24:{org:"Public Health Agency of Canada",rows:[[MGO,4.6,60.9,60.9,60.9,60.9],[SPD,8.1,11.6,27.9,27.9,27.9]],tot:[12.7,72.6,88.8,88.8,88.8]},
 25:{org:"Public Safety and Emergency Preparedness",rows:[[MGO,15.3,20.4,30.6,30.6,30.6]],tot:[15.3,20.4,30.6,30.6,30.6],note:"The department only. Other organisations in the Public Safety portfolio have their own planned reductions, including the RCMP ($1,599.9M in FY 2026–27 on an accrual basis; $39.2M on a cash basis)."},
 26:{org:"Public Services and Procurement Canada",rows:[[MGO,108.9,147.0,190.8,195.6,190.2]],tot:[108.9,147.0,190.8,195.6,190.2]},
 27:{org:"Shared Services Canada",rows:[[MGO,159.3,212.4,318.5,318.5,318.5]],tot:[159.3,212.4,318.5,318.5,318.5]},
 28:{org:"Statistics Canada",rows:[[MGO,54.0,72.1,108.1,104.7,104.7]],tot:[54.0,72.1,108.1,104.7,104.7]},
 29:{org:"Transport Canada",rows:[[MGO,25.3,38.0,86.2,91.7,91.7],[RGP,301.8,268.0,298.0,298.0,298.0]],tot:[327.1,306.1,384.2,389.7,389.7]},
 30:{org:"Treasury Board Secretariat",rows:[[MGO,28.9,38.5,57.8,57.8,57.8]],tot:[28.9,38.5,57.8,57.8,57.8]},
 31:{org:"Department of Veterans Affairs",rows:[[MGO,1186.0,1195.0,1064.0,788.0,374.0]],tot:[1186.0,1195.0,1064.0,788.0,374.0],
    cash:[88.0,101.0,110.0,119.0,129.0],note:"Budget 2025 also shows the effect on a cash basis, which is much smaller in the first years: $88.0M in FY 2026–27, $101.0M, $110.0M, $119.0M and $129.0M ongoing."}
};
