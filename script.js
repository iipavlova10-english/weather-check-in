const state = { currentScreen: 1, totalScreens: 6, language: "en", weather: null, selectedWeather: null, selectedDay: null, selectedMonth: null, selectedDate: null, mood: null, lessonReady: null, dayMood: null };
const appState = state;

const translations = {
  en: {
    titles: ["How are you today?", "What are you ready for today?", "What's the weather like today?", "What day is it today?", "What month is it?", "What's the date today?", "How is your day going?"],
    moods: ["Great", "Happy", "Excited", "Sleepy", "Okay", "Tired", "Sad", "Bored"],
    ready: ["Learn something new", "Speak English", "Play & practise", "Do my best"],
    weather: { sunny:"Sunny", "partly-cloudy":"Partly cloudy", cloudy:"Cloudy", rainy:"Rainy", stormy:"Stormy", snowy:"Snowy", windy:"Windy", foggy:"Foggy" },
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    months: { january:"January", february:"February", march:"March", april:"April", may:"May", june:"June", july:"July", august:"August", september:"September", october:"October", november:"November", december:"December" },
    seasons: ["Winter", "Spring", "Summer", "Autumn"],
    dayMoods: ["It's a great day!", "It's a good day!", "It's a busy day!", "It's a relaxing day!"],
    buttons: ["Back", "Next", "Start again"], summary: ["Today is", "The weather is", "The ", " of "], step: "Step"
  },
  de: {
    titles: ["Wie geht es dir heute?", "Worauf hast du heute Lust?", "Wie ist das Wetter heute?", "Welcher Wochentag ist heute?", "Welcher Monat ist es?", "Welches Datum ist heute?", "Wie läuft dein Tag?"],
    moods: ["Sehr gut", "Gut", "Aufgeregt", "Schläfrig", "Ganz okay", "Müde", "Traurig", "Gelangweilt"],
    ready: ["Etwas Neues lernen", "Deutsch sprechen", "Spielen & üben", "Mein Bestes geben"],
    weather: { sunny:"Sonnig", cloudy:"Bewölkt", rainy:"Regnerisch", windy:"Windig", cold:"Kalt", warm:"Warm", hot:"Heiß", snowy:"Verschneit" },
    days: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"],
    months: { january:"Januar", february:"Februar", march:"März", april:"April", may:"Mai", june:"Juni", july:"Juli", august:"August", september:"September", october:"Oktober", november:"November", december:"Dezember" },
    seasons: ["WINTER", "FRÜHLING", "SOMMER", "HERBST"],
    dayMoods: ["Es ist ein toller Tag!", "Es ist ein guter Tag!", "Es ist ein stressiger Tag!", "Es ist ein entspannter Tag!"],
    buttons: ["Zurück", "Weiter", "Neu starten"], summary: ["Heute ist", "Das Wetter ist", "Der ", " "], step: "Schritt"
  }
};
const weatherSets = { en:["sunny","partly-cloudy","cloudy","rainy","stormy","snowy","windy","foggy"], de:["sunny","cloudy","rainy","windy","cold","warm","hot","snowy"] };
const weatherAssets = Object.fromEntries(["sunny","partly-cloudy","cloudy","rainy","stormy","snowy","windy","foggy","cold","warm","hot"].map(key => [key, `assets/weather-scenes/${key}.png`]));
const dayKeys = ["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];
const monthKeys = ["december","january","february","march","april","may","june","july","august","september","october","november"];
const moodKeys = ["great","happy","excited","sleepy","okay","tired","sad","bored"];
const readyKeys = ["learn","speak","practise","best"];
const dayMoodKeys = ["great","good","busy","relaxing"];
const germanOrdinals = ["","erste","zweite","dritte","vierte","fünfte","sechste","siebte","achte","neunte","zehnte","elfte","zwölfte","dreizehnte","vierzehnte","fünfzehnte","sechzehnte","siebzehnte","achtzehnte","neunzehnte","zwanzigste","einundzwanzigste","zweiundzwanzigste","dreiundzwanzigste","vierundzwanzigste","fünfundzwanzigste","sechsundzwanzigste","siebenundzwanzigste","achtundzwanzigste","neunundzwanzigste","dreißigste","einunddreißigste"];
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s), tr = () => translations[state.language];
const weatherOptions=$$(".weather-option"), dayOptions=$$(".day-option"), monthOptions=$$(".month-option"), moodOptions=$$(".mood-option"), readyOptions=$$(".readiness-option"), dayMoodOptions=$$(".day-going-option");
const screens={mood:$("#mood-screen"),weather:$("#weather-screen"),day:$("#day-screen"),month:$("#month-screen"),date:$("#date-screen"),summary:$("#summary-screen")};
const b={weatherNext:$("#weather-next"),weatherBack:$("#weather-back"),dayNext:$("#day-next"),dayBack:$("#day-back"),monthNext:$("#month-next"),monthBack:$("#month-back"),dateNext:$("#date-next"),dateBack:$("#date-back"),summaryBack:$("#summary-back"),dayMoodNext:$("#day-going-next"),restart:$("#start-again"),moodNext:$("#mood-done")};
const finalSummary=$("#final-summary"), dayMoodContent=$(".day-going-content"), dateGrid=$("#date-grid"), datePreview=$("#date-preview");
const germanHelpers={mood:$("#mood-sentence-helper"),weather:$("#weather-sentence-helper"),day:$("#day-sentence-helper"),month:$("#month-sentence-helper"),date:$("#date-sentence-helper")};
const germanMoodSentences={great:"Mir geht es sehr gut.",happy:"Mir geht es gut.",excited:"Ich bin aufgeregt.",sleepy:"Ich bin schläfrig.",okay:"Mir geht es ganz okay.",tired:"Ich bin müde.",sad:"Ich bin traurig.",bored:"Ich bin gelangweilt."};
const germanWeatherSentences={sunny:"Heute ist es sonnig.",cloudy:"Heute ist es bewölkt.",rainy:"Heute ist es regnerisch.",windy:"Heute ist es windig.",cold:"Heute ist es kalt.",warm:"Heute ist es warm.",hot:"Heute ist es heiß.",snowy:"Heute ist es verschneit."};
const germanDays={monday:"Montag",tuesday:"Dienstag",wednesday:"Mittwoch",thursday:"Donnerstag",friday:"Freitag",saturday:"Samstag",sunday:"Sonntag"};
const germanMonths={january:"Januar",february:"Februar",march:"März",april:"April",may:"Mai",june:"Juni",july:"Juli",august:"August",september:"September",october:"Oktober",november:"November",december:"Dezember"};

