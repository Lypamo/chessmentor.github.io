(()=>{
"use strict";
const KEY="chess-mentor-settings-v1";
const defaults={theme:"forest",pieces:"classic",volume:45};
let settings={...defaults};
try{settings={...defaults,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{}
const themes=["forest","light","midnight","plum"];
const pieceStyles=["classic","outline","bold","glass"];
const glyphs={
 classic:{w:{k:"♔",q:"♕",r:"♖",b:"♗",n:"♘",p:"♙"},b:{k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟"}},
 outline:{w:{k:"♔",q:"♕",r:"♖",b:"♗",n:"♘",p:"♙"},b:{k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟"}},
 bold:{w:{k:"♔",q:"♕",r:"♖",b:"♗",n:"♘",p:"♙"},b:{k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟"}},
 glass:{w:{k:"♔",q:"♕",r:"♖",b:"♗",n:"♘",p:"♙"},b:{k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟"}}
};
function save(){localStorage.setItem(KEY,JSON.stringify(settings));apply()}
function apply(){
 document.body.dataset.cmTheme=settings.theme;
 document.body.dataset.cmPieces=settings.pieces;
 document.documentElement.style.setProperty("--cm-step-volume",String(settings.volume/100));
 const themeColor={forest:"#171614",light:"#f1f3ef",midnight:"#111a2a",plum:"#211722"}[settings.theme]||"#171614";
 document.querySelector('meta[name="theme-color"]')?.setAttribute("content",themeColor);
}
function getPiece(color,type){return (glyphs[settings.pieces]||glyphs.classic)[color]?.[type]||glyphs.classic[color]?.[type]||""}
function playStep(){
 if(!settings.volume)return;
 try{
  const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;
  const ctx=playStep.ctx||(playStep.ctx=new Ctx());
  if(ctx.state==="suspended")ctx.resume();
  const now=ctx.currentTime, gain=ctx.createGain(),osc=ctx.createOscillator(),filter=ctx.createBiquadFilter();
  osc.type="triangle";osc.frequency.setValueAtTime(175+Math.random()*35,now);osc.frequency.exponentialRampToValueAtTime(72,now+.075);
  filter.type="lowpass";filter.frequency.value=900;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.16*settings.volume/100,now+.006);gain.gain.exponentialRampToValueAtTime(.0001,now+.105);
  osc.connect(filter);filter.connect(gain);gain.connect(ctx.destination);osc.start(now);osc.stop(now+.11);
 }catch{}
}
const style=document.createElement("style");
style.textContent=`
#cm-settings-root{position:fixed;right:18px;bottom:18px;z-index:5000;font:13px/1.4 system-ui,-apple-system,Segoe UI,sans-serif;color:var(--text,#eee)}
#cm-settings-toggle{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:#526f36;border:1px solid #789c52;color:white;font-size:22px;box-shadow:0 6px 22px #0006;padding:0;transition:transform .2s}
#cm-settings-toggle:hover{transform:rotate(35deg)}
#cm-settings-panel{position:absolute;right:0;bottom:58px;width:min(330px,calc(100vw - 28px));padding:16px;background:var(--panel,#24221f);color:var(--text,#eee);border:1px solid var(--line,#45413a);border-radius:14px;box-shadow:0 16px 55px #0009}
#cm-settings-panel[hidden]{display:none}
.cm-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-size:15px;font-weight:750}
.cm-close{padding:3px 8px!important;font-size:18px!important;line-height:1}
.cm-label{display:block;font-size:11px;color:var(--muted,#aaa);margin:12px 0 7px}
.cm-options{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.cm-choice{min-width:0;padding:7px 3px!important;font-size:11px!important;border-radius:9px!important;background:var(--panel2,#333)!important;border:1px solid var(--line,#555)!important;color:var(--text,#eee)!important}
.cm-choice[aria-pressed=true]{outline:2px solid #8eae63;border-color:#8eae63!important}
.cm-theme-swatch{display:block;height:23px;border-radius:5px;margin-bottom:5px;border:1px solid #ffffff30}
.cm-piece-preview{display:block;font-size:23px;line-height:1.2;white-space:nowrap;letter-spacing:-5px;margin-bottom:4px}
.cm-volume{display:flex;align-items:center;gap:10px}
.cm-volume input{flex:1;min-width:0;accent-color:#8eae63}
.cm-volume output{width:35px;text-align:right;font-variant-numeric:tabular-nums}
body[data-cm-pieces="outline"] .piece{color:transparent!important;-webkit-text-stroke:1.25px currentColor;-webkit-text-stroke-color:var(--piece-outline,#f8f5e9);filter:drop-shadow(0 1px 1px #0008)}
body[data-cm-pieces="outline"] .piece.black{-webkit-text-stroke-color:#222}
body[data-cm-pieces="bold"] .piece{font-family:Impact,"Arial Black",system-ui,sans-serif!important;font-weight:900!important;transform:scale(1.06);text-shadow:0 2px 0 #0008,0 3px 3px #0008!important}
body[data-cm-pieces="glass"] .piece{font-family:Georgia,"Times New Roman",serif!important;filter:drop-shadow(0 1px 0 #fff8) drop-shadow(0 3px 2px #0009);transform:scale(1.08);text-shadow:0 0 5px #fff5,0 2px 2px #0009!important}
body[data-cm-theme="light"]{--bg:#edf0e9;--panel:#fff;--panel2:#e5e9df;--line:#cbd2c3;--text:#20271f;--muted:#667160;--green:#527c42;--green2:#dcebd4;background:#edf0e9!important;color:#20271f!important}
body[data-cm-theme="light"] .panel,body[data-cm-theme="light"] .analysis-sheet{background:#fff!important;border-color:#cbd2c3!important;color:#20271f}
body[data-cm-theme="light"] .tabs{background:#e2e8dc!important;border-color:#cbd2c3!important}
body[data-cm-theme="light"] .tab{color:#465341}body[data-cm-theme="light"] .tab.active{background:#c9dfbd!important;color:#20351a!important}
body[data-cm-theme="light"] textarea,body[data-cm-theme="light"] input,body[data-cm-theme="light"] select,body[data-cm-theme="light"] .move-list,body[data-cm-theme="light"] .stat,body[data-cm-theme="light"] .analysis-row{background:#f4f6f1!important;color:#20271f!important;border-color:#cbd2c3!important}
body[data-cm-theme="light"] button{color:#20271f}
body[data-cm-theme="light"] button.primary,body[data-cm-theme="light"] .primary{background:#315b3b!important;border-color:#315b3b!important;color:#fff!important}
body[data-cm-theme="light"] .tab.active{background:#315b3b!important;border-color:#315b3b!important;color:#fff!important}
body[data-cm-theme="light"] .dashboard-card.featured{background:#315b3b!important;border-color:#315b3b!important;color:#fff!important}
body[data-cm-theme="light"] .dashboard-card.featured>span:not(.card-icon){color:#eef7eb!important}
body[data-cm-theme="light"] .dashboard-card.featured .card-kicker{color:#d8efc5!important}
body[data-cm-theme="light"] .card-icon{background:#315b3b!important;color:#fff!important}
body[data-cm-theme="light"] .tag.good{background:#315b3b!important;color:#fff!important}
body[data-cm-theme="light"] .notice.good{background:#315b3b!important;color:#fff!important}
body[data-cm-theme="light"] .pill{background:#315b3b!important;color:#fff!important;border-color:#315b3b!important}
body[data-cm-theme="light"] .online-nav a,body[data-cm-theme="light"] .online-nav span{color:#20271f!important}
body[data-cm-theme="light"] .online-nav a{background:#e2e8dc!important}
body[data-cm-theme="light"] .primary:disabled{color:#fff!important;opacity:.55}
body[data-cm-theme="light"] .sq.light{background:#f0e5cf!important}body[data-cm-theme="light"] .sq.dark{background:#91ad7d!important}
body[data-cm-theme="midnight"]{--bg:#111a2a;--panel:#19263a;--panel2:#243650;--line:#354c6a;--text:#e7efff;--muted:#9aacc8;--green:#7cc6bd;--green2:#244e50;background:radial-gradient(ellipse at top,#1c3150,#101827 65%)!important;color:#e7efff!important}
body[data-cm-theme="midnight"] .panel{background:#19263a!important;border-color:#354c6a!important}
body[data-cm-theme="midnight"] .tabs,body[data-cm-theme="midnight"] .move-list,body[data-cm-theme="midnight"] textarea,body[data-cm-theme="midnight"] input,body[data-cm-theme="midnight"] select{background:#142136!important;border-color:#354c6a!important;color:#e7efff!important}
body[data-cm-theme="midnight"] .tab.active{background:#285b5c!important;color:#e5ffff!important}
body[data-cm-theme="midnight"] .sq.light{background:#d7e2e9!important}body[data-cm-theme="midnight"] .sq.dark{background:#668d9a!important}
body[data-cm-theme="plum"]{--bg:#211722;--panel:#302331;--panel2:#403044;--line:#59455b;--text:#f4eaf5;--muted:#c0aabe;--green:#d2a0cb;--green2:#623e61;background:radial-gradient(ellipse at top,#38263b,#211722 65%)!important;color:#f4eaf5!important}
body[data-cm-theme="plum"] .panel{background:#302331!important;border-color:#59455b!important}
body[data-cm-theme="plum"] .tabs,body[data-cm-theme="plum"] .move-list,body[data-cm-theme="plum"] textarea,body[data-cm-theme="plum"] input,body[data-cm-theme="plum"] select{background:#281d2c!important;border-color:#59455b!important;color:#f4eaf5!important}
body[data-cm-theme="plum"] .tab.active{background:#654466!important;color:#fff0ff!important}
body[data-cm-theme="plum"] .sq.light{background:#e9d8e4!important}body[data-cm-theme="plum"] .sq.dark{background:#987391!important}
@media(max-width:600px){#cm-settings-root{right:12px;bottom:calc(12px + env(safe-area-inset-bottom))}#cm-settings-toggle{width:44px;height:44px}#cm-settings-panel{bottom:53px}}
`;
document.head.append(style);
const root=document.createElement("div");root.id="cm-settings-root";
root.innerHTML=`<section id="cm-settings-panel" hidden aria-label="Настройки сайта">
 <div class="cm-head"><span>Настройки</span><button class="cm-choice cm-close" id="cm-close" aria-label="Закрыть">×</button></div>
 <span class="cm-label">Оформление сайта</span><div class="cm-options" id="cm-themes">
 <button class="cm-choice" data-theme="forest"><i class="cm-theme-swatch" style="background:linear-gradient(90deg,#171614 50%,#526f36 50%)"></i>Лес</button>
 <button class="cm-choice" data-theme="light"><i class="cm-theme-swatch" style="background:linear-gradient(90deg,#f1f3ef 50%,#91ad7d 50%)"></i>Светлая</button>
 <button class="cm-choice" data-theme="midnight"><i class="cm-theme-swatch" style="background:linear-gradient(90deg,#111a2a 50%,#668d9a 50%)"></i>Ночь</button>
 <button class="cm-choice" data-theme="plum"><i class="cm-theme-swatch" style="background:linear-gradient(90deg,#211722 50%,#987391 50%)"></i>Слива</button>
 </div>
 <span class="cm-label">Вид шахматных фигур</span><div class="cm-options" id="cm-pieces">
 <button class="cm-choice" data-pieces="classic"><span class="cm-piece-preview">♔♕♖</span>Классика</button>
 <button class="cm-choice" data-pieces="outline"><span class="cm-piece-preview" style="-webkit-text-stroke:1px white;color:transparent">♔♕♖</span>Контур</button>
 <button class="cm-choice" data-pieces="bold"><span class="cm-piece-preview" style="font-family:Impact,sans-serif;font-weight:900">♔♕♖</span>Графика</button>
 <button class="cm-choice" data-pieces="glass"><span class="cm-piece-preview" style="font-family:Georgia,serif;text-shadow:0 2px 3px #888">♔♕♖</span>Объём</button>
 </div>
 <span class="cm-label">Громкость звука хода</span><div class="cm-volume"><input id="cm-volume" type="range" min="0" max="100" step="5"><output id="cm-volume-value">45%</output></div>
 <div style="font-size:10px;color:var(--muted,#aaa);margin-top:7px">Настройки сохраняются на этом устройстве.</div>
 </section><button id="cm-settings-toggle" aria-label="Открыть настройки" title="Настройки">⚙</button>`;
document.body.append(root);
const panel=root.querySelector("#cm-settings-panel"),toggle=root.querySelector("#cm-settings-toggle");
toggle.addEventListener("click",()=>{panel.hidden=!panel.hidden});
root.querySelector("#cm-close").addEventListener("click",()=>panel.hidden=true);
root.querySelectorAll("[data-theme]").forEach(b=>b.addEventListener("click",()=>{settings.theme=b.dataset.theme;save();sync()}));
root.querySelectorAll("[data-pieces]").forEach(b=>b.addEventListener("click",()=>{settings.pieces=b.dataset.pieces;save();sync()}));
const range=root.querySelector("#cm-volume"),out=root.querySelector("#cm-volume-value");
range.addEventListener("input",()=>{settings.volume=Number(range.value);save();sync()});
function sync(){root.querySelectorAll("[data-theme]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.theme===settings.theme)));root.querySelectorAll("[data-pieces]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.pieces===settings.pieces)));range.value=settings.volume;out.textContent=settings.volume+"%"}
apply();sync();
window.ChessMentorSettings={getPiece,playStep,get settings(){return {...settings}}};
})();