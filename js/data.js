const APS_DEFAULTS={
categories:{
"Electrical":["Broken Light","Flickering Light","Power Socket","Switch Problem","Fan Not Working","Ceiling Fan","Exhaust Fan","Power Failure","Wiring Problem","Generator Problem","Other Electrical Issue"],
"Plumbing":["Leaking Tap","Broken Tap","Blocked Drain","Blocked Toilet","Water Leakage","Low Water Pressure","Pipe Damage","Water Supply Problem","Shower Problem","Other Plumbing Issue"],
"Furniture":["Broken Chair","Broken Desk","Broken Table","Broken Bed","Broken Cupboard","Broken Shelf","Door Damage","Window Damage","Furniture Replacement","Other Furniture Issue"],
"Building & Civil":["Wall Damage","Ceiling Damage","Floor Damage","Broken Tile","Roof Leakage","Door Problem","Window Problem","Paint Damage","Glass Damage","Other Building Issue"],
"Cleaning & Sanitation":["Dirty Classroom","Washroom Cleaning","Waste Collection","Garbage Problem","Drain Cleaning","Bad Smell","Pest Problem","General Cleaning","Other Cleaning Issue"],
"IT & Technology":["Computer Not Working","Projector Problem","Smart Board Problem","Wi-Fi Problem","Network Problem","Printer Problem","CCTV Problem","Speaker Problem","Other IT Issue"],
"Grounds & Sports":["Field Damage","Goal Post Problem","Cricket Pitch","Football Field","Basketball Court","Volleyball Court","Flood Lights","Grass / Landscaping","Tree Problem","Other Grounds Issue"],
"Laundry":["Washing Machine","Dryer","Water Supply","Drainage","Electrical Problem","Ironing Equipment","Cleaning Problem","Other Laundry Issue"],
"Masjid":["Light","Fan","AC","Water","Wudu Area","Carpet","Cleaning","Sound System","Door / Window","Other Masjid Issue"],
"Kitchen & Dining":["Kitchen Equipment","Refrigerator","Freezer","Stove","Sink","Water Supply","Dining Furniture","Cleaning","Electrical","Other Kitchen Issue"],
"Safety & Security":["Broken Lock","Door Security","CCTV","Emergency Light","Fire Equipment","Security Gate","Fence Damage","Other Security Issue"],
"Other":["General Maintenance","Unknown Problem","Other"]},
locations:["Sir Syed House","Liaquat House","Jinnah House","Iqbal House","Nishtar House","Sultan Tipu Shaheed","Sardar Bahadur","Classrooms","Laboratories","Library","Computer Lab","Science Lab","Lecture Rooms","Admin Block","Principal Office","Vice Principal Office","Accounts Office","Reception","Staff Offices","Main Hall","Auditorium","Dining Hall","Laundry","Masjid","Medical Room","Common Rooms","Football Field","Cricket Ground","Basketball Court","Volleyball Court","Athletics Area","Main Ground","Gardens",
"Staff Colony — Teacher Homes","Staff Colony — Class Four Staff Homes","Staff Colony — Housemaster Homes","Staff Colony — Vice Principal Home",
"Principal Home",
"Shuhada Block — PTI Homes","Shuhada Block — DDSA Talal Lodhi"],
// Staff/campus residential areas shown as a dedicated, nested picker (see
// getResidentialAreas()) in addition to the flat `locations` list above, so
// the reporting wizard can either show a flat list or a grouped one depending
// on the page. Principal Home is intentionally its own top-level group and
// is NOT nested under Staff Colony — Principal Home sits outside APS/Staff
// Colony administratively.
residentialAreas:[
{group:"Staff Colony",items:["Teacher Homes","Class Four Staff Homes","Housemaster Homes","Vice Principal Home"]},
{group:"Principal Home",items:["Principal Home"]},
{group:"Shuhada Block",items:["PTIs","DDSA Talal Lodhi"]}
],
houses:[
{id:"SSH",name:"Sir Syed House",short:"SSH",rooms:9,office:["House Office"],facilities:["Shanks","Toilets","Shower Area","Common Area"],houseMasters:["Mr. Wajid Ali"],houseTutors:["Mr. Syed Taimoor Ali Shah"],houseBearers:["Nazakat Hussain"]},
{id:"LH",name:"Liaquat House",short:"LH",rooms:9,office:["House Office"],facilities:["Shanks","Toilets","Shower Area","Common Area"],houseMasters:["Mr. Iftikhar Ali Shah"],houseTutors:["Mr. Attique-ur-Rehman"],houseBearers:["Firdous"]},
{id:"JH",name:"Jinnah House",short:"JH",rooms:9,office:["House Office"],facilities:["Shanks","Toilets","Shower Area","Common Area"],houseMasters:["Mr. Sajjad Khan"],houseTutors:["Mr. Asim Shahzad"],houseBearers:["Khursheed"]},
{id:"IH",name:"Iqbal House",short:"IH",rooms:9,office:["House Office"],facilities:["Shanks","Toilets","Shower Area","Common Area"],houseMasters:["Mr. Shams Uz Zaman"],houseTutors:["Mr. Abdullah Haroon"],houseBearers:["Waheed"]},
{id:"NH",name:"Nishtar House",short:"NH",rooms:22,office:["Dr. Noorullah HM Office","Mr. Raheel Office"],facilities:["Shanks","Toilets","Shower Area","Common Area"],houseMasters:["Dr. Noorullah","Mr. Raheel"],houseTutors:["Mr. Raheel"],houseBearers:["Humayun Khan"]},
{id:"STH",name:"Sultan Tipu Shaheed",short:"STH",rooms:21,office:["House Office"],facilities:["Shanks","Toilets","Shower Area","Common Area"],houseMasters:["Mr. Naseer Ud Din Mehmood"],houseTutors:["Mr. Jawad"],houseBearers:["Rafique"]},
{id:"SBH",name:"Sardar Bahadur",short:"SBH",rooms:21,office:["House Office"],facilities:["Shanks","Toilets","Shower Area","Common Area"],houseMasters:["Mr. Ishaq Ali Raza"],houseTutors:["Mr. Syed Rashid"],houseBearers:["Sajjad Khan"]}],
workers:[
{id:"w1",name:"Ali Khan",department:"Electrical Technician",rating:4.8,completed:48,pending:3,avgTime:"3.2h",active:true},
{id:"w2",name:"Shahzad Ahmed",department:"Plumber",rating:4.6,completed:39,pending:2,avgTime:"4.1h",active:true},
{id:"w3",name:"Muhammad Khan",department:"General Maintenance",rating:4.7,completed:56,pending:4,avgTime:"5.0h",active:true},
{id:"w4",name:"Rashid Ali",department:"Carpenter",rating:4.5,completed:31,pending:1,avgTime:"6.3h",active:true}],
requests:[
{id:"APS-2026-00120",title:"Broken Ceiling Light",category:"Electrical",subcategory:"Broken Light",location:"Jinnah House",exactLocation:"Room 12",description:"Ceiling light is not working.",priority:"High",submittedBy:"Ahmed",submittedAt:"2026-08-19",deadlineDate:"2026-08-25",deadlineTime:"04:00 PM",status:"In Progress",assignedWorker:"Ali Khan",adminNotes:"Replacement LED prepared.",workerNotes:"Diagnosed faulty driver.",images:[],completionImages:[],rating:null,ratingComment:""},
{id:"APS-2026-00121",title:"Leaking Tap",category:"Plumbing",subcategory:"Leaking Tap",location:"Liaquat House",exactLocation:"Washroom 1",description:"Tap has been leaking continuously.",priority:"Medium",submittedBy:"Hamza",submittedAt:"2026-08-20",deadlineDate:"2026-08-23",deadlineTime:"05:00 PM",status:"Pending",assignedWorker:null,adminNotes:"",workerNotes:"",images:[],completionImages:[],rating:null,ratingComment:""},
{id:"APS-2026-00122",title:"Broken Study Chair",category:"Furniture",subcategory:"Broken Chair",location:"Nishtar House",exactLocation:"Common Room",description:"Chair leg is damaged and unsafe.",priority:"High",submittedBy:"Bilal",submittedAt:"2026-08-20",status:"Assigned",assignedWorker:"Rashid Ali",adminNotes:"",workerNotes:"",images:[],completionImages:[],rating:null,ratingComment:""},
{id:"APS-2026-00123",title:"Wi-Fi Problem",category:"IT & Technology",subcategory:"Wi-Fi Problem",location:"Computer Lab",exactLocation:"Lab A",description:"Wireless network unavailable.",priority:"High",submittedBy:"Staff",submittedAt:"2026-08-21",status:"Completed",assignedWorker:"Ali Khan",adminNotes:"Network equipment checked.",workerNotes:"Access point restarted.",images:[],completionImages:[],rating:5,ratingComment:"Resolved quickly."},
{id:"APS-2026-00124",title:"Washroom Cleaning",category:"Cleaning & Sanitation",subcategory:"Washroom Cleaning",location:"Sir Syed House",exactLocation:"Washroom 2",description:"Washroom requires cleaning and sanitation.",priority:"Medium",submittedBy:"Usman",submittedAt:"2026-08-21",status:"Pending",assignedWorker:null,adminNotes:"",workerNotes:"",images:[],completionImages:[],rating:null,ratingComment:""}],
notifications:[
{title:"Request APS-2026-00120 is in progress.",time:"Today, 10:20 AM",unread:true},
{title:"Request APS-2026-00123 has been completed.",time:"Yesterday, 4:10 PM",unread:false},
{title:"Please rate your completed maintenance service.",time:"Yesterday, 4:12 PM",unread:true}]
};
const APS_PREBUILT_USERS=[
{id:"ADM-001",name:"AbdulMohidJadoon",email:"abdulmohidjadoon@aps.local",username:"AbdulMohidJadoon",passwordHash:"ff0ac4bb5b9d3169cde025a0024db0cd4deae16a9133a479b2b67f039f85df68",role:"admin",department:"Main Developer",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"ADM-002",name:"Administrator",email:"admin@aps.local",username:"admin",passwordHash:"f4e9c919441c5fa9aae4acbe6a014d3b033e4dd282080378a75829735c3099c1",role:"admin",department:"IT Administration",active:true,createdAt:"2026-08-23T00:00:00.000Z"},
{id:"USR-SSH-001",name:"Mr. Wajid Ali",username:"WajidAli",role:"staff",house:"SSH",houseRole:"House Master",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-SBH-001",name:"Mr. Ishaq Ali Raza",username:"IshaqAliRaza",role:"staff",house:"SBH",houseRole:"House Master",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-STH-001",name:"Mr. Naseer Ud Din Mehmood",username:"NaseerUdDinMehmood",role:"staff",house:"STH",houseRole:"House Master",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-NH-001",name:"Dr. Noorullah",username:"DrNoorullah",role:"staff",house:"NH",houseRole:"House Master",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-NH-002",name:"Mr. Raheel",username:"MrRaheel",role:"staff",house:"NH",houseRole:"House Master / House Tutor",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-JH-001",name:"Mr. Sajjad Khan",username:"SajjadKhan",role:"staff",house:"JH",houseRole:"House Master",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-IH-001",name:"Mr. Shams Uz Zaman",username:"ShamsUzZaman",role:"staff",house:"IH",houseRole:"House Master",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-LH-001",name:"Mr. Iftikhar Ali Shah",username:"IftikharAliShah",role:"staff",house:"LH",houseRole:"House Master",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-SSH-002",name:"Mr. Syed Taimoor Ali Shah",username:"SyedTaimoorAliShah",role:"staff",house:"SSH",houseRole:"House Tutor",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-LH-002",name:"Mr. Syed Rashid",username:"SyedRashid",role:"staff",house:"LH",houseRole:"House Tutor",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-STH-002",name:"Mr. Jawad",username:"Jawad",role:"staff",house:"STH",houseRole:"House Tutor",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-NH-003",name:"Mr. Raheel",username:"RaheelTutor",role:"staff",house:"NH",houseRole:"House Tutor",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-JH-002",name:"Mr. Asim Shahzad",username:"AsimShahzad",role:"staff",house:"JH",houseRole:"House Tutor",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-IH-002",name:"Mr. Abdullah Haroon",username:"AbdullahHaroon",role:"staff",house:"IH",houseRole:"House Tutor",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-LH-003",name:"Mr. Attique-ur-Rehman",username:"AttiqueUrRehman",role:"staff",house:"LH",houseRole:"House Tutor",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-SSH-003",name:"Nazakat Hussain",username:"NazakatHussain",role:"staff",house:"SSH",houseRole:"House Bearer",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-SBH-002",name:"Sajjad Khan",username:"SajjadKhanBearer",role:"staff",house:"SBH",houseRole:"House Bearer",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-STH-003",name:"Rafique",username:"Rafique",role:"staff",house:"STH",houseRole:"House Bearer",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-NH-004",name:"Humayun Khan",username:"HumayunKhan",role:"staff",house:"NH",houseRole:"House Bearer",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-JH-003",name:"Khursheed",username:"Khursheed",role:"staff",house:"JH",houseRole:"House Bearer",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-IH-003",name:"Waheed",username:"Waheed",role:"staff",house:"IH",houseRole:"House Bearer",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"USR-LH-004",name:"Firdous",username:"Firdous",role:"staff",house:"LH",houseRole:"House Bearer",active:true,createdAt:"2026-08-22T00:00:00.000Z"},
{id:"WRK-001",name:"Ali Khan",email:"alikhan@aps.local",username:"AliKhan",passwordHash:"c6cab02ac4ec0b764dfb67964cef5507651ddb4294843444206bbe333bac86d4",role:"worker",department:"Electrical Technician",active:true,createdAt:"2026-08-22T00:00:00.000Z"}];
// Demo worker sign-in: username "AliKhan", password "Worker@123", Access Type "Worker".
// Previously there was no login account for any worker at all — the "worker"
// role existed in the code (redirects, nav, requireRole checks) but nobody
// could actually sign in as one. This seeds one real worker account so the
// worker role is testable end-to-end; admins can create more from Users & Access.
function seedUsers(){
 const existing=getJSON("aps_users",[]);
 const byId=new Map(existing.map(x=>[x.id,x]));
 APS_PREBUILT_USERS.forEach(x=>{if(!byId.has(x.id))byId.set(x.id,x)});
 setJSON("aps_users",[...byId.values()]);
}