function updateGermanSentenceHelpers(){
  const visible=state.language==="de";
  const values={
    mood:state.mood?germanMoodSentences[state.mood]:"Mir geht es ... / Ich bin ...",
    weather:state.weather?germanWeatherSentences[state.weather]:"Heute ist es ...",
    day:state.selectedDay?`Heute ist ${germanDays[state.selectedDay]}.`:"Heute ist ...",
    month:state.selectedMonth?`Es ist ${germanMonths[state.selectedMonth]}.`:"Es ist ...",
    date:state.selectedDate&&state.selectedMonth?`Heute ist der ${germanOrdinals[state.selectedDate]} ${germanMonths[state.selectedMonth]}.`:"Heute ist der ..."
  };
  const complete={mood:!!state.mood,weather:!!state.weather,day:!!state.selectedDay,month:!!state.selectedMonth,date:!!(state.selectedDate&&state.selectedMonth)};
  Object.entries(germanHelpers).forEach(([key,helper])=>{helper.hidden=!visible;helper.textContent=visible?values[key]:"";helper.classList.toggle("is-complete",visible&&complete[key])});
}

function ordinal(n){const n100=n%100;return `${n}${n100>=11&&n100<=13?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th")}`}
function ordinalWord(n){const a=["","first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth","eleventh","twelfth","thirteenth","fourteenth","fifteenth","sixteenth","seventeenth","eighteenth","nineteenth"];if(n<20)return a[n];if(n===20)return"twentieth";if(n===30)return"thirtieth";if(n<30)return`twenty-${a[n-20]}`;return"thirty-first"}
function daysInMonth(m){return m==="february"?28:["april","june","september","november"].includes(m)?30:31}
function labelButton(button,text,type="next"){button.innerHTML=type==="back"?`<span aria-hidden="true">&larr;</span> ${text}`:`${text} <span aria-hidden="true">${type==="restart"?"&#8635;":"&rarr;"}</span>`}
function updateProgress(n){$("#progress-count").textContent=`${n} / 6`;$("#progress").setAttribute("aria-label",`${tr().step} ${n} ${state.language==="de"?"von":"of"} 6`);$$(".progress-dots i").forEach((dot,i)=>dot.classList.toggle("active",i===n-1))}
function showScreen(next,prev,n){prev.classList.remove("screen--active");prev.classList.add("screen--leaving");prev.setAttribute("aria-hidden","true");prev.inert=true;next.classList.add("screen--active");next.removeAttribute("aria-hidden");next.inert=false;state.currentScreen=n;updateProgress(n);setTimeout(()=>prev.classList.remove("screen--leaving"),480)}
function renderWeather(){const keys=weatherSets[state.language];if(state.weather&&!keys.includes(state.weather)){state.weather=state.selectedWeather=null;b.weatherNext.hidden=true}weatherOptions.forEach((o,i)=>{const key=keys[i],label=tr().weather[key],art=o.querySelector(".glass-sphere");o.dataset.weather=key;art.replaceChildren();art.style.backgroundImage=`url("${weatherAssets[key]}")`;o.querySelector(".weather-label").textContent=label;o.setAttribute("aria-label",label);const selected=state.weather===key;o.classList.toggle("selected",selected);o.setAttribute("aria-pressed",selected)})}
function updateDatePreview(){datePreview.hidden=state.selectedDate===null;if(state.selectedDate===null)return;$("#preview-month").textContent=tr().months[state.selectedMonth];$("#preview-number").textContent=state.selectedDate;$("#preview-suffix").textContent=state.language==="de"?".":ordinal(state.selectedDate).slice(String(state.selectedDate).length)}
function renderDateGrid(){if(!state.selectedMonth)return;$("#calendar-month").textContent=tr().months[state.selectedMonth];dateGrid.replaceChildren();for(let n=1;n<=daysInMonth(state.selectedMonth);n++){const x=document.createElement("button"),selected=n===state.selectedDate;x.type="button";x.className=`date-option${selected?" selected":""}`;x.textContent=n;x.setAttribute("aria-pressed",selected);x.setAttribute("aria-label",state.language==="de"?`${n}. ${tr().months[state.selectedMonth]}`:`${tr().months[state.selectedMonth]} ${ordinal(n)}`);x.onclick=()=>{state.selectedDate=n;renderDateGrid();b.dateNext.hidden=false;updateGermanSentenceHelpers()};dateGrid.append(x)}updateDatePreview();b.dateNext.hidden=state.selectedDate===null}
function renderSummary(){const T=tr(),w=T.weather[state.weather];$("#summary-title").textContent=T.summary[0];$("#summary-day").textContent=T.days[dayKeys.indexOf(state.selectedDay)];$("#summary-number").textContent=state.selectedDate;$("#summary-suffix").textContent=state.language==="de"?".":ordinal(state.selectedDate).slice(String(state.selectedDate).length);$("#summary-month").textContent=T.months[state.selectedMonth];$("#summary-date-prefix").textContent=T.summary[2];$("#summary-date-joiner").textContent=T.summary[3];$("#summary-weather-kicker").textContent=T.summary[1];$("#summary-weather-label").textContent=w;$("#summary-weather-label").classList.toggle("long",w.length>10);$("#summary-weather-art").src=weatherAssets[state.weather];$("#summary-weather-art").alt=w;$("#summary-day-going").textContent=T.dayMoods[dayMoodKeys.indexOf(state.dayMood)];$("#spoken-date-helper").textContent=state.language==="de"?`Heute ist ${T.days[dayKeys.indexOf(state.selectedDay)]}, der ${germanOrdinals[state.selectedDate]} ${T.months[state.selectedMonth]}.`:`Today is ${T.days[dayKeys.indexOf(state.selectedDay)]}, the ${ordinalWord(state.selectedDate)} of ${T.months[state.selectedMonth]}.`}
function applyLanguage(){const T=tr();document.documentElement.lang=state.language;["#mood-title","#readiness-title","#weather-title","#day-title","#month-title","#date-title","#day-going-title"].forEach((id,i)=>$(id).textContent=T.titles[i]);moodOptions.forEach((o,i)=>{o.dataset.mood=moodKeys[i];o.querySelector(".mood-label").textContent=T.moods[i]});readyOptions.forEach((o,i)=>{o.dataset.ready=readyKeys[i];o.lastElementChild.textContent=T.ready[i]});dayOptions.forEach((o,i)=>{o.dataset.day=dayKeys[i];o.querySelector(".day-orb span").textContent=T.days[i]});monthOptions.forEach((o,i)=>{o.dataset.month=monthKeys[i];o.querySelector("span").textContent=T.months[monthKeys[i]]});["winter","spring","summer","autumn"].forEach((s,i)=>$(`#${s}-title`).textContent=T.seasons[i]);dayMoodOptions.forEach((o,i)=>{o.dataset.dayGoing=dayMoodKeys[i];o.lastElementChild.textContent=T.dayMoods[i]});renderWeather();[b.weatherBack,b.dayBack,b.monthBack,b.dateBack,b.summaryBack].forEach(x=>labelButton(x,T.buttons[0],"back"));[b.weatherNext,b.dayNext,b.monthNext,b.dateNext,b.dayMoodNext,b.moodNext].forEach(x=>labelButton(x,T.buttons[1]));labelButton(b.restart,T.buttons[2],"restart");$$("#language-switcher button").forEach(x=>{const active=x.dataset.language===state.language;x.classList.toggle("active",active);x.setAttribute("aria-pressed",active)});updateProgress(state.currentScreen);if(state.selectedMonth)renderDateGrid();if(!finalSummary.hidden)renderSummary();updateGermanSentenceHelpers()}

