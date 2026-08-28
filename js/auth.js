async function passwordHash(password){
  if(window.crypto?.subtle){
    const bytes=new TextEncoder().encode(password);
    const digest=await crypto.subtle.digest("SHA-256",bytes);
    return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,"0")).join("");
  }
  let h=2166136261; for(let i=0;i<password.length;i++){h^=password.charCodeAt(i);h=Math.imul(h,16777619)} return "fallback-"+(h>>>0).toString(16);
}
function redirectForRole(role){
  return role==="admin"?"admin/dashboard.html":role==="worker"?"worker/dashboard.html":"dashboard.html";
}
async function login(username,password,role,remember){
  const key=String(username||"").trim().toLowerCase();
  if(!key || !password || !role) return false;
  const hash=await passwordHash(password);
  const user=getUsers().find(u=>{
    const loginName=String(u.username||"").toLowerCase();
    const email=String(u.email||"").toLowerCase();
    return (loginName===key||email===key) && u.role===role && u.active!==false && u.passwordHash===hash;
  });
  if(!user) return false;
  const session={id:user.id,username:user.username,email:user.email||"",role:user.role,name:user.name,department:user.department||"",house:user.house||"",houseRole:user.houseRole||""};
  sessionStorage.setItem("aps_session",JSON.stringify(session));
  if(remember)localStorage.setItem("aps_session",JSON.stringify(session));
  else localStorage.removeItem("aps_session");
  return true;
}
if(location.pathname.endsWith("index.html")||location.pathname.endsWith("/")){
  const f=$("#loginForm");
  $("#togglePassword")?.addEventListener("click",()=>{const p=$("#password");p.type=p.type==="password"?"text":"password";$("#togglePassword").textContent=p.type==="password"?"Show":"Hide"});
  $("#forgotBtn")?.addEventListener("click",openForgotPasswordModal);
  f?.addEventListener("submit",async e=>{
    e.preventDefault();
    const submit=f.querySelector("button[type=submit]");
    const restore=()=>{submit.disabled=false;submit.classList.remove("loading");submit.innerHTML='Sign In <span>→</span>'};
    submit.disabled=true; submit.classList.add("loading"); submit.innerHTML='<span class="spinner"></span>Signing in…';
    try{
      const ok=await login($("#username").value,$("#password").value,$("#role").value,$("#remember").checked);
      if(!ok){toast("Sign in failed. Check your credentials and access type.");restore();return}
      location.href=redirectForRole($("#role").value);
    }catch(err){
      console.error("Sign in error:",err);
      toast("Something went wrong signing in. Please try again.");
      restore();
    }
  });
}

// Forgot Password (pre-login). The person is not authenticated yet, so we
// cannot let them set a new password directly here — instead we verify their
// full name against the registered account, then file a password-reset
// request an administrator reviews and actions (the same request queue and
// admin screen already used for in-app "forgot my password" requests from
// Settings). This keeps the flow real and functional without inventing a
// way to reset a password with nothing but an unauthenticated form post.
function openForgotPasswordModal(){
  const host=$("#forgotModal");
  if(!host) return;
  host.innerHTML=`<div class="modal">
    <div class="modal-head"><div><p class="eyebrow">ACCOUNT RECOVERY</p><h2>Forgot your password?</h2></div><button type="button" class="close" id="fpClose">×</button></div>
    <p class="muted">Enter your full name and the username or email on your APS account. An administrator will verify your identity and reset your password.</p>
    <form id="forgotForm" class="stack">
      <label>Full Name<input id="fpName" required placeholder="Name as registered by APS administration"></label>
      <label>Username or Registered Email<input id="fpContact" required placeholder="Your username or email"></label>
      <button class="btn primary full" type="submit">Send Reset Request</button>
    </form>
    <p class="muted" id="fpResult" style="margin-top:10px"></p>
  </div>`;
  host.classList.add("show");
  const close=()=>{host.classList.remove("show");host.innerHTML=""};
  $("#fpClose").onclick=close;
  host.onclick=e=>{if(e.target===host)close()};
  $("#forgotForm").onsubmit=e=>{
    e.preventDefault();
    const name=$("#fpName").value.trim();
    const contact=$("#fpContact").value.trim().toLowerCase();
    const user=getUsers().find(u=>{
      const sameName=String(u.name||"").trim().toLowerCase()===name.toLowerCase();
      const sameContact=String(u.username||"").toLowerCase()===contact||String(u.email||"").toLowerCase()===contact;
      return sameName && sameContact && u.active!==false;
    });
    if(!user){
      $("#fpResult").textContent="We couldn't match those details to an active APS account. Please check with your APS administrator.";
      return;
    }
    const pending=getPasswordResetRequests().find(r=>r.userId===user.id&&r.status==="Pending");
    if(pending){
      $("#fpResult").textContent="A reset request for this account is already pending administrator review.";
      return;
    }
    savePasswordResetRequest({id:"PR-"+Date.now(),userId:user.id,name:user.name,username:user.username,email:user.email||"",role:user.role,department:user.department||"",house:user.house||"",reason:"Forgot password (submitted from the sign-in screen).",status:"Pending",createdAt:new Date().toLocaleString()});
    $("#forgotForm").innerHTML="";
    $("#fpResult").textContent=`Request submitted. An APS administrator will verify your identity and reset the password for "${user.name}". You'll be able to sign in again once it's reset.`;
  };
}
