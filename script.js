const $ = id => document.getElementById(id);
let toastTimer, instability=0;
function toast(message){
 const el=$("toast");if(!el)return;
 el.textContent=message;el.classList.add("show");
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),3200);
}

// Mandatory offer countdown: shared across the pages for this browser session.
(function mandatoryOfferTimer(){
 const clock=document.getElementById('dealCountdown');
 const label=document.querySelector('.deal-label');
 const status=document.querySelector('.deal-count-label');
 if(!clock)return;
 const duration=10*60*1000;
 const key='aquaOfferDeadline';
 let deadline=Number(sessionStorage.getItem(key));
 if(!deadline || !Number.isFinite(deadline)){
   deadline=Date.now()+duration;
   sessionStorage.setItem(key,String(deadline));
 }
 let interval=null;
 const update=()=>{
   const remaining=Math.max(0,deadline-Date.now());
   const seconds=Math.ceil(remaining/1000);
   const minutes=String(Math.floor(seconds/60)).padStart(2,'0');
   const secs=String(seconds%60).padStart(2,'0');
   clock.textContent=minutes+':'+secs;
   if(remaining<=0){
     if(label)label.textContent='YOUR 20% MEMBER RATE HAS BEEN ASSIGNED';
     if(status)status.textContent='OFFER STATUS';
     clock.textContent='LOCKED';
     clearInterval(interval);
   }
 };
 update();
 interval=setInterval(update,250);
})();

function glitch(amount=1){
 instability+=amount;
 const status=$("consoleStatus");
 if(status&&instability>=3)status.textContent="YOUR PREFERENCES ARE BEING INTERPRETED.";
 if(instability>=6)document.body.classList.add("system-attention");
}
function book(){toast("CONSULTATION REQUEST RECEIVED. PLEASE REMAIN AVAILABLE.");glitch(2);}
["bookTop","bookBottom"].forEach(id=>{if($(id))$(id).addEventListener("click",book);});
if($("menuToggle"))$("menuToggle").addEventListener("click",()=>document.querySelector(".main-nav").classList.toggle("open"));
if($("exploreBtn"))$("exploreBtn").addEventListener("click",()=>location.href="treatments.html");
if($("calmSlider"))$("calmSlider").addEventListener("input",e=>{
 let v=Number(e.target.value);
 if(Math.random()<.23){v=Math.max(0,Math.min(100,v+(Math.random()<.5?-18:18)));e.target.value=v;glitch(1);toast("CALIBRATION COMPLETE. YOUR ANSWER HAS BEEN REFINED.");}
 $("calmValue").textContent=v+"%";
});
document.querySelectorAll(".mood").forEach(btn=>btn.addEventListener("click",()=>{
 const moods=[...document.querySelectorAll(".mood")];moods.forEach(b=>b.classList.remove("active"));
 let chosen=btn;
 if(Math.random()<.28){chosen=moods[(moods.indexOf(btn)+1)%moods.length];glitch(1);toast("WE SELECTED THE RESPONSE THAT BEST MATCHES YOUR PROFILE.");}
 chosen.classList.add("active");
 const responses={Calm:"Calmness recorded. Maintain this state.",Curious:"Curiosity redirected toward your goals.",Overwhelmed:"We can reduce that feeling. Please continue."};
 if($("moodResponse"))$("moodResponse").textContent=responses[chosen.dataset.mood];
}));
if($("saveIntention"))$("saveIntention").addEventListener("click",()=>{
 const input=$("intention");if(!input.value.trim()){toast("PLEASE ENTER AN INTENTION.");input.focus();return;}
 glitch(2);
 if(Math.random()<.55){input.value=["I want to be better.","I want to feel in control.","I want to become my ideal self."][Math.floor(Math.random()*3)];$("intentionMessage").textContent="We clarified your intention to better support your goals.";toast("ORIGINAL ENTRY ARCHIVED. REVISED INTENTION SAVED.");}
 else{$("intentionMessage").textContent="Your intention has been received. We will revisit it.";toast("YOUR RESPONSE WILL INFORM YOUR PLAN.");}
});
if($("quietToggle"))$("quietToggle").addEventListener("change",e=>{
 document.body.classList.toggle("quiet-mode",e.target.checked);glitch(1);
 if(Math.random()<.4){e.target.checked=false;document.body.classList.remove("quiet-mode");toast("AUTONOMOUS MODE CANNOT BE DISABLED DURING ACTIVE CARE.");}
 else toast("PREFERENCES UPDATED.");
});
if($("resetConsole"))$("resetConsole").addEventListener("click",()=>{
 $("calmSlider").value=50;$("calmValue").textContent="50%";$("intention").value="";$("quietToggle").checked=false;document.body.classList.remove("quiet-mode");glitch(3);toast("RESET REQUEST DENIED. SESSION HISTORY RETAINED.");
});
document.querySelectorAll(".card-link").forEach(btn=>btn.addEventListener("click",()=>{
 const messages={"Skin rituals":"SKIN ANALYSIS: ADDITIONAL IMPROVEMENT AREAS FOUND.","Rest & restore":"REST PLAN UPDATED. YOUR NEXT SESSION IS RECOMMENDED.","Glow services":"WE FOUND THREE MORE THINGS YOU MAY WISH TO CHANGE."};
 toast(messages[btn.dataset.card]||"YOUR NEXT STEP HAS BEEN PREPARED.");glitch(2);
}));
if(document.body.classList.contains("inner-wellness")){
 setTimeout(()=>toast("AQUA IS REVIEWING YOUR RESPONSES."),7000);
 setTimeout(()=>toast("PLEASE DO NOT CLOSE YOUR WELLNESS PROFILE."),19000);
}


