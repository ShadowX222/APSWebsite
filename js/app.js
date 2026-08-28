const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function toast(msg){const h=$("#toastHost");if(!h)return;const d=document.createElement("div");d.className="toast";d.textContent=msg;h.appendChild(d);setTimeout(()=>d.remove(),3500)}
function esc(v){return String(v??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function currentUser(){
  let s=getJSON("aps_session",null);
  if(!s){try{s=JSON.parse(sessionStorage.getItem("aps_session")||"null")}catch(e){s=null}}
  if(!s) return null;
  const users=getUsers();
  const account=users.find(x=>x.id===s.id);
  if(!account || account.active===false) {
    localStorage.removeItem("aps_session");
    sessionStorage.removeItem("aps_session");
    return null;
  }
  return {...s,name:account.name,role:account.role,email:account.email||s.email||"",department:account.department||""};
}
function requireRole(role){const u=currentUser();if(!u||u.role!==role){location.href="../index.html";return null}return u}
function requireLogin(){const u=currentUser();if(!u){location.href="index.html";return null}return u}
function logout(){localStorage.removeItem("aps_session");sessionStorage.removeItem("aps_session");location.href=(location.pathname.includes("/admin/")||location.pathname.includes("/worker/"))?"../index.html":"index.html"}
function statusClass(s){return s.toLowerCase().replace(/\s+/g,"-")}
function priorityClass(s){return s.toLowerCase()}
function shell(user,active){
const inAdminDir=location.pathname.includes("/admin/");
const inWorkerDir=location.pathname.includes("/worker/");
const assetPrefix=(inAdminDir||inWorkerDir)?"../":"";
// Role-specific pages live inside /admin/ or /worker/ subfolders, while App and
// Settings are shared top-level pages. rootPrefix always points back to the
// app/ root; roleBase always points into this user's own subfolder (or stays
// at root for the student/staff role, whose pages live at the top level).
// Combining them correctly is what lets App/Settings be reachable from every
// role, and lets navigating away from App/Settings land back in the right place.
const rootPrefix=assetPrefix;
const roleBase=user.role==="admin"?(inAdminDir?"":"admin/"):user.role==="worker"?(inWorkerDir?"":"worker/"):"";
// NOTE: the staff/house-care role is stored as "staff" (see auth.js / data.js seed
// users). This used to be checked against a role value of "student", which never
// existed anywhere in the data model — so every staff account silently fell through
// to the worker nav block below and lost New Request / My Requests / Notifications
// entirely. Checking user.role==="admin" / "worker" first and treating everything
// else as the staff/house-care nav (the default branch) fixes that.
return `<div class="app-shell"><aside class="sidebar" id="sidebar"><div class="side-brand"><img src="${assetPrefix}assets/aps-logo.png" class="aps-logo sidebar-logo" alt="APS logo"><div><b>APS-FACILITY CARE</b><small>Maintenance System</small></div></div>
<div class="nav-label">${user.role==="admin"?"ADMINISTRATION":user.role==="worker"?"WORKER":"HOUSE & CAMPUS CARE"}</div><nav class="nav">
${user.role==="admin"?`<a class="${active==="dashboard"?"active":""}" href="${roleBase}dashboard.html"><span class="icon">⌂</span>Dashboard</a><a class="${active==="requests"?"active":""}" href="${roleBase}requests.html"><span class="icon">▣</span>All Requests</a><a class="${active==="notifications"?"active":""}" href="${roleBase}notifications.html"><span class="icon">◉</span>Notifications</a><a class="${active==="workers"?"active":""}" href="${roleBase}workers.html"><span class="icon">◉</span>Workers</a><a class="${active==="users"?"active":""}" href="${roleBase}users.html"><span class="icon">♙</span>Users & Access</a><a class="${active==="houses"?"active":""}" href="${roleBase}houses.html"><span class="icon">⌂</span>Houses</a><a class="${active==="locations"?"active":""}" href="${roleBase}locations.html"><span class="icon">⌖</span>Locations</a><a class="${active==="categories"?"active":""}" href="${roleBase}categories.html"><span class="icon">◇</span>Categories</a><a class="${active==="complaints"?"active":""}" href="${roleBase}complaints.html"><span class="icon">⚠</span>Complaints</a><a class="${active==="reports"?"active":""}" href="${roleBase}reports.html"><span class="icon">▤</span>Reports</a><a class="${active==="ratings"?"active":""}" href="${roleBase}ratings.html"><span class="icon">★</span>Ratings</a><a class="${active==="app"?"active":""}" href="${rootPrefix}app.html"><span class="icon">▣</span>App</a><a class="${active==="website"?"active":""}" href="${rootPrefix}website.html"><span class="icon">🌐</span>Website</a><a class="${active==="founders"?"active":""}" href="${rootPrefix}founders.html"><span class="icon">♛</span>Founders & Team</a><a class="${active==="settings"?"active":""}" href="${rootPrefix}settings.html"><span class="icon">⚙</span>Settings</a>`:
user.role==="worker"?`<a class="${active==="dashboard"?"active":""}" href="${roleBase}dashboard.html"><span class="icon">⌂</span>Dashboard</a><a class="${active==="tasks"?"active":""}" href="${roleBase}task.html"><span class="icon">▣</span>My Tasks</a><a class="${active==="profile"?"active":""}" href="${roleBase}profile.html"><span class="icon">●</span>Profile</a><a class="${active==="app"?"active":""}" href="${rootPrefix}app.html"><span class="icon">▣</span>App</a><a class="${active==="settings"?"active":""}" href="${rootPrefix}settings.html"><span class="icon">⚙</span>Settings</a>`:
`<a class="${active==="dashboard"?"active":""}" href="${roleBase}dashboard.html"><span class="icon">⌂</span>Dashboard</a><a class="${active==="new"?"active":""}" href="${roleBase}new-request.html"><span class="icon">＋</span>New Request</a><a class="${active==="requests"?"active":""}" href="${roleBase}requests.html"><span class="icon">▣</span>My Requests</a><a class="${active==="notifications"?"active":""}" href="${roleBase}notifications.html"><span class="icon">◉</span>Notifications</a><a class="${active==="profile"?"active":""}" href="${roleBase}profile.html"><span class="icon">●</span>Profile</a><a class="${active==="app"?"active":""}" href="${rootPrefix}app.html"><span class="icon">▣</span>App</a><a class="${active==="website"?"active":""}" href="${rootPrefix}website.html"><span class="icon">🌐</span>Website</a><a class="${active==="founders"?"active":""}" href="${rootPrefix}founders.html"><span class="icon">♛</span>Founders & Team</a><a href="#" data-toast="Help Centre: contact APS administration for urgent support."><span class="icon">?</span>Help / Support</a><a class="${active==="settings"?"active":""}" href="${rootPrefix}settings.html"><span class="icon">⚙</span>Settings</a>`}
</nav><div class="side-bottom"><button class="btn logout" onclick="logout()">↪ Logout</button></div></aside>
<main class="main"><header class="topbar"><div class="form-row"><button class="circle-btn mobile-menu" id="menuBtn">☰</button><div class="search"><span>⌕</span><input id="globalSearch" placeholder="Search requests, locations..."></div></div><div class="top-actions"><button class="circle-btn" onclick="location.href='${roleBase}${user.role==="worker"?"task.html":"notifications.html"}'">◉${getNotifications().some(n=>n.unread)?'<i class="badge-dot"></i>':""}</button><div class="avatar">${esc((user.name||"U").slice(0,1).toUpperCase())}</div></div></header><div class="content" id="pageContent"></div></main></div><div id="toastHost" class="toast-host"></div>`}
function initShell(){const u=requireLogin();if(!u)return;document.body.insertAdjacentHTML("afterbegin",shell(u,document.body.dataset.active));const m=$("#menuBtn");if(m)m.onclick=()=>$("#sidebar").classList.toggle("open");document.addEventListener("click",e=>{const t=e.target.closest("[data-toast]");if(t){e.preventDefault();toast(t.dataset.toast)}});const gs=$("#globalSearch");if(gs)gs.onkeydown=e=>{if(e.key==="Enter"&&gs.value.trim()){const inAdmin=location.pathname.includes("/admin/");const inWorker=location.pathname.includes("/worker/");const base=u.role==="admin"?(inAdmin?"":"admin/"):u.role==="worker"?(inWorker?"":"worker/"):"";location.href=base+(u.role==="worker"?"task.html":"requests.html")}}}
function statCard(label,value,icon,trend=""){return `<div class="stat"><div class="stat-head"><span>${label}</span><span class="stat-icon">${icon}</span></div><strong>${value}</strong>${trend?`<span class="trend">${trend}</span>`:""}</div>`}
// Deadline helpers — shared by dashboards, request lists and request details so
// "Due in X days / Due Tomorrow / Due Today / Overdue" is computed the same way
// everywhere instead of being re-implemented (and drifting) per page.
function deadlineInfo(r){
  if(!r.deadlineDate) return null;
  const now=new Date(); now.setHours(0,0,0,0);
  const due=new Date(r.deadlineDate+"T00:00:00");
  if(isNaN(due.getTime())) return null;
  const days=Math.round((due-now)/86400000);
  const closed=r.status==="Completed"||r.status==="Closed"||r.status==="Cancelled";
  let label,cls;
  if(closed){label="Closed";cls="due-done"}
  else if(days<0){label=`Overdue by ${Math.abs(days)} day${Math.abs(days)===1?"":"s"}`;cls="due-overdue"}
  else if(days===0){label=r.deadlineTime?`Due Today · ${r.deadlineTime}`:"Due Today";cls="due-today"}
  else if(days===1){label="Due Tomorrow";cls="due-soon"}
  else{label=`Due in ${days} days`;cls="due-future"}
  return {days,label,cls};
}
function deadlineBadge(r){const d=deadlineInfo(r);return d?`<span class="due-badge ${d.cls}">${esc(d.label)}</span>`:""}
function isOverdue(r){const d=deadlineInfo(r);return !!d && d.days<0 && d.cls==="due-overdue"}
function requestCard(r){return `<div class="request-card" onclick="location.href='request-details.html?id=${encodeURIComponent(r.id)}'"><div><h3>${esc(r.title)}</h3><div class="request-meta"><span>${esc(r.id)}</span><span>⌖ ${esc(r.location)} · ${esc(r.exactLocation)}</span><span>${esc(r.category)} → ${esc(r.subcategory)}</span></div></div><div class="form-row">${deadlineBadge(r)}<span class="priority ${priorityClass(r.priority)}">${esc(r.priority)}</span><span class="status ${statusClass(r.status)}">${esc(r.status)}</span></div></div>`}
function bindPageActions(){document.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>{const a=b.dataset.action;if(a==="new")location.href="new-request.html";if(a==="back")history.back()}))}
