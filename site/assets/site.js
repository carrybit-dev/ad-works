
(function(){
"use strict";

/* ==================== DATA ==================== */
var CASES = [
  {id:1, title:"Nancy Drew: The Final Scene", cat:"gaming", catLabel:"Gaming", days:"7 days", views:"2K to 5.1K", likes:"650 to 716", growth:"+153.2%", eng:"32.5% to 14.1%"},
  {id:2, title:"Nancy Drew: Stay Tuned for Danger", cat:"gaming", catLabel:"Gaming", days:"7 days", views:"2K to 4.9K", likes:"630 to 730", growth:"+146.2%", eng:"31.5% to 14.8%"},
  {id:3, title:"Nancy Drew: Secrets Can Kill Remastered", cat:"gaming", catLabel:"Gaming", days:"7 days", views:"2.1K to 4.5K", likes:"373 to 416", growth:"+114.4%", eng:"17.8% to 9.2%"},
  {id:4, title:"Nancy Drew: Secrets Can Kill", cat:"gaming", catLabel:"Gaming", days:"7 days", views:"2.1K to 5.1K", likes:"613 to 726", growth:"+142.9%", eng:"29.2% to 14.2%"},
  {id:5, title:"Are Hugh Jackman and Sutton Foster Dating?", cat:"entertainment", catLabel:"Entertainment", days:"7 days", views:"51 to 2.4K", likes:"3 to 26", growth:"+4,611.8%", eng:"5.9% to 1.1%"},
  {id:6, title:"Nancy Drew Dossier: Resorting to Danger", cat:"gaming", catLabel:"Gaming", days:"7 days", views:"439 to 2.6K", likes:"21 to 389", growth:"+483.1%", eng:"4.8% to 15.2%"},
  {id:7, title:"Nancy Drew: Midnight in Salem", cat:"gaming", catLabel:"Gaming", days:"7 days", views:"688 to 3K", likes:"3 to 329", growth:"+338.7%", eng:"0.4% to 10.9%"},
  {id:8, title:"Ero Seagull, Andy Warhol's Toupee", cat:"music", catLabel:"Music", days:"30 days", views:"131 to 15.5K", likes:"12 to 938", growth:"+11,712.2%", eng:"9.2% to 6.1%"},
  {id:9, title:"Nancy Drew: Ghost Dogs of Moon Lake", cat:"gaming", catLabel:"Gaming", days:"7 days", views:"5.9K to 8.3K", likes:"870 to 925", growth:"+40.2%", eng:"14.7% to 11.2%"},
  {id:10, title:"Nancy Drew: Treasure in the Royal Tower", cat:"gaming", catLabel:"Gaming", days:"7 days", views:"2.3K to 5K", likes:"900 to 1K", growth:"+117.8%", eng:"39.1% to 20.0%"},
  {id:11, title:"Nancy Drew: Message in a Haunted Mansion", cat:"gaming", catLabel:"Gaming", days:"7 days", views:"2.3K to 5K", likes:"800 to 840", growth:"+117.8%", eng:"34.8% to 16.8%"},
  {id:12, title:"Stray Dogs on Our Finca", cat:"travel", catLabel:"Travel", days:"15 days", views:"21 to 8.3K", likes:"0 to 74", growth:"+39,600.0%", eng:"0.0% to 0.9%"},
  {id:13, title:"Nancy Drew: Danger on Deception Island", cat:"gaming", catLabel:"Gaming", days:"7 days", views:"1.5K to 3.9K", likes:"678 to 652", growth:"+162.8%", eng:"45.2% to 16.5%"},
  {id:14, title:"Nancy Drew: The Secret of Shadow Ranch", cat:"gaming", catLabel:"Gaming", days:"7 days", views:"1.7K to 4.9K", likes:"623 to 640", growth:"+185.7%", eng:"36.6% to 13.2%"},
  {id:15, title:"Emotional Goodbye to Andalusia", cat:"travel", catLabel:"Travel", days:"7 days", views:"229 to 2.5K", likes:"5 to 28", growth:"+978.6%", eng:"2.2% to 1.1%"},
  {id:16, title:"Nancy Drew: The Deadly Device", cat:"gaming", catLabel:"Gaming", days:"7 days", views:"593 to 3.6K", likes:"300 to 346", growth:"+512.6%", eng:"50.6% to 9.5%"}
];

var FAQS = [
  {group:"Getting started", items:[
    {q:"How does the promotion actually work?", a:"We run a Google Ads campaign for your video. Your video is shown to viewers on YouTube, in search results, beside related videos, and on the home feed. People who are interested click and watch, just like any other viewer discovering your channel."},
    {q:"What do you need from me to get started?", a:"Just your video link, and a few words about who the video is for. You do not need a Google Ads account, and we never need your channel password."},
    {q:"Can I choose which countries see my video?", a:"Yes, happily. Tell us the countries or regions that matter to you, or let us suggest where your topic tends to find its warmest audience."},
    {q:"Can I try it for free first?", a:"Google Ads is paid advertising, so every view comes from a real ad budget. The kindest way to begin is our $20 Starter package, a small, careful first campaign."}
  ]},
  {group:"Payment and refunds", items:[
    {q:"How does payment work?", a:"After we look at your channel and agree on a package together, we confirm the payment details with you and share a secure payment link."},
    {q:"What happens if my campaign cannot run?", a:"If a campaign cannot run, or part of your budget remains unspent, the unspent amount is returned to you."}
  ]},
  {group:"Results and access", items:[
    {q:"How will I know how my campaign is doing?", a:"We share clear progress updates while your campaign runs, and you can also check 'YouTube advertising' under Traffic source in your own YouTube Studio."},
    {q:"How can I check the results myself?", a:"Open YouTube Studio, go to Analytics and the Content tab, then find Traffic source. Views from your campaign appear there as 'YouTube advertising'."},
    {q:"Do you need my password or channel access?", a:"No. Your public video link is all we need. Your channel stays fully yours, and we will never ask for your password."}
  ]},
  {group:"Packages and estimates", items:[
    {q:"Which package should I choose?", a:"If this is your first campaign with us, Starter or Growth is a comfortable place to begin. Share your video link and we will recommend honestly."},
    {q:"Are the package view ranges guaranteed?", a:"The ranges are honest estimates based on typical advertising costs. Your niche, chosen countries, video, and season can all change the final number."}
  ]}
];

var BLOGS = [
  {tag:"Promotion", title:"Google Ads or bots, what is the real difference?", desc:"Why paid advertising through Google brings genuine viewers, and how you can tell the difference in your own YouTube Studio analytics.", body:"Real Google Ads promotion places your video in front of real people on YouTube who choose whether to click and watch. In YouTube Studio under Traffic Source, genuine campaigns appear cleanly as 'YouTube advertising' with real geography, watch time, and audience retention, whereas bot traffic produces flat spikes and harms channel trust."},
  {tag:"Costs", title:"What does a view actually cost?", desc:"How cost per view works in Google Ads, why it changes by niche and country, and how we set honest estimate ranges.", body:"Google Ads runs on a live auction. Broad entertainment or music topics in worldwide audiences typically cost less per view, while competitive niches like finance or tech in the United States cost more. That is why we always present honest ranges rather than fixed promises."},
  {tag:"Retention", title:"Why watch time matters more than views", desc:"A view that leaves in five seconds helps very little. Here is how retention shapes targeting while a campaign runs.", body:"A campaign succeeds when viewers stay past the opening hook and explore another video on your channel. During daily checks we watch audience retention and adjust targeting so budget flows toward viewers who genuinely engage."},
  {tag:"Promotion basics", title:"How Google Ads promotion actually works for a YouTube video", desc:"What happens between choosing a video and seeing new viewers in YouTube Studio, explained in plain words.", body:"Your video stays on your own channel. Nothing is moved or re-uploaded. We select countries, topics, and related interests, pace the budget day by day, and let interested viewers choose to watch."},
  {tag:"Channel growth", title:"Why good videos get few views (and what to do first)", desc:"A good video can still be hard to find. Start with the promise, the opening, and the audience before you spend anything.", body:"Check impressions, click-through rate, and average view duration in YouTube Studio. Decide whether the bottleneck is being seen, being clicked, or being watched, then fix that single piece first."},
  {tag:"Analytics", title:"How to read YouTube Studio traffic sources", desc:"Browse, suggested, search, and advertising each tell a different story. Here is how to read them without getting lost.", body:"Browse reflects home-feed packaging, Suggested shows neighbouring topics YouTube links you with, Search reveals viewer intent, and YouTube advertising lets you verify paid promotion directly inside your own account."},
  {tag:"Targeting", title:"Choosing the right audience country and topic for promotion", desc:"The cheapest audience is not always the right audience. Choose country and topic by fit first, then by cost.", body:"Start with the language and geography of viewers who already watch your channel. A smaller group of well-matched viewers who subscribe is worth far more than cheap clicks that leave immediately."},
  {tag:"Channel checklist", title:"What to fix on your channel before promoting a video", desc:"Promotion brings new viewers to your door. A few small fixes help them understand the video and find a reason to stay.", body:"Make sure your title and thumbnail make one clear promise, reach the subject early in the opening, add an end screen to a related video, and keep your channel home tidy."}
];

var LEGAL = {
  terms: {
    crumb:"Terms", title:"Terms of Service", lede:"Plain words about what we do, what you are buying, and what we both agree to.",
    sections:[
      {no:"Section 01", h:"The service", p:"Ad Works runs paid Google Ads campaigns that promote your YouTube video to targeted viewers. The advertising runs through Google, and the viewers are real people who choose to watch."},
      {no:"Section 02", h:"What you are buying", p:"You are buying campaign setup, targeting, day-to-day management, and paid advertising delivery. Package view figures are honest estimates, not guarantees."},
      {no:"Section 03", h:"Payment and ad spend", p:"Payment is due before the campaign starts, in US dollars, via a secure payment link. Unspent budget is handled under our Refund Policy."}
    ]
  },
  refund: {
    crumb:"Refund Policy", title:"Refund Policy", lede:"If something cannot run, your unspent money comes back. Here is exactly how it works.",
    sections:[
      {no:"Section 01", h:"Before launch", p:"If you cancel before the campaign launches and no ad spend has happened yet, you receive a full refund."},
      {no:"Section 02", h:"During a campaign", p:"If you cancel after launch, we stop the campaign as soon as reasonably possible and refund the unspent budget in proportion."},
      {no:"Section 03", h:"If we under deliver", p:"If a campaign finishes below 80 percent of the package estimate for reasons on our side, you can choose a free extension funded by us or a proportional credit."}
    ]
  },
  privacy: {
    crumb:"Privacy Policy", title:"Privacy Policy", lede:"What we collect, why we collect it, and the choices you have. Short and plain.",
    sections:[
      {no:"Section 01", h:"What we collect", p:"Only your contact details (name, email), campaign details (public video link, targeting notes). We never store full card details."},
      {no:"Section 02", h:"Who we share it with", p:"Only what is needed with Google for ad delivery our payment provider, and the services that deliver your enquiry to us (email, WhatsApp, or a form service). We never sell personal information."},
      {no:"Section 03", h:"Your choices", p:"Email contact@fardintareque.com at any time to see, correct, or delete your personal information."}
    ]
  }
};

/* ==================== RENDER HELPERS ==================== */
function toNum(t){ return t.slice(-1)==='K' ? parseFloat(t)*1000 : parseFloat(t); }
function makeCaseVisualSVG(c){
  var p = c.views.split(' to ');
  var max = Math.max(toNum(p[0]), toNum(p[1]));
  function row(label, v){ return '<div><span>'+label+'</span><span><i style="width:'+(toNum(v)/max*100).toFixed(1)+'%"></i></span><b>'+v+'</b></div>'; }
  return '<div class="case-visual">'
    +'<div class="case-visual-top"><span>Views</span><span class="case-badge">'+c.growth+'</span></div>'
    +'<div class="cmp">'+row('Before',p[0])+row('After',p[1])+'</div></div>';
}

function makeCaseCardHTML(c){
  return '<article class="case" data-cat="'+c.cat+'" data-case-id="'+c.id+'" tabindex="0">'
    + makeCaseVisualSVG(c)
    + '<div class="case-body">'
    + '<span class="no">CASE '+String(c.id).padStart(2,'0')+' / 16</span>'
    + '<h3>'+c.title+'</h3>'
    + '<p class="meta">'+c.catLabel+' &bull; '+c.days+' campaign</p>'
    + '<div class="case-nums"><div><b>'+c.views+'</b><span>Views</span></div><div><b>'+c.likes+'</b><span>Likes</span></div></div>'
    + '<span class="read">Read the story &rarr;</span>'
    + '</div></article>';
}

// Render Featured (Home) & All 16 (Results)
var featuredIds = [8, 12, 9];
if(document.getElementById('featuredCases')) document.getElementById('featuredCases').innerHTML = featuredIds.map(function(id){
  return makeCaseCardHTML(CASES.find(function(x){return x.id===id;}));
}).join('');
if(document.getElementById('caseGrid')) document.getElementById('caseGrid').innerHTML = CASES.map(makeCaseCardHTML).join('');

// Render FAQs
if(document.getElementById('faqContainer')) document.getElementById('faqContainer').innerHTML = FAQS.map(function(g){
  return '<div class="faq-group"><span class="eyebrow">'+g.group+'</span><h2>'+g.group+'</h2>'
    + g.items.map(function(it){
      return '<div class="faq"><button class="faq-q" type="button" aria-expanded="false"><span>'+it.q+'</span><span class="plus" aria-hidden="true">+</span></button>'
        +'<div class="faq-a"><div class="faq-a-in"><p>'+it.a+'</p></div></div></div>';
    }).join('') + '</div>';
}).join('');

// Render Blog Cards
if(document.getElementById('blogGrid')) document.getElementById('blogGrid').innerHTML = BLOGS.map(function(b, idx){
  return '<article class="blog-card" data-blog-idx="'+idx+'" tabindex="0">'
    +'<span class="eyebrow">'+b.tag+'</span>'
    +'<h3>'+b.title+'</h3>'
    +'<p>'+b.desc+'</p>'
    +'<span class="sec-link">Read the post &rarr;</span>'
    +'</article>';
}).join('');

/* ==================== ROUTING ==================== */
var VALID_VIEWS = ['home','how-it-works','packages','results','calculator','faq','about','contact','blog','terms','refund','privacy'];

function navigate(view, opts){
  if(VALID_VIEWS.indexOf(view) === -1) view = 'home';
  var isLegal = (view==='terms'||view==='refund'||view==='privacy');
  var targetId = isLegal ? 'view-legal' : 'view-'+view;

  document.querySelectorAll('.page-view').forEach(function(v){
    v.classList.toggle('active', v.id === targetId);
  });

  if(isLegal){
    var doc = LEGAL[view];
    document.getElementById('legalCrumb').textContent = doc.crumb;
    document.getElementById('legalTitle').textContent = doc.title;
    document.getElementById('legalLede').textContent = doc.lede;
    document.getElementById('legalBody').innerHTML = doc.sections.map(function(s){
      return '<div class="legal-sec"><span class="eyebrow">'+s.no+'</span><h2>'+s.h+'</h2><p>'+s.p+'</p></div>';
    }).join('');
    ['terms','refund','privacy'].forEach(function(k){
      document.getElementById('lnav-'+k).classList.toggle('on', k===view);
    });
  }

  /* nav active state is set per page */

  closeMobileMenu();
  closeModal();
  window.scrollTo({top:0, behavior:'instant'});
}

document.addEventListener('click', function(e){
  var navLink = e.target.closest('[data-nav]');
  if(navLink){
    e.preventDefault();
    navigate(navLink.getAttribute('data-nav'));
    return;
  }
  var pickPkg = e.target.closest('[data-pick-pkg]');
  if(pickPkg){
    var pkgName = pickPkg.getAttribute('data-pick-pkg');
    window.location.href = 'contact.html?package=' + encodeURIComponent(pkgName);
    return;
  }
  var caseCard = e.target.closest('[data-case-id]');
  if(caseCard){
    openCaseModal(parseInt(caseCard.getAttribute('data-case-id'),10));
    return;
  }
  var blogCard = e.target.closest('[data-blog-idx]');
  if(blogCard){
    openBlogModal(parseInt(blogCard.getAttribute('data-blog-idx'),10));
    return;
  }
});

/* ==================== MOBILE MENU (BUG-FIXED) ==================== */
var menuBtn = document.getElementById('menuBtn');
var mobileMenu = document.getElementById('mobileMenu');
function closeMobileMenu(){
  mobileMenu.classList.remove('open');
  menuBtn.setAttribute('aria-expanded','false');
  menuBtn.setAttribute('aria-label','Open menu');
}
menuBtn.addEventListener('click', function(e){
  e.stopPropagation();
  var open = mobileMenu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
document.addEventListener('click', function(e){
  if(mobileMenu.classList.contains('open') && !mobileMenu.contains(e.target) && !menuBtn.contains(e.target)){
    closeMobileMenu();
  }
});
document.addEventListener('keydown', function(e){
  if(e.key === 'Escape'){
    closeMobileMenu();
    closeModal();
  }
});
window.addEventListener('resize', function(){
  if(window.innerWidth >= 1024) closeMobileMenu();
});

/* ==================== RESULTS FILTER (BUG-FIXED) ==================== */
var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
var filterCount = document.getElementById('filterCount');
filterBtns.forEach(function(b){
  b.addEventListener('click', function(){
    var f = b.getAttribute('data-filter');
    filterBtns.forEach(function(x){
      var on = x === b;
      x.classList.toggle('on', on);
      x.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var cards = Array.prototype.slice.call(document.querySelectorAll('#caseGrid .case'));
    var shown = 0;
    cards.forEach(function(c){
      var show = (f === 'all' || c.getAttribute('data-cat') === f);
      c.hidden = !show;
      if(show) shown++;
    });
    filterCount.innerHTML = 'Showing <b>'+shown+'</b> of '+cards.length+' campaigns';
  });
});

/* ==================== CALCULATOR + CONTACT HANDOFF (BUG-FIXED) ==================== */
var pkgBtns = Array.prototype.slice.call(document.querySelectorAll('.pkg-choice'));
var lenBtns = Array.prototype.slice.call(document.querySelectorAll('.seg-btn'));
var nicheSel = document.getElementById('nicheSel');
var countrySel = document.getElementById('countrySel');
var calcState = {};

var lengthNotes = {
  "Under 3 minutes":"Shorter videos often cost a little less per view, so the range sits slightly higher.",
  "3 to 10 minutes":"A video of this length keeps the standard range.",
  "Over 10 minutes":"Longer videos can cost a little more per view, so the range sits slightly lower."
};
var nicheNotes = {
  "General interest":"This niche sits near the standard range.",
  "Beauty and lifestyle":"This niche has a wide audience, so the range sits a little higher.",
  "Gaming":"This niche has a wide audience, so the range sits a little higher.",
  "Travel and food":"This niche has a wide audience, so the range sits a little higher.",
  "Music":"Music reaches a very wide audience, so the range sits a little higher.",
  "Education":"This niche sits near the standard range.",
  "Tech and reviews":"Advertisers compete more in this niche, so the range sits a little lower.",
  "Finance and business":"Advertisers compete strongly in this niche, so the range sits lower."
};
var countryNotes = {
  "Not sure yet":"Once we know your audience, we will suggest the countries that fit best.",
  "United States":"Advertising in the United States usually costs more, so the range sits lower.",
  "United Kingdom":"Advertising in the United Kingdom costs a little more, so the range sits slightly lower.",
  "Canada":"Advertising in Canada sits close to the standard range.",
  "Australia":"Advertising in Australia sits close to the standard range.",
  "Europe":"Advertising across Europe sits close to the standard range.",
  "Worldwide":"A worldwide audience usually costs less per view, so the range sits a little higher."
};

function updateCalc(){
  if(!nicheSel || !countrySel || !pkgBtns.length) return;
  var pkg = pkgBtns.find(function(b){return b.classList.contains('selected');}) || pkgBtns[1];
  var len = lenBtns.find(function(b){return b.classList.contains('selected');}) || lenBtns[1];
  var nf = parseFloat(nicheSel.options[nicheSel.selectedIndex].getAttribute('data-factor')) || 1;
  var cf = parseFloat(countrySel.options[countrySel.selectedIndex].getAttribute('data-factor')) || 1;
  var lf = parseFloat(len.getAttribute('data-factor')) || 1;
  var factor = Math.max(0.8, Math.min(1.15, lf * nf * cf));
  var low = Math.round((parseInt(pkg.getAttribute('data-low'),10) * factor) / 50) * 50;
  var high = Math.round((parseInt(pkg.getAttribute('data-high'),10) * factor) / 50) * 50;
  var pkgName = pkg.getAttribute('data-package');
  var rangeStr = low.toLocaleString('en-US') + ' to ' + high.toLocaleString('en-US');

  document.getElementById('estRange').textContent = rangeStr;
  document.getElementById('estSummary').textContent = pkgName + ' package, $' + pkg.getAttribute('data-price') + ' per campaign.';
  document.getElementById('factorLength').textContent = lengthNotes[len.getAttribute('data-length')];
  document.getElementById('factorNiche').textContent = nicheNotes[nicheSel.value];
  document.getElementById('factorCountry').textContent = countryNotes[countrySel.value];
  document.getElementById('calcCta').textContent = 'Start with ' + pkgName;

  calcState = {
    package: pkgName,
    niche: nicheSel.value,
    country: countrySel.value,
    length: len.getAttribute('data-length'),
    estimate: rangeStr + ' estimated views'
  };
}
pkgBtns.forEach(function(b){
  b.addEventListener('click', function(){
    pkgBtns.forEach(function(x){ x.classList.toggle('selected', x===b); x.setAttribute('aria-checked', x===b?'true':'false'); });
    updateCalc();
  });
});
lenBtns.forEach(function(b){
  b.addEventListener('click', function(){
    lenBtns.forEach(function(x){ x.classList.toggle('selected', x===b); x.setAttribute('aria-checked', x===b?'true':'false'); });
    updateCalc();
  });
});
if(nicheSel) nicheSel.addEventListener('change', updateCalc);
if(countrySel) countrySel.addEventListener('change', updateCalc);
updateCalc();

var calcCta = document.getElementById('calcCta');
if(calcCta) calcCta.addEventListener('click', function(){
  var q = new URLSearchParams(calcState).toString();
  window.location.href = 'contact.html' + (q ? '?' + q : '');
});

/* ==================== CONTACT FORM (VALIDATION + PREFILL + FALLBACK) ==================== */
var prefillBanner = document.getElementById('prefillBanner');
var prefillText = document.getElementById('prefillText');

var autoText = '';
function applyContactPrefill(data){
  if(data.package){
    var sel = document.getElementById('fPackage');
    for(var i=0;i<sel.options.length;i++){
      if(sel.options[i].value.toLowerCase() === data.package.toLowerCase()){ sel.selectedIndex = i; break; }
    }
  }
  var lines = [];
  if(data.niche) lines.push('Niche: ' + data.niche);
  if(data.country) lines.push('Target country: ' + data.country);
  if(data.length) lines.push('Video length: ' + data.length);
  if(data.estimate) lines.push('Calculator estimate: ' + data.estimate);

  var box = document.getElementById('fMessage');
  var own = autoText && box.value.indexOf(autoText) === 0 ? box.value.slice(autoText.length) : box.value;
  autoText = lines.length ? lines.join('\n') + '\n\nNotes about my video: ' : '';
  box.value = autoText + own;
  if(lines.length){
    prefillText.innerHTML = '<b>Carried from Calculator:</b> ' + data.package + ' (' + data.estimate + ')';
    prefillBanner.classList.add('show');
  } else if(data.package){
    prefillText.innerHTML = '<b>Selected package:</b> ' + data.package;
    prefillBanner.classList.add('show');
  }
}
var clearPrefillBtn = document.getElementById('clearPrefill'); if(clearPrefillBtn) clearPrefillBtn.addEventListener('click', function(){
  prefillBanner.classList.remove('show');
  var box = document.getElementById('fMessage');
  if(autoText && box.value.indexOf(autoText) === 0) box.value = box.value.slice(autoText.length);
  autoText = '';
  document.getElementById('fPackage').selectedIndex = 0;
});

var lastEnquiryText = '';
/* FORM SETUP: paste your form service address here.
   Web3Forms: FORM_ENDPOINT = 'https://api.web3forms.com/submit', FORM_ACCESS_KEY = your key.
   Formspree: FORM_ENDPOINT = 'https://formspree.io/f/yourid', leave the key empty.
   While empty, the form opens the visitor's email app as before. */
var FORM_ENDPOINT = '';
var FORM_ACCESS_KEY = '';
var orderFormEl = document.getElementById('orderForm'); if(orderFormEl) orderFormEl.addEventListener('submit', function(e){
  e.preventDefault();
  var note = document.getElementById('orderNote');
  var fb = document.getElementById('fallbackActions');
  var name = document.getElementById('fName').value.trim();
  var email = document.getElementById('fEmail').value.trim();
  var link = document.getElementById('fVideo').value.trim();
  var pack = document.getElementById('fPackage').value;
  var msg = document.getElementById('fMessage').value.trim();

  var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  var ytOk = /^@[\w.\-]{3,}$/.test(link)
    || /^(https?:\/\/)?((www|m|music)\.)?(youtube\.com\/(watch\?(\S*&)?v=|shorts\/|live\/|embed\/|@|channel\/|c\/|user\/|playlist\?)|youtu\.be\/)\S+$/i.test(link);

  if(!name || !email || !link){
    note.textContent = 'Please add your name, email, and YouTube link so we can review your channel.';
    note.className = 'form-note warn'; fb.classList.remove('show'); return;
  }
  if(!emailOk){
    note.textContent = 'That email address looks incomplete. Please double-check it.';
    note.className = 'form-note warn'; fb.classList.remove('show');
    document.getElementById('fEmail').focus(); return;
  }
  if(!ytOk){
    note.textContent = 'That does not look like a valid YouTube video or channel link yet.';
    note.className = 'form-note warn'; fb.classList.remove('show');
    document.getElementById('fVideo').focus(); return;
  }

  lastEnquiryText = 'Name: '+name+'\nEmail: '+email+'\nVideo: '+link+'\nPackage: '+pack+(msg ? '\n\n'+msg : '');
  document.getElementById('waFallback').href = 'https://wa.me/8801341096067?text=' + encodeURIComponent(lastEnquiryText);
  var subject = 'Campaign enquiry from '+name+' ('+pack+')';
  function manual(text, cls){
    note.textContent = text; note.className = 'form-note '+cls; fb.classList.add('show');
  }
  if(!FORM_ENDPOINT){
    manual('Your enquiry is not sent yet. Please send it from the email window that opens, or use WhatsApp or copy the details below.', 'ok');
    window.location.href = 'mailto:contact@fardintareque.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lastEnquiryText);
    return;
  }
  var form = this, btn = form.querySelector('button[type=submit]');
  var data = {name:name, email:email, video:link, package:pack, message:msg, subject:subject};
  if(FORM_ACCESS_KEY) data.access_key = FORM_ACCESS_KEY;
  btn.disabled = true; fb.classList.remove('show');
  note.textContent = 'Sending...'; note.className = 'form-note';
  fetch(FORM_ENDPOINT, {method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'}, body:JSON.stringify(data)})
    .then(function(r){ if(!r.ok) throw new Error(r.status); })
    .then(function(){
      form.reset(); autoText = ''; prefillBanner.classList.remove('show');
      note.textContent = 'Thank you. Your enquiry has been sent, and we will reply by email.'; note.className = 'form-note ok';
    })
    .catch(function(){ manual('We could not send that just now. Please use WhatsApp or copy the details below.', 'warn'); })
    .then(function(){ btn.disabled = false; });
});

var copyBtn = document.getElementById('copyEnquiryBtn'); if(copyBtn) copyBtn.addEventListener('click', function(){
  if(!lastEnquiryText) return;
  var ta = document.createElement('textarea');
  ta.value = lastEnquiryText;
  ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); this.textContent = 'Copied!'; } catch(err){}
  document.body.removeChild(ta);
  var btn = this;
  setTimeout(function(){ btn.textContent = 'Copy enquiry details'; }, 2000);
});

/* ==================== FAQ ACCORDION ==================== */
var faqBox = document.getElementById('faqContainer'); if(faqBox) faqBox.addEventListener('click', function(e){
  var btn = e.target.closest('.faq-q');
  if(!btn) return;
  var item = btn.closest('.faq');
  var isOpen = item.classList.contains('open');
  document.querySelectorAll('#faqContainer .faq.open').forEach(function(other){
    other.classList.remove('open');
    other.querySelector('.faq-q').setAttribute('aria-expanded','false');
  });
  if(!isOpen){
    item.classList.add('open');
    btn.setAttribute('aria-expanded','true');
  }
});

/* ==================== MODAL (CASE STUDIES & BLOG) ==================== */
var modalBackdrop = document.getElementById('modalBackdrop');
var modalContent = document.getElementById('modalContent');
var lastFocus = null;
function openModal(){
  if(!modalBackdrop.classList.contains('open')) lastFocus = document.activeElement;
  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('modalClose').focus();
}
function closeModal(){
  if(!modalBackdrop || !modalBackdrop.classList.contains('open')) return;
  modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
  if(lastFocus && lastFocus.focus) lastFocus.focus({preventScroll:true});
}
document.addEventListener('keydown', function(e){
  if((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-case-id],[data-blog-idx]')){
    e.preventDefault(); e.target.click(); return;
  }
  if(e.key === 'Tab' && modalBackdrop.classList.contains('open')){
    var f = modalBackdrop.querySelectorAll('button, a[href]');
    var first = f[0], last = f[f.length-1];
    if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  }
});
document.getElementById('modalClose').addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', function(e){ if(e.target === modalBackdrop) closeModal(); });

function openCaseModal(id){
  var c = CASES.find(function(x){return x.id===id;});
  if(!c) return;
  var prev = id > 1 ? id - 1 : null;
  var next = id < CASES.length ? id + 1 : null;
  modalContent.innerHTML = '<span class="eyebrow">Case '+String(c.id).padStart(2,'0')+' / 16 &bull; '+c.catLabel+'</span>'
    + '<h2 id="modalTitle" style="font-size:26px;font-weight:800;margin:8px 0 12px">'+c.title+'</h2>'
    + '<p style="font-size:15px;color:var(--text-secondary);line-height:1.65;margin-bottom:18px">Over '+c.days+', views moved from <b>'+c.views+'</b> and likes moved from <b>'+c.likes+'</b>. Verified inside YouTube Studio under YouTube advertising.</p>'
    + makeCaseVisualSVG(c)
    + '<div class="stat-rows">'
    + '<div class="stat-row"><span class="k">Category</span><span class="v">'+c.catLabel+'</span></div>'
    + '<div class="stat-row"><span class="k">Campaign length</span><span class="v">'+c.days+'</span></div>'
    + '<div class="stat-row"><span class="k">Views</span><span class="v teal">'+c.views+'</span></div>'
    + '<div class="stat-row"><span class="k">Likes</span><span class="v">'+c.likes+'</span></div>'
    + '<div class="stat-row"><span class="k">View growth</span><span class="v teal">'+c.growth+'</span></div>'
    + '<div class="stat-row"><span class="k">Engagement rate</span><span class="v">'+c.eng+'</span></div>'
    + '</div>'
    + '<p style="font-size:13px;line-height:1.6;color:var(--text-secondary);margin-top:14px">Engagement rate here means likes as a share of views. When advertising brings many new views quickly, this share can fall even while likes rise, because many new viewers watch without pressing like. Like counts can also drop when viewers remove a like.</p>'
    + '<div class="modal-nav">'
    + (prev ? '<button class="btn-sm" type="button" data-open-case="'+prev+'">&larr; Previous case</button>' : '<span></span>')
    + (next ? '<button class="btn-sm" type="button" data-open-case="'+next+'">Next case &rarr;</button>' : '<span></span>')
    + '</div>';
  openModal();
}

function openBlogModal(idx){
  var b = BLOGS[idx];
  if(!b) return;
  modalContent.innerHTML = '<span class="eyebrow">'+b.tag+'</span>'
    + '<h2 id="modalTitle" style="font-size:26px;font-weight:800;margin:10px 0 14px">'+b.title+'</h2>'
    + '<p style="font-size:16px;line-height:1.75;color:var(--text-primary);margin-bottom:16px">'+b.desc+'</p>'
    + '<p style="font-size:15.5px;line-height:1.8;color:var(--text-secondary)">'+b.body+'</p>'
    + '<div class="note-callout" style="margin-top:24px">Want a second pair of eyes on your channel? <a href="contact.html" style="color:var(--accent-primary);font-weight:600;text-decoration:underline">Send us your video link</a>.</div>';
  openModal();
}

modalContent.addEventListener('click', function(e){
  var btn = e.target.closest('[data-open-case]');
  if(btn) openCaseModal(parseInt(btn.getAttribute('data-open-case'),10));
});

/* Init route from hash */
navigate(window.__PAGE || 'home', {skipHash:true});
try{
  var params = new URLSearchParams(window.location.search);
  if(params.get('package') && document.getElementById('orderForm')){
    applyContactPrefill({package:params.get('package'), niche:params.get('niche')||'', country:params.get('country')||'', length:params.get('length')||'', estimate:params.get('estimate')||''});
  }
}catch(e){}
})();
