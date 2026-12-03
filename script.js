const $ = id => document.getElementById(id);
let toastTimer, instability=0;
function toast(message){
 const el=$("toast");if(!el)return;
 el.textContent=message;el.classList.add("show");
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),3200);
}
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
