import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInAnonymously } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getDatabase, ref, query, orderByChild, endAt, limitToFirst, limitToLast, onChildAdded, get, remove, push, set } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCjGYElAvOoVOVbfW7z1B95BSOp-AiId1s",
  authDomain: "chessmentor-abbc2.firebaseapp.com",
  databaseURL: "https://chessmentor-abbc2-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "chessmentor-abbc2",
  storageBucket: "chessmentor-abbc2.firebasestorage.app",
  messagingSenderId: "249726578144",
  appId: "1:249726578144:web:a00e12e4ebb41d8ce44f85"
};

const host = document.createElement("div");
host.id = "chess-mentor-global-chat";
document.body.append(host);
const root = host.attachShadow({ mode: "open" });
root.innerHTML = `
<style>
:host{all:initial}
*{box-sizing:border-box}
.launch{position:fixed;z-index:2147483000;right:22px;bottom:22px;border:1px solid #718f4d;border-radius:999px;background:#526f36;color:#fff;padding:12px 18px;font:600 14px/1.2 system-ui,sans-serif;box-shadow:0 5px 22px #0007;cursor:pointer;display:flex;align-items:center;gap:8px}
.launch:hover{background:#638343}
.launch .dot{width:7px;height:7px;border-radius:50%;background:#c9e6a4}
.panel{position:fixed;z-index:2147483000;right:22px;bottom:82px;width:min(370px,calc(100vw - 24px));height:min(490px,calc(100dvh - 112px));min-height:290px;background:#24221f;color:#e8e6e3;border:1px solid #4b473e;border-radius:12px;box-shadow:0 12px 42px #0009;display:none;overflow:hidden;font:14px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}
.panel.open{display:flex;flex-direction:column}
.head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:#302e29;border-bottom:1px solid #464239}
.heading{font-weight:700;font-size:15px}.sub{font-size:11px;color:#b1ad9f;margin-top:2px}
.close{border:0;background:transparent;color:#ddd8cd;font-size:23px;line-height:1;padding:2px 6px;cursor:pointer}
.messages{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:11px;display:flex;flex-direction:column;gap:8px;background:#1b1a17}
.msg{max-width:90%;align-self:flex-start;background:#302e29;border-radius:9px;padding:7px 10px;overflow-wrap:anywhere}
.msg.own{align-self:flex-end;background:#35452c}
.meta{display:flex;gap:8px;color:#b5c29e;font-size:10px;margin-bottom:3px}
.body{white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px;color:#f0eee9}
.empty{color:#aaa69e;font-size:12px;padding:6px}
.foot{padding:10px;border-top:1px solid #464239;background:#24221f}
.form{display:flex;gap:7px}
.input{min-width:0;flex:1;width:100%;border:1px solid #514c42;border-radius:7px;background:#171614;color:#eee;padding:10px;font:13px system-ui,sans-serif;outline:none}
.input:focus{border-color:#829e5c}
.send{border:1px solid #698b46;border-radius:7px;background:#526f36;color:white;padding:0 12px;font:600 12px system-ui,sans-serif;cursor:pointer}
.send:disabled{opacity:.5;cursor:default}
.status{font-size:10px;color:#aaa69e;margin-top:6px;min-height:14px}
@media(max-width:600px){.launch{right:14px;bottom:14px;padding:11px 15px}.panel{right:12px;bottom:70px;width:calc(100vw - 24px);height:min(470px,calc(100dvh - 88px))}}
</style>
<button class="launch" type="button" aria-expanded="false" aria-label="Открыть общий чат"><span class="dot"></span>Общий чат</button>
<section class="panel" aria-label="Общий чат Chess Mentor">
 <header class="head"><div><div class="heading">Общий чат</div><div class="sub">Лобби Chess Mentor</div></div><button class="close" type="button" aria-label="Закрыть чат">×</button></header>
 <div class="messages" aria-live="polite"><div class="empty">Подключаемся к чату…</div></div>
 <div class="foot"><form class="form"><input class="input" maxlength="500" placeholder="Написать сообщение…" autocomplete="off" aria-label="Сообщение"><button class="send" type="submit">Отправить</button></form><div class="status">Не публикуй личные данные.</div></div>
</section>`;
const $ = selector => root.querySelector(selector);
const launch = $(".launch"), panel = $(".panel"), messages = $(".messages"), input = $(".input"), sendButton = $(".send"), status = $(".status");
function setStatus(message, error=false){status.textContent=message;status.style.color=error?"#ffaaaa":"#aaa69e"}
const CHAT_TTL_MS=24*60*60*1000;
async function cleanupExpiredMessages(){
 const cutoff=Date.now()-CHAT_TTL_MS;
 while(true){
  const oldMessages=query(ref(database,"globalChat"),orderByChild("at"),endAt(cutoff),limitToFirst(100));
  const snapshot=await get(oldMessages);
  if(!snapshot.exists())break;
  const removals=[];
  snapshot.forEach(child=>removals.push(remove(child.ref)));
  if(!removals.length)break;
  await Promise.all(removals);
  if(snapshot.numChildren()<100)break;
 }
}
function openChat(open=true){panel.classList.toggle("open",open);launch.setAttribute("aria-expanded",String(open));if(open)input.focus()}
launch.addEventListener("click",()=>openChat(!panel.classList.contains("open")));
$(".close").addEventListener("click",()=>openChat(false));
function addMessage(data,user){
 if(messages.firstElementChild?.classList.contains("empty"))messages.replaceChildren();
 const item=document.createElement("article");item.className="msg"+(data.uid===user.uid?" own":"");
 const meta=document.createElement("div");meta.className="meta";
 const name=document.createElement("strong");name.textContent=String(data.name||"Игрок").slice(0,24);
 const time=document.createElement("span");time.textContent=new Date(Number(data.at)||Date.now()).toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"});
 const body=document.createElement("div");body.className="body";body.textContent=String(data.text||"").slice(0,500);
 meta.append(name,time);item.append(meta,body);messages.append(item);messages.scrollTop=messages.scrollHeight;
 while(messages.children.length>80)messages.firstElementChild.remove();
}
let database=null,currentUser=null,lastSentAt=0;
async function start(){
 try{
  const app=getApps().length?getApp():initializeApp(firebaseConfig);
  const auth=getAuth(app);database=getDatabase(app);
  onAuthStateChanged(auth,async user=>{
   if(!user){try{await signInAnonymously(auth)}catch(error){setStatus("Ошибка авторизации: "+error.message,true)}return}
   if(currentUser?.uid===user.uid)return;
   currentUser=user;
   try{await cleanupExpiredMessages()}catch(error){console.warn("Не удалось очистить старые сообщения общего чата:",error)}
   const nickname=localStorage.getItem("chess-mentor-nickname")||"Игрок";
   const messageQuery=query(ref(database,"globalChat"),orderByChild("at"),limitToLast(60));
   onChildAdded(messageQuery,snapshot=>{
    const value=snapshot.val();if(value&&typeof value.text==="string")addMessage(value,user);
   },error=>setStatus("Ошибка загрузки: "+error.message,true));
   setStatus("Подключено · Ты: "+nickname);
  },error=>setStatus("Ошибка авторизации: "+error.message,true));
 }catch(error){setStatus("Чат недоступен: "+error.message,true)}
}
$(".form").addEventListener("submit",async event=>{
 event.preventDefault();
 if(!database||!currentUser){setStatus("Подключаем чат…");return}
 const text=input.value.trim().slice(0,500);if(!text)return;
 const now=Date.now();if(now-lastSentAt<1200){setStatus("Подожди немного перед следующим сообщением.");return}
 sendButton.disabled=true;
 try{
  const name=(localStorage.getItem("chess-mentor-nickname")||"Игрок").trim().slice(0,24)||"Игрок";
  await set(push(ref(database,"globalChat")),{uid:currentUser.uid,name,text,at:now});
  input.value="";lastSentAt=now;setStatus("Сообщение отправлено.");
 }catch(error){setStatus("Не удалось отправить: "+error.message,true)}
 finally{sendButton.disabled=false;input.focus()}
});
if(location.hash==="#chat")openChat(true);
start();
