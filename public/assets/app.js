/* =========================================================
   SAFA ARABIC COLLEGE — PUBLIC WEBSITE LOGIC
   - Bilingual English / Malayalam switcher
   - Career & Higher Studies Scope Explorer
   - Read-only Live Firebase sync (approved notices & house points)
   - Admission enquiry (Email composer + Copy)
   - Mobile navigation drawer, Lightbox & scroll polish
   ========================================================= */

(() => {
  "use strict";

  const FIREBASE_RTDB = "https://safa-arabic-edu-hub-default-rtdb.asia-southeast1.firebasedatabase.app";
  const COLLEGE_EMAIL = "safaarabiccollege@gmail.com";

  // Translation dictionary (Malayalam)
  const ML = {
    skip: "പ്രധാന ഉള്ളടക്കത്തിലേക്ക് പോകുക",
    top_uoc: "കാലിക്കറ്റ് യൂണിവേഴ്സിറ്റി അംഗീകൃതം",
    top_portal: "സ്റ്റുഡന്റ് പോർട്ടൽ ↗",
    brand_name: "സഫ അറബിക് കോളേജ്",
    brand_sub: "പൂക്കാട്ടിരി • വളാഞ്ചേരി",
    brand_est: "സ്ഥാപിതം 1998",
    nav_about: "പരിചയം",
    nav_programmes: "കോഴ്സുകൾ",
    nav_scopes: "സാധ്യതകൾ",
    nav_admissions: "അഡ്മിഷൻ",
    nav_notices: "നോട്ടീസുകൾ",
    nav_campus: "ക്യാമ്പസ്",
    nav_contact: "ബന്ധപ്പെടുക",
    nav_apply: "അപേക്ഷിക്കുക",

    hero_eyebrow: "കാലിക്കറ്റ് യൂണിവേഴ്സിറ്റി അഫിലിയേറ്റഡ് • സ്ഥാപിതം 1998",
    hero_title: "അറബിക് പൈതൃകവും ആധുനിക ഭാവിയും ഒരുമിക്കുന്ന ഉന്നത വിദ്യാഭ്യാസ കേന്ദ്രം",
    hero_subtitle: "ഓർഫൻസ് എഡ്യൂക്കേഷണൽ ചാരിറ്റബിൾ ട്രസ്റ്റിന് കീഴിൽ പൂക്കാട്ടിരിയിൽ പ്രവർത്തിക്കുന്ന സഫ അറബിക് കോളേജ് — അറബിക് ഭാഷാ പ്രാവീണ്യവും മൂല്യാധിഷ്ഠിത വിദ്യാഭ്യാസവും ആഗോള കരിയർ സാധ്യതകളും വാഗ്ദാനം ചെയ്യുന്നു.",
    hero_cta_primary: "കോഴ്സുകൾ കാണുക",
    hero_cta_portal: "സ്റ്റുഡന്റ് പോർട്ടൽ ↗",

    stat_est: "സ്ഥാപിതമായ വർഷം",
    stat_seats: "അംഗീകൃത UG സീറ്റുകൾ (40 സീറ്റ്)",
    stat_aishe: "ഔദ്യോഗിക AISHE കോഡ്",
    stat_uoc_val: "കാലിക്കറ്റ്",
    stat_uoc_lbl: "അഫിലിയേറ്റഡ് യൂണിവേഴ്സിറ്റി",

    ticker_badge: "അപ്ഡേറ്റുകൾ",
    ticker_default: "BA അഫ്സലുൽ ഉലമ ഇൻ അറബിക് (ഓണേഴ്സ്) FYUGP അഡ്മിഷൻ അറിയിപ്പുകളും കോളേജ് നോട്ടീസുകളും താഴെ കാണാം.",
    ticker_view: "എല്ലാം കാണുക →",

    about_kicker: "സ്ഥാപനത്തെക്കുറിച്ച്",
    about_title: "മലപ്പുറത്തെ ഉന്നത വിദ്യാഭ്യാസ രംഗത്തെ അഭിമാന പാരമ്പര്യം",
    about_lead: "1998-ൽ വളാഞ്ചേരിക്കടുത്ത പൂക്കാട്ടിരിയിൽ (എടയൂർ) സ്ഥാപിതമായ സഫ അറബിക് കോളേജ്, കാലിക്കറ്റ് യൂണിവേഴ്സിറ്റിയിൽ അഫിലിയേറ്റ് ചെയ്തതും ഓർഫൻസ് എഡ്യൂക്കേഷണൽ ചാരിറ്റബിൾ ട്രസ്റ്റിന്റെ കീഴിൽ പ്രവർത്തിക്കുന്നതുമായ കോളേജാണ്.",
    about_p1: "ദർശനശാലിയായ സ്ഥാപകൻ മർഹൂം വി.പി. കുഞ്ഞിമൊയ്തീൻ കുട്ടി (1948–2018) മുന്നോട്ടുവെച്ച സാമൂഹ്യ വിദ്യാഭ്യാസ സ്വപ്നമാണ് സഫ ഗ്രൂപ്പ് സ്ഥാപനങ്ങളുടെ വളർച്ചയ്ക്ക് അടിസ്ഥാനമായത്.",
    about_p2: "വളാഞ്ചേരിയിൽ നിന്ന് പെരിന്തൽമണ്ണ റൂട്ടിൽ 5 കിലോമീറ്റർ അകലെ ശാന്തസുന്ദരമായ കുന്നിൻമുകളിലാണ് ക്യാമ്പസ്. അധ്യാപനം, വിവർത്തനം, മാധ്യമരംഗം, ഗൾഫ്-അന്താരാഷ്ട്ര കരിയറുകൾ എന്നിവയിലേക്ക് വിദ്യാർത്ഥികളെ സജ്ജരാക്കുന്നു.",
    sister_title: "സഹോദര സ്ഥാപനങ്ങൾ — സഫ ഗ്രൂപ്പ്",

    prin_role: "പ്രിൻസിപ്പാളിന്റെ സന്ദേശം",
    prin_sub: "പ്രിൻസിപ്പാൾ, സഫ അറബിക് കോളേജ്",
    prin_quote: "“സഫ അറബിക് കോളേജിലേക്ക് ഹൃദ്യമായ സ്വാഗതം. അറബിക് ഭാഷയിലും സാഹിത്യത്തിലും ആഴത്തിലുള്ള അറിവോടൊപ്പം ധാർമ്മിക മൂല്യങ്ങളും ആധുനിക തൊഴിൽ മേഖലകളിൽ മുന്നേറാനുള്ള ആത്മവിശ്വാസവും വളർത്തിയെടുക്കുക എന്നതാണ് ഞങ്ങളുടെ ലക്ഷ്യം.”",
    prin_sign: "— ഹസീന ഒ., പ്രിൻസിപ്പാൾ • പൂക്കാട്ടിരി, എടയൂർ",

    vision_title: "ഞങ്ങളുടെ ദർശനം (Vision)",
    vision_text: "അറിവ്, സൽസ്വഭാവം, നിരന്തര പഠനം എന്നിവയിലൂടെ ഗ്രാമീണ സമൂഹത്തെ മുന്നോട്ട് നയിക്കുന്ന മികച്ച അറബിക് ഉന്നത വിദ്യാഭ്യാസ കേന്ദ്രമായി വളരുക.",
    mission_title: "ഞങ്ങളുടെ ദൗത്യം (Mission)",
    mission_text: "കാലിക്കറ്റ് യൂണിവേഴ്സിറ്റി പാഠ്യപദ്ധതിക്കനുസരിച്ച് മികച്ച അധ്യാപകരുടെ മേൽനോട്ടത്തിൽ ഭാഷാ വൈദഗ്ദ്ധ്യം, സാമൂഹിക സേവനം, കരിയർ മാർഗ്ഗനിർദ്ദേശം എന്നിവ നൽകുക.",

    prog_kicker: "അക്കാദമിക്സ്",
    prog_title: "കാലിക്കറ്റ് യൂണിവേഴ്സിറ്റി അംഗീകൃത ഡിഗ്രി കോഴ്സ്",
    prog_desc: "നിലവിൽ സഫ അറബിക് കോളേജിൽ BA അഫ്സലുൽ ഉലമ ഇൻ അറബിക് (ഓണേഴ്സ്) ഡിഗ്രി പ്രോഗ്രാം മാത്രമാണ് നടത്തുന്നത്.",

    p1_tag: "ബിരുദം • FYUGP",
    p1_intake: "അംഗീകൃത സീറ്റുകൾ: 40",
    p1_title: "BA അഫ്സലുൽ ഉലമ ഇൻ അറബിക് (ഓണേഴ്സ്)",
    p1_desc: "കാലിക്കറ്റ് യൂണിവേഴ്സിറ്റിയുടെ കീഴിൽ ക്ലാസിക്കൽ-ആധുനിക അറബിക് സാഹിത്യം, വ്യാകരണം, വിവർത്തനം, ഗവേഷണം എന്നിവ ഉൾപ്പെടുന്ന സമഗ്ര ബിരുദ പ്രോഗ്രാം.",
    spec_duration: "കാലാവധി",
    spec_type: "വിഭാഗം",
    spec_elig: "യോഗ്യത",
    spec_mode: "രീതി",
    spec_sf: "സെൽഫ് ഫിനാൻസിംഗ്",
    spec_ft: "ഫുൾടൈം, ക്യാമ്പസ്",
    p1_dur: "4 വർഷം ഓണേഴ്സ് / 3 വർഷം UG",
    p1_elig: "+2 / തത്തുല്യം (Pass - EHS)",
    p1_h1: "അറബിക് വ്യാകരണം, സാഹിത്യം, കവിത, ആലങ്കാരികത",
    p1_h2: "കൊമേഴ്സ്യൽ, മീഡിയ, സാഹിത്യ വിവർത്തന പരിശീലനം",
    p1_h3: "MA / Ph.D. / UGC-NET ഗവേഷണ മേഖലകളിലേക്കുള്ള നേരിട്ടുള്ള വഴി",

    p2_tag: "യോഗ്യതയും ഘടനയും",
    p2_title: "FYUGP ഡിഗ്രി പാത്ത്‌വേ & യോഗ്യത",
    p2_desc: "സീറ്റ് എണ്ണവും യോഗ്യതാ മാനദണ്ഡവും തമ്മിലുള്ള വ്യത്യാസം താഴെ വ്യക്തമാക്കിയിരിക്കുന്നു:",
    p2_s1_lbl: "അംഗീകൃത സീറ്റുകൾ (Intake)",
    p2_s1_val: "40 സീറ്റ് (ഒരു ബാച്ചിൽ)",
    p2_s2_lbl: "അഡ്മിഷൻ വിഭാഗങ്ങൾ",
    p2_s2_val: "CAP മെറിറ്റ് & മാനേജ്മെന്റ്",
    p2_h1: "BA ഡിഗ്രി യോഗ്യത: കേരള പ്ലസ് ടു (+2) അല്ലെങ്കിൽ തത്തുല്യ പരീക്ഷ വിജയിച്ചിരിക്കണം (Eligible for Higher Studies).",
    p2_h2: "ശ്രദ്ധയ്ക്ക്: 40 എന്നത് കോളേജിന്റെ സീറ്റ് എണ്ണമാണ് (മാർക്ക് % അല്ല). ഡിഗ്രി കഴിഞ്ഞുള്ള PG / B.Ed. കോഴ്സുകൾക്കാണ് 50% (OBC/OEC: 45%) മാനദണ്ഡം.",
    p2_h3: "3 വർഷത്തിൽ UG ബിരുദമോ 4 വർഷത്തിൽ Honours / Research ബിരുദമോ പൂർത്തിയാക്കാം.",
    btn_enquire_prog: "അന്വേഷിക്കുക",
    btn_view_scope: "സാധ്യതകൾ കാണുക",
    btn_call_helpline: "ഹെൽപ്‌ലൈനിൽ വിളിക്കുക",

    uoc_note_text: "കാലിക്കറ്റ് യൂണിവേഴ്സിറ്റി ഡയറക്ടറേറ്റ് ഓഫ് അഡ്മിഷൻ (AISHE: C-62231) പ്രസിദ്ധീകരിച്ച ഔദ്യോഗിക UG അഫിലിയേഷൻ വിവരങ്ങൾ.",
    uoc_verify_btn: "UOC സൈറ്റിൽ പരിശോധിക്കുക ↗",

    nav_faculty: "അധ്യാപകർ",
    fac_kicker: "അധ്യാപകരും ഓഫീസ് ടീമും",
    fac_title: "അധ്യാപകരും അഡ്മിനിസ്ട്രേഷനും",
    fac_desc: "വിദ്യാർത്ഥികളെ നയിക്കുന്ന അധ്യാപകരും അഡ്മിഷനും കോളേജ് പ്രവർത്തനങ്ങളും ഏകോപിപ്പിക്കുന്ന അഡ്മിനിസ്ട്രേഷൻ ടീമും.",
    fn_haseena: "ഹസീന ഒ.",
    fn_abubakar: "അബൂബക്കർ ഫൈസി",
    fn_zubair: "സുബൈർ സലഫി",
    fn_fayiz: "ഫായിസ്",
    fn_sumayya: "സുമയ്യ",
    fn_simi: "സിമി ബുസ്താനിയ",
    fn_salim: "സലിം",
    fr_principal: "പ്രിൻസിപ്പാൾ",
    fr_faculty: "അധ്യാപകർ",
    fd_college: "സഫ അറബിക് കോളേജ്",
    fd_arabic: "അറബിക് വിഭാഗം",
    adm_coord_tag: "അഡ്മിഷൻ & അഡ്മിനിസ്ട്രേഷൻ",
    adm_coord_desc: "അഡ്മിഷൻ & അഡ്മിനിസ്ട്രേഷൻ കോർഡിനേറ്റർ (Non-Teaching) — കോളേജ് അഡ്മിഷൻ, രജിസ്ട്രേഷൻ നടപടികൾ, യൂണിവേഴ്സിറ്റി ഏകോപനം, ദൈനംദിന ഓഫീസ് പ്രവർത്തനങ്ങൾ എന്നിവ കൈകാര്യം ചെയ്യുന്നു.",
    btn_adm_enquiry: "അഡ്മിഷൻ അന്വേഷണം",

    scope_kicker: "ഭാവി സാധ്യതകൾ",
    scope_title: "ഉന്നത പഠനവും തൊഴിൽ സാധ്യതകളും",
    scope_desc: "ഐക്യരാഷ്ട്രസഭയുടെ ഔദ്യോഗിക ഭാഷകളിൽ ഒന്നായ അറബിക് — അധ്യാപനം, വിവർത്തനം, മാധ്യമരംഗം, ഗൾഫ് വ്യവസായം എന്നിവയിലെ വഴികൾ തുറക്കുന്നു.",
    st_studies: "ഉന്നത പഠനം",
    st_india: "കേരളം / ഇന്ത്യൻ കരിയറുകൾ",
    st_gulf: "ഗൾഫ് / അന്താരാഷ്ട്രം",
    st_exams: "മത്സര പരീക്ഷകൾ",

    adm_kicker: "അഡ്മിഷൻ",
    adm_title: "നിങ്ങളുടെ അക്കാദമിക് യാത്ര ഇവിടെ തുടങ്ങാം",
    adm_desc: "BA അഫ്സലുൽ ഉലമ ഇൻ അറബിക് (ഓണേഴ്സ്) FYUGP പ്രവേശനത്തിനുള്ള ലളിതമായ ഘട്ടങ്ങൾ.",
    step1_t: "അപേക്ഷയും രജിസ്ട്രേഷനും",
    step1_d: "മെറിറ്റ് സീറ്റുകൾക്ക് കാലിക്കറ്റ് യൂണിവേഴ്സിറ്റി CAP പോർട്ടലിലൂടെയോ മാനേജ്മെന്റ് സീറ്റുകൾക്ക് കോളേജ് ഓഫീസിലൂടെയോ അപേക്ഷിക്കാം.",
    step2_t: "അലോട്ട്മെന്റും കൗൺസിലിംഗും",
    step2_d: "അലോട്ട്മെന്റ് വിവരം അല്ലെങ്കിൽ ഓഫീസ് അറിയിപ്പ് ലഭിച്ച ശേഷം ഇഷ്ടപ്പെട്ട കോഴ്സും ബാച്ചും ഉറപ്പാക്കുക.",
    step3_t: "രേഖാ പരിശോധന",
    step3_d: "ഒറിജിനൽ സർട്ടിഫിക്കറ്റുകൾ, TC, ഫോട്ടോകൾ എന്നിവയുമായി പൂക്കാട്ടിരി ക്യാമ്പസിൽ എത്തി വെരിഫിക്കേഷൻ പൂർത്തിയാക്കുക.",
    step4_t: "പ്രവേശനവും പോർട്ടൽ ആക്സസും",
    step4_d: "പ്രവേശന നടപടികൾ പൂർത്തിയാക്കി അഡ്മിഷൻ നമ്പർ നേടുക; ടൈംടേബിളിനും ഹാജരിനുമായി സ്റ്റുഡന്റ് പോർട്ടലിൽ ലോഗിൻ ചെയ്യാം.",

    docs_title: "ആവശ്യമായ രേഖകൾ",
    doc_1: "SSLC / +2 മാർക്ക് ലിസ്റ്റ്",
    doc_2: "ട്രാൻസ്ഫർ സർട്ടിഫിക്കറ്റ് (TC)",
    doc_3: "കോണ്ടക്ട് സർട്ടിഫിക്കറ്റ്",
    doc_4: "പാസ്പോർട്ട് സൈസ് ഫോട്ടോ",
    doc_5: "ആധാർ കാർഡ് കോപ്പി",
    doc_6: "തുല്യതാ സർട്ടിഫിക്കറ്റ്",
    adm_helpline: "അഡ്മിഷൻ ഹെൽപ്: <a href=\"tel:9746173129\" style=\"text-decoration:underline;\">9746173129</a> • <a href=\"tel:9645404097\" style=\"text-decoration:underline;\">9645404097</a>",
    btn_view_poster: "പോസ്റ്റർ കാണുക",

    enq_title: "അഡ്മിഷൻ അന്വേഷണം",
    enq_sub: "വിവരങ്ങൾ നൽകി ഞങ്ങളുടെ ഔദ്യോഗിക ഇമെയിലിലേക്ക് അയക്കുകയോ കോപ്പി ചെയ്ത് പങ്കുവെക്കുകയോ ചെയ്യാം.",
    lbl_name: "വിദ്യാർത്ഥിയുടെ പൂർണ്ണ പേര്",
    lbl_phone: "ഫോൺ നമ്പർ",
    lbl_qual: "യോഗ്യത",
    lbl_prog: "താൽപ്പര്യമുള്ള കോഴ്സ്",
    lbl_msg: "സന്ദേശം / ചോദ്യം (ഐച്ഛികം)",
    btn_send_email: "ഇമെയിൽ വഴി അയക്കുക",
    btn_copy_enq: "വിവരങ്ങൾ കോപ്പി ചെയ്യുക",

    not_kicker: "അറിയിപ്പുകൾ",
    not_title: "നോട്ടീസുകളും യൂണിവേഴ്സിറ്റി ലിങ്കുകളും",
    not_desc: "കോളേജ് പോർട്ടലിലെ ഏറ്റവും പുതിയ അംഗീകൃത നോട്ടീസുകളും കാലിക്കറ്റ് യൂണിവേഴ്സിറ്റി ഔദ്യോഗിക ലിങ്കുകളും.",
    live_loading: "പുതിയ നോട്ടീസുകൾ ലോഡ് ചെയ്യുന്നു…",
    ql_title: "പ്രധാന ലിങ്കുകൾ",
    ql_portal: "സഫ സ്റ്റുഡന്റ് പോർട്ടൽ",
    ql_doa: "കാലിക്കറ്റ് യൂണിവേഴ്സിറ്റി അഡ്മിഷൻ",
    ql_results: "പരീക്ഷാ ഭവൻ റിസൾട്ടുകൾ",
    ql_uoc: "യൂണിവേഴ്സിറ്റി ഔദ്യോഗിക സൈറ്റ്",
    ql_profile: "UOC കോളേജ് പ്രൊഫൈൽ (C-62231)",
    ql_ig: "ഇൻസ്റ്റാഗ്രാം (@safaarabiccollege)",

    camp_kicker: "ക്യാമ്പസ് ജീവിതം",
    camp_title: "പൂക്കാട്ടിരി ക്യാമ്പസിലെ ദിനങ്ങൾ",
    camp_desc: "അധ്യയനത്തിനപ്പുറം അറബിക് ഡേ കലാമേളകൾ, സാമൂഹിക സേവന യാത്രകൾ, സെമിനാറുകൾ, വിദ്യാർത്ഥി ക്ലബ്ബുകൾ എന്നിവ സജീവമാണ്.",
    gal1_t: "പ്രധാന അക്കാദമിക് കെട്ടിടം",
    gal1_s: "പൂക്കാട്ടിരി ഹിൽടോപ്പ് ക്യാമ്പസ്, എടയൂർ",
    gal2_t: "സാമൂഹിക സേവന സന്ദർശനം",
    gal2_s: "ആശ്രയ സ്പെഷ്യൽ സ്കൂൾ — വിദ്യാർത്ഥി കൂട്ടായ്മ",
    house_kicker: "ലൈവ് സ്കോർ",
    house_title: "അറബിക് ഡേ ടീമുകൾ",
    house_raad: "ടീം അർറാദ്",
    house_barq: "ടീം അൽ ബർഖ്",
    ig_title: "@safaarabiccollege ഫോളോ ചെയ്യുക ↗",
    ig_sub: "ഏറ്റവും പുതിയ ക്യാമ്പസ് വിശേഷങ്ങളും ഫോട്ടോകളും ഇൻസ്റ്റാഗ്രാമിൽ.",

    fac1_t: "അറബിക് ലൈബ്രറിയും റഫറൻസും",
    fac1_d: "ക്ലാസിക്കൽ സാഹിത്യ ഗ്രന്ഥങ്ങൾ, നിഘണ്ടുക്കൾ, ആനുകാലികങ്ങൾ, പരീക്ഷാ സഹായികൾ.",
    fac2_t: "സ്മാർട്ട് ക്ലാസ്റൂമുകളും സെമിനാർ ഹാളും",
    fac2_d: "സെമിനാറുകൾ, വർക്ക്ഷോപ്പുകൾ, അതിഥി പ്രഭാഷണങ്ങൾ എന്നിവയ്ക്കുള്ള സൗകര്യങ്ങൾ.",
    fac3_t: "വിദ്യാർത്ഥി പിന്തുണയും പ്രാർത്ഥനാ സൗകര്യവും",
    fac3_d: "മെന്ററിംഗ്, ആന്റി റാഗിംഗ് സെൽ, കൗൺസിലിംഗ്, പ്രാർത്ഥനാ ഹാൾ.",

    con_kicker: "ബന്ധപ്പെടുക",
    con_title: "വിലാസവും ലൊക്കേഷനും",
    con_desc: "വളാഞ്ചേരിയിൽ നിന്ന് പെരിന്തൽമണ്ണ റൂട്ടിൽ 5 കിലോമീറ്റർ അകലെ പൂക്കാട്ടിരിയിൽ സ്ഥിതി ചെയ്യുന്നു.",
    con_addr_lbl: "ക്യാമ്പസ് വിലാസം",
    con_addr_val: "സഫ അറബിക് കോളേജ്<br />പൂക്കാട്ടിരി, എടയൂർ പി.ഒ., വളാഞ്ചേരി<br />മലപ്പുറം – 676552, കേരളം",
    con_phone_lbl: "ഓഫീസ് ഫോൺ",
    con_email_lbl: "ഇമെയിൽ",
    con_hours_lbl: "ഓഫീസ് സമയം",
    con_hours_val: "തിങ്കൾ–ബുധൻ &amp; വെള്ളി: രാവിലെ 9:00 – 4:00<br />വ്യാഴം: രാവിലെ 9:00 – 4:30",
    btn_call_office: "ഓഫീസിലേക്ക് വിളിക്കുക",

    foot_sub: "പൂക്കാട്ടിരി • വളാഞ്ചേരി",
    foot_about: "ഓർഫൻസ് എഡ്യൂക്കേഷണൽ ചാരിറ്റബിൾ ട്രസ്റ്റിന് കീഴിൽ, കാലിക്കറ്റ് യൂണിവേഴ്സിറ്റി അഫിലിയേഷനോടെ 1998 മുതൽ പ്രവർത്തിക്കുന്നു.",
    foot_h_nav: "പേജ് ലിങ്കുകൾ",
    foot_h_uoc: "യൂണിവേഴ്സിറ്റി",
    foot_h_connect: "സ്റ്റുഡന്റ് ആക്സസ്",
    foot_trust: "ഓർഫൻസ് എഡ്യൂക്കേഷണൽ ചാരിറ്റബിൾ ട്രസ്റ്റ്, എടയൂർ (രജി.)",
    staff_login_link: "സ്റ്റാഫ് ലോഗിൻ",
    sm_kicker: "അംഗീകൃത സ്റ്റാഫ് മാത്രം",
    sm_title: "സ്റ്റാഫ് ലോഗിൻ",
    sm_lead: "അനുവദിച്ച പോർട്ടൽ തിരഞ്ഞെടുക്കുക. അധ്യാപകർക്കും അഡ്മിനിസ്ട്രേറ്റർമാർക്കും വെവ്വേറെ സുരക്ഷിത ലോഗിൻ സംവിധാനമാണ് ഉള്ളത്.",
    sm_teacher_title: "ടീച്ചർ ലോഗിൻ",
    sm_teacher_badge: "സ്റ്റാഫ്",
    sm_teacher_desc: "ഹാജർ, ടൈംടേബിൾ, നോട്ടീസുകൾ, സ്റ്റഡി മെറ്റീരിയലുകൾ, ഇന്റേണൽ മാർക്കുകൾ.",
    sm_admin_title: "അഡ്മിൻ ലോഗിൻ",
    sm_admin_badge: "Firebase Auth",
    sm_admin_desc: "അംഗീകൃത അഡ്മിനിസ്ട്രേറ്റർമാർ മാത്രം — വിദ്യാർത്ഥി-അധ്യാപക രേഖകൾ, ഫീസ്, റിസൾട്ടുകൾ, പോർട്ടൽ സെറ്റിംഗുകൾ.",
    sm_note: "ഓരോ ഓപ്ഷനും അതിന്റെ സ്വന്തം സുരക്ഷിത ലോഗിൻ പേജാണ് തുറക്കുന്നത്. നിലവിലുള്ള ഓതന്റിക്കേഷൻ സംവിധാനങ്ങൾ പൂർണ്ണമായി വേറിട്ട് തന്നെ തുടരും."
  };

  // Scope Explorer data (EN + ML)
  const SCOPE_DATA = {
    studies: [
      {
        num: "01",
        enT: "MA Arabic Language & Literature",
        mlT: "MA അറബിക് ഭാഷയും സാഹിത്യവും",
        enD: "Specialize in classical/modern literature, linguistics, and translation across Kerala, central, and international universities.",
        mlD: "ക്ലാസിക്കൽ-ആധുനിക സാഹിത്യം, ഭാഷാശാസ്ത്രം, വിവർത്തനം എന്നിവയിൽ ബിരുദാനന്തര ബിരുദം."
      },
      {
        num: "02",
        enT: "B.Ed. & M.Ed. in Arabic",
        mlT: "B.Ed. / M.Ed. അറബിക്",
        enD: "Essential professional teaching qualification for High School, Higher Secondary, and teacher education careers.",
        mlD: "ഹൈസ്കൂൾ, ഹയർ സെക്കൻഡറി അധ്യാപക ജോലികൾക്കുള്ള പ്രൊഫഷണൽ യോഗ്യത."
      },
      {
        num: "03",
        enT: "M.Phil / Ph.D. & Research",
        mlT: "ഗവേഷണം (Ph.D. / PDF)",
        enD: "With 4-Year FYUGP Honours, progress toward doctoral research, university lectureships, and JRF fellowships.",
        mlD: "4 വർഷ ഓണേഴ്സ് ബിരുദത്തിലൂടെ നേരിട്ട് ഗവേഷണ രംഗത്തേക്കും UGC-NET/JRF-ലേക്കും."
      },
      {
        num: "04",
        enT: "PG Diploma in Translation",
        mlT: "വിവർത്തന ഡിപ്ലോമ",
        enD: "Build mastery in legal, medical, literary, and commercial Arabic–English–Malayalam translation.",
        mlD: "ലീഗൽ, മെഡിക്കൽ, കൊമേഴ്സ്യൽ, മീഡിയ വിവർത്തനത്തിൽ പ്രത്യേക പ്രാവീണ്യം."
      },
      {
        num: "05",
        enT: "Journalism & Mass Communication",
        mlT: "ജേർണലിസം & മാസ് കമ്മ്യൂണിക്കേഷൻ",
        enD: "Step into bilingual digital media, broadcasting, Gulf news desks, and editorial publishing.",
        mlD: "ദ്വിഭാഷാ മാധ്യമപ്രവർത്തനം, ഓൺലൈൻ ന്യൂസ്, ഗൾഫ് മീഡിയ ഡെസ്കുകൾ."
      },
      {
        num: "06",
        enT: "MBA / MSW / LL.B.",
        mlT: "MBA / MSW / LL.B.",
        enD: "Combine Arabic proficiency with management, social work, or law for distinctive global careers.",
        mlD: "മാനേജ്മെന്റ്, സോഷ്യൽ വർക്ക്, നിയമ പഠനം എന്നിവ അറബിക് ഭാഷയോടൊപ്പം ചേർത്തുള്ള മികച്ച കരിയർ."
      }
    ],
    india: [
      {
        num: "01",
        enT: "School & College Teaching",
        mlT: "സ്കൂൾ / കോളേജ് അധ്യാപനം",
        enD: "Opportunities across LP/UP, High School, Higher Secondary, CBSE schools, and university colleges.",
        mlD: "ഗവ., എയ്ഡഡ്, CBSE സ്കൂളുകളിലും കോളേജുകളിലും അധ്യാപക അവസരങ്ങൾ."
      },
      {
        num: "02",
        enT: "Translator & Interpreter",
        mlT: "വിവർത്തകൻ / ഇന്റർപ്രെട്ടർ",
        enD: "Work with publishing houses, IT localization firms, hospitals, and international trade offices.",
        mlD: "പ്രസാധക സ്ഥാപനങ്ങൾ, മെഡിക്കൽ ടൂറിസം, ഐടി കമ്പനികൾ, വ്യാപാര ഓഫീസുകൾ."
      },
      {
        num: "03",
        enT: "Media & Content Specialist",
        mlT: "മീഡിയ & കണ്ടന്റ് റൈറ്റർ",
        enD: "Serve bilingual news portals, documentary teams, educational apps, and Middle East desks.",
        mlD: "ന്യൂസ് പോർട്ടലുകൾ, എഡ്യൂടെക് ആപ്പുകൾ, ഡോക്യുമെന്ററി-പബ്ലിഷിംഗ് മേഖലകൾ."
      },
      {
        num: "04",
        enT: "Healthcare & Medical Tourism",
        mlT: "മെഡിക്കൽ ടൂറിസം കോഓർഡിനേറ്റർ",
        enD: "Fast-growing demand in Kerala's top hospitals assisting Arabic-speaking international patients.",
        mlD: "കേരളത്തിലെ പ്രമുഖ ആശുപത്രികളിൽ വിദേശ രോഗികളുടെ സഹായികളായുള്ള ഉയർന്ന ഡിമാൻഡ്."
      },
      {
        num: "05",
        enT: "Aviation & Hospitality",
        mlT: "ഏവിയേഷൻ & ഹോസ്പിറ്റാലിറ്റി",
        enD: "Customer relations, ground handling, and luxury hospitality roles serving Gulf travelers.",
        mlD: "വിമാനത്താവളങ്ങൾ, ടൂറിസം, ഹോസ്പിറ്റാലിറ്റി മേഖലകളിലെ കസ്റ്റമർ റിലേഷൻസ്."
      },
      {
        num: "06",
        enT: "Academic Author & Trainer",
        mlT: "അധ്യാപന പരിശീലകൻ / ഓൺലൈൻ ട്യൂട്ടർ",
        enD: "Independent online Arabic coaching for international learners and corporate teams.",
        mlD: "വിദേശ വിദ്യാർത്ഥികൾക്കായി ഓൺലൈൻ അറബിക് കോച്ചിംഗും ഭാഷാ പരിശീലനവും."
      }
    ],
    gulf: [
      {
        num: "01",
        enT: "PRO & Corporate Relations",
        mlT: "PRO & കോർപ്പറേറ്റ് റിലേഷൻസ്",
        enD: "High-trust government liaison and administration roles across UAE, Saudi Arabia, Qatar, Oman, Kuwait & Bahrain.",
        mlD: "യു.എ.ഇ, സൗദി, ഖത്തർ, ഒമാൻ, കുവൈറ്റ്, ബഹ്റൈൻ എന്നിവിടങ്ങളിൽ PRO, അഡ്മിൻ ജോലികൾ."
      },
      {
        num: "02",
        enT: "Legal & Commercial Translation",
        mlT: "ലീഗൽ & കൊമേഴ്സ്യൽ വിവർത്തനം",
        enD: "Certified document translation, contracts, and corporate correspondence in GCC hubs.",
        mlD: "കോൺട്രാക്റ്റുകൾ, ഔദ്യോഗിക രേഖകൾ എന്നിവയുടെ കൃത്യമായ വിവർത്തന മേഖല."
      },
      {
        num: "03",
        enT: "HR, Admin & Banking Support",
        mlT: "HR, അഡ്മിൻ & ബാങ്കിംഗ്",
        enD: "Bilingual executives connecting global teams with local Arabic-speaking clients and authorities.",
        mlD: "ബഹുരാഷ്ട്ര കമ്പനികളിലും ബാങ്കുകളിലും ദ്വിഭാഷാ എക്സിക്യൂട്ടീവ് അവസരങ്ങൾ."
      },
      {
        num: "04",
        enT: "Logistics & Supply Chain",
        mlT: "ലോജിസ്റ്റിക്സ് & എക്സ്പോർട്ട്-ഇംപോർട്ട്",
        enD: "Documentation and client coordination for booming Middle East maritime and cargo corridors.",
        mlD: "ഷിപ്പിംഗ്, കാർഗോ, എക്സ്പോർട്ട്-ഇംപോർട്ട് സ്ഥാപനങ്ങളിലെ ഏകോപന ജോലികൾ."
      },
      {
        num: "05",
        enT: "Embassy & Diplomatic Support",
        mlT: "എംബസി & നയതന്ത്ര ഓഫീസുകൾ",
        enD: "Consular documentation, protocol assistance, and cultural exchange desks.",
        mlD: "എംബസികളിലെയും കോൺസുലേറ്റുകളിലെയും വിവർത്തനവും ഡോക്യുമെന്റേഷൻ ജോലികളും."
      },
      {
        num: "06",
        enT: "International Education",
        mlT: "അന്താരാഷ്ട്ര സ്കൂൾ അധ്യാപനം",
        enD: "Arabic faculty roles in reputed Indian, British, and international schools across the Gulf.",
        mlD: "ഗൾഫിലെ ഇന്ത്യൻ-ഇന്റർനാഷണൽ സ്കൂളുകളിൽ അറബിക് അധ്യാപക അവസരങ്ങൾ."
      }
    ],
    exams: [
      {
        num: "01",
        enT: "Kerala PSC (Arabic)",
        mlT: "കേരള PSC (അറബിക്)",
        enD: "State government appointments for LP/UP, HST, HSST Arabic teachers and translators.",
        mlD: "സർക്കാർ സ്കൂളുകളിലും വകുപ്പുകളിലും സ്ഥിര നിയമന അവസരങ്ങൾ."
      },
      {
        num: "02",
        enT: "KTET & SET Qualifications",
        mlT: "KTET & SET യോഗ്യതകൾ",
        enD: "Eligibility tests opening permanent school and Higher Secondary teaching posts across Kerala.",
        mlD: "കേരളത്തിലെ അധ്യാപക നിയമനത്തിന് അനിവാര്യമായ യോഗ്യതാ പരീക്ഷകൾ."
      },
      {
        num: "03",
        enT: "UGC-NET & JRF",
        mlT: "UGC-NET & JRF",
        enD: "Qualify for Assistant Professor posts nationwide and funded doctoral research fellowships.",
        mlD: "കോളേജ് അസിസ്റ്റന്റ് പ്രൊഫസർ പദവിയും ഗവേഷണ സ്കോളർഷിപ്പുകളും."
      },
      {
        num: "04",
        enT: "UPSC Civil Services",
        mlT: "UPSC സിവിൽ സർവീസസ്",
        enD: "Arabic Literature is an approved high-scoring optional subject in the Civil Services Main Exam.",
        mlD: "IAS/IPS പരീക്ഷയിൽ അറബിക് സാഹിത്യം ഓപ്ഷണൽ വിഷയമായി തിരഞ്ഞെടുക്കാം."
      },
      {
        num: "05",
        enT: "Defence & Central Agencies",
        mlT: "കേന്ദ്ര സർക്കാർ / വിവർത്തന ബ്യൂറോ",
        enD: "Language specialist and translator roles in central ministries, tourism boards, and external affairs.",
        mlD: "കേന്ദ്ര മന്ത്രാലയങ്ങളിലും വിദേശകാര്യ-ടൂറിസം വകുപ്പുകളിലും ഭാഷാ വിദഗ്ദ്ധ തസ്തികകൾ."
      },
      {
        num: "06",
        enT: "University Research Fellowships",
        mlT: "യൂണിവേഴ്സിറ്റി ഫെല്ലോഷിപ്പുകൾ",
        enD: "Merit scholarships including state minority and national fellowships for postgraduate scholars.",
        mlD: "ഉന്നത പഠനത്തിനുള്ള സംസ്ഥാന-ദേശീയ ന്യൂനപക്ഷ സ്കോളർഷിപ്പുകൾ."
      }
    ]
  };

  let currentLang = "en";
  let currentScope = "studies";
  const enCache = {};

  // Cache original English strings before first switch
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!(key in enCache)) {
      enCache[key] = el.innerHTML;
    }
  });

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function applyLanguage(lang) {
    currentLang = lang === "ml" ? "ml" : "en";
    document.documentElement.lang = currentLang;
    document.body.classList.toggle("lang-ml", currentLang === "ml");

    document.getElementById("langEnBtn")?.classList.toggle("active", currentLang === "en");
    document.getElementById("langMlBtn")?.classList.toggle("active", currentLang === "ml");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = currentLang === "ml" ? ML[key] : enCache[key];
      if (typeof val === "string") el.innerHTML = val;
    });

    try {
      localStorage.setItem("safa_site_lang", currentLang);
    } catch (_) {}

    renderScope(currentScope);
  }

  function renderScope(key) {
    currentScope = SCOPE_DATA[key] ? key : "studies";
    document.querySelectorAll(".scope-tab").forEach((btn) => {
      const active = btn.dataset.scope === currentScope;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const grid = document.getElementById("scopeGrid");
    if (!grid) return;

    const items = SCOPE_DATA[currentScope];
    grid.innerHTML = items.map((item) => {
      const title = currentLang === "ml" ? item.mlT : item.enT;
      const desc = currentLang === "ml" ? item.mlD : item.enD;
      return `
        <article class="scope-item">
          <div class="scope-num">${escapeHtml(item.num)}</div>
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(desc)}</p>
        </article>
      `;
    }).join("");
  }

  // Fallback notices when Firebase is unreachable or has no public approved items
  const FALLBACK_NOTICES = [
    {
      title: "Welcome to Safa Arabic College Official Website",
      body: "Explore BA Afsal-ul-Ulama in Arabic (Honours) — FYUGP. Existing students can access attendance, timetables, and results via the Student Portal.",
      batch: "General",
      createdAt: "Academic Year 2026–27"
    },
    {
      title: "University of Calicut Affiliation & Approved Seats",
      body: "BA Afsal-ul-Ulama in Arabic (Honours): 40 Approved Seats • AISHE Code: C-62231.",
      batch: "Admissions",
      createdAt: "Official Record"
    }
  ];

  function renderNotices(list, isLive) {
    const container = document.getElementById("noticesList");
    const statusText = document.getElementById("noticesStatusText");
    const tickerText = document.getElementById("tickerText");
    if (!container) return;

    if (statusText) {
      if (isLive) {
        statusText.textContent = currentLang === "ml"
          ? "കോളേജ് പോർട്ടലുമായി ലൈവായി ബന്ധിപ്പിച്ചു"
          : "Live synced with Safa College Portal";
      } else {
        statusText.textContent = currentLang === "ml"
          ? "ഔദ്യോഗിക കോളേജ് അറിയിപ്പുകൾ"
          : "Official college announcements";
      }
    }

    const items = list.length ? list.slice(0, 6) : FALLBACK_NOTICES;
    if (tickerText && items[0]) {
      tickerText.textContent = `${items[0].title}${items[0].createdAt ? " — " + items[0].createdAt : ""}`;
    }

    container.innerHTML = items.map((n) => `
      <article class="notice-card">
        <div class="notice-meta">
          <span class="notice-pill">${escapeHtml(n.batch || "Notice")}</span>
          <span>${escapeHtml(n.createdAt || "")}</span>
        </div>
        <h3>${escapeHtml(n.title)}</h3>
        <p>${escapeHtml(n.body)}</p>
      </article>
    `).join("");
  }

  async function loadPublicPortalData() {
    // 1. Live approved notices (read-only REST)
    try {
      const res = await fetch(`${FIREBASE_RTDB}/notices.json`, { cache: "no-store" });
      if (res.ok) {
        const raw = await res.json();
        const rows = raw && typeof raw === "object"
          ? Object.values(raw)
              .filter((n) => n && n.status === "approved" && (n.batch === "ALL" || !n.batch || n.batch === "General" || n.title))
              .sort((a, b) => (Number(b.ts || 0) - Number(a.ts || 0)))
          : [];
        if (rows.length) {
          renderNotices(rows.map((n) => ({
            title: n.title || "Notice",
            body: n.body || "",
            batch: n.batch && n.batch !== "ALL" ? n.batch : "College Notice",
            createdAt: n.createdAt || n.approvedAt || ""
          })), true);
        } else {
          renderNotices([], false);
        }
      } else {
        renderNotices([], false);
      }
    } catch (_) {
      renderNotices([], false);
    }

    // 2. Live Arabic Day team standings (read-only REST)
    try {
      const res = await fetch(`${FIREBASE_RTDB}/teamPoints.json`, { cache: "no-store" });
      if (res.ok) {
        const pts = await res.json();
        const raad = pts && typeof pts.ar_raad !== "undefined" ? Number(pts.ar_raad) : null;
        const barq = pts && typeof pts.al_barq !== "undefined" ? Number(pts.al_barq) : null;
        const raadEl = document.getElementById("ptsRaad");
        const barqEl = document.getElementById("ptsBarq");
        if (raadEl) raadEl.textContent = Number.isFinite(raad) ? `${raad} pts` : "—";
        if (barqEl) barqEl.textContent = Number.isFinite(barq) ? `${barq} pts` : "—";
      }
    } catch (_) {
      // Leave graceful dash if offline
    }
  }

  // Mobile Drawer
  const menuToggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerClose = document.getElementById("drawerClose");

  function setDrawer(open) {
    if (!drawer || !menuToggle) return;
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  }

  menuToggle?.addEventListener("click", () => setDrawer(!drawer.classList.contains("open")));
  drawerBackdrop?.addEventListener("click", () => setDrawer(false));
  drawerClose?.addEventListener("click", () => setDrawer(false));
  drawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));

  // Sticky Header + Back to Top
  const header = document.getElementById("siteHeader");
  const toTopBtn = document.getElementById("toTopBtn");
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y > 16);
    toTopBtn?.classList.toggle("show", y > 480);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTopBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = btn.getAttribute("data-lightbox") || "";
      lightboxImg.alt = btn.getAttribute("data-caption") || "";
      lightboxCaption.textContent = btn.getAttribute("data-caption") || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    });
  });

  // Staff Login Modal
  const staffModal = document.getElementById("staffLoginModal");
  const staffModalBackdrop = document.getElementById("staffModalBackdrop");
  const staffModalClose = document.getElementById("staffModalClose");
  let lastStaffTrigger = null;

  function openStaffModal(trigger) {
    if (!staffModal) return;
    lastStaffTrigger = trigger || null;
    setDrawer(false);
    staffModal.classList.add("open");
    staffModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    setTimeout(() => staffModalClose?.focus(), 40);
  }

  function closeStaffModal() {
    if (!staffModal || !staffModal.classList.contains("open")) return;
    staffModal.classList.remove("open");
    staffModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastStaffTrigger && typeof lastStaffTrigger.focus === "function") {
      lastStaffTrigger.focus();
    }
    lastStaffTrigger = null;
  }

  document.querySelectorAll("[data-open-staff-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openStaffModal(btn));
  });
  staffModalClose?.addEventListener("click", closeStaffModal);
  staffModalBackdrop?.addEventListener("click", closeStaffModal);
  staffModal?.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeStaffModal));

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeStaffModal();
      setDrawer(false);
    }
  });

  // Pre-select programme when clicking "Enquire Now" on a programme card
  document.querySelectorAll("[data-program-select]").forEach((link) => {
    link.addEventListener("click", () => {
      const sel = document.getElementById("enqProgramme");
      if (sel) sel.value = link.getAttribute("data-program-select") || "";
    });
  });

  // Admission Enquiry Form
  const enqForm = document.getElementById("enquiryForm");
  const enqStatus = document.getElementById("enquiryStatus");
  const copyBtn = document.getElementById("copyEnquiryBtn");

  function buildEnquiryText() {
    const name = (document.getElementById("enqName")?.value || "").trim();
    const phone = (document.getElementById("enqPhone")?.value || "").trim();
    const qual = (document.getElementById("enqQual")?.value || "").trim();
    const prog = (document.getElementById("enqProgramme")?.value || "").trim();
    const msg = (document.getElementById("enqMsg")?.value || "").trim();
    return {
      name,
      phone,
      prog,
      body:
        `Admission Enquiry — Safa Arabic College, Pookkattiri\n\n` +
        `Student Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Qualification: ${qual || "Not specified"}\n` +
        `Interested Programme: ${prog}\n` +
        (msg ? `Message: ${msg}\n` : "") +
        `\nSent via official website.`
    };
  }

  function showEnqStatus(text) {
    if (!enqStatus) return;
    enqStatus.textContent = text;
    enqStatus.classList.add("show");
  }

  enqForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = buildEnquiryText();
    if (!data.name || !data.phone) {
      showEnqStatus(
        currentLang === "ml"
          ? "ദയവായി വിദ്യാർത്ഥിയുടെ പേരും ഫോൺ നമ്പറും നൽകുക."
          : "Please enter both student name and phone number."
      );
      return;
    }
    const subject = encodeURIComponent(`Admission Enquiry: ${data.prog} — ${data.name}`);
    const body = encodeURIComponent(data.body);
    window.location.href = `mailto:${COLLEGE_EMAIL}?subject=${subject}&body=${body}`;
    showEnqStatus(
      currentLang === "ml"
        ? "ഇമെയിൽ ആപ്പ് തുറക്കുന്നു… അല്ലെങ്കിൽ 0494 2988808 നമ്പറിൽ നേരിട്ട് വിളിക്കാം."
        : `Opening your email app addressed to ${COLLEGE_EMAIL}. You can also call 0494 2988808 directly.`
    );
  });

  copyBtn?.addEventListener("click", async () => {
    const data = buildEnquiryText();
    if (!data.name || !data.phone) {
      showEnqStatus(
        currentLang === "ml"
          ? "കോപ്പി ചെയ്യുന്നതിന് മുൻപ് പേരും ഫോൺ നമ്പറും നൽകുക."
          : "Enter student name and phone number before copying."
      );
      return;
    }
    try {
      await navigator.clipboard.writeText(data.body);
      showEnqStatus(
        currentLang === "ml"
          ? "അന്വേഷണ വിവരങ്ങൾ കോപ്പി ചെയ്തു! WhatsApp അല്ലെങ്കിൽ ഇമെയിലിൽ പേസ്റ്റ് ചെയ്യാം."
          : "Enquiry details copied! You can paste and send them via WhatsApp or email."
      );
    } catch (_) {
      showEnqStatus(
        currentLang === "ml"
          ? "കോപ്പി ചെയ്യാൻ കഴിഞ്ഞില്ല. ദയവായി 0494 2988808 വിളിക്കുക."
          : "Unable to copy automatically. Please call 0494 2988808 directly."
      );
    }
  });

  // Language buttons
  document.getElementById("langEnBtn")?.addEventListener("click", () => applyLanguage("en"));
  document.getElementById("langMlBtn")?.addEventListener("click", () => applyLanguage("ml"));

  // Scope tabs
  document.querySelectorAll(".scope-tab").forEach((btn) => {
    btn.addEventListener("click", () => renderScope(btn.dataset.scope || "studies"));
  });

  // Scroll Reveal observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Footer year
  const yr = document.getElementById("copyYear");
  if (yr) yr.textContent = String(new Date().getFullYear());

  // ---------- Auto-Sliding Hero Background & Gallery Carousels ----------
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Hero background crossfade (campus.jpg <-> campus-2.jpg)
  const heroSlides = document.querySelectorAll("#heroSlider .hero-slide");
  if (heroSlides.length > 1 && !prefersReducedMotion) {
    let heroIdx = 0;
    setInterval(() => {
      heroSlides[heroIdx].classList.remove("active");
      heroIdx = (heroIdx + 1) % heroSlides.length;
      heroSlides[heroIdx].classList.add("active");
    }, 6000);
  }

  // 2. Gallery Card Carousels (Campus Photos & Outreach/NSS Camp Photos)
  const galleryControllers = [];
  document.querySelectorAll("[data-gallery-carousel]").forEach((card, cardOrder) => {
    const slides = Array.from(card.querySelectorAll(".gallery-slide"));
    const dots = Array.from(card.querySelectorAll(".slider-dot"));
    const titleEl = card.querySelector(".gallery-caption strong");
    const subEl = card.querySelector(".gallery-caption span");
    if (!slides.length) return;

    let idx = 0;
    let timer = null;
    const intervalMs = Number(card.getAttribute("data-interval")) || 4500;
    const startDelayMs = cardOrder * 2100; // Stagger transitions across cards

    function renderSlide(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach((s, n) => s.classList.toggle("active", n === idx));
      dots.forEach((d, n) => {
        const active = n === idx;
        d.classList.toggle("active", active);
        d.setAttribute("aria-pressed", String(active));
      });
      const activeSlide = slides[idx];
      const t = currentLang === "ml"
        ? (activeSlide.dataset.titleMl || activeSlide.dataset.titleEn || "")
        : (activeSlide.dataset.titleEn || "");
      const s = currentLang === "ml"
        ? (activeSlide.dataset.subMl || activeSlide.dataset.subEn || "")
        : (activeSlide.dataset.subEn || "");
      if (titleEl && t) titleEl.textContent = t;
      if (subEl && s) subEl.textContent = s;

      // Keep Lightbox button synced with the currently displayed photo
      card.dataset.currentSrc = activeSlide.getAttribute("src") || "";
      card.dataset.currentCaption = t && s ? `${t} — ${s}` : (t || s || "");
    }

    function startTimer() {
      if (prefersReducedMotion || slides.length < 2) return;
      stopTimer();
      timer = setInterval(() => renderSlide(idx + 1), intervalMs);
    }

    function stopTimer() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    // Manual dot navigation (stop bubbling so clicking a dot does NOT open Lightbox)
    dots.forEach((dot, n) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        renderSlide(n);
        startTimer();
      });
    });

    // Clicking the card image opens the CURRENTLY visible slide in the Lightbox
    function openActiveInLightbox() {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = card.dataset.currentSrc || slides[idx].getAttribute("src") || "";
      lightboxImg.alt = card.dataset.currentCaption || "";
      lightboxCaption.textContent = card.dataset.currentCaption || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    }

    card.addEventListener("click", (e) => {
      if (e.target.closest(".slider-dot")) return;
      openActiveInLightbox();
    });
    card.addEventListener("keydown", (e) => {
      if (e.target.closest(".slider-dot")) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openActiveInLightbox();
      }
    });

    // Pause auto-slide on hover / focus for comfortable viewing
    card.addEventListener("mouseenter", stopTimer);
    card.addEventListener("mouseleave", startTimer);
    card.addEventListener("focusin", stopTimer);
    card.addEventListener("focusout", startTimer);

    renderSlide(0);
    if (!prefersReducedMotion && slides.length > 1) {
      setTimeout(startTimer, startDelayMs);
    }

    galleryControllers.push(() => renderSlide(idx));
  });

  // Update gallery slide captions cleanly whenever language switches
  const origApplyLanguage = applyLanguage;
  function applyLanguageWithSliders(lang) {
    origApplyLanguage(lang);
    galleryControllers.forEach((fn) => fn());
  }

  document.getElementById("langEnBtn")?.addEventListener("click", () => {
    galleryControllers.forEach((fn) => fn());
  });
  document.getElementById("langMlBtn")?.addEventListener("click", () => {
    galleryControllers.forEach((fn) => fn());
  });

  // Initialize
  let savedLang = "en";
  try {
    if (localStorage.getItem("safa_site_lang") === "ml") savedLang = "ml";
  } catch (_) {}

  applyLanguageWithSliders(savedLang);
  renderNotices([], false);
  loadPublicPortalData();
})();
