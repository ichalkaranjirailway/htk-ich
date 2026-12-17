/* site-en.js — additive English layer (11 Dec 2026). Marathi stays the default; the toggle
   swaps text in the browser only. Original Marathi is kept in memory, so nothing is lost. */
(function(){
  var C = {
    heroTitle:"Hatkanangale–Ichalkaranji Railway Line: Every Letter, Every Proof",
    heroLede:"The “Manchester of Maharashtra” — with 50,000+ powerlooms and cloth production worth about ₹136 crore a day — still has no direct rail connectivity. This site documents every follow-up citizens have made to get this 8 km proposed broad-gauge line sanctioned.",
    statusChip:"“The DPR was submitted in 2017; approval from the Railway Board is still pending.”",
    aboutP1:"The demand for the 8 km Hatkanangale–Ichalkaranji broad-gauge line dates back to the Ichalkaranji Municipal Council’s 1965 resolution. The Detailed Project Report (DPR) was first submitted on 30.11.2017 — estimated cost ₹191.59 crore, Rate of Return −10.11%, and it was not sanctioned. A revised DPR was submitted on 02.01.2020 at ₹180.73 crore (ROR −12.73%); the Railway Board has still not approved it.",
    aboutP2:"Ichalkaranji — the “Manchester of Maharashtra” — has over 50,000 powerlooms, produces about 8.575 crore metres of cloth daily (about ₹136 crore/day), and has an annual turnover above ₹11,773.13 crore.",
    aboutP3:"The Ichalkaranji Railway Kruti Samiti has followed up continuously through RTI applications, grievances on CPGRAMS / Aaple Sarkar / the President’s grievance portals, a Change.org petition, letters to the MP, MLAs, Home Minister, Prime Minister, Railway Minister, Textile Minister, Collector and Municipal Corporation, and a social-media campaign.",
    calloutTitle:"Why this site?",
    calloutText:"To show officials, the media and the public that this demand is not unanswered through neglect — it has been pursued consistently, through every official channel, with documentation.",
    fact1Title:"A textile heritage since 1904",
    fact1Text:"The first powerloom was installed in Ichalkaranji in 1904. For over a century the town has been a continuous textile centre — and it still has no direct rail connectivity.",
    fact2Title:"A Central Government–recognised Powerloom Mega Cluster",
    fact2Text:"The Union Ministry of Textiles officially recognised Ichalkaranji as a Powerloom Mega Cluster in the 2009-10 and 2012-13 budgets.",
    fact3Title:"Lakhs of livelihoods depend on this industry",
    fact3Text:"Directly and indirectly, lakhs of families depend on the town’s powerloom industry.",
    fact4Title:"The project is in the Government of India’s own records",
    fact4Text:"The Hatkanangale–Ichalkaranji line is officially listed on the Government of India’s ‘India Investment Grid’ portal as a centrally sponsored Railways-sector project.",
    fact5Title:"Even the nearest station is inadequate",
    fact5Text:"Ichalkaranji’s nearest railway station, Hatkanangale, is about 7 km away and has only 2 platforms, with basic amenities lacking."
  };
  var T = {
    "आढावा":"Overview","मागणी काय आहे":"The demand","तथ्ये":"Facts","गॅलरी":"Gallery","सदस्य":"Members",
    "कालपटल":"Timeline","इतिहास":"History","प्रकल्प स्थिती":"Project status","आमचं काम":"Our work",
    "इचलकरंजी का?":"Why Ichalkaranji?","अधिकाऱ्यांसाठी":"For officials","कागदपत्रे":"Documents","संपर्क":"Contact",
    "मतदान निकाल":"Poll result","याचिकेवर स्वाक्षरी करा":"Sign the petition",
    "आतापर्यंतची कारवाई — एका दृष्टिक्षेपात":"Action so far — at a glance",
    "प्रत्येक RTI, तक्रार, पत्र आणि पोस्ट खाली नोंदवलेली आहे, पुराव्यासह.":"Every RTI, grievance, letter and post is recorded below, with proof.",
    "मागणी काय आहे?":"What is the demand?",
    "इचलकरंजीला रेल्वे का हवी — पाच सिद्ध तथ्ये":"Why Ichalkaranji needs a railway — five documented facts",
    "ही केवळ भावनिक मागणी नाही — प्रत्येक मुद्दा अधिकृत नोंदींवर आधारित आहे.":"This is not merely an emotional demand — every point rests on official records."
  };
  var store = new WeakMap(), lang = 'mr';
  try { lang = localStorage.getItem('htk_lang') === 'en' ? 'en' : 'mr'; } catch(e){}
  function walk(root, fn){
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(fn);
  }
  function apply(){
    var skip = /^(SCRIPT|STYLE|NOSCRIPT)$/;
    walk(document.body, function(n){
      if (skip.test(n.parentNode.nodeName) || n.parentNode.closest('#opinionWidget,#owRoot,.ow-root')) return;
      if (!store.has(n)) { var k = n.nodeValue.trim(); if (!T[k]) return; store.set(n, n.nodeValue); }
      var orig = store.get(n), key = orig.trim();
      n.nodeValue = lang === 'en' && T[key] ? orig.replace(key, T[key]) : orig;
    });
    Object.keys(C).forEach(function(k){
      var el = document.getElementById('c-' + k); if (!el) return;
      if (!el.hasAttribute('data-mr')) el.setAttribute('data-mr', el.textContent);
      el.textContent = lang === 'en' ? C[k] : el.getAttribute('data-mr');
    });
    document.documentElement.lang = lang;
    var b = document.getElementById('siteLangBtn');
    if (b) b.textContent = lang === 'en' ? 'मराठी' : 'English';
  }
  function init(){
    var b = document.createElement('button');
    b.id = 'siteLangBtn'; b.type = 'button'; b.setAttribute('aria-label','Switch language');
    b.style.cssText = 'position:fixed;top:10px;right:10px;z-index:9999;padding:8px 14px;border-radius:999px;border:1px solid #D4AF37;background:#0B1F2E;color:#F3D27A;font:600 13px "IBM Plex Sans",sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3);';
    b.onclick = function(){ lang = lang === 'en' ? 'mr' : 'en'; try{localStorage.setItem('htk_lang',lang);}catch(e){} apply(); };
    document.body.appendChild(b);
    apply();
    setTimeout(apply, 800); /* content.js fills #c-* after load */
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