function seedData(){
 // First run: seed everything fresh.
 if(!localStorage.getItem("aps_categories")) localStorage.setItem("aps_categories",JSON.stringify(APS_DEFAULTS.categories));
 if(!localStorage.getItem("aps_locations")) localStorage.setItem("aps_locations",JSON.stringify(APS_DEFAULTS.locations));
 if(!localStorage.getItem("aps_workers")) localStorage.setItem("aps_workers",JSON.stringify(APS_DEFAULTS.workers));
 if(!localStorage.getItem("aps_requests")) localStorage.setItem("aps_requests",JSON.stringify(APS_DEFAULTS.requests));
 if(!localStorage.getItem("aps_notifications")) localStorage.setItem("aps_notifications",JSON.stringify(APS_DEFAULTS.notifications));
 // Upgrade path: an install that already has data (e.g. an earlier version of
 // this app) keeps every existing category/location/record exactly as-is —
 // we only ever ADD the newly introduced defaults (Staff Colony, Principal
 // Home, Shuhada Block, any new issue categories) that are missing, so no
 // existing user data or customization is ever deleted or overwritten here.
 else{
   try{
     const locs=getJSON("aps_locations",[]);
     const missingLocs=APS_DEFAULTS.locations.filter(l=>!locs.includes(l));
     if(missingLocs.length) setJSON("aps_locations",[...locs,...missingLocs]);
     const cats=getJSON("aps_categories",{});
     let catsChanged=false;
     Object.keys(APS_DEFAULTS.categories).forEach(k=>{if(!cats[k]){cats[k]=APS_DEFAULTS.categories[k];catsChanged=true}});
     if(catsChanged) setJSON("aps_categories",cats);
   }catch(e){/* never let a migration failure block startup */}
 }
}
function getJSON(k,f){try{const v=JSON.parse(localStorage.getItem(k));return v===null||v===undefined?f:v}catch(e){return f}}
function setJSON(k,v){localStorage.setItem(k,JSON.stringify(v))}
seedData();
seedUsers();
function getRequests(){return getJSON("aps_requests",[])}
function saveRequest(r){const a=getRequests();a.unshift(r);setJSON("aps_requests",a);return r}
function updateRequest(id,patch){const a=getRequests();const i=a.findIndex(x=>x.id===id);if(i<0)return null;a[i]={...a[i],...patch};setJSON("aps_requests",a);return a[i]}
function deleteRequest(id){setJSON("aps_requests",getRequests().filter(x=>x.id!==id))}
function getWorkers(){return getJSON("aps_workers",[])}
function saveWorkers(v){setJSON("aps_workers",v)}
function saveWorker(w){const a=getWorkers();a.push(w);setJSON("aps_workers",a);return w}
function getCategories(){return getJSON("aps_categories",{})}
function saveCategories(v){setJSON("aps_categories",v)}
function getLocations(){return getJSON("aps_locations",[])}
function saveLocations(v){setJSON("aps_locations",v)}
function getNotifications(){return getJSON("aps_notifications",[])}
function addNotification(title){const a=getNotifications();a.unshift({title,time:"Just now",unread:true});setJSON("aps_notifications",a)}
function getUsers(){return getJSON("aps_users",[])}
function saveUsers(users){setJSON("aps_users",users)}
function hasAdmin(){return getUsers().some(u=>u.role==="admin"&&u.active!==false)}
function makeRequestId(){const y=new Date().getFullYear();const n=getRequests().map(r=>parseInt((r.id||"").split("-").pop())).filter(Number.isFinite);return `APS-${y}-${String((n.length?Math.max(...n):0)+1).padStart(5,"0")}`}

