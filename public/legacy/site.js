(function(){


var P=["home","about","services","tax","finance","cfo","resources","careers","applications","contact"],WA="923084535456",MAIL="info@bizeasesolutions.online";
var IC={phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
mail:'<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22,6 12,13 2,6"/>',
pin:'<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
check:'<polyline points="20 6 9 17 4 12"/>',
arrow:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
brief:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
trend:'<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
card:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
award:'<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
msg:'<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l2-5.2a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 8.4-9h.5a8.5 8.5 0 0 1 8 8z"/>',
cloud:'<path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
upload:'<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.4 18.4A5 5 0 0 0 18 9h-1.3A8 8 0 1 0 4 16.3"/>',
target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
handshake:'<path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11z"/>',
box:'<path d="M21 16V8l-9-5-9 5v8l9 5z"/><polyline points="3.3 7 12 12 20.7 7"/><line x1="12" y1="22" x2="12" y2="12"/>',
calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="8" y2="11"/><line x1="12" y1="11" x2="12" y2="11"/><line x1="16" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="8" y2="15"/><line x1="12" y1="15" x2="12" y2="15"/><line x1="16" y1="15" x2="16" y2="15"/>',
refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>',
building:'<rect x="4" y="2" width="16" height="20" rx="1"/><line x1="9" y1="22" x2="9" y2="17"/><line x1="15" y1="22" x2="15" y2="17"/><line x1="8" y1="6" x2="8" y2="6"/><line x1="12" y1="6" x2="12" y2="6"/><line x1="16" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="8" y2="10"/><line x1="12" y1="10" x2="12" y2="10"/><line x1="16" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="8" y2="14"/><line x1="12" y1="14" x2="12" y2="14"/><line x1="16" y1="14" x2="16" y2="14"/>',
facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
youtube:'<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>'};
function ic(n,s){s=s||24;return '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IC[n]||IC.check)+'</svg>'}
/* ALL PHOTOS LIVE HERE: replace any id (Unsplash photo id) or a full https:// URL / local file name to change a picture */
var IM={hero:"1486406146926-c627a92ad1ab",about:"1522071820081-009f0129c71c",team:"1521737604893-d14cc237f11d",
aboutH:"1521737604893-d14cc237f11d",servicesH:"1460925895917-afdab827c52f",taxH:"1554224155-8d04cb21cd6c",financeH:"1579621970563-ebec7560ff3b",resH:"1454165804606-c3d57bc86b40",careersH:"1521737711867-e3b97375f902",contactH:"1423666639041-f56000c27a9a",
acc:"1554224155-8d04cb21cd6c",tax:"1568234928966-359c35dd8327",reg:"1450101499163-c8848c66ca85",aud:"1551288049-bebda4e38f71",it:"1498050108023-c5249f4df085",hr:"1600880292203-757bb62b4baf",mkt:"1460925895917-afdab827c52f",
pk:"1609137144813-7d9921338f24",uae:"1512453979798-5ea266f8880c",ksa:"1586724237569-f3d0c1dee8c6",bh:"1580674285054-bed31e145f59",uk:"1513635269975-59663e0ac1ad",us:"1496442226666-8d4d0e62e6e9"};
function U(k,w){var v=IM[k]||k;return /^(https?:|data:|\.|\/)/.test(v)||/\.(jpe?g|png|webp)$/i.test(v)?v:'https://images.unsplash.com/photo-'+v+'?auto=format&fit=crop&w='+(w||900)+'&q=70'}
function img(k,a,w){return '<img loading="lazy" src="'+U(k,w)+'" alt="'+a+'" onerror="this.remove()">'}
function hydrate(){document.querySelectorAll('[data-ic]:not([data-d])').forEach(function(e){e.innerHTML=ic(e.dataset.ic,+e.dataset.s||22);e.dataset.d=1;e.style.display=e.style.display||'inline-flex'});
document.querySelectorAll('[data-im]:not([data-d])').forEach(function(e){e.insertAdjacentHTML('afterbegin',img(e.dataset.im,'BIZEASE SOLUTIONS accounting and tax advisory team in Pakistan',1000));e.dataset.d=1});
document.querySelectorAll('[data-bg]:not([data-d])').forEach(function(e){var u=U(e.dataset.bg,1600),t=new Image();t.onload=function(){e.style.setProperty('--img','url("'+u+'")')};t.src=u;e.dataset.d=1})}
var SV=[["book","Accounting & Bookkeeping Services","Bookkeeping, management accounts, budgeting and cloud accounting (Xero, QuickBooks, Zoho).",["Daily transaction recording","Bank & GL reconciliations","Receivables & payables","Payroll recording","Budgeting & forecasting","Cash flow management","Monthly & year-end reporting"],"acc"],
["file","Tax Consultancy & Return Filing","Income tax returns, NTN, withholding tax and sales tax with FBR, PRA and SRB.",["Individual & corporate returns","Withholding tax returns","Sales tax (PRA/FBR)","FBR, PRA, SRB registration","Monthly/quarterly returns"],"tax"],
["brief","Company Registration & SECP Compliance","SECP incorporation, partnership, SMC, licences and trademark registration.",["Sole proprietorship","Partnership","SMC & private limited","Punjab Food Authority licence","Trademark/brand registration"],"reg"],
["search","Audit & Assurance Services","Internal audit, external audit coordination, compliance and risk review.",["Internal & external audit","Operational audit","Compliance audit","Risk management audit"],"aud"],
["monitor","IT, ERP & Software Solutions","Website, e-commerce, SAP/Oracle ERP consultancy and cloud hosting.",["Website design & development","E-commerce (Shopify, WooCommerce, WordPress)","SEO","ERP consultancy (SAP, Oracle)","IT infrastructure","Cloud hosting"],"it"],
["users","Payroll & HR Outsourcing","Payroll processing, attendance, provident fund and HR policies.",["Payroll processing","Attendance & biometrics","Provident fund & gratuity","HR policies & manuals"],"hr"],
["trend","Digital Marketing & SEO","Social media, Meta and Google Ads, email and content marketing.",["Social media marketing","Facebook, Instagram, X, LinkedIn","Meta & Google Ads","YouTube Ads","Email & SMS","Content, blogs, video"],"mkt"]];
var ISV=[["building","Company incorporation","Entity selection, name approval, licences, MOA/articles, registered address."],["file","Tax registration & filing","Corporate tax, VAT/GST, withholding, annual returns."],["card","Banking & KYC support","Account-opening documentation and introductions."],["book","Accounting & audit","Bookkeeping, financial statements, statutory audit coordination."],["layers","Structuring & cross-border","Holding structures, double-tax-treaty planning with licensed partners."],["globe","Visa & licensing support","Investor/employee visas and sector licences via local partners."],["award","Tax residency (TRC)","Residency certificates for treaty benefits."],["shield","AML / GoAML registration","Registration and compliance policy support."],["users","Payroll & WPS","Salary files, gratuity and payslips."],["box","Customs / import codes","Importer-exporter registration assistance."],["calc","E-invoicing readiness","Software alignment for upcoming e-invoicing rules."],["refresh","Voluntary disclosure & corrections","Fix past filing errors before penalties grow."]];

var C={uae:{n:"United Arab Emirates",t:"Dubai company formation: mainland and free-zone licences, corporate tax and VAT; gateway to MENA.",e:["Free-zone company (FZE/FZCO/FZ-LLC)","Mainland LLC","Branch of foreign company","Offshore/holding (RAK ICC, JAFZA offshore)"],s:["Pick activity & jurisdiction (free zone vs mainland)","Name reservation & initial approval","Licence, MOA and lease/flexi-desk","Visas, Emirates ID, bank account","Corporate tax & VAT registration"],x:[["Corporate tax","9% above AED 375,000 (0% below); qualifying free-zone income may be 0%"],["VAT","5%"],["Personal income tax","None"],["Other","Economic substance/UBO filings, audit by licence type"]]},
ksa:{n:"Saudi Arabia",t:"Saudi company setup: MISA licence, commercial registration, Zakat and VAT for Vision 2030 growth.",e:["Limited Liability Company (LLC)","Branch of foreign company","Regional HQ (RHQ) programme","Joint-stock / professional company"],s:["MISA investment licence","Commercial Registration (CR) via MoC","Articles, Chamber of Commerce, Qiwa/GOSI","ZATCA tax & VAT registration","Bank account & Saudisation planning"],x:[["Corporate income tax","20% on foreign-owned share; Zakat 2.5% on Saudi/GCC share"],["VAT","15%"],["Withholding tax","5%–20% on payments abroad by type"],["Other","E-invoicing (Fatoorah), Saudisation quotas"]]},
bh:{n:"Bahrain",t:"Bahrain company formation: fast WLL set-up, 100% foreign ownership, no corporate tax for most sectors.",e:["WLL (With Limited Liability)","Single Person Company (SPC)","Branch of foreign company","Holding / offshore"],s:["Name reservation (Sijilat)","Commercial Registration & licence","Municipality & GOSI registration","NBR VAT registration (if applicable)","Bank account & visas"],x:[["Corporate tax","Generally none (oil/gas and large multinational top-up rules apply)"],["VAT","10%"],["Personal income tax","None"],["Other","Social insurance (GOSI), CR renewals"]]},
uk:{n:"United Kingdom",t:"UK Ltd company incorporation for non-residents: Companies House, HMRC and VAT registration.",e:["Private limited company (Ltd)","LLP","Branch/United Kingdom establishment","Sole trader (not recommended abroad)"],s:["Choose name & SIC codes","Register at Companies House","United Kingdom registered office & director details","HMRC corporation tax & VAT registration","Bank account & annual accounts"],x:[["Corporation tax","25% main rate; 19% small profits (up to £50k)"],["VAT","20% (registration above £90,000 turnover)"],["Filing","Confirmation statement, annual accounts, CT600"],["Other","PSC register, director ID verification"]]},
us:{n:"United States",t:"US LLC and C-Corp formation for e-commerce, SaaS and investors, with EIN and Form 5472 support.",e:["LLC (Delaware, Wyoming, Florida etc.)","C-Corporation (for VC funding)","S-Corp (US-persons only)","Foreign branch"],s:["Pick state & entity type","Registered agent & articles filing","EIN from the IRS","Operating agreement & bank/payments","Federal & state tax filings"],x:[["Federal corporate tax","21% (C-Corp)"],["State tax","Varies; some states none"],["Foreign-owned LLC","Form 5472 & pro-forma 1120 annual filing"],["Sales tax","State-level, based on nexus"]]}};
var _DM=document.createElement("div");function $(i){return document.getElementById(i)||_DM}
function sc(s,i,full){var L=full?s[3]:s[3].slice(0,4);return '<article class="sc"><div class="im">'+img(s[4],s[1])+'<span class="no">0'+(i+1)+'</span></div><div class="bd"><div class="ib">'+ic(s[0],26)+'</div><h3>'+s[1]+'</h3><p class="ds">'+s[2]+'</p><ul>'+L.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul><a class="lk" href="'+(SVL[s[4]]||(full?'/contact/':'/services/'))+'">'+(SVL[s[4]]?'Learn more':(full?'Inquire now':'Learn more'))+ic('arrow',16)+'</a>'+(SVL[s[4]]&&full?'<a class="lk" href="/contact/" style="margin-left:16px">Inquire now'+ic('arrow',16)+'</a>':'')+'</div></article>'}
var SVL={"acc": "/accounting-bookkeeping-services-pakistan/", "tax": "/tax-consultant-pakistan/", "reg": "/company-registration-pakistan/", "aud": "/audit-services-pakistan/", "it": "/it-services-software-development-pakistan/", "hr": "/payroll-hr-outsourcing-pakistan/", "mkt": "/digital-marketing-seo-services-pakistan/"};
var CT='<div class="ctile"><h3>Need a custom package?</h3><p>Tell us about your business and we will build a service plan that fits your size, market and budget.</p><a class="btn" href="/contact/" style="align-self:flex-start">Get a free quote</a><a class="call" href="tel:+923084535456">'+ic('phone',18)+'+92 308 4535456</a></div>';
function fillStatic(){$("hs").innerHTML=SV.map(function(s,i){return sc(s,i,false)}).join("")+CT;
$("sv").innerHTML=SV.map(function(s,i){return sc(s,i,true)}).join("")+CT;
$("isv").innerHTML=ISV.map(function(s){return '<div class="c"><div class="ico">'+ic(s[0],26)+'</div><h3>'+s[1]+'</h3><p>'+s[2]+'</p></div>'}).join("");
$("hc").innerHTML=cc("pk","Pakistan","SECP company registration, NTN, FBR, PRA and SRB tax filing and compliance.","#services")+Object.keys(C).map(function(k){var c=C[k];return cc(k,c.n,c.t,"#services/international/"+k)}).join("");
$("st").querySelectorAll("button").forEach(function(b){b.onclick=function(){nav(b.dataset.t==="international"?"services/international":"services")}});}
fillStatic();


function cc(k,n,t,href){return '<a class="cc" href="'+href+'">'+img(k,n)+'<span class="bd2">Company formation</span><div class="tx"><h3>'+n+'</h3><p>'+t+'</p><span class="lk">Explore details'+ic('arrow',16)+'</span></div></a>'}


function show(k){var c=C[k]||C.uae;k=C[k]?k:"uae";
$("tabs").innerHTML=Object.keys(C).map(function(x){return '<button class="'+(x===k?"on":"")+'" data-k="'+x+'">'+C[x].n+'</button>'}).join("");
$("cd").innerHTML='<div class="cbn">'+img(k,c.n,1400)+'<div><h2>'+c.n+'</h2><p>'+c.t+'</p></div></div><div class="two"><div class="c"><h3>Entity options</h3><ul>'+c.e.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul><h3>Typical steps</h3><ol style="color:var(--mute);font-size:.94rem">'+c.s.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ol></div><div class="c"><h3>Tax snapshot</h3><div class="tw"><table>'+c.x.map(function(r){return '<tr><th>'+r[0]+'</th><td>'+r[1]+'</td></tr>'}).join("")+'</table></div><br><a class="btn" href="/contact/">Enquire about '+c.n+'</a></div></div>';
document.querySelectorAll("#tabs button").forEach(function(b){b.onclick=function(){nav("services/international/"+b.dataset.k)}})}

var S27=[[0,0,0],[6e5,0,.01],[12e5,6e3,.11],[22e5,116e3,.20],[32e5,316e3,.25],[41e5,541e3,.29],[56e5,976e3,.32],[7e6,1424e3,.35]],
S26=[[0,0,0],[6e5,0,.01],[12e5,6e3,.11],[22e5,116e3,.23],[32e5,346e3,.30],[41e5,616e3,.35]],
S25=[[0,0,0],[6e5,0,.05],[12e5,3e4,.15],[22e5,18e4,.25],[32e5,43e4,.30],[41e5,7e5,.35]],
S24=[[0,0,0],[6e5,0,.025],[12e5,15e3,.125],[24e5,165e3,.225],[36e5,435e3,.275],[6e6,1095e3,.35]],
S23=[[0,0,0],[6e5,0,.025],[12e5,15e3,.125],[24e5,165e3,.20],[36e5,405e3,.25],[6e6,1005e3,.325],[12e6,2955e3,.35]],
YL=[{n:"FY 2026-27 (TY 2027)",S:S27,s:0},{n:"FY 2025-26 (TY 2026)",S:S26,s:.09},{n:"FY 2024-25 (TY 2025)",S:S25,s:.10},{n:"FY 2023-24 (TY 2024)",S:S24,s:0},{n:"FY 2022-23 (TY 2023)",S:S23,s:0}];
function taxY(a,y){return slab(a,y.S,a>1e7?y.s:0)}
function slab(a,S,sur){var r=S[0];S.forEach(function(x){if(a>x[0])r=x});return(r[1]+(a-r[0])*r[2])*(1+sur)}
function m(x){return Math.round(x).toLocaleString("en-US")}function pc(x){return x.toFixed(2)+"%"}
var VR={"Pakistan (18%)":18,"United Arab Emirates (5%)":5,"Saudi Arabia (15%)":15,"Bahrain (10%)":10,"United Kingdom (20%)":20};
var BS=[[0,0,0],[6e5,0,.15],[12e5,9e4,.20],[16e5,17e4,.30],[32e5,65e4,.40],[56e5,161e4,.45]],BTP=["Individual / sole proprietor (non-salaried)","AOP / partnership firm","Company, general rate (29%)","Small company (20%)"];
function btax(a,tp){var i=BTP.indexOf(tp);return i===2?a*.29:i===3?a*.20:slab(a,BS,a>1e7?.1:0)}
var AGP=["Punjab","Sindh","Khyber Pakhtunkhwa","Balochistan"],AGY=["FY 2026-27 (TY 2027)","FY 2025-26 (TY 2026)","FY 2024-25 (TY 2025)","FY 2023-24 (TY 2024)","FY 2022-23 (TY 2023)"],AGT=["Individual / AOP (farmer)","Company, general rate (29%)","Small company (20%)"],AGL=[[0,0,0],[12e5,0,.05],[24e5,6e4,.10],[48e5,3e5,.15]];
function agri(a,pv,ty,tp){var y=AGY.indexOf(ty),ti=AGT.indexOf(tp),late=y>=3,half=y===2,legacy=(pv==="Punjab"||pv==="Sindh")&&y>=2,nr="";
if(y>=0&&y<=1||((pv==="Khyber Pakhtunkhwa"||pv==="Balochistan")&&y===2)){nr="new"}else if(legacy){nr="legacy"}else{nr="legacy"}
if((pv==="Khyber Pakhtunkhwa"||pv==="Balochistan")&&y>=3)return{na:"The earlier "+pv+" scale for this year is not included in this calculator. Pick FY 2024-25 or later."};
if(ti>0){if(y<=1||(y===2&&nr==="new"))return{r:"Flat "+(ti===1?"29%":"20%")+" company rate",t:a*(ti===1?.29:.20)};return{na:"Company rates for this year are not on file. Use FY 2025-26 or FY 2026-27 (FY 2024-25 for KP and Balochistan)."}}
if(nr==="new")return{r:"Current slabs (15% to 45%)"+(y===2?", from 1 Jan 2025 only":""),t:slab(a,BS,0)};
return{r:"Earlier provincial slabs (nil up to PKR 1.2m, then 5% / 10% / 15%)",t:slab(a,AGL,0)}}
var T=[
{id:"pk",n:"Pakistan Salary Tax",cur:"PKR",d:"Pakistan salaried individuals (FBR slabs). Pick any of the last 5 tax years, FY 2022-23 to FY 2026-27.",f:[["pm","Monthly salary",150000],["fy","Tax year",YL.map(function(x){return x.n})]],
c:function(v){var a=v.pm*12,y=YL.filter(function(x){return x.n===v.fy})[0]||YL[0],t=taxY(a,y),i=YL.indexOf(y),p=YL[i+1],sv=p?taxY(a,p)-t:null;return[["Annual salary",m(a)],["Annual tax",m(t)],["Monthly tax",m(t/12)],["Monthly take-home",m((a-t)/12)],["Effective rate",pc(a?t/a*100:0)],["Change vs previous year (saving +, extra tax -)",p?m(sv):"n/a (oldest year shown)"]]}},
{id:"pk5",n:"Pakistan Salary Tax – Last 5 Years",cur:"PKR",d:"Same monthly salary taxed under each of the last 5 years' FBR slabs, side by side (FY 2022-23 to FY 2026-27).",f:[["pm","Monthly salary",150000]],tb:1,
c:function(v){var a=v.pm*12,tot=0,r=[["Tax year","Annual tax","Monthly tax","Monthly take-home","Effective rate"]];YL.slice().reverse().forEach(function(y){var t=taxY(a,y);tot+=t;r.push([y.n,m(t),m(t/12),m((a-t)/12),pc(a?t/a*100:0)])});r.push(["Total tax, 5 years",m(tot),"","",""]);return r}},
{id:"biz",n:"Pakistan Business / AOP Income Tax",cur:"PKR",d:"Normal income tax for business owners, non-salaried individuals, AOPs and companies. Enter total annual taxable income to see the tax for the year (same slabs for FY 2024-25, FY 2025-26 and FY 2026-27).",note:"Normal-slab estimate on taxable income after allowable business expenses. Individuals and AOPs: slabs up to PKR 600,000 nil, then 15%, 20%, 30%, 40% and 45%, with a 10% surcharge on the tax when income is above PKR 10m. Companies: 29% general, 20% small company; super tax, minimum tax, WWF/WPPF, credits and rebates are not included. Professional firms that cannot incorporate may have a 40% cap.",f:[["ti","Annual taxable income",3000000],["tp","Taxpayer type",BTP],["pd","Tax already paid / withheld (optional)",0]],
c:function(v){var a=v.ti,t=btax(a,v.tp),bal=t-(v.pd||0);return[["Annual taxable income",m(a)],["Income tax for the year",m(t)],["Monthly equivalent",m(t/12)],["Advance tax per quarter (approx.)",m(t/4)],["Income after tax",m(a-t)],["Effective rate",pc(a?t/a*100:0)],["Tax already paid / withheld",m(v.pd||0)],[bal>=0?"Balance payable":"Refund due",m(Math.abs(bal))]]}},
{id:"agri",n:"Agriculture Income Tax (Provinces)",cur:"PKR",d:"Agricultural income tax for Punjab, Sindh, Khyber Pakhtunkhwa and Balochistan, for the last 5 tax years. Enter your net annual agricultural income.",note:"Agricultural income is taxed by the provinces, not the FBR. Since 2025 all four provinces use the same six-band scale (nil up to PKR 600,000, then 15%, 20%, 30%, 40%, 45%). Before that Punjab and Sindh used lower slabs (nil up to PKR 1.2m, then 5%, 10%, 15%); the earlier KP and Balochistan scales are not included. Sindh's slabs for FY 2022-23 and FY 2023-24 are assumed to match Punjab's. Not included: super tax on very high agricultural income, per-acre land tax / land revenue, and Zakat / Ushr. Rates have changed several times since 2024, so confirm with your provincial revenue office before filing.",f:[["pv","Province",AGP],["ty","Tax year",AGY],["tp","Taxpayer type",AGT],["ai","Net annual agricultural income",3000000]],
c:function(v){var o=agri(v.ai,v.pv,v.ty,v.tp);if(o.na)return[["Note",o.na]];var t=o.t;return[["Province / tax year",v.pv+" – "+v.ty],["Agricultural income tax",m(t)],["Rate scale applied",o.r],["Monthly equivalent",m(t/12)],["Income after tax",m(v.ai-t)],["Effective rate",pc(v.ai?t/v.ai*100:0)]]}},
{id:"gst",n:"Pakistan Sales Tax (GST)",cur:"PKR",d:"Add or extract sales tax. Standard rate 18%; change if your item has a different rate.",f:[["amt","Amount",100000],["r","Rate %",18],["md","Mode",["Add tax to net amount","Extract tax from gross amount"]]],
c:function(v){var add=v.md.indexOf("Add")==0,net=add?v.amt:v.amt/(1+v.r/100),tax=net*v.r/100;return[["Net amount",m(net)],["Tax",m(tax)],["Gross amount",m(net+tax)]]}},
{id:"wht",n:"Pakistan Withholding Tax",cur:"PKR",d:"Enter the rate from the FBR schedule (varies by section and filer / non-filer status).",f:[["amt","Payment amount",500000],["r","WHT rate %",4.5]],
c:function(v){var t=v.amt*v.r/100;return[["Tax to withhold",m(t)],["Net payable",m(v.amt-t)]]}},
{id:"vat",n:"🌍 VAT / GST",cur:"",d:"Add or remove VAT for Pakistan, United Arab Emirates, Saudi Arabia, Bahrain or United Kingdom.",f:[["amt","Amount",10000],["c","Country",Object.keys(VR)],["md","Mode",["Add VAT to net amount","Extract VAT from gross amount"]]],
c:function(v){var r=VR[v.c],add=v.md.indexOf("Add")==0,net=add?v.amt:v.amt/(1+r/100),tax=net*r/100;return[["Rate",r+"%"],["Net amount",m(net)],["VAT",m(tax)],["Gross amount",m(net+tax)]]}},
{id:"uae",n:"United Arab Emirates Corporate Tax",cur:"AED",d:"9% on taxable income above AED 375,000. Excludes free-zone 0% (qualifying income) and other reliefs.",f:[["p","Annual taxable profit",1000000]],
c:function(v){var t=Math.max(0,v.p-375000)*.09;return[["Taxable above threshold",m(Math.max(0,v.p-375000))],["Corporate tax (9%)",m(t)],["Profit after tax",m(v.p-t)],["Effective rate",pc(v.p?t/v.p*100:0)]]}},
{id:"ksa",n:"Saudi Arabia Corporate Tax & Zakat",cur:"SAR",d:"20% CIT on foreign-owned share; 2.5% Zakat on Saudi/GCC share of the zakat base (simplified).",f:[["p","Annual net profit",1000000],["fo","Foreign ownership %",100],["zb","Zakat base (equity + adjustments)",0]],
c:function(v){var cit=v.p*v.fo/100*.2,z=v.zb*(100-v.fo)/100*.025;return[["Corporate income tax",m(cit)],["Zakat",m(z)],["Total",m(cit+z)],["Profit after tax",m(v.p-cit-z)]]}},
{id:"uk",n:"United Kingdom Corporation Tax",cur:"GBP",d:"19% up to £50k, 25% above £250k, with marginal relief between (single company, no associated companies).",f:[["p","Annual taxable profit",120000]],
c:function(v){var p=v.p,t=p<=5e4?p*.19:p>=25e4?p*.25:p*.25-(250000-p)*3/200;return[["Corporation tax",m(t)],["Profit after tax",m(p-t)],["Effective rate",pc(p?t/p*100:0)]]}},
{id:"us",n:"United States Corporate Tax",cur:"USD",d:"21% federal C-Corp rate plus an optional state rate. LLCs taxed as pass-through differ.",f:[["p","Annual taxable profit",200000],["st","State tax %",0]],
c:function(v){var f=v.p*.21,s2=v.p*v.st/100;return[["Federal tax (21%)",m(f)],["State tax",m(s2)],["Total tax",m(f+s2)],["Profit after tax",m(v.p-f-s2)]]}}];
var CU="Collector of Customs",PP="Prescribed person making payment",PY="Payer",NR="Every person making the payment",BK="Banking company",AD="Authorized dealer",MN="Minimum",FN="Final",AJ="Adjustable";
var E=[
["148","Import of goods – Part I, 12th Schedule",[1,2],"=","Minimum / not minimum (industrial undertaking own use)",CU],
["148","Import of goods – Part II, 12th Schedule (non-commercial importer)",[2,4],"=","Minimum / not minimum (industrial undertaking own use)",CU],
["148","Import of goods – Part III, 12th Schedule (non-commercial importer)",[5.5,11],"=","Minimum / not minimum (industrial undertaking own use)",CU],
["148","Import by commercial importer – Part II goods",[3.5,7],"=",MN,CU],
["148","Import by commercial importer – Part III goods",[6,12],"=",MN,CU],
["148","Import of finished pharmaceuticals not made in Pakistan (DRAP certified)",[4,8],"=",MN,CU],
["149","Salary (progressive slabs)",[0,0],"=",AJ,"Employer","sal"],
["149","Director fee",[20,20],"=",AJ,PY],
["150","Dividend – IPP (pass-through under PPA/IA)",[7.5,15],"=",FN,PY],
["150","Dividend – company with no tax payable (exemption/losses/credits)",[25,50],"=",FN,PY],
["150","Dividend – from REIT SPV (non-REIT recipients)",[35,70],"=",FN,PY],
["150","Dividend – REIT scheme",[15,30],"=",FN,PY],
["150","Dividend – mutual fund (debt income), corporate recipient",[29,58],"=",FN,PY],
["150","Dividend – mutual fund (debt income), other recipients",[25,50],"=",FN,PY],
["150","Dividend – mutual fund (equities income)",[15,30],"=",FN,PY],
["150","Dividend – any other case",[15,30],"=",FN,PY],
["151","Profit – National Savings Scheme / Post Office account",[15,30],"=","Ind/AOP: Final (Minimum if > Rs 5M); Company: Adjustable",PY],
["151","Profit – bank / financial institution account or deposit",[20,40],"=","Ind/AOP: Final (Minimum if > Rs 5M); Company: Adjustable",PY],
["151","Profit – Govt securities (AOP/company 20/40, individual 15/30)",[20,40],[15,30],"Ind/AOP: Final (Minimum if > Rs 5M); Company: Adjustable",PY],
["151","Profit – bonds/debentures/certificates of bank, company, finance society",[15,30],"=","Ind/AOP: Final (Minimum if > Rs 5M); Company: Adjustable",PY],
["151","Profit on debt – all other cases",[15,30],"=","Ind/AOP: Final (Minimum if > Rs 5M); Company: Adjustable",PY],
["151(1A)","Return on sukuk – company holder",[25,50],null,FN,"SPV / company"],
["151(1A)","Return on sukuk – individual/AOP, return above Rs 1M",null,[12.5,25],FN,"SPV / company"],
["151(1A)","Return on sukuk – individual/AOP, return below Rs 1M",null,[10,20],FN,"SPV / company"],
["151A","Capital gain on debt securities (outside stock exchange / NCCPL)",[20,40],"=","Final / as applicable","Custodian"],
["151B","Life insurance / takaful payout – within 1 year of issuance",null,[15,30],FN,"Insurer / takaful operator"],
["151B","Life insurance / takaful payout – after 1 year, before 4 years",null,[10,20],FN,"Insurer / takaful operator"],
["152","Non-resident – royalty & technical fee",[15,15],"=",FN,NR],
["152","Non-resident – construction / assembly / installation contract",[7,7],"=",MN,NR],
["152","Non-resident – advertisement by TV satellite channel",[7,7],"=",MN,NR],
["152","Non-resident – insurance / reinsurance premium",[5,5],"=",MN,NR],
["152","Non-resident – advertisement services relayed from outside Pakistan",[10,10],"=",MN,NR],
["152","Non-resident – foreign-produced commercial for advertisement",[20,20],"=",FN,NR],
["152","Non-resident (no PE) – profit on debt",[10,10],"=","Adjustable / Final in specified cases",NR],
["152","Non-resident – fee for offshore digital services",[15,15],"=",FN,"Banking company / FI"],
["152","Money transfer operators – outward remittance fee (exchange companies)",[10,10],"=",FN,"Exchange company"],
["152","Card network / payment gateway – transaction or licensing fee",[10,10],"=",FN,BK],
["152","Non-resident – other payments",[20,20],"=",AJ,NR],
["152(2A)","Payment to PE of non-resident – sale of goods",[5,10],[5.5,11],"Minimum (company: subject to conditions)",PP],
["152(2A)","Payment to PE of non-resident – specified services (transport, hotel, engineering etc.)",[8,16],"=",MN,PP],
["152(2A)","Payment to PE of non-resident – IT & IT-enabled services",[4,8],"=",MN,PP],
["152(2A)","Payment to PE of non-resident – other services",[15,30],"=",MN,PP],
["152(2A)","Payment to PE of non-resident – execution of a contract",[8,16],"=",MN,PP],
["152(2A)","Payment to PE of non-resident – sports person",null,[15,30],MN,PP],
["153(1)(a)","Sale of rice, cotton seed oil or edible oil",[1.5,3],"=","Minimum / adjustable for manufacturer or listed company",PP],
["153(1)(a)","Distributor of cigarettes",[2.5,5],"=",MN,PP],
["153(1)(a)","Distributor of pharmaceutical products",[1,2],"=",MN,PP],
["153(1)(a)","Distributor/dealer/wholesaler/retailer of FMCG, fertilizer, electronics, sugar, cement, steel, edible oil (in active lists)",[0.25,null],"=",MN,PP],
["153(1)(a)","Supply of gold, silver and articles thereof",[1,2],"=",AJ,PP],
["153(1)(a)","Sale of any other goods (non-toll manufacturing)",[5,10],[5.5,11],"Minimum / adjustable for manufacturer or listed company",PP],
["153(1)(a)","Sale of any other goods – toll manufacturing",[9,18],[11,22],"Minimum / adjustable",PP],
["153(1)(b)","Specified services (transport, freight, courier, manpower, hotel, security, software dev, advertising, engineering, car rental, maintenance, telecom, travel & tour etc.)",[7,14],"=",MN,PP],
["153(1)(b)","IT services and IT-enabled services",[4,8],"=",MN,PP],
["153(1)(b)","Oil tanker contractor services",[2,4],"=",MN,PP],
["153(1)(b)","Independent professional services (doctors, lawyers, architects, accountants, software engineers)",null,[15,30],"Minimum for individual / N/A for AOP",PP],
["153(1)(b)","Terminal and port operating services (companies)",[12,24],null,MN,PP],
["153(1)(b)","Other services",[14,28],"=",MN,PP],
["153(1)(b)","Electronic & print media advertisement services",[1.5,3],"=",MN,PP],
["153(1)(b)","Services by exporter / export house (certain services)",[1,2],"=",MN,PP],
["153(1)(c)","Execution of a contract",[7.5,15],[8,16],"Minimum (listed company: adjustable)",PP],
["153(1)(c)","Sports person",null,[15,30],MN,PP],
["153(2A)","E-commerce sales – digital means / banking channel",[1,2],"=","Adjustable / Final (conditions)","Payment intermediary"],
["153(2A)","E-commerce sales – cash on delivery",[2,4],"=","Adjustable / Final (conditions)","Courier service"],
["154","Export of goods – realization of proceeds",[1.25,1.25],"=",MN,AD],
["154A","Export of IT / software services (PSEB registered)",[0.25,0.25],"=","Final (subject to conditions)",AD],
["154A","Export of services / technical services / other specified",[1,1],"=","Final (subject to conditions)",AD],
["154B","Revenue from social media platforms",[5,10],"=","Minimum (resident) / Final (non-resident, no PE)","Bank / NBFC"],
["155","Rent of immovable property (company 15/30; individual/AOP progressive on annual rent)",[15,30],[0,0],AJ,PP,"rent"],
["156","Prize bond winnings",[15,30],"=",FN,PY],
["156","Crossword puzzle prize",[15,30],"=",FN,PY],
["156","Raffle / lottery / quiz / sales-promotion prize",[20,40],"=",FN,PY],
["156A","Commission / discount to petrol pump operators",[12,24],"=",FN,"Petroleum seller"],
["231AB","Cash withdrawal exceeding Rs 50,000 per day",[0,0.8],"=",AJ,BK],
["233","Brokerage – advertisement agent",[10,20],"=",MN,"Principal"],
["233","Brokerage – life insurance agent (commission < Rs 0.5M p.a.)",[8,16],"=",MN,"Principal"],
["233","Brokerage / commission – others",[12,24],"=",MN,"Principal"],
["236","Telephone bill exceeding Rs 1,000",[10,10],"=",AJ,"Bill preparer"],
["236","Prepaid internet card / units",[15,75],"=",AJ,"Card issuer / seller"],
["236","Mobile telephone prepaid card / units",[15,15],"=",AJ,"Issuer / seller"],
["236A","Auction sale of goods / property (excluding immovable)",[10,20],"=",AJ,"Auctioneer"],
["236A","Auction sale of immovable property",[5,10],"=",AJ,"Auctioneer"],
["236A","Lease of right to collect toll",[10,20],"=",FN,"Auctioneer"],
["236C","Sale / transfer of immovable property (on gross consideration)",[2.75,11.5],"=","Adjustable / minimum / final (conditions)","Registering authority"],
["236CB","Functions and gatherings",[10,10],"=",AJ,"Owner / operator"],
["236G","Sales to distributors/dealers/wholesalers – fertilizer",[0.7,1.4],"=",AJ,"Manufacturer / commercial importer"],
["236G","Sales to distributors/dealers/wholesalers – other than fertilizer",[0.1,2],"=",AJ,"Manufacturer / commercial importer"],
["236H","Sales of specified goods to wholesalers",[0.5,1],"=",AJ,"Manufacturer / distributor"],
["236H","Sales of specified goods to retailers",[0.5,2.5],"=",AJ,"Manufacturer / distributor"],
["236K","Purchase of immovable property – FMV up to Rs 50M (on FMV)",[1.25,10.5],"=","Adjustable / Final (conditions)","Registering authority"],
["236K","Purchase of immovable property – FMV Rs 50M to 100M (on FMV)",[1.25,14.5],"=","Adjustable / Final (conditions)","Registering authority"],
["236K","Purchase of immovable property – FMV above Rs 100M (on FMV)",[1.25,18.5],"=","Adjustable / Final (conditions)","Registering authority"],
["236Y","Remittance abroad via credit / debit / prepaid cards",[0.5,1],"=",AJ,BK],
["236Z","Value of bonus shares issued",[10,10],"=",FN,"Issuing company"]];
["Up to 850cc","851–1,000cc","1,001–1,300cc","1,301–1,600cc","1,601–1,800cc","1,801–2,000cc","2,001–2,500cc","2,501–3,000cc","Above 3,000cc"].forEach(function(c,i){var r=[.5,1,1.5,2,3,5,7,9,12][i];E.push(["231B","Motor vehicle registration – "+c+" (% of import/invoice value)",[r,r*3],"=",AJ,"Excise & taxation registration authority"])});
E.forEach(function(e){if(e[3]==="=")e[3]=e[2]});
function wlab(e){return e[0]+" – "+e[1]}
function wrate(e,co,st,a){if(e[6]==="sal")return{msg:"Salary tax is slab-based. Use the Salary Tax calculator tab."};
var p=co?e[2]:e[3];if(!p)return{msg:"Not applicable for this recipient type. Change the recipient."};
var r=p[st];if(r==null)return{msg:"No specific rate for this status. Ordinary rates apply."};
var t=a*r/100,l=r+"%";
if(e[6]==="rent"&&!co){var x=a<=3e5?0:a<=6e5?(a-3e5)*.05:a<=2e6?15e3+(a-6e5)*.1:155e3+(a-2e6)*.25;t=x*(st?2:1);l="Progressive"+(st?" (×2 non-filer)":"")}
return{r:l,t:t}}
function pr(p){return p?p[0]+" / "+p[1]:"N/A"}
function whtUI(){var sel=49;
$("tc").innerHTML='<div class="two"><div class="c"><h3>Pakistan Withholding Tax Finder</h3><p>Type the payment, service or product, pick it from the list, and the section and rate are applied automatically (TY 2027 rates).</p><label>Payment / service / product type</label><input id="wq" placeholder="e.g. rent, IT services, import, dividend, property…" autocomplete="off"><div id="wl"></div><div class="fg"><div><label>Recipient</label><select id="wr"><option>Company</option><option>Individual & AOP</option></select></div><div><label>Taxpayer status</label><select id="ws"><option>Active (filer)</option><option>Not in ATL (non-filer)</option></select></div><div><label>Amount (PKR)</label><input id="wa" type="number" min="0" value="1000000"></div></div></div><div class="c"><h3>Result</h3><div class="tw"><table id="wo"></table></div><br><a class="btn" href="/contact/" style="color:#1b1500">Confirm with an adviser</a></div></div><div class="c" style="margin-top:18px"><h3>Full rate table: Company / Individual & AOP (Active / Non-active %)</h3><input id="wf" placeholder="Filter by section or keyword…"><div class="tw" style="max-height:440px;overflow:auto"><table id="wt" style="min-width:680px"></table></div><p class="note" style="color:var(--mute)">Rates follow the KPMG Taseer Hadi & Co. "Withholding Tax Collection / Deduction TY 2027" card (July 2026). Non-ATL persons pay 100% higher rates unless stated otherwise. Second/Tenth Schedule exemptions may apply; salary, electricity, vehicle-transfer and token-tax slabs are not covered here.</p></div>';
function calc(){var e=E[sel],o=wrate(e,$("wr").selectedIndex===0,$("ws").selectedIndex,+$("wa").value||0);
$("wo").innerHTML='<tr><th>Section</th><td>'+e[0]+'</td></tr><tr><th>Type</th><td>'+e[1]+'</td></tr>'+(o.msg?'<tr><th>Note</th><td>'+o.msg+'</td></tr>':'<tr><th>Rate applied</th><td>'+o.r+'</td></tr><tr><th>Tax to withhold</th><td class="big">'+m(o.t)+'</td></tr><tr><th>Net payable</th><td>'+m((+$("wa").value||0)-o.t)+'</td></tr>')+'<tr><th>Nature</th><td>'+e[4]+'</td></tr><tr><th>Deducted / collected by</th><td>'+e[5]+'</td></tr>'}
function list(){var q=$("wq").value.toLowerCase().split(" ").filter(Boolean),r=[];E.forEach(function(e,i){var l=wlab(e).toLowerCase();if(q.every(function(w){return l.indexOf(w)>-1}))r.push(i)});
$("wl").innerHTML=r.slice(0,8).map(function(i){return '<button class="lb" data-i="'+i+'"><b>'+E[i][0]+'</b> <small>'+E[i][1]+'</small></button>'}).join("")+(r.length>8?'<small style="color:var(--mute)">'+(r.length-8)+' more… keep typing</small>':"")||'<small style="color:var(--mute)">No match. Try another word.</small>';
document.querySelectorAll("#wl .lb").forEach(function(b){b.onclick=function(){sel=+b.dataset.i;$("wq").value=wlab(E[sel]);$("wl").innerHTML="";calc()}})}
function tbl(){var q=$("wf").value.toLowerCase();$("wt").innerHTML='<tr><th style="width:90px">Section</th><th style="width:auto">Description</th><th style="width:90px">Company</th><th style="width:100px">Ind & AOP</th></tr>'+E.filter(function(e){return wlab(e).toLowerCase().indexOf(q)>-1}).map(function(e){return '<tr><td>'+e[0]+'</td><td>'+e[1]+'</td><td>'+pr(e[2])+'</td><td>'+pr(e[3])+'</td></tr>'}).join("")}
$("wq").value=wlab(E[sel]);$("wq").oninput=list;$("wf").oninput=tbl;$("wr").onchange=$("ws").onchange=$("wa").oninput=calc;tbl();calc()}
function tax(k){var t=T.filter(function(x){return x.id===k})[0]||T[0];
$("tt").innerHTML=T.map(function(x){return '<button class="'+(x===t?"on":"")+'" data-k="'+x.id+'">'+x.n+'</button>'}).join("");
document.querySelectorAll("#tt button").forEach(function(b){b.onclick=function(){nav("tax/"+b.dataset.k)}});
if(t.id==="wht"){whtUI();return}$("tc").innerHTML='<div class="two"><div class="c"><h3>'+t.n+'</h3><p>'+t.d+'</p><div class="fg">'+t.f.map(function(f){return '<div><label>'+f[1]+'</label>'+(Array.isArray(f[2])?'<select data-f="'+f[0]+'">'+f[2].map(function(o){return '<option>'+o+'</option>'}).join("")+'</select>':'<input data-f="'+f[0]+'" type="number" min="0" value="'+f[2]+'">')+'</div>'}).join("")+'</div></div><div class="c"'+(t.tb?' style="grid-column:1/-1"':'')+'><h3>Result '+(t.cur?"("+t.cur+")":"")+'</h3><div class="tw"><table id="rs"></table></div><br><a class="btn" href="/contact/" style="color:#1b1500">Talk to an adviser</a>'+(t.note?'<p class="note" style="color:var(--mute)">'+t.note+'</p>':t.id.indexOf("pk")==0&&t.id!=="gst"&&t.id!=="wht"?'<p class="note" style="color:var(--mute)">Salary-slab estimate on taxable salary income only. Surcharge on income above PKR 10m: 10% (FY25), 9% (FY26), none (FY27); not applied in FY23/FY24. Rebates, allowances, deductions and credits are not included.</p>':'')+'</div></div>';
function go(){var v={};document.querySelectorAll("#tc [data-f]").forEach(function(e){v[e.dataset.f]=e.tagName==="SELECT"?e.value:(+e.value||0)});
var R=t.c(v);$("rs").innerHTML=t.tb?R.map(function(r,i){var last=i===R.length-1;return '<tr>'+r.map(function(c,j){return i===0?'<th style="width:auto">'+c+'</th>':(j===0||last?'<th style="width:auto">'+c+'</th>':'<td>'+c+'</td>')}).join("")+'</tr>'}).join(""):R.map(function(r,i){return '<tr><th>'+r[0]+'</th><td'+(i===1?' class="big"':'')+'>'+r[1]+'</td></tr>'}).join("")}
$("tc").oninput=go;go()}

var CL={pk:["CNIC copies of all directors / owners","Proposed company names (3 options)","MOA / AOA details and objects","Registered office proof","NTN and bank details","Email and mobile for SECP / FBR portals"],
uae:["Passport copies of all shareholders & directors","Visa / Emirates ID if United Arab Emirates resident","2–3 proposed trade names","Business activities and licence type","Photo and proof of address","Premises: flexi-desk or lease details"],
ksa:["Passport copies and attested documents","Parent company documents (if foreign-owned)","Business activity for MISA licence","Proposed company name","Articles of association draft","Planned headcount (Saudisation)"],
bh:["Passport copies of shareholders & directors","Proposed trade name","Activity and capital details","Registered address","Proof of address & references","Bank KYC documents"],
uk:["Passport and residential address of directors","Proposed company name and SIC codes","United Kingdom registered office address","Shareholder details and share split","Director ID verification","Business bank KYC"],
us:["State of formation and entity type","Owner / member passport copies","Registered agent details","Business address and activity","EIN application details (SS-4)","Operating agreement draft"]};
var CN={pk:"Pakistan (SECP / FBR)",uae:"United Arab Emirates",ksa:"Saudi Arabia",bh:"Bahrain",uk:"United Kingdom",us:"United States"};
var CMP=[["","United Arab Emirates","Saudi Arabia","Bahrain","United Kingdom","United States"],["Corporate tax","9% above AED 375k","20% foreign share + Zakat","Generally none","19–25%","21% federal + state"],["VAT / sales tax","5%","15%","10%","20%","State sales tax"],["Key authorities","FTA, DED / free zones","ZATCA, MISA, MoC","NBR, MOIC","HMRC, Companies House","IRS, state"],["Foreign ownership","Up to 100% in most activities","100% with MISA licence","100% in most sectors","No restriction","No restriction"],["Best for","Trading, services, MENA hub","Saudi market access","Gulf base, low cost","Global credibility","SaaS, e-commerce, VC"]];
var PEN=[["United Arab Emirates","Late corporate tax registration","AED 10,000"],["United Arab Emirates","Late VAT registration","AED 10,000"],["United Arab Emirates","Late VAT return","AED 1,000 (AED 2,000 repeat)"],["United Arab Emirates","Not keeping proper records","AED 10,000 (AED 20,000 repeat)"],["United Arab Emirates","Corporate tax return","Due within 9 months of year-end"],["Pakistan","Income tax return (individuals)","Due 30 September"],["Pakistan","Monthly sales tax return","Due by the 15th of next month"],["United Kingdom","Accounts & corporation tax","9 months after year-end (tax due 9 months + 1 day)"],["United States","Foreign-owned LLC: Form 5472","With annual return; penalties are significant"]];
var FQ=[["Do I need to register for corporate tax even if I make a loss?","In the United Arab Emirates, most companies must register regardless of profit. Penalties for late registration apply, so confirm early."],["Can Pakistani residents own companies abroad?","Generally yes in these hubs, subject to licensing, KYC and State Bank / FBR disclosure requirements at home. We map both sides."],["What is the difference between free zone and mainland?","Free zones offer simpler set-up and possible tax benefits but restrict mainland trading. Mainland allows local trade with more requirements."],["How do I choose between a United Kingdom Ltd and a United States LLC?","United Kingdom Ltd suits European trade and credibility; a United States LLC suits United States customers, payments and investors. Tax residency matters in both cases."],["Which accounting software do you support?","Xero, QuickBooks Online and Zoho Books, including migration from Excel."],["How soon can you take over our books?","After a records review we agree a scope and start date. Timing depends on the volume and condition of your records."],["Do you help with bank accounts?","We prepare KYC documentation and introductions. Approval rests with each bank."],["Is my data safe?","We handle financial information confidentially and share it only with your consent or legal requirement."]];
function res(k){var T2=[["check","📋 Checklists"],["cmp","⚖️ Compare"],["pen","⏰ Deadlines & Penalties"],["faq","❓ FAQ"]];k=k||"check";
$("rt").innerHTML=T2.map(function(x){return '<button class="'+(x[0]===k?"on":"")+'" data-k="'+x[0]+'">'+x[1]+'</button>'}).join("");
document.querySelectorAll("#rt button").forEach(function(b){b.onclick=function(){nav("resources/"+b.dataset.k)}});
var h="";
if(k==="check"){h='<div class="c"><label>Choose jurisdiction</label><select id="cs">'+Object.keys(CL).map(function(x){return '<option value="'+x+'">'+CN[x]+'</option>'}).join("")+'</select><h3>Documents to prepare <span id="cp" class="pill"></span></h3><div id="cl"></div><button class="btn" onclick="window.print()">Print checklist</button><a class="btn" href="/contact/">Get it reviewed</a></div>'}
if(k==="cmp"){h='<div class="c tw"><table style="min-width:680px">'+CMP.map(function(r,i){return '<tr>'+r.map(function(c){return i?'<td>'+c+'</td>':'<th style="width:auto">'+c+'</th>'}).join("")+'</tr>'}).join("")+'</table></div>'}
if(k==="pen"){h='<div class="c tw"><table style="min-width:560px"><tr><th style="width:auto">Country</th><th style="width:auto">Item</th><th style="width:auto">Deadline / penalty</th></tr>'+PEN.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>'}).join("")+'</table></div>'}
if(k==="faq"){h=FQ.map(function(q){return '<details><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>'}).join("")}
$("rc").innerHTML=h+(k==="check"?"":"")+'<p class="note" style="color:var(--mute)">General information only. Rules, fees and penalty frameworks change; confirm current requirements with an adviser or the official authority.</p>';
if(k==="check"){var cs=$("cs");function dr(){var L=CL[cs.value];$("cl").innerHTML=L.map(function(x){return '<label class="ck"><input type="checkbox">'+x+'</label>'}).join("");function up(){var n=document.querySelectorAll("#cl input:checked").length;$("cp").textContent=n+" / "+L.length}up();$("cl").onchange=up}cs.onchange=dr;dr()}}
$("hq").onclick=function(){window.open("https://wa.me/"+WA+"?text="+encodeURIComponent("Hello BizEase, I'm "+$("hn").value+" ("+$("hp").value+"). Need: "+$("hs2").value+" in "+$("hc2").value+"."),"_blank")};
/* ===== FINANCIAL CALCULATORS ===== */
var FCUR="PKR",CURS=["PKR","AED","SAR","BHD","GBP","USD","EUR"];
function fx(x){return isFinite(x)?x.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}):"n/a"}
function cu(x){return FCUR+" "+fx(x)}
function fp(x){return isFinite(x)?x.toFixed(2)+"%":"n/a"}
function pmt(P,i,n){return n<=0?0:i===0?P/n:P*i/(1-Math.pow(1+i,-n))}
function nmo(v){return Math.max(0,Math.round(v.u==="Months"?v.t:v.t*12))}
function ym(k){if(!isFinite(k))return"never";var y=Math.floor(k/12),mo=k%12;return(y?y+" yr ":"")+(mo||!y?mo+" mo":"")}
function gtab(head,rows,h){return '<div class="c tw" style="margin-top:24px"><h3>'+h+'</h3><table style="min-width:520px"><tr>'+head.map(function(c){return '<th style="width:auto">'+c+'</th>'}).join("")+'</tr>'+rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join("")+'</tr>'}).join("")+'</table></div>'}
function sched(P,i,n,pay){var b=P,rows=[],yi=0,yp=0;n=Math.min(n,1200);
 for(var k=1;k<=n;k++){var it=b*i,pr=Math.min(pay-it,b);b-=pr;yi+=it;yp+=pr;if(k%12===0||k===n||b<=.005){rows.push([Math.ceil(k/12),cu(yp),cu(yi),cu(Math.max(b,0))]);yi=0;yp=0;if(b<=.005)break}}
 return rows}
function lsch(P,i,pay,n,fl){if(!(P>0)||!(pay>0))return"";var cap=n>0?n:1200,b=P,k=0,m=[],tp=0,ti=0;
while(b>.005&&k<cap){var it=fl?fl.i:b*i,pr=fl?fl.p:Math.min(pay-it,b);if(!fl&&pay<=it+1e-9)return"";if(pr>b)pr=b;b-=pr;if(b<.005)b=0;k++;tp+=pr;ti+=it;m.push([k,pr+it,pr,it,b])}
if(!m.length)return"";var yr=[];m.forEach(function(r){var y=Math.ceil(r[0]/12),o=yr[y-1]||(yr[y-1]=[y,0,0,0,0]);o[1]+=r[1];o[2]+=r[2];o[3]+=r[3];o[4]=r[4]});
function tb(h,rows,mx){return '<div class="lsw-b"'+(mx?' style="max-height:420px;overflow:auto"':'')+'><table style="min-width:520px"><tr>'+h.map(function(c){return '<th style="width:auto">'+c+'</th>'}).join("")+'</tr>'+rows.map(function(r){return '<tr><td>'+r[0]+'</td>'+r.slice(1).map(function(c){return '<td>'+cu(c)+'</td>'}).join("")+'</tr>'}).join("")+'<tr><th>Total</th><th>'+cu(tp+ti)+'</th><th>'+cu(tp)+'</th><th>'+cu(ti)+'</th><th></th></tr></table></div>'}
return '<div class="c tw lsw" style="margin-top:24px"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px"><h3 style="margin:0">Repayment schedule ('+k+' instalments)</h3><div class="tabs"><button class="on" data-lsw="m">Monthly</button><button data-lsw="y">Yearly</button></div></div><div data-lsv="m">'+tb(["Instalment no.","Payment","Principal","Interest","Balance"],m,1)+'</div><div data-lsv="y" hidden>'+tb(["Year","Payment","Principal","Interest","Balance"],yr)+'</div></div>'}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-lsw]");if(!b)return;var w=b.closest(".lsw");w.querySelectorAll("[data-lsw]").forEach(function(x){x.classList.toggle("on",x===b)});w.querySelectorAll("[data-lsv]").forEach(function(x){x.hidden=x.dataset.lsv!==b.dataset.lsw})});
function amort(P,i,n){return n>0&&P>0?gtab(["Year","Principal paid","Interest paid","Balance"],sched(P,i,n,pmt(P,i,n)),"Year-by-year schedule"):""}
function sim(P,i,pay){var b=P,ti=0,k=0;while(b>.005&&k<1200){var it=b*i;if(i>0&&pay<=it+1e-9)return{k:Infinity,ti:Infinity};var pr=Math.min(pay-it,b);b-=pr;ti+=it;k++}return{k:k,ti:ti}}
var CMP2={"Monthly":12,"Quarterly":4,"Semi-annually":2,"Annually":1,"Daily":365};
function grow(v){var n=Math.round(v.y*12),i=Math.pow(1+v.r/100/CMP2[v.cf],CMP2[v.cf]/12)-1,b=v.p,con=v.p,rows=[];
 for(var k=1;k<=n;k++){b=b*(1+i)+v.m;con+=v.m;if(k%12===0||k===n)rows.push([Math.ceil(k/12),cu(con),cu(b-con),cu(b)])}
 return{fv:b,con:con,rows:rows}}