// The page can be deliberately "broken". Major interface pieces fall, bounce, and spin.
(function addPageBreak(){
 const trigger=document.getElementById('breakReality');
 if(!trigger)return;
 let active=false, frame=0, pieces=[];
 const selectors=['.site-header','.hero-copy','.hero-art','.intro-grid','.page-intro','.page-whisper','.treatment-card','.wellness-warning','.control-heading','.wellness-panel','.control-stamp','.visit-card','.visit-side','.disturbing-note','.footer'];
 trigger.addEventListener('click',()=>{
   if(active){location.reload();return;}
   active=true;document.body.classList.add('page-broken');
   trigger.innerHTML='PUT IT BACK <span>↻</span>';
   const candidates=[...document.querySelectorAll(selectors.join(','))];
   const chosen=candidates.filter((el)=>{
     const r=el.getBoundingClientRect();
     if(r.width<35||r.height<18||r.bottom<0||r.top>innerHeight)return false;
     return !candidates.some(other=>other!==el&&other.contains(el));
   });
   chosen.forEach((el)=>{
     const r=el.getBoundingClientRect();
     const x=r.left,y=r.top;
     el.classList.add('falling-object');
     el.style.left=x+'px';el.style.top=y+'px';el.style.width=r.width+'px';el.style.height=r.height+'px';
     el.style.transform='translate(0px, 0px) rotate(0deg)';
     pieces.push({el,x,y,w:r.width,h:r.height,vx:(Math.random()-.5)*5,vy:-2-Math.random()*4,rot:0,vr:(Math.random()-.5)*5});
   });
   // Keep the break control above the falling page.
   const tick=()=>{
     if(!active)return;
     for(const b of pieces){
       b.vy+=.48;b.x+=b.vx;b.y+=b.vy;b.rot+=b.vr;
       const floor=innerHeight-b.h-8;
       if(b.y>floor){b.y=floor;b.vy*=-.42;b.vx*=.985;b.vr*=.82;if(Math.abs(b.vy)<1.1)b.vy=0;}
       if(b.x<0){b.x=0;b.vx=Math.abs(b.vx)*.7;b.vr+=.4;}
       if(b.x+b.w>innerWidth){b.x=innerWidth-b.w;b.vx=-Math.abs(b.vx)*.7;b.vr-=.4;}
       b.el.style.transform=`translate(${b.x-(parseFloat(b.el.style.left)||0)}px, ${b.y-(parseFloat(b.el.style.top)||0)}px) rotate(${b.rot}deg)`;
     }
     frame=requestAnimationFrame(tick);
   };
   frame=requestAnimationFrame(tick);
 });
})();
