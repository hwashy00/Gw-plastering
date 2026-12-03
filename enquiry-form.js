/* GW Plastering enquiry form. Renders into <div id="enquiry" class="eq-slot"> on any page.
   Sends via Web3Forms to george@gwplastering.co.uk and counts as a Google Ads lead. */
(function(){
var KEY='f6cad20e-28ba-4387-af3c-73a65507511c';
var slot=document.getElementById('enquiry');if(!slot)return;
var st=document.createElement('style');st.textContent=".eq{margin:0 auto;max-width:780px;text-align:left;background:var(--ink-soft);border:1px solid var(--line);border-radius:6px;padding:28px 24px}\n.eq-title{font-family:'Cinzel',serif;color:var(--bone);font-size:1.35rem;margin:0 0 18px;text-align:center;letter-spacing:.04em}\n.eq-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 16px}\n.eq label{display:flex;flex-direction:column;gap:6px;font-size:.8rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--sand)}\n.eq .eq-full{grid-column:1/-1}.eq-opt{text-transform:none;letter-spacing:0;font-weight:400;opacity:.8}\n.eq input,.eq select,.eq textarea{font:inherit;font-size:1rem;text-transform:none;letter-spacing:0;font-weight:400;color:var(--bone);background:var(--ink);border:1px solid var(--line);border-radius:4px;padding:12px 13px;width:100%;box-sizing:border-box}\n.eq select{appearance:none;background-image:linear-gradient(45deg,transparent 50%,var(--gold) 50%),linear-gradient(135deg,var(--gold) 50%,transparent 50%);background-position:calc(100% - 18px) 50%,calc(100% - 13px) 50%;background-size:5px 5px;background-repeat:no-repeat}\n.eq input:focus,.eq select:focus,.eq textarea:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(200,154,78,.18)}\n.eq .eq-bad{border-color:#d9705a}\n.eq-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}\n.eq .eq-btn{width:100%;display:flex;align-items:center;justify-content:center;margin-top:20px;padding:16px 28px;min-height:52px;font:inherit;font-weight:700;font-size:.9rem;letter-spacing:.05em;text-transform:uppercase;color:#171206;background:linear-gradient(120deg,var(--gold-deep),var(--gold) 50%,var(--gold-bright));border:none;border-radius:3px;cursor:pointer}.eq-btn[disabled]{filter:grayscale(.5);cursor:default}\n.eq p.eq-note{font-size:.85rem;color:var(--sand);margin:14px 0 0;max-width:none;text-align:center}.eq-note a{color:var(--gold-bright)}\n.eq p.eq-msg{margin:12px 0 0;max-width:none;text-align:center;font-weight:600}.eq-msg.ok{color:#9fd39a}.eq-msg.err{color:#f09a86}\n@media(max-width:600px){.eq{padding:22px 16px}.eq-grid{grid-template-columns:1fr}}\n.eq-section{padding:72px 22px;border-top:1px solid var(--line)}.eq-intro{text-align:center;max-width:620px;margin:0 auto 26px}.eq-intro .eq-eyebrow{display:block;font-size:.72rem;letter-spacing:.3em;text-transform:uppercase;color:var(--gold);margin-bottom:10px}.eq-intro h2{font-family:'Cinzel',serif;font-size:clamp(1.6rem,4.5vw,2.5rem);color:var(--bone);margin:0 0 10px;line-height:1.15}.eq-intro p{color:var(--sand);margin:0}.quote .eq-slot{margin-top:44px;text-align:left}#enquiry{scroll-margin-top:96px}.eq-fallback{text-align:center;color:var(--sand)}.eq-fallback a{color:var(--gold-bright)}.eq p{margin:0}";document.head.appendChild(st);
slot.innerHTML="<form class=\"eq\" novalidate>\n<h3 class=\"eq-title\">Send an enquiry</h3>\n<div class=\"eq-grid\">\n<label>Name<input autocomplete=\"name\" name=\"name\" required type=\"text\"/></label>\n<label>Phone<input autocomplete=\"tel\" inputmode=\"tel\" name=\"phone\" required type=\"tel\"/></label>\n<label><span>Email <span class=\"eq-opt\">(optional)</span></span><input autocomplete=\"email\" name=\"email\" type=\"email\"/></label>\n<label>Town or postcode<input autocomplete=\"postal-code\" name=\"location\" required type=\"text\"/></label>\n<label class=\"eq-full\">What do you need?<select name=\"job\" required>\n<option value=\"\">Choose one\u2026</option>\n<option>Skimming / plastering</option>\n<option>Ceilings</option>\n<option>Artex removal</option>\n<option>K-Rend / silicone render</option>\n<option>House rendering / re-render</option>\n<option>Render repairs</option>\n<option>Lime plaster or lime render</option>\n<option>External wall insulation</option>\n<option>Something else</option>\n</select></label>\n<label class=\"eq-full\">Tell us about the job<textarea name=\"message\" placeholder=\"Rooms or walls, rough size, when you'd like it done\u2026\" required rows=\"4\"></textarea></label>\n</div>\n<input aria-hidden=\"true\" class=\"eq-hp\" name=\"botcheck\" tabindex=\"-1\" type=\"checkbox\"/>\n<button class=\"btn eq-btn\" type=\"submit\">Send enquiry</button>\n<p aria-live=\"polite\" class=\"eq-msg\" role=\"status\"></p>\n<p class=\"eq-note\">Got photos? <a href=\"https://wa.me/447557355420\">WhatsApp them</a> after sending and we'll match them up. We only use your details to deal with your enquiry, see our <a href=\"/privacy\">privacy policy</a>.</p>\n</form>";
var f=slot.querySelector('form');
var msg=f.querySelector('.eq-msg'),btn=f.querySelector('.eq-btn');
function say(t,ok){msg.textContent=t;msg.className='eq-msg '+(ok?'ok':'err');if(t)msg.scrollIntoView({block:'center',behavior:'smooth'});}
f.addEventListener('submit',function(e){
e.preventDefault();
if(f.botcheck.checked)return;
var bad=[].slice.call(f.querySelectorAll('[required]')).filter(function(el){return !el.value.trim();});
f.querySelectorAll('.eq-bad').forEach(function(el){el.classList.remove('eq-bad');});
bad.forEach(function(el){el.classList.add('eq-bad');});
if(bad.length){say('Please fill in the highlighted boxes.',false);bad[0].focus();return;}
if(f.email.value&&!/^\S+@\S+\.\S+$/.test(f.email.value)){f.email.classList.add('eq-bad');say('That email address doesn\'t look right.',false);f.email.focus();return;}
var d={access_key:KEY,subject:'Website enquiry: '+f.job.value+' ('+f.location.value+')',from_name:'GW Plastering website',
name:f.name.value,phone:f.phone.value,email:f.email.value||'not given',location:f.location.value,job:f.job.value,message:f.message.value,page:location.pathname};
if(f.email.value)d.replyto=f.email.value;
btn.disabled=true;btn.textContent='Sending…';say('',true);
fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)})
.then(function(r){return r.json();}).then(function(j){
if(!j.success)throw new Error(j.message||'failed');
f.reset();btn.textContent='Sent ✓';
say('Thanks, your enquiry has been sent. George will be in touch soon, usually the same day.',true);
if(typeof window.gtag==='function'){gtag('event','form_submit',{form:'enquiry',job:d.job});
gtag('event','conversion',{send_to:'AW-18529385412/NZLsCM37lqcdEMT3v4NF',value:1.0,currency:'GBP'});}
}).catch(function(){
btn.disabled=false;btn.textContent='Send enquiry';
say('Sorry, that didn\'t send. Please call 07557 355420 or WhatsApp us instead.',false);
});
});
})();