function npvOf(r,inv,cf){var s=-inv;cf.forEach(function(c,t){s+=c/Math.pow(1+r,t+1)});return s}
function pcf(s){return String(s).split(/[,\s;]+/).filter(function(x){return x!==""}).map(Number).filter(function(x){return isFinite(x)})}
var FG=[
{g:"Loans & Credit",id:"emi",n:"Loan / EMI",big:1,d:"Monthly instalment, total interest and a year-by-year repayment schedule for any reducing-balance loan.",
 f:[["a","Loan amount",1000000],["r","Annual interest rate %",12],["t","Loan term",5],["u","Term unit",["Years","Months"]]],
 c:function(v){var n=nmo(v),i=v.r/1200,p=pmt(v.a,i,n),tot=p*n;return[["Principal (loan amount)",cu(v.a)],["Monthly payment (EMI) ("+n+" instalments)",cu(p)],["Total interest",cu(tot-v.a)],["Total payment",cu(tot)],["Interest as % of loan",fp(v.a?(tot-v.a)/v.a*100:0)]]},
 x:function(v){var n=nmo(v);return lsch(v.a,v.r/1200,pmt(v.a,v.r/1200,n),n)}},
{g:"Loans & Credit",id:"flat",n:"Flat Rate Loan",d:"Interest is charged on the full original loan amount for the whole term (common in bank, leasing and car financing quotes). Also shows the true reducing-balance rate (APR) behind the flat rate.",big:1,
 f:[["a","Loan amount",1000000],["r","Flat interest rate % per year",10],["t","Loan term",3],["u","Term unit",["Years","Months"]]],
 c:function(v){var n=nmo(v);if(n<=0||v.a<=0)return[["Note","Loan amount and term must be above zero."]];
  var ti=v.a*v.r/100*(n/12),tot=v.a+ti,p=tot/n,i=0;
  if(p>v.a/n){var lo=0,hi=1;for(var k=0;k<200;k++){var mid=(lo+hi)/2;if(pmt(v.a,mid,n)>p)hi=mid;else lo=mid}i=(lo+hi)/2}
  return[["Principal (loan amount)",cu(v.a)],["Monthly instalment ("+n+" instalments)",cu(p)],["Total interest",cu(ti)],["Total payment",cu(tot)],["Monthly principal portion",cu(v.a/n)],["Monthly interest portion",cu(ti/n)],["Stated flat rate",fp(v.r)],["Equivalent reducing-balance rate (APR)",fp(i*1200)],["Effective annual rate (EAR)",fp((Math.pow(1+i,12)-1)*100)]]},
 x:function(v){var n=nmo(v);if(n<=0||v.a<=0)return"";var mp=v.a/n,mi=v.a*v.r/100/12;return lsch(v.a,0,mp+mi,n,{p:mp,i:mi})}},
{g:"Loans & Credit",id:"mortgage",n:"Mortgage / Home Loan",d:"Monthly mortgage payment including property tax, insurance and other costs.",big:5,
 f:[["p","Home price",500000],["d","Down payment %",20],["r","Annual interest rate %",6.5],["y","Loan term (years)",30],["tx","Property tax % per year",1],["ins","Home insurance per year",1200],["o","Other monthly costs (HOA, maintenance)",0]],
 c:function(v){var L=v.p*(1-v.d/100),n=Math.round(v.y*12),i=v.r/1200,pi=pmt(L,i,n),tx=v.p*v.tx/1200,ins=v.ins/12,mo=pi+tx+ins+v.o;
  return[["Principal (loan amount)",cu(L)],["Down payment",cu(v.p*v.d/100)],["Monthly principal & interest ("+n+" instalments)",cu(pi)],["Monthly property tax",cu(tx)],["Monthly insurance",cu(ins)],["Total monthly payment ("+n+" instalments)",cu(mo)],["Total interest over the loan",cu(pi*n-L)],["Loan-to-value (LTV)",fp(100-v.d)]]},
 x:function(v){var L=v.p*(1-v.d/100),n=Math.round(v.y*12);return lsch(L,v.r/1200,pmt(L,v.r/1200,n),n)}},
{g:"Loans & Credit",id:"auto",n:"Car / Auto Loan",big:1,d:"Monthly payment on a vehicle loan after down payment, trade-in and taxes.",
 f:[["p","Vehicle price",3000000],["tx","Sales tax / registration %",0],["d","Down payment",600000],["tr","Trade-in value",0],["r","Annual interest rate %",14],["t","Loan term (months)",48]],
 c:function(v){var F=Math.max(0,v.p*(1+v.tx/100)-v.d-v.tr),n=Math.round(v.t),p=pmt(F,v.r/1200,n);return[["Principal (amount financed)",cu(F)],["Monthly payment ("+n+" instalments)",cu(p)],["Total interest",cu(p*n-F)],["Total cost of vehicle",cu(p*n+v.d+v.tr)]]},
 x:function(v){var F=Math.max(0,v.p*(1+v.tx/100)-v.d-v.tr),n=Math.round(v.t);return lsch(F,v.r/1200,pmt(F,v.r/1200,n),n)}},
{g:"Loans & Credit",id:"apr",n:"APR (True Cost of a Loan)",d:"Includes upfront fees to show the real annual cost. APR is the rate that equates your net proceeds to the repayments.",big:1,
 f:[["a","Loan amount",1000000],["fee","Upfront fees (processing, insurance, etc.)",20000],["r","Stated annual interest rate %",12],["t","Loan term",3],["u","Term unit",["Years","Months"]]],
 c:function(v){var n=nmo(v),p=pmt(v.a,v.r/1200,n),net=v.a-v.fee;if(net<=0||n<=0)return[["Note","Fees must be lower than the loan amount and the term above zero."]];
  var lo=0,hi=1;for(var k=0;k<200;k++){var mid=(lo+hi)/2;if(pmt(net,mid,n)>p)hi=mid;else lo=mid}var i=(lo+hi)/2;
  return[["Principal (loan amount)",cu(v.a)],["Monthly payment ("+n+" instalments)",cu(p)],["Total repayment",cu(p*n)],["Total cost of borrowing (interest + fees)",cu(p*n-net)],["Stated rate",fp(v.r)],["APR (incl. fees)",fp(i*1200)],["Effective annual rate (EAR)",fp((Math.pow(1+i,12)-1)*100)]]},
 x:function(v){var n=nmo(v);return lsch(v.a,v.r/1200,pmt(v.a,v.r/1200,n),n)}},
{g:"Loans & Credit",id:"payoff",n:"Early Payoff (Extra Payments)",d:"See how much interest and time you save by paying extra each month.",big:1,
 f:[["a","Loan balance",1000000],["r","Annual interest rate %",12],["y","Remaining term (years)",10],["e","Extra payment per month",10000]],
 c:function(v){var n=Math.round(v.y*12),i=v.r/1200,p=pmt(v.a,i,n),b=sim(v.a,i,p),w=sim(v.a,i,p+v.e);
  return[["Principal (loan balance)",cu(v.a)],["Regular monthly payment ("+n+" instalments)",cu(p)],["Payment with extra",cu(p+v.e)],["Time to pay off",ym(w.k)],["Time saved",ym(b.k-w.k)],["Interest without extra",cu(b.ti)],["Interest with extra",cu(w.ti)],["Interest saved",cu(b.ti-w.ti)]]},
 x:function(v){var n=Math.round(v.y*12),i=v.r/1200;return lsch(v.a,i,pmt(v.a,i,n)+v.e,0)}},
{g:"Loans & Credit",id:"cc",n:"Credit Card Payoff",big:2,d:"How long it takes to clear a card balance and what it costs in interest.",
 f:[["b","Card balance",200000],["r","Annual interest rate (APR) %",36],["p","Monthly payment",15000]],
 c:function(v){var i=v.r/1200;if(v.p<=v.b*i&&i>0)return[["Result","Payment is too low. It does not even cover the monthly interest of "+cu(v.b*i)+"."]];var s=sim(v.b,i,v.p);return[["Principal (card balance)",cu(v.b)],["Monthly payment ("+s.k+" instalments)",cu(v.p)],["Time to pay off",ym(s.k)],["Total interest",cu(s.ti)],["Total paid",cu(v.b+s.ti)],["Interest in first month",cu(v.b*i)]]},
 x:function(v){return lsch(v.b,v.r/1200,v.p,0)}},
{g:"Loans & Credit",id:"afford",n:"Loan Affordability",d:"How much you can borrow based on income, existing debt and a debt-to-income limit.",big:1,
 f:[["inc","Monthly income (before tax)",300000],["debt","Existing monthly debt payments",30000],["dti","Max debt-to-income %",40],["r","Annual interest rate %",12],["y","Loan term (years)",10],["dp","Down payment available",0]],
 c:function(v){var mp=Math.max(0,v.inc*v.dti/100-v.debt),n=Math.round(v.y*12),i=v.r/1200,L=i===0?mp*n:mp*(1-Math.pow(1+i,-n))/i;return[["Max monthly payment",cu(mp)],["Max loan amount",cu(L)],["Max purchase price (with down payment)",cu(L+v.dp)]]},
 x:function(v){var mp=Math.max(0,v.inc*v.dti/100-v.debt),n=Math.round(v.y*12),i=v.r/1200,L=i===0?mp*n:mp*(1-Math.pow(1+i,-n))/i;return lsch(L,i,mp,n)}},

{g:"Savings & Investment",id:"compound",n:"Compound Interest",d:"Future value of savings or investments with regular monthly contributions.",big:0,
 f:[["p","Initial amount",100000],["m","Monthly contribution",10000],["r","Annual return %",10],["y","Years",10],["cf","Compounding",Object.keys(CMP2)]],
 c:function(v){var g=grow(v);return[["Future value",cu(g.fv)],["Total contributions",cu(g.con)],["Interest earned",cu(g.fv-g.con)],["Growth multiple",g.con?(g.fv/g.con).toFixed(2)+"x":"n/a"]]},
 x:function(v){return gtab(["Year","Total contributed","Interest earned","Balance"],grow(v).rows,"Year-by-year growth")}},
{g:"Savings & Investment",id:"simple",n:"Simple Interest",d:"Interest earned or owed on a principal without compounding.",
 f:[["p","Principal",100000],["r","Annual interest rate %",10],["y","Time (years)",3]],
 c:function(v){var it=v.p*v.r/100*v.y;return[["Interest",cu(it)],["Total amount",cu(v.p+it)],["Interest per year",cu(v.p*v.r/100)]]}},
{g:"Savings & Investment",id:"goal",n:"Savings Goal",d:"How much to save each month to reach a target amount.",big:0,
 f:[["t","Target amount",5000000],["c","Already saved",200000],["r","Expected annual return %",8],["y","Years to reach goal",10]],
 c:function(v){var n=Math.round(v.y*12),i=v.r/1200,fc=v.c*Math.pow(1+i,n),need=v.t-fc,pm=need<=0||n<=0?0:i===0?need/n:need*i/(Math.pow(1+i,n)-1);
  return[["Required monthly saving",need<=0?"Goal already reached":cu(pm)],["Total new deposits",cu(pm*n)],["Growth on current savings",cu(fc-v.c)],["Interest earned in total",cu(Math.max(0,v.t-v.c-pm*n))]]}},
{g:"Savings & Investment",id:"ret",n:"Retirement Planner",d:"Estimate your retirement fund and what it is worth in today's money.",big:0,
 f:[["a","Current age",30],["ra","Retirement age",60],["c","Current retirement savings",500000],["m","Monthly contribution",20000],["r","Expected annual return %",10],["inf","Expected inflation %",7]],
 c:function(v){var y=Math.max(0,v.ra-v.a),g=grow({p:v.c,m:v.m,r:v.r,y:y,cf:"Monthly"}),real=g.fv/Math.pow(1+v.inf/100,y);
  return[["Fund at retirement",cu(g.fv)],["Value in today's money",cu(real)],["Total contributions",cu(g.con)],["Indicative monthly income (4% yearly withdrawal)",cu(g.fv*.04/12)]]}},
{g:"Savings & Investment",id:"roi",n:"ROI & CAGR",d:"Return on investment and compound annual growth rate.",big:1,
 f:[["c","Amount invested",1000000],["f","Final value",1800000],["y","Holding period (years)",4]],
 c:function(v){var g=v.f-v.c;return[["Net gain / loss",cu(g)],["ROI",fp(v.c?g/v.c*100:0)],["CAGR (annualised return)",v.y>0&&v.c>0&&v.f>0?fp((Math.pow(v.f/v.c,1/v.y)-1)*100):"n/a"],["Value multiple",v.c?(v.f/v.c).toFixed(2)+"x":"n/a"]]}},
{g:"Savings & Investment",id:"npv",n:"NPV & IRR",d:"Evaluate a project. Enter the cash inflows for each year separated by commas.",big:0,
 f:[["inv","Initial investment",1000000],["r","Discount rate %",12],["cf","Yearly cash flows (comma separated)","300000, 400000, 500000, 400000"]],
 c:function(v){var cf=pcf(v.cf),r=v.r/100;if(!cf.length)return[["Note","Enter at least one cash flow, e.g. 300000, 400000, 500000"]];
  var npv=npvOf(r,v.inv,cf),lo=-.99,hi=10,irr=NaN;if(npvOf(lo,v.inv,cf)*npvOf(hi,v.inv,cf)<0){for(var k=0;k<200;k++){var mid=(lo+hi)/2;if(npvOf(mid,v.inv,cf)>0)lo=mid;else hi=mid}irr=(lo+hi)/2*100}
  var cum=0,pb="Not recovered",j;for(j=0;j<cf.length;j++){if(cum+cf[j]>=v.inv&&cf[j]>0){pb=(j+(v.inv-cum)/cf[j]).toFixed(2)+" years";break}cum+=cf[j]}
  return[["Net present value (NPV)",cu(npv)],["IRR",isFinite(irr)?fp(irr):"n/a"],["Simple payback period",pb],["Profitability index",v.inv?((npv+v.inv)/v.inv).toFixed(2):"n/a"],["Decision",npv>0?"NPV is positive: project adds value at this discount rate":"NPV is negative: project does not meet the discount rate"]]}},
{g:"Savings & Investment",id:"infl",n:"Inflation",d:"What things will cost in future and how much your money will buy.",
 f:[["a","Amount today",100000],["r","Annual inflation %",8],["y","Years",10]],
 c:function(v){var k=Math.pow(1+v.r/100,v.y);return[["Cost of the same goods in future",cu(v.a*k)],["Buying power of this amount in future",cu(v.a/k)],["Loss of buying power",fp((1-1/k)*100)]]}},

{g:"Business",id:"be",n:"Break-even",d:"Units and revenue needed to cover fixed costs, plus an optional profit target.",big:2,
 f:[["fc","Fixed costs (per period)",500000],["p","Selling price per unit",1500],["vc","Variable cost per unit",900],["tp","Target profit (optional)",0]],
 c:function(v){var cm=v.p-v.vc;if(cm<=0)return[["Note","Selling price must be higher than the variable cost per unit."]];var u=v.fc/cm;return[["Contribution margin per unit",cu(cm)],["Contribution margin ratio",fp(cm/v.p*100)],["Break-even units",Math.ceil(u).toLocaleString("en-US")],["Break-even revenue",cu(Math.ceil(u)*v.p)],["Units for target profit",Math.ceil((v.fc+v.tp)/cm).toLocaleString("en-US")],["Revenue for target profit",cu(Math.ceil((v.fc+v.tp)/cm)*v.p)]]}},
{g:"Business",id:"margin",n:"Margin & Markup",d:"Profit margin and markup from cost and price, or find the price for a desired margin.",big:2,
 f:[["c","Cost per unit",1000],["p","Selling price per unit",1400],["dm","Or desired margin % (optional)",0]],
 c:function(v){var p=v.dm>0&&v.dm<100?v.c/(1-v.dm/100):v.p,pr=p-v.c;return[["Selling price used",cu(p)],["Profit per unit",cu(pr)],["Gross margin",fp(p?pr/p*100:0)],["Markup on cost",fp(v.c?pr/v.c*100:0)]]}},
{g:"Business",id:"dep",n:"Depreciation",d:"Straight-line or double-declining balance depreciation for fixed assets.",big:1,
 f:[["c","Asset cost",1000000],["s","Salvage value",100000],["l","Useful life (years)",5],["m","Method",["Straight-line","Double-declining balance"]]],
 c:function(v){var d=dep(v);return[["Depreciable amount",cu(v.c-v.s)],["First-year depreciation",d.length?d[0][1]:cu(0)],["Method",v.m]]},
 x:function(v){return gtab(["Year","Depreciation","Accumulated","Book value"],dep(v),"Depreciation schedule")}},

{g:"Islamic Finance",id:"zakat",n:"Zakat",d:"Zakat at 2.5% on net zakatable wealth held for one lunar year. Enter today's nisab value yourself (value of 87.48 g gold or 612.36 g silver, per the view you follow).",big:4,
 f:[["c","Cash and bank balances",500000],["g","Gold (market value)",300000],["s","Silver (market value)",0],["i","Business stock / trade goods",200000],["rc","Money owed to you (likely to be received)",0],["inv","Shares and investments (market value)",0],["l","Debts and bills due now",100000],["n","Nisab threshold (today's value)",0]],
 c:function(v){var a=v.c+v.g+v.s+v.i+v.rc+v.inv,net=Math.max(0,a-v.l),due=v.n>0&&net<v.n?0:net*.025;
  return[["Total zakatable assets",cu(a)],["Less: debts due",cu(v.l)],["Net zakatable wealth",cu(net)],["Nisab threshold",v.n>0?cu(v.n):"Not entered"],[v.n>0?"Zakat due (2.5%)":"Zakat at 2.5% (if above nisab)",cu(due)],["Note",v.n>0?(net<v.n?"Below nisab: no zakat is due":"Above nisab: zakat is due"):"Enter the current nisab value to check eligibility."]]}}
];
function dep(v){var L=Math.max(1,Math.min(50,Math.round(v.l))),b=v.c,acc=0,rows=[],r=2/L;
 for(var y=1;y<=L;y++){var d=v.m==="Straight-line"?(v.c-v.s)/L:Math.min(b*r,b-v.s);if(v.m!=="Straight-line"&&y===L)d=b-v.s;d=Math.max(0,d);acc+=d;b-=d;rows.push([y,cu(d),cu(acc),cu(b)])}return rows}
