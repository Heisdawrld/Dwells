(() => {
'use strict';
const $=s=>document.querySelector(s);
// Client-supplied names; Olive Suites rate and minimum stay confirmed; bedrooms, capacity and addresses await confirmation.
const residences=[{id:'olive-suites',name:'Olive Suites',photo:0,available:true},{id:'lychee-residence',name:'Lychee Residence',available:false,photo:1},{id:'kiwi-residence',name:'Kiwi Residence',available:false,photo:2},{id:'cherry-suites',name:'Cherry Suites',available:false,photo:1}];
const photos=[['assets/lobby-lounge-of-amantaka-suite-amantaka-luxury-resort-hotel--1920.jpg','Illustrative lounge with olive shutters'],['assets/canopy-bed-of-khan-pool-suite-in-amantaka-luxury-resort-hote-1920.jpg','Illustrative canopy bedroom'],['assets/1-hotel-miami-beach-may-2015-41-1920.jpg','Illustrative lounge with warm wood and soft seating']];
const olivePhotos=[['assets/olive-suites/03-bedroom-front.jpg','Olive Suites bedroom viewed straight on from the foot of the bed, with bedside lamp and footmat'],['assets/olive-suites/02-living-wide.jpg','Olive Suites living room with TV and sofas'],['assets/olive-suites/01-bedroom-zebra.jpg','Olive Suites bedroom with zebra artwork'],['assets/olive-suites/04-kitchen-island.jpg','Olive Suites kitchen island and cooking area'],['assets/olive-suites/04b-kitchen-washing-machine.jpg','Olive Suites kitchen with washing machine under the worktop'],['assets/olive-suites/05-workspace-focus.jpg','Olive Suites workspace desk and shelving'],['assets/olive-suites/05b-workspace-wide.jpg','Olive Suites office workspace with desk, shelves and chairs'],['assets/olive-suites/05c-workspace-chairs.jpg','Olive Suites office workspace chairs at the desk'],['assets/olive-suites/06-living-curtains.jpg','Olive Suites living room with curtains and sofa'],['assets/olive-suites/07-shower.jpg','Olive Suites walk-in rain shower'],['assets/olive-suites/08-bathroom-vanity.jpg','Olive Suites bathroom vanity and mirror'],['assets/olive-suites/09-wardrobe.jpg','Olive Suites open wardrobe with drawers and lit mirror'],['assets/olive-suites/10-bedside-detail.jpg','Olive Suites bedside table and lamp detail']];
const amenities=['Gated and secured estate','Intentionally designed spaces','Superfast WiFi','24/7 power supply','24/7 security','Netflix TV / YouTube / Prime Video','En-suite rooms','Housekeeping','Chef on demand','Dedicated car park','Fully equipped kitchen','Kitchen island','Washing machine','Balcony'];
const NIGHTLY_RATE=80000, CAUTION_FEE=50000, MIN_NIGHTS=2, MAX_GUESTS=3;
const money=value=>'₦'+value.toLocaleString('en-NG');
const form=$('#form'), enquiry=$('#enquiry-dialog'), detail=$('#property-dialog'), key='dwell-editorial-enquiry-v1';let message='',returnFocus=null;
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dateString=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const today=()=>dateString(new Date()), day=s=>Date.parse(s+'T00:00:00Z')/86400000, pretty=s=>new Date(s+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const values=()=>Object.fromEntries(new FormData(form));
const persist=()=>{try{sessionStorage.setItem(key,JSON.stringify(values()));}catch{$('.draft').firstChild.textContent='Your draft is available until this page closes. ';}};
$('#year').textContent=new Date().getFullYear();
$('#properties').innerHTML=residences.map(p=>`<article class="card"><a href="#residence/${p.id}" aria-label="Explore ${p.name}"><div class="image-wrap ${p.available?'':'is-unavailable'}"><img src="${p.id==='olive-suites'?olivePhotos[0][0]:photos[p.photo][0]}" alt="${p.id==='olive-suites'?olivePhotos[0][1]:photos[p.photo][1]}" loading="lazy">${p.available?'':'<span class="unavailable-overlay"><strong>Currently not available</strong><span>Not accepting reservations</span></span>'}</div><div class="card-meta"><div><h3>${p.name}</h3><p>Yaba, Lagos</p>${p.available?`<p class="card-price">${money(NIGHTLY_RATE)} / night · 2 nights minimum</p>`:''}<p class="availability ${p.available?'available':'unavailable'}">${p.available?'Open for enquiries':'Currently not available'}</p></div><span class="text-link">Explore residence</span></div></a></article>`).join('');
residences.filter(p=>p.available).forEach(p=>$('#residence').add(new Option(p.name,p.id)));
try{const saved=JSON.parse(sessionStorage.getItem(key)||'null');if(saved&&typeof saved==='object')for(const [n,v]of Object.entries(saved))if(form.elements.namedItem(n)&&typeof v==='string')form.elements.namedItem(n).value=v;}catch{}
if(!residences.some(p=>p.id===$('#residence').value&&p.available))$('#residence').value='olive-suites';
function updateDates(){ $('#checkin').min=today();const start=$('#checkin').value;const next=start?new Date(start+'T12:00:00'):new Date();next.setDate(next.getDate()+MIN_NIGHTS);$('#checkout').min=dateString(next);const n=day($('#checkout').value)-day(start);$('#nights').textContent=Number.isFinite(n)&&n>0?(n<MIN_NIGHTS?'Minimum stay is two nights. Please choose a later check-out.':`${n} nights · ${money(n*NIGHTLY_RATE)} + ${money(CAUTION_FEE)} refundable caution fee = ${money(n*NIGHTLY_RATE+CAUTION_FEE)}`):'';}
updateDates();form.addEventListener('input',()=>{updateDates();persist();$('#error').textContent='';});
function menuClose(){$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',String($('#nav').classList.toggle('open')));
$('#nav').onclick=e=>{if(e.target.closest('a'))menuClose();};document.addEventListener('keydown',e=>{if(e.key==='Escape')menuClose();});
function show(d){if(!d.open){if(!detail.open&&!enquiry.open)returnFocus=document.activeElement;detail.close();enquiry.close();d.showModal();}}
function close(){detail.close();enquiry.close();history.replaceState(null,'',location.pathname+location.search+'#residences');if(returnFocus?.isConnected)returnFocus.focus();}
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=close);[detail,enquiry].forEach(d=>d.addEventListener('cancel',e=>{e.preventDefault();close();}));
function showProperty(p){const galleryPhotos=p.id==='olive-suites'?olivePhotos:photos;let i=p.id==='olive-suites'?0:p.photo;$('#property-content').innerHTML=`<div class="gallery ${p.available?'':'is-unavailable'}"><img id="gallery-image" src="${galleryPhotos[i][0]}" alt="${galleryPhotos[i][1]}">${p.available?'':'<span class="unavailable-overlay"><strong>Currently not available</strong><span>Not accepting reservations</span></span>'}</div><div class="gallery-controls"><button id="previous" aria-label="Previous photo">Previous</button><span id="photo-count"></span><button id="next" aria-label="Next photo">Next</button></div><div class="property-body"><p class="eyebrow">The Dwell collection · Yaba, Lagos</p><h2 id="property-title">${p.name}</h2><p>A space in our thoughtfully curated Yaba collection. Tell us when you’d like to stay and we’ll help with the details.</p>${p.available?'<p class="muted">Photos show the actual Olive Suites residence. Our team will confirm the exact location and full details before you reserve.</p>':'<p class="muted">Residence photography is being prepared. Our team will confirm bedroom count, guest capacity and the exact location before you reserve.</p>'}<section class="amenities" aria-label="Suite amenities"><h3>Thoughtfully equipped</h3><ul>${amenities.map(item=>`<li>${item}</li>`).join('')}</ul><p class="muted">Ask our team about chef availability and any additional service costs.</p></section>${p.available?`<div class="price-box"><strong>${money(NIGHTLY_RATE)} per night</strong><p>Minimum stay: two nights</p><p>Refundable caution fee: ${money(CAUTION_FEE)} per stay</p><p class="muted">Two nights: ${money(NIGHTLY_RATE*2+CAUTION_FEE)} including the refundable caution fee. Confirm refund terms with Dwell.</p></div><a class="button full" href="#enquire/${p.id}">Enquire about ${p.name}</a>`:`<p class="availability unavailable">Currently not available</p><p class="muted">This residence is not accepting reservations at the moment. Olive Suites is open for enquiries.</p><a class="button full" href="#residence/olive-suites">Explore Olive Suites</a>`}</div>`;
function photo(dir=0){const im=$('#gallery-image');im.src=galleryPhotos[i][0];im.alt=galleryPhotos[i][1];$('#photo-count').textContent=`Photo ${i+1} of ${galleryPhotos.length}`;if(dir&&!matchMedia('(prefers-reduced-motion: reduce)').matches)im.animate([{opacity:.35,transform:`translateX(${18*dir}px) scale(.996)`},{opacity:1,transform:'translateX(0) scale(1)'}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)'});}$('#previous').onclick=()=>{i=(i+galleryPhotos.length-1)%galleryPhotos.length;photo(-1);};$('#next').onclick=()=>{i=(i+1)%galleryPhotos.length;photo(1);};photo();show(detail);}
function edit(){form.hidden=false;$('#review').hidden=true;$('#copy-status').textContent='';}
function route(){const [kind,id]=location.hash.slice(1).split('/');if(kind==='residence'){const p=residences.find(p=>p.id===id);if(p){showProperty(p);return;}}if(kind==='enquire'){const requested=residences.find(p=>p.id===id);if(requested&&!requested.available){showProperty(requested);return;}if(residences.some(p=>p.id===id&&p.available)){$('#residence').value=id;persist();}edit();updateDates();show(enquiry);return;}detail.close();enquiry.close();}
window.addEventListener('hashchange',route);route();
form.onsubmit=e=>{e.preventDefault();const d=values(), n=day(d.checkout)-day(d.checkin);if(!residences.some(p=>p.id===d.residence&&p.available)){$('#error').textContent='This residence is currently not available. Please choose Olive Suites.';return;}if(!d.name.trim()){$('#error').textContent='Please enter your name.';$('#guest-name').focus();return;}if(d.checkin<today()||!Number.isFinite(n)||n<MIN_NIGHTS){$('#error').textContent='The minimum stay is two nights. Choose check-in today or later and check-out at least two days after check-in.';return;}if(!Number.isInteger(Number(d.guests))||Number(d.guests)<1){$('#error').textContent='Enter a whole number of guests, at least one.';return;}if(Number(d.guests)>MAX_GUESTS){$('#error').textContent='Maximum stay is 3 guests. Please enter 3 or fewer guests.';return;}const name=residences.find(p=>p.id===d.residence)?.name||'Help me choose a residence';message=`Hello Dwell Spaces, I’d like to enquire about a stay.\n\nResidence: ${name}\nCheck-in: ${pretty(d.checkin)}\nCheck-out: ${pretty(d.checkout)}\nNights: ${n}\nNightly rate: ${money(NIGHTLY_RATE)}\nAccommodation: ${money(n*NIGHTLY_RATE)}\nRefundable caution fee: ${money(CAUTION_FEE)}\nTotal including caution fee: ${money(n*NIGHTLY_RATE+CAUTION_FEE)}\nGuests: ${d.guests}\nName: ${d.name.trim()}${d.notes.trim()?'\nRequests: '+d.notes.trim():''}\n\nPlease confirm availability, the total price, property details and booking terms. Thank you.`;const rows=[['Residence',name],['Dates',`${pretty(d.checkin)} – ${pretty(d.checkout)} (${n} ${n===1?'night':'nights'})`],['Nightly rate',money(NIGHTLY_RATE)],['Accommodation',money(n*NIGHTLY_RATE)],['Refundable caution fee',money(CAUTION_FEE)],['Total',money(n*NIGHTLY_RATE+CAUTION_FEE)],['Guests',d.guests],['Name',d.name.trim()],['Requests',d.notes.trim()||'None added']];$('#review-details').innerHTML=rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${escape(v)}</dd></div>`).join('');$('#whatsapp').href='https://wa.me/2349160308560?text='+encodeURIComponent(message);form.hidden=true;$('#review').hidden=false;persist();$('#whatsapp').focus();};
$('#edit').onclick=()=>{edit();$('#residence').focus();};$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(message);$('#copy-status').textContent='Message copied.';}catch{$('#copy-status').textContent='Copy is unavailable. Continue on WhatsApp to open the prepared message.';}};
$('#clear').onclick=()=>{form.reset();try{sessionStorage.removeItem(key);}catch{}edit();updateDates();$('#error').textContent='';$('#residence').focus();};
})();

// Progressive enhancement: content remains visible if animation APIs are unavailable.
(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const running = new Set();
  const seen = new Map();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      if (preference.matches) return;
      const parent = entry.target.parentElement;
      const step = seen.get(parent) || 0; seen.set(parent, step + 1);
      const animation = entry.target.animate(
        [{ opacity: 0, transform: 'translateY(28px) scale(.985)', filter: 'blur(6px)' }, { opacity: 1, transform: 'translateY(0) scale(1)', filter: 'blur(0)' }],
        { duration: 800, delay: Math.min(step, 4) * 90, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }
      );
      running.add(animation);
      animation.finished.then(() => running.delete(animation), () => running.delete(animation));
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.intro .split > *, .section-heading, .card, .experience-image, .experience-copy, .statement h2, .statement p:last-child, #contact > *, .questions details, .footer-top > *').forEach(element => observer.observe(element));
  const stopMotion = () => { if (preference.matches) running.forEach(animation => animation.cancel()); };
  if (preference.addEventListener) preference.addEventListener('change', stopMotion);
})();

// Hero parallax: image drifts slower than scroll (skipped for reduced motion).
(() => {
  const img = document.querySelector('.hero > img');
  if (!img || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  let ticking = false;
  const update = () => { ticking = false; const y = window.scrollY; if (y > window.innerHeight) return; img.style.transform = `translateY(${y * 0.16}px) scale(1.12)`; };
  img.style.transform = 'scale(1.12)';
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
})();