function clearSampleData(){localStorage.removeItem("aps_requests")}
function saveRequests(v){setJSON("aps_requests",v)}
function nextRequestId(){return makeRequestId()}


function getPasswordResetRequests(){return getJSON("aps_password_reset_requests",[])}
function savePasswordResetRequest(r){const a=getPasswordResetRequests();a.unshift(r);setJSON("aps_password_reset_requests",a);return r}
function updatePasswordResetRequest(id,patch){const a=getPasswordResetRequests();const i=a.findIndex(x=>x.id===id);if(i<0)return null;a[i]={...a[i],...patch};setJSON("aps_password_reset_requests",a);return a[i]}

// --- Complaints ---------------------------------------------------------
// A complaint is raised by a requester against a completed/closed task or
// its assigned worker. Kept as its own store (separate from the request
// itself) so the full complaint history survives even if a request is later
// reopened, reassigned, or its status changes again.
function getComplaints(){return getJSON("aps_complaints",[])}
function saveComplaint(c){const a=getComplaints();a.unshift(c);setJSON("aps_complaints",a);return c}
function updateComplaint(id,patch){const a=getComplaints();const i=a.findIndex(x=>x.id===id);if(i<0)return null;a[i]={...a[i],...patch};setJSON("aps_complaints",a);return a[i]}
function makeComplaintId(){const y=new Date().getFullYear();const n=getComplaints().map(c=>parseInt((c.id||"").split("-").pop())).filter(Number.isFinite);return `CMP-${y}-${String((n.length?Math.max(...n):0)+1).padStart(4,"0")}`}