weatherOptions.forEach(o=>o.onclick=()=>{state.weather=state.selectedWeather=o.dataset.weather;renderWeather();b.weatherNext.hidden=false;updateGermanSentenceHelpers()});
function select(options,option,key,value,next){state[key]=value;options.forEach(x=>{const active=x===option;x.classList.toggle("selected",active);x.setAttribute("aria-pressed",active)});next.hidden=false;updateGermanSentenceHelpers()}
dayOptions.forEach(o=>o.onclick=()=>select(dayOptions,o,"selectedDay",o.dataset.day,b.dayNext));
monthOptions.forEach(o=>o.onclick=()=>{select(monthOptions,o,"selectedMonth",o.dataset.month,b.monthNext);if(state.selectedDate>daysInMonth(state.selectedMonth)){state.selectedDate=null;b.dateNext.hidden=true}updateGermanSentenceHelpers()});
moodOptions.forEach(o=>o.onclick=()=>{state.mood=o.dataset.mood;select(moodOptions,o,"mood",o.dataset.mood,b.moodNext);b.moodNext.hidden=!(state.mood&&state.lessonReady)});
readyOptions.forEach(o=>o.onclick=()=>{state.lessonReady=o.dataset.ready;select(readyOptions,o,"lessonReady",o.dataset.ready,b.moodNext);b.moodNext.hidden=!(state.mood&&state.lessonReady)});
dayMoodOptions.forEach(o=>o.onclick=()=>select(dayMoodOptions,o,"dayMood",o.dataset.dayGoing,b.dayMoodNext));
b.moodNext.onclick=()=>showScreen(screens.weather,screens.mood,2);b.weatherBack.onclick=()=>showScreen(screens.mood,screens.weather,1);b.weatherNext.onclick=()=>showScreen(screens.day,screens.weather,3);b.dayBack.onclick=()=>showScreen(screens.weather,screens.day,2);b.dayNext.onclick=()=>showScreen(screens.month,screens.day,4);b.monthBack.onclick=()=>showScreen(screens.day,screens.month,3);b.monthNext.onclick=()=>{renderDateGrid();showScreen(screens.date,screens.month,5)};b.dateBack.onclick=()=>showScreen(screens.month,screens.date,4);b.dateNext.onclick=()=>showScreen(screens.summary,screens.date,6);
b.summaryBack.onclick=()=>{if(!finalSummary.hidden){finalSummary.hidden=true;dayMoodContent.hidden=false;b.restart.hidden=true;b.dayMoodNext.hidden=!state.dayMood;screens.summary.setAttribute("aria-labelledby","day-going-title")}else showScreen(screens.date,screens.summary,5)};
b.dayMoodNext.onclick=()=>{renderSummary();dayMoodContent.hidden=true;finalSummary.hidden=false;b.dayMoodNext.hidden=true;b.restart.hidden=false;screens.summary.setAttribute("aria-labelledby","summary-title")};
b.restart.onclick=()=>{Object.assign(state,{currentScreen:1,weather:null,selectedWeather:null,selectedDay:null,selectedMonth:null,selectedDate:null,mood:null,lessonReady:null,dayMood:null});[weatherOptions,dayOptions,monthOptions,moodOptions,readyOptions,dayMoodOptions].forEach(list=>list.forEach(o=>{o.classList.remove("selected");o.setAttribute("aria-pressed","false")}));[b.weatherNext,b.dayNext,b.monthNext,b.dateNext,b.moodNext,b.dayMoodNext,b.restart].forEach(x=>x.hidden=true);finalSummary.hidden=true;dayMoodContent.hidden=false;applyLanguage();showScreen(screens.mood,screens.summary,1)};
$$("#language-switcher button").forEach(x=>x.onclick=()=>{if(x.dataset.language!==state.language){state.language=x.dataset.language;applyLanguage()}});