function fin(k){var t=FG.filter(function(x){return x.id===k})[0]||FG[0],gs=[];
 FG.forEach(function(x){if(gs.indexOf(x.g)<0)gs.push(x.g)});
 $("ft").innerHTML=gs.map(function(g){return '<div class="fgp"><span>'+g+'</span><div class="tabs">'+FG.filter(function(x){return x.g===g}).map(function(x){return '<button class="'+(x===t?"on":"")+'" data-k="'+x.id+'">'+x.n+'</button>'}).join("")+'</div></div>'}).join("");
 document.querySelectorAll("#ft button").forEach(function(b){b.onclick=function(){nav("finance/"+b.dataset.k)}});
 $("fc").innerHTML='<div class="two"><div class="c"><h3>'+t.n+'</h3><p>'+t.d+'</p><div class="fg"><div><label>Currency</label><select id="fcu">'+CURS.map(function(c){return '<option'+(c===FCUR?' selected':'')+'>'+c+'</option>'}).join("")+'</select></div>'+
 t.f.map(function(f){var d=f[2];return '<div><label>'+f[1]+'</label>'+(Array.isArray(d)?'<select data-f="'+f[0]+'">'+d.map(function(o){return '<option>'+o+'</option>'}).join("")+'</select>':typeof d==="string"?'<input data-f="'+f[0]+'" type="text" value="'+d+'">':'<input data-f="'+f[0]+'" type="number" min="0" step="any" value="'+d+'">')+'</div>'}).join("")+
 '</div></div><div class="c"><h3>Result</h3><div class="tw"><table id="frs"></table></div><br><a class="btn" href="/contact/" style="color:#1b1500">Talk to an adviser</a></div></div><div id="fx"></div>';
 function go(){FCUR=$("fcu").value;var v={};document.querySelectorAll("#fc [data-f]").forEach(function(e){v[e.dataset.f]=e.tagName==="SELECT"||e.type==="text"?e.value:(+e.value||0)});
  try{var R=t.c(v),B=t.big||0;$("frs").innerHTML=R.map(function(r,i){return '<tr><th>'+r[0]+'</th><td'+(i===B&&r[0]!=="Note"&&r[0]!=="Result"?' class="big"':'')+'>'+r[1]+'</td></tr>'}).join("");$("fx").innerHTML=t.x?t.x(v):""}
  catch(e){$("frs").innerHTML='<tr><th>Note</th><td>Please check the values entered.</td></tr>';$("fx").innerHTML=""}}
 $("fc").oninput=go;$("fc").onchange=go;go()}