function initializeMagicCursorTrail(){const layer=$("#magic-cursor-layer");if(!layer||matchMedia("(prefers-reduced-motion: reduce)").matches||matchMedia("(pointer: coarse)").matches)return;let last=0;const colors=["#fff","#dff6ff","#c9d7ff","#dfc9ff","#ffd6f2"];function make(x,y){const p=document.createElement("i");p.className=`magic-cursor-particle magic-cursor-${Math.random()<.85?"dot":"spark"}`;p.style.left=`${x}px`;p.style.top=`${y}px`;p.style.setProperty("--magic-size",`${2+Math.random()*4}px`);p.style.setProperty("--magic-color",colors[Math.floor(Math.random()*colors.length)]);p.style.setProperty("--magic-life",`${450+Math.random()*300}ms`);p.style.setProperty("--magic-drift-x",`${-5+Math.random()*10}px`);p.style.setProperty("--magic-drift-y",`${-5-Math.random()*10}px`);p.onanimationend=()=>p.remove();layer.append(p)}addEventListener("pointermove",e=>{if(e.timeStamp-last>30){make(e.clientX,e.clientY);last=e.timeStamp}},{passive:true})}
function updateViewportDebugBadge(){
  const badge=$("#viewport-debug-badge");
  if(!badge)return;
  const coarse=matchMedia("(pointer: coarse)").matches;
  const landscape=matchMedia("(orientation: landscape)").matches;
  badge.hidden=!(navigator.maxTouchPoints>0||coarse||window.innerWidth<=720);
  badge.textContent=`${window.innerWidth} × ${window.innerHeight}\nDPR: ${window.devicePixelRatio}\ncoarse: ${coarse}\nlandscape: ${landscape}`;
}
addEventListener("resize",updateViewportDebugBadge,{passive:true});
addEventListener("orientationchange",updateViewportDebugBadge,{passive:true});

applyLanguage();initializeMagicCursorTrail();updateViewportDebugBadge();