var ORIGIN="https://www.bizeasesolutions.online",RP={home:"",about:"about",services:"services",tax:"tax-calculators",finance:"financial-calculators",cfo:"cfo-desk",resources:"resources",careers:"careers",applications:"applications",contact:"contact"},RPI={};Object.keys(RP).forEach(function(k){RPI[RP[k]]=k});
function r2p(r){var a=String(r||"").replace(/^#/,"").split("/");if(a[0]==="international")a=["services","international"].concat(a.slice(1));if(!(a[0] in RP))return null;a[0]=RP[a[0]];a=a.filter(Boolean);return "/"+a.join("/")+(a.length?"/":"")}
function p2r(p){p=String(p||"/").replace(/index\.html$/,"").replace(/^\/+|\/+$/g,"");if(!p)return"home";var a=p.split("/");if(!(a[0] in RPI))return null;a[0]=RPI[a[0]];return a.join("/")}
function nav(r){var p=r2p(r);if(!p)return;if(location.pathname!==p){if(window.BZ_GO)window.BZ_GO(p);else location.href=p}else route()}
function route(){var h=(p2r(location.pathname)||"home").split("/"),pg=h[0];if(pg==="international"){h=["services","international",h[1]];pg="services"}
if(P.indexOf(pg)<0)pg="home";
P.forEach(function(p){$(p).classList.toggle("on",p===pg)});
document.querySelectorAll("nav a.t:not(.mg-t)").forEach(function(a){var hf=a.getAttribute("href");a.classList.toggle("on",hf===r2p(pg)||(pg==="finance"&&hf===r2p("tax")))});document.querySelectorAll(".seg a").forEach(function(a){a.classList.toggle("on",a.getAttribute("href")===r2p(pg))});
if(pg==="services"){var it=h[1]==="international";$("sp").style.display=it?"none":"";$("si").style.display=it?"":"none";document.querySelectorAll("#st button").forEach(function(b){b.classList.toggle("on",(b.dataset.t==="international")===it)});if(it)show(h[2])}
var BRAND="BIZEASE SOLUTIONS",HOME_T="Accounting, Tax and Company Registration in Pakistan",HOME_D="BIZEASE SOLUTIONS: accounting, tax filing, audit and SECP company registration in Pakistan, plus company formation in UAE, Saudi Arabia, Bahrain, UK and USA. Free tax calculators. Free consultation.",RN={check:"Company Setup Document Checklist by Country",cmp:"Compare Company Formation and Tax in UAE, Saudi, Bahrain, UK and USA",pen:"Tax Deadlines and Penalties by Country",faq:"Business Setup, Tax and Accounting FAQs"};
function seo(pg,h){var pt=PT[pg],t=pt?pt[0]:HOME_T,d=pt?pt[1]:HOME_D,x,sub=h[1];
if(pg==="tax"&&sub){x=T.filter(function(y){return y.id===sub})[0];if(x){t=x.n.replace(/[^\x00-\x7F]+/g,"").trim()+" Calculator";d=x.d}}
else if(pg==="finance"&&sub){x=FG.filter(function(y){return y.id===sub})[0];if(x){t=x.n+" Calculator – Free Online Tool";d=x.d}}
else if(pg==="services"&&sub==="international"){if(h[2]&&C[h[2]]){t="Company Formation in "+C[h[2]].n+": Setup, Tax and Compliance";d=C[h[2]].t}else{t="International Company Formation: UAE, Saudi Arabia, Bahrain, UK and USA"}}
else if(pg==="resources"&&RN[sub]){t=RN[sub]}
var ov=SEOX[r2p(h.join("/"))||"/"];if(ov){t=ov[0];d=ov[1]}
var u=ORIGIN+(r2p(h.join("/"))||"/");
document.title=BRAND+" | "+t;
var q=function(sel,attr,v){var e=document.querySelector(sel);if(e)e.setAttribute(attr,v)};
q('meta[name=description]',"content",d);q('link[rel=canonical]',"href",u);q('meta[property="og:url"]',"content",u);q('meta[property="og:title"]',"content",BRAND+" | "+t);q('meta[property="og:description"]',"content",d);q('meta[name="twitter:title"]',"content",BRAND+" | "+t);q('meta[name="twitter:description"]',"content",d)}
var SEOX={"/": ["Tax, Accounting, Audit, ERP & Company Registration in Pakistan", "Business consultants in Islamabad: FBR tax filing, NTN, SECP company registration, accounting, audit, ERP, IT and overseas company formation. Free consultation."], "/about/": ["About Us: Business, Tax and Accounting Consultants in Islamabad", "Meet BIZEASE SOLUTIONS, an Islamabad firm serving Pakistan, UAE, Saudi Arabia, Bahrain, UK and USA with tax, accounting, audit, IT and advisory since 2016."], "/services/": ["Services: Tax, Accounting, Audit, ERP, IT and Company Registration", "Tax filing, SECP registration, bookkeeping, audit, payroll, ERP, IT and digital marketing in Pakistan, plus overseas company formation. Free consultation."], "/services/international/": ["International Company Formation from Pakistan: UAE, Saudi, Bahrain, UK, USA", "Set up a company in the UAE (Dubai), Saudi Arabia, Bahrain, UK or USA from Pakistan: licences, tax registration, banking support and compliance. Free first call."], "/services/international/uae/": ["Dubai and UAE Company Formation from Pakistan", "Start a Dubai or UAE company from Pakistan: free zone vs mainland, licence, VAT and 9% corporate tax registration, bank account support and ongoing compliance."], "/services/international/ksa/": ["Saudi Arabia Company Formation: MISA Licence, CR, Zakat and VAT", "Set up a company in Saudi Arabia: MISA licence, commercial registration, Zakat, VAT and GOSI compliance. Guidance for Pakistani and foreign investors."], "/services/international/bh/": ["Bahrain Company Formation: WLL, SPC and Branch Setup", "Register a company in Bahrain with up to 100% foreign ownership: WLL, SPC or branch, CR, VAT and accounting support for Pakistani founders and investors."], "/services/international/uk/": ["UK Limited Company Formation from Pakistan", "Incorporate a UK limited company from Pakistan: Companies House registration, address, HMRC corporation tax and VAT, accounting and annual filings."], "/services/international/us/": ["US LLC Formation for Non-Residents: Delaware and Wyoming", "Form a US LLC as a non-resident: Delaware or Wyoming, EIN, registered agent, banking, Form 5472 and annual compliance support from Pakistan."], "/tax-calculators/": ["Free Tax Calculators: Pakistan Salary, Business, WHT, Sales Tax, VAT", "Free tax calculators: Pakistan salary, business, withholding, sales and agriculture tax, plus UAE, Saudi, UK and US corporate tax. Instant results."], "/tax-calculators/pk/": ["Salary Tax Calculator Pakistan 2026-27 (FBR Slabs)", "Free Pakistan salary tax calculator: enter monthly or annual salary and see income tax, take-home pay and effective rate under FBR slabs. Instant, no sign-up."], "/tax-calculators/pk5/": ["Salary Tax Pakistan: Compare Last 5 Tax Years", "Compare Pakistan salary tax for the last five tax years side by side. See how FBR slabs changed your monthly and annual tax and take-home pay."], "/tax-calculators/biz/": ["Business and AOP Income Tax Calculator Pakistan", "Calculate yearly income tax for sole proprietors, AOPs and companies in Pakistan using the normal non-salaried slabs and company rates. Free and instant."], "/tax-calculators/agri/": ["Agriculture Income Tax Calculator: Punjab, Sindh, KP, Balochistan", "Estimate provincial agriculture income tax for Punjab, Sindh, Khyber Pakhtunkhwa and Balochistan for the last five years. Free online calculator."], "/tax-calculators/gst/": ["Sales Tax Calculator Pakistan (GST): Add or Remove Tax", "Free Pakistan sales tax (GST) calculator: add sales tax to a price or extract it from a tax-inclusive amount at FBR, PRA or SRB rates."], "/tax-calculators/wht/": ["Withholding Tax Calculator Pakistan: Filer and Non-Filer", "Find withholding tax by section for filers and non-filers in Pakistan, including 149, 151, 152 and 153, and calculate the deduction on any payment."], "/tax-calculators/vat/": ["VAT and GST Calculator: Add or Remove VAT", "Add VAT or GST to a price, or remove it from a tax-inclusive total. Works for UAE, Saudi Arabia, Bahrain, UK and other VAT countries. Free and instant."], "/tax-calculators/uae/": ["UAE Corporate Tax Calculator (9%)", "Estimate UAE corporate tax at 9% above AED 375,000 and see profit after tax. Free calculator for mainland and free zone businesses."], "/tax-calculators/ksa/": ["Saudi Arabia Corporate Tax and Zakat Calculator", "Estimate corporate income tax on the foreign share and Zakat on the Saudi share for companies in Saudi Arabia. Free online calculator."], "/tax-calculators/uk/": ["UK Corporation Tax Calculator", "Estimate UK corporation tax with the small profits rate, marginal relief and the main rate. Free calculator for UK limited companies."], "/tax-calculators/us/": ["US Corporate Tax Calculator", "Estimate US federal corporate income tax at 21% and your profit after tax. Free calculator for US companies and LLCs taxed as corporations."], "/financial-calculators/": ["Free Financial Calculators: Loan EMI, Mortgage, ROI, Savings, Zakat", "Free financial calculators: loan EMI, flat rate, mortgage, car loan, APR, savings goal, ROI, NPV and IRR, break-even and zakat, with full repayment schedules."], "/financial-calculators/emi/": ["Loan EMI Calculator with Repayment Schedule", "Calculate monthly loan EMI, total interest and total payment, with a month-by-month and yearly repayment schedule. Free for any reducing-balance loan."], "/financial-calculators/flat/": ["Flat Rate Loan Calculator: Instalment and True APR", "Work out the monthly instalment on a flat rate loan and see the real reducing-balance APR behind the quote, with a full repayment schedule."], "/financial-calculators/mortgage/": ["Mortgage and Home Loan Calculator", "Estimate your monthly mortgage payment including property tax and insurance, total interest and a full repayment schedule. Free home loan calculator."], "/financial-calculators/auto/": ["Car Loan Calculator: Monthly Payment and Interest", "Calculate a car loan instalment after down payment, trade-in and taxes, and see total interest and a repayment schedule. Free auto loan calculator."], "/financial-calculators/apr/": ["APR Calculator: True Cost of a Loan with Fees", "Find the real annual percentage rate of a loan including upfront fees, plus total cost of borrowing and a repayment schedule. Free APR calculator."], "/financial-calculators/payoff/": ["Early Loan Payoff Calculator: Save Interest with Extra Payments", "See how much interest and time you save by paying extra every month on a loan. Free early payoff calculator with a repayment schedule."], "/financial-calculators/cc/": ["Credit Card Payoff Calculator", "Find how long it takes to clear a credit card balance and the interest you will pay at your monthly payment. Free payoff calculator with schedule."], "/financial-calculators/afford/": ["Loan Affordability Calculator: How Much Can You Borrow", "Work out the maximum loan you can afford from income, existing debt and a debt-to-income limit. Free loan affordability calculator."], "/financial-calculators/compound/": ["Compound Interest Calculator with Monthly Contributions", "See the future value of savings or investments with monthly contributions and different compounding. Free compound interest calculator with yearly growth."], "/financial-calculators/simple/": ["Simple Interest Calculator", "Calculate simple interest and the total amount on a principal over any number of years. Free and instant simple interest calculator."], "/financial-calculators/goal/": ["Savings Goal Calculator: How Much to Save Monthly", "Find the monthly saving needed to reach a target amount by a date, given your expected return. Free savings goal calculator."], "/financial-calculators/ret/": ["Retirement Planner Calculator", "Plan your retirement savings: estimate the nest egg you need, monthly contributions and expected growth. Free retirement planning calculator."], "/financial-calculators/roi/": ["ROI and CAGR Calculator", "Calculate return on investment and compound annual growth rate for any investment or business project. Free ROI and CAGR calculator."], "/financial-calculators/npv/": ["NPV and IRR Calculator for Investment Decisions", "Calculate net present value and internal rate of return for a series of cash flows to judge a project or investment. Free NPV and IRR calculator."], "/financial-calculators/infl/": ["Inflation Calculator: Future Cost and Purchasing Power", "See what things will cost in the future and how much your money will buy at a given inflation rate. Free inflation calculator."], "/financial-calculators/be/": ["Break-even Calculator: Units and Sales Needed", "Find your break-even point in units and sales from fixed costs, price and variable cost per unit. Free break-even analysis calculator."], "/financial-calculators/margin/": ["Margin and Markup Calculator", "Convert between gross margin and markup, and find selling price and profit per unit. Free margin and markup calculator for businesses."], "/financial-calculators/dep/": ["Depreciation Calculator: Straight-line and Declining Balance", "Calculate asset depreciation with straight-line or declining balance methods and see the yearly schedule. Free depreciation calculator."], "/financial-calculators/zakat/": ["Zakat Calculator: Cash, Gold, Silver and Business Assets", "Calculate zakat on cash, gold, silver, investments and business assets using the nisab. Free online zakat calculator."], "/cfo-desk/": ["CFO Desk: Free Financial Statement and Business Analysis Tool", "Upload a trial balance, sales, expense or budget file and get financial statements, ratios and findings instantly. Private, runs in your browser."], "/resources/": ["Business Resources: Document Checklists, Tax Deadlines, FAQs", "Company setup document checklists, country comparisons, tax filing deadlines, penalties and FAQs for Pakistan, UAE, Saudi Arabia, Bahrain, UK and USA."], "/resources/check/": ["Company Setup Document Checklist by Country", "Documents needed to set up a company in Pakistan, UAE, Saudi Arabia, Bahrain, UK and USA, in one checklist. Free from BIZEASE SOLUTIONS."], "/resources/cmp/": ["Compare Company Formation and Tax: UAE, Saudi, Bahrain, UK, USA", "Side-by-side comparison of corporate tax, VAT, ownership and set-up for the UAE, Saudi Arabia, Bahrain, the UK and the USA."], "/resources/pen/": ["Tax Filing Deadlines and Penalties by Country", "Key filing deadlines and late-filing penalties for Pakistan, UAE, Saudi Arabia, Bahrain, UK and USA in one place."], "/resources/faq/": ["Business Setup, Tax and Accounting FAQs", "Answers to common questions on company registration, NTN, FBR tax filing, VAT and corporate tax in Pakistan and overseas."], "/careers/": ["Careers: Accounting, Tax, Audit and IT Jobs in Islamabad", "Join BIZEASE SOLUTIONS in Islamabad. Openings for accountants, tax consultants, audit associates, ERP and web developers, and internships. Apply with your CV."], "/contact/": ["Contact Us: Free Tax, Accounting and Business Consultation", "Call +92 308 4535456, WhatsApp or visit our Islamabad office. Free first consultation on tax, accounting, registration and ERP."], "/applications/": ["Our Applications: BIZLOAN ERP, BIZBOOK and BIZKHATA", "Business applications by BIZEASE SOLUTIONS: BIZLOAN ERP for loan management, BIZBOOK for accounting and BIZKHATA for digital ledger and credit records."], "/blog/": ["Blog: Tax, Accounting, Company Formation and Business Guides", "Guides on Pakistan tax, NTN, sales tax, SECP registration, ERP and company formation in the UAE, Saudi Arabia, Bahrain, UK and USA."]};
var PT={home:null,applications:["Our Applications: BIZLOAN ERP, BIZBOOK and BIZKHATA","Business applications by BIZEASE SOLUTIONS: BIZLOAN ERP for loan management, BIZBOOK for accounting and BIZKHATA for digital ledger and credit records."],cfo:["CFO Desk: Free Financial Statements and Business Analysis","Upload a trial balance, sales, expense, budget or receivables file and get financial statements, ratios, trends and findings instantly. Private, runs in your browser."],finance:["Free Financial Calculators: Loan, EMI, Mortgage, ROI","Free loan EMI, flat rate loan, mortgage, car loan, APR, credit card payoff, compound interest, savings goal, NPV, IRR, break-even and zakat calculators."],about:["About Us: Accounting, Tax and Advisory Firm in Pakistan","BIZEASE SOLUTIONS is an Islamabad-based accounting, tax, audit and business advisory firm serving Pakistan, UAE, Saudi Arabia, Bahrain, UK and USA."],services:["Accounting, Tax, Audit and Company Formation Services","Bookkeeping, FBR tax filing, SECP company registration, audit, payroll, ERP and company formation in UAE, Saudi Arabia, Bahrain, UK and USA."],tax:["Free Tax Calculators: Pakistan Salary, Business, WHT, VAT","Free Pakistan salary tax calculator, withholding tax finder, sales tax and VAT calculators for UAE, Saudi Arabia, Bahrain, UK and US."],resources:["Tax and Compliance Resources: Checklists, Deadlines, FAQs","Company registration checklists, jurisdiction comparison, tax deadlines and FAQs for Pakistan, UAE, Saudi Arabia, UK and USA."],careers:["Careers: Accounting and Tax Jobs in Islamabad","Apply for accountant, tax consultant, audit and business development roles at BIZEASE SOLUTIONS, Islamabad."],contact:["Contact Us: Free Accounting and Tax Consultation","Call +92 308 4535456 or WhatsApp BIZEASE SOLUTIONS in Islamabad for a free consultation on tax, accounting and company formation."]};
if(pg==="cfo"&&window.CFO)CFO.mount();if(pg==="tax")tax(h[1]);if(pg==="finance")fin(h[1]);if(pg==="resources")res(h[1]);if(pg==="careers")careers();if(pg==="applications")apps();hydrate();
if(pg==="home")document.querySelectorAll("[data-n]").forEach(function(el){var t=+el.dataset.n,i=0,id=setInterval(function(){i+=Math.ceil(t/40);if(i>=t){i=t;clearInterval(id)}el.textContent=i+"+"},30)})}
function apps(){var L=window.BIZ_APPS||{};document.querySelectorAll("#applications [data-app]").forEach(function(a){var u=L[a.dataset.app]||"",ok=/^https?:\/\//.test(u);a.hidden=!ok;if(ok)a.setAttribute("href",u);var s=document.querySelector('#applications [data-soon="'+a.dataset.app+'"]');if(s)s.hidden=ok});
document.querySelectorAll("#applications [data-sc]").forEach(function(b){b.onclick=function(){var e=document.getElementById(b.dataset.sc);if(e){var y=e.getBoundingClientRect().top+window.pageYOffset-80;window.scrollTo({top:y,behavior:"smooth"})}}})}
function careers(){var J=(window.BIZ_JOBS&&window.BIZ_JOBS.length)?window.BIZ_JOBS.map(function(j){return j.title}).concat(["General application"]):["Accountant / Bookkeeper","Tax Consultant","Audit Associate","Business Development Executive (International)","Web Developer / ERP Support","Digital Marketing Specialist","Internship Programme","General application"];
var sel=$("jr");if(!sel.dataset.d){sel.dataset.d=1;
sel.innerHTML='<option value="">Select a position</option>'+J.map(function(j){return '<option>'+j+'</option>'}).join("");
var f=$("jc"),er=$("jerr");function bad(t){er.textContent=t;er.style.display=t?"block":"none"}
f.onchange=function(){var x=f.files[0];bad("");if(!x){$("jfn").textContent="Click to choose your CV";$("jfs").textContent="No file selected";return}
if(!/\.(pdf|docx?)$/i.test(x.name)){bad("Please attach a PDF, DOC or DOCX file.");f.value="";return}
if(x.size>5*1024*1024){bad("File is larger than 5 MB. Please attach a smaller CV.");f.value="";return}
$("jfn").textContent=x.name;$("jfs").textContent=(x.size/1048576).toFixed(2)+" MB attached"};
$("jf").onsubmit=function(e){e.preventDefault();if(!f.files[0]){bad("Please attach your CV.");return}
if(!/^https?:/.test(location.protocol)){bad("Applications can be sent only from the live website.");return}
bad("");var fm=$("jf"),btn=$("jsb"),nm=($("jn").value||"").trim().split(/\s+/)[0];btn.textContent="Sending…";btn.disabled=true;
var fd=new FormData(fm);fd.delete("_next");
((window.BIZ_CFG&&window.BIZ_CFG.formsApi)?fetch(window.BIZ_CFG.formsApi+"/v1/apply",{method:"POST",body:fd}).then(function(r){if(!r.ok)throw new Error("send")}):fetch(fm.action,{method:"POST",body:fd,mode:"no-cors"})).then(function(){fm.reset();$("jfn").textContent="Click to choose your CV";$("jfs").textContent="No file selected";btn.textContent="Submit application";btn.disabled=false;okPop(nm)}).catch(function(){btn.textContent="Submit application";btn.disabled=false;bad("We couldn't send your application. Please check your internet connection and try again.")})}}
if(/[?&]applied=1/.test(location.search)&&history.replaceState)history.replaceState(null,"",location.pathname+location.hash)}
function okPop(nm,kind){var o=document.getElementById("okp");if(!o){o=document.createElement("div");o.id="okp";o.className="okp";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-labelledby","okt");
o.innerHTML='<div class="okc"><div class="okr"><svg viewBox="0 0 52 52" width="54" height="54" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><circle cx="26" cy="26" r="22" opacity=".25"/><path d="M15 27l8 8 15-17"/></svg></div><h3 id="okt"></h3><p id="okd">Your application and CV have been received by BIZEASE SOLUTIONS. Our HR team will review it and contact you shortly on the phone or email you provided.</p><button type="button" class="btn" id="okb">Done</button></div>';
document.body.appendChild(o);function cl(){o.classList.remove("on");document.body.style.overflow=""}
$("okb").onclick=cl;o.onclick=function(e){if(e.target===o)cl()};document.addEventListener("keydown",function(e){if(e.key==="Escape")cl()})}
if(kind==="contact"){$("okt").textContent=nm?"Thank you, "+nm+"!":"Thank you!";$("okd").textContent="Your message has been sent to BIZEASE SOLUTIONS. Our team will contact you shortly on the email or phone you provided."}else{$("okt").textContent=nm?"Thank you, "+nm+"! You have applied successfully":"You have applied successfully";$("okd").textContent="Your application and CV have been received by BIZEASE SOLUTIONS. Our HR team will review it and contact you shortly on the phone or email you provided."}o.classList.add("on");document.body.style.overflow="hidden";setTimeout(function(){$("okb").focus()},50)}


function bindPage(){function msg(){return "Hello BizEase, I'm "+$("n").value+" ("+$("p").value+", "+$("e").value+"). Service: "+$("s").value+". "+$("m").value}
$("ml").onclick=function(){var b=$("ml"),m=$("cmsg"),t=b.dataset.t||(b.dataset.t=b.textContent);function say(x,ok){m.textContent=x;m.style.color=ok?"#1f7a46":"#b3261e"}
if($("hp").value)return;
if(!$("n").value.trim()||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($("e").value.trim())||!$("m").value.trim()){say("Please enter your name, a valid email and your message.",false);return}
if(!/^https?:/.test(location.protocol)){say("Messages can be sent only from the live website.",false);return}
var fd=new FormData();fd.append("name",$("n").value.trim());fd.append("email",$("e").value.trim());fd.append("phone",$("p").value.trim());fd.append("service",$("s").value);fd.append("message",$("m").value.trim());fd.append("_subject","New website enquiry – BIZEASE SOLUTIONS");fd.append("_captcha","false");fd.append("_template","table");
b.disabled=true;b.textContent="Sending…";say("",true);
fetch("https://formsubmit.co/info@bizeasesolutions.online",{method:"POST",body:fd,mode:"no-cors"}).then(function(){var fn=$("n").value.trim().split(/\s+/)[0];say("",true);okPop(fn,"contact");$("n").value=$("e").value=$("p").value=$("m").value=""}).catch(function(){say("We could not send your message. Please check your internet connection and try again.",false)}).then(function(){b.disabled=false;b.textContent=t})};
(function(){var els=document.querySelectorAll("#home .c,#home h2,#home .band,#home .portal");els.forEach(function(e,i){e.classList.add("rv");e.style.transitionDelay=(i%4)*70+"ms"});
if(!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")});return}
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.1});els.forEach(function(e){io.observe(e)})})();

(function(){if(!document.getElementById("cT"))return;var D=[["acc","Accounting & Bookkeeping Services in Pakistan","Clean books, monthly reports and clear cash-flow visibility."],["tax","FBR, PRA & SRB Tax Filing and Compliance","Income tax, sales tax and withholding returns filed accurately and on time."],["reg","SECP Company Registration in Pakistan","Private limited, SMC and partnership incorporation handled end to end."],["aud","Audit & Assurance Services","Internal and external audits you can rely on."],["uae","UAE, Saudi, Bahrain, UK & US Company Formation","Set up your international company with one accountable team."]],T=$("cT"),dt=$("cdt"),i=0,tm;
T.innerHTML=D.map(function(d,k){return '<div class="sl'+(k?'':' on')+'">'+img(d[0],d[1],1400)+'</div>'}).join("");
dt.innerHTML=D.map(function(d,k){return '<button aria-label="Slide '+(k+1)+'" class="'+(k?'':'on')+'"></button>'}).join("");
var S=T.children,B=dt.children;
function go(n){S[i].classList.remove("on");B[i].classList.remove("on");i=(n+D.length)%D.length;S[i].classList.add("on");B[i].classList.add("on")}
function st(){clearInterval(tm);tm=setInterval(function(){go(i+1)},4500)}
$("cpv").onclick=function(){go(i-1);st()};$("cnx").onclick=function(){go(i+1);st()};
Array.prototype.forEach.call(B,function(b,k){b.onclick=function(){go(k);st()}});st()})();

}

window.BZ={route:function(){fillStatic();route();bindPage()},go:null};

})();
