import { useState, useEffect, useMemo, useRef } from "react";
import {
  Search, UserPlus, FilePlus, Printer, Pill, ClipboardList, Users,
  FlaskConical, ChevronDown, X, Plus, Trash2, ArrowLeft, Stethoscope,
  Phone, MapPin, Upload, Check, AlertCircle, Save, Loader2, Calendar,
  FileText, Database, Eye
} from "lucide-react";

/* ---------------------------------------------------------------- */
/* Design tokens                                                     */
/* ---------------------------------------------------------------- */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600;8..60,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

:root{
  --bg:#F7F7F4;
  --surface:#FFFFFF;
  --ink:#1B1B1D;
  --muted:#71716D;
  --line:#E4E4DF;
  --primary:#2C2C2F;
  --primary-dark:#171719;
  --primary-soft:#EDEDE9;
  --accent:#6E2B2B;
  --accent-soft:#F3E8E7;
  --font-display:'Source Serif 4','Noto Sans Bengali',Georgia,serif;
  --font-ui:'Inter','Noto Sans Bengali',sans-serif;
  --font-body:'Inter','Noto Sans Bengali',sans-serif;
  --font-mono:'JetBrains Mono',monospace;
}
.rxk *{box-sizing:border-box;}
.rxk{font-family:var(--font-body);color:var(--ink);}
.rxk input, .rxk textarea, .rxk select{
  font-family:var(--font-body);
  border:1px solid var(--line);
  background:var(--surface);
  border-radius:8px;
  padding:8px 10px;
  font-size:14px;
  color:var(--ink);
  outline:none;
  width:100%;
}
.rxk input:focus, .rxk textarea:focus, .rxk select:focus{
  border-color:var(--primary);
  box-shadow:0 0 0 3px var(--primary-soft);
}
.rxk button{font-family:var(--font-ui);cursor:pointer;}
.rxk-btn-primary{
  background:var(--primary);color:#fff;border:none;border-radius:8px;
  padding:9px 16px;font-weight:600;font-size:14px;display:inline-flex;
  align-items:center;gap:6px;transition:background .15s;
}
.rxk-btn-primary:hover{background:var(--primary-dark);}
.rxk-btn-primary:disabled{opacity:.5;cursor:not-allowed;}
.rxk-btn-ghost{
  background:transparent;color:var(--primary-dark);border:1px solid var(--line);
  border-radius:8px;padding:8px 14px;font-weight:600;font-size:14px;
  display:inline-flex;align-items:center;gap:6px;transition:.15s;
}
.rxk-btn-ghost:hover{background:var(--primary-soft);border-color:var(--primary);}
.rxk-card{
  background:var(--surface);border:1px solid var(--line);border-radius:14px;
}
.rxk-label{
  font-size:11.5px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;
  color:var(--muted);margin-bottom:5px;display:block;
}
.rxk-nav-btn{
  display:flex;align-items:center;gap:10px;width:100%;text-align:left;
  padding:10px 12px;border-radius:10px;border:none;background:transparent;
  color:#C9C9C4;font-size:14px;font-weight:500;transition:.15s;
}
.rxk-nav-btn:hover{background:rgba(255,255,255,.08);}
.rxk-nav-btn.active{background:var(--surface);color:var(--primary-dark);font-weight:700;}
.rxk-scroll::-webkit-scrollbar{width:8px;height:8px;}
.rxk-scroll::-webkit-scrollbar-thumb{background:var(--line);border-radius:8px;}

@media print{
  body *{visibility:hidden;}
  .rxk-print-area, .rxk-print-area *{visibility:visible;}
  .rxk-print-area{position:absolute;top:0;left:0;width:100%;margin:0;padding:0;}
  .rxk-no-print{display:none !important;}
}
`;

/* ---------------------------------------------------------------- */
/* Seed data                                                         */
/* ---------------------------------------------------------------- */
const RAW_MEDS = [
["Paracetamol","Napa","Beximco Pharmaceuticals Ltd.","500 mg","Tablet"],
["Paracetamol","Napa","Beximco Pharmaceuticals Ltd.","120 mg/5 ml","Syrup"],
["Paracetamol","Napa Extend","Beximco Pharmaceuticals Ltd.","665 mg","Tablet (Extended Release)"],
["Paracetamol","Napa One","Beximco Pharmaceuticals Ltd.","1000 mg","Tablet"],
["Paracetamol","Ace","Square Pharmaceuticals PLC","500 mg","Tablet"],
["Paracetamol","Ace","Square Pharmaceuticals PLC","120 mg/5 ml","Oral Suspension"],
["Paracetamol","Fast","ACME Laboratories Ltd.","500 mg","Tablet"],
["Paracetamol","Reset","Incepta Pharmaceuticals Ltd.","500 mg","Tablet"],
["Paracetamol","Xcel","ACI Limited","500 mg","Tablet"],
["Paracetamol","Renova","Opsonin Pharma Ltd.","500 mg","Tablet"],
["Omeprazole","Seclo","Square Pharmaceuticals PLC","20 mg","Capsule (Enteric Coated)"],
["Omeprazole","Seclo","Square Pharmaceuticals PLC","40 mg","Capsule (Enteric Coated)"],
["Omeprazole","Losectil","Eskayef Pharmaceuticals Ltd.","20 mg","Capsule (Enteric Coated)"],
["Omeprazole","Omep","Aristopharma Ltd.","20 mg","Capsule (Enteric Coated)"],
["Omeprazole","PPI","ACME Laboratories Ltd.","20 mg","Capsule (Enteric Coated)"],
["Omeprazole","Presec","UniMed UniHealth Pharmaceuticals Ltd.","20 mg","Capsule (Enteric Coated)"],
["Omeprazole","Xeldrin","ACI Limited","20 mg","Capsule (Enteric Coated)"],
["Azithromycin Dihydrate","Azithrocin","Beximco Pharmaceuticals Ltd.","500 mg","Tablet"],
["Azithromycin Dihydrate","Zimax","Square Pharmaceuticals PLC","250 mg","Capsule"],
["Azithromycin Dihydrate","Zimax","Square Pharmaceuticals PLC","500 mg","Tablet"],
["Azithromycin Dihydrate","Azin","ACME Laboratories Ltd.","500 mg","Tablet"],
["Azithromycin Dihydrate","Zithrin","Renata PLC","500 mg","Tablet"],
["Azithromycin Dihydrate","Azee","Guardian Healthcare Ltd.","500 mg","Tablet"],
["Amoxicillin Trihydrate","Moxacil","Square Pharmaceuticals PLC","250 mg","Capsule"],
["Amoxicillin Trihydrate","Moxacil","Square Pharmaceuticals PLC","500 mg","Capsule"],
["Amoxicillin Trihydrate","Mox","Astra Biopharmaceuticals Ltd.","500 mg","Capsule"],
["Amoxicillin Trihydrate","Amoxicon","Medicon Pharmaceuticals Ltd.","500 mg","Capsule"],
["Amoxicillin Trihydrate","Tycil","Beximco Pharmaceuticals Ltd.","500 mg","Capsule"],
["Amoxicillin Trihydrate","Amotid","Biopharma Limited","500 mg","Capsule"],
["Amoxicillin + Clavulanic Acid","Moxaclav","Square Pharmaceuticals PLC","875 mg+125 mg","Tablet"],
["Amoxicillin + Clavulanic Acid","Tyclav","Beximco Pharmaceuticals Ltd.","500 mg+125 mg","Tablet"],
["Ciprofloxacin","Beuflox","Incepta Pharmaceuticals Ltd.","500 mg","Tablet"],
["Ciprofloxacin","Beuflox","Incepta Pharmaceuticals Ltd.","250 mg","Tablet"],
["Ciprofloxacin","Civox","Popular Pharmaceuticals Ltd.","500 mg","Tablet"],
["Ciprofloxacin","Cipro","Apollo Pharmaceutical Ltd.","500 mg","Tablet"],
["Amlodipine Besilate","Amdocal","Beximco Pharmaceuticals Ltd.","5 mg","Tablet"],
["Amlodipine Besilate","Amdocal","Beximco Pharmaceuticals Ltd.","10 mg","Tablet"],
["Amlodipine Besilate","Amlopin","ACME Laboratories Ltd.","5 mg","Tablet"],
["Amlodipine Besilate","Camlodin","Square Pharmaceuticals PLC","5 mg","Tablet"],
["Amlodipine Besilate","Amlovas","Popular Pharmaceuticals Ltd.","5 mg","Tablet"],
["Amlodipine Besilate","Cardipin","Renata PLC","5 mg","Tablet"],
["Amlodipine Besilate","Cab","ACI Limited","5 mg","Tablet"],
["Metformin Hydrochloride","Comet","Square Pharmaceuticals PLC","500 mg","Tablet"],
["Metformin Hydrochloride","Comet","Square Pharmaceuticals PLC","850 mg","Tablet"],
["Metformin Hydrochloride","Comet XR","Square Pharmaceuticals PLC","500 mg","Tablet (Extended Release)"],
["Metformin Hydrochloride","Metform","ACI Limited","500 mg","Tablet"],
["Metformin Hydrochloride","Glucomet","Aristopharma Ltd.","500 mg","Tablet"],
["Metformin Hydrochloride","Bigmet","Renata PLC","500 mg","Tablet"],
["Metformin Hydrochloride","Informet","Beximco Pharmaceuticals Ltd.","500 mg","Tablet"],
["Metformin Hydrochloride","Daomin","ACME Laboratories Ltd.","500 mg","Tablet"],
["Losartan Potassium","Acusan","Concord Pharmaceuticals Ltd.","50 mg","Tablet"],
["Losartan Potassium","Lopo","Biopharma Limited","50 mg","Tablet"],
["Losartan Potassium","Lopo","Biopharma Limited","25 mg","Tablet"],
["Cetirizine Hydrochloride","Alatin","Concord Pharmaceuticals Ltd.","10 mg","Tablet"],
["Montelukast Sodium","Brocast","Concord Pharmaceuticals Ltd.","10 mg","Tablet"],
["Montelukast Sodium","Brocast","Concord Pharmaceuticals Ltd.","5 mg","Chewable Tablet"]
];

function buildSeedMedicines(){
  return RAW_MEDS.map((m,i)=>({
    id:"MED-"+String(i+1).padStart(5,"0"),
    generic:m[0], brand:m[1], company:m[2], strength:m[3], form:m[4]
  }));
}

const SEED_DOCTOR = {
  id:"DOC-1",
  name:"Dr. Rahim Uddin",
  nameBn:"ডা. রহিম উদ্দিন",
  degrees:"MBBS, BCS (Health), FCPS (Medicine)",
  reg:"A-12345",
  specialty:"Medicine Specialist",
  chamber:"City Medical Chamber, Dhanmondi, Dhaka",
  phone:"01700-000000"
};

const SEED_PATIENTS = [
  {id:"PT-0001", nameEn:"Md. Karim Mia", nameBn:"মোঃ করিম মিয়া", age:"45", gender:"Male", phone:"01711-111111", address:"Mirpur, Dhaka", createdAt:Date.now()},
  {id:"PT-0002", nameEn:"Rehana Begum", nameBn:"রেহানা বেগম", age:"32", gender:"Female", phone:"01822-222222", address:"Uttara, Dhaka", createdAt:Date.now()},
];

/* ---------------------------------------------------------------- */
/* Storage helpers                                                   */
/* ---------------------------------------------------------------- */
async function safeGet(key){
  try{ const r = await window.storage.get(key, true); return r ? r.value : null; }
  catch(e){ return null; }
}
async function safeSet(key, dataObj){
  try{ await window.storage.set(key, JSON.stringify(dataObj), true); return true; }
  catch(e){ console.error("storage set failed", key, e); return false; }
}

function uid(prefix){
  return prefix + "-" + Date.now().toString(36).toUpperCase() + Math.floor(Math.random()*900+100);
}
function nextPatientId(patients){
  let n = patients.length, id;
  do{ n++; id = "PT-" + String(n).padStart(4,"0"); } while(patients.some(p=>p.id===id));
  return id;
}
function nextDoctorId(doctors){
  let n = doctors.length, id;
  do{ n++; id = "DOC-" + n; } while(doctors.some(d=>d.id===id));
  return id;
}
function fmtDate(ts){
  const d = new Date(ts);
  return d.toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' });
}

/* ---------------------------------------------------------------- */
/* Small reusable bits                                                */
/* ---------------------------------------------------------------- */
function StatCard({label, value, icon:Icon}){
  return (
    <div className="rxk-card" style={{padding:"14px 16px", display:"flex", alignItems:"center", gap:12, minWidth:150}}>
      <div style={{width:38,height:38,borderRadius:10,background:"var(--primary-soft)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
        <Icon size={18} color="var(--primary-dark)"/>
      </div>
      <div>
        <div style={{fontSize:22,fontWeight:600,fontFamily:"var(--font-display)",lineHeight:1.1}}>{value}</div>
        <div style={{fontSize:12,color:"var(--muted)"}}>{label}</div>
      </div>
    </div>
  );
}

function Toast({message, type}){
  if(!message) return null;
  const bg = type==="error" ? "var(--accent-soft)" : "var(--primary-soft)";
  const fg = type==="error" ? "var(--accent)" : "var(--primary-dark)";
  return (
    <div className="rxk-no-print" style={{position:"fixed", top:16, right:16, zIndex:200, background:bg, color:fg, padding:"10px 16px", borderRadius:10, fontSize:13.5, fontWeight:600, display:"flex", alignItems:"center", gap:8, boxShadow:"0 6px 20px rgba(0,0,0,.12)"}}>
      {type==="error" ? <AlertCircle size={16}/> : <Check size={16}/>}
      {message}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Main App                                                           */
/* ---------------------------------------------------------------- */
export default function App(){
  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [activeDoctorId, setActiveDoctorId] = useState(null);
  const [view, setView] = useState("patients");
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [viewingRxId, setViewingRxId] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  function notify(message, type="ok"){
    setToast({message, type});
    if(toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(()=>setToast(null), 2600);
  }

  useEffect(()=>{
    (async ()=>{
      const [docsRaw, patsRaw, medsRaw, rxsRaw] = await Promise.all([
        safeGet("rxkhata:doctors"),
        safeGet("rxkhata:patients"),
        safeGet("rxkhata:medicines"),
        safeGet("rxkhata:prescriptions"),
      ]);

      let docsData = docsRaw ? JSON.parse(docsRaw) : null;
      if(!docsData || !docsData.length){ docsData = [SEED_DOCTOR]; await safeSet("rxkhata:doctors", docsData); }

      let patsData = patsRaw ? JSON.parse(patsRaw) : null;
      if(!patsData){ patsData = SEED_PATIENTS; await safeSet("rxkhata:patients", patsData); }

      let medsData = medsRaw ? JSON.parse(medsRaw) : null;
      if(!medsData || !medsData.length){ medsData = buildSeedMedicines(); await safeSet("rxkhata:medicines", medsData); }

      let rxsData = rxsRaw ? JSON.parse(rxsRaw) : [];

      setDoctors(docsData);
      setPatients(patsData);
      setMedicines(medsData);
      setPrescriptions(rxsData);
      setActiveDoctorId(docsData[0]?.id || null);
      setLoading(false);
    })();
  },[]);

  const persistPatients = async (next) => { setPatients(next); const ok = await safeSet("rxkhata:patients", next); if(!ok) notify("Could not save patient data","error"); };
  const persistDoctors = async (next) => { setDoctors(next); const ok = await safeSet("rxkhata:doctors", next); if(!ok) notify("Could not save doctor data","error"); };
  const persistMedicines = async (next) => { setMedicines(next); const ok = await safeSet("rxkhata:medicines", next); if(!ok) notify("Could not save medicine data","error"); };
  const persistPrescriptions = async (next) => { setPrescriptions(next); const ok = await safeSet("rxkhata:prescriptions", next); if(!ok) notify("Could not save prescription","error"); };

  const activeDoctor = doctors.find(d=>d.id===activeDoctorId) || doctors[0] || null;
  const viewingRx = prescriptions.find(r=>r.id===viewingRxId) || null;

  if(loading){
    return (
      <div className="rxk" style={{minHeight:520, display:"flex", alignItems:"center", justifyContent:"center", background:"var(--bg)", fontFamily:"var(--font-ui)"}}>
        <style>{CSS}</style>
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10,color:"var(--muted)"}}>
          <Loader2 size={28} className="rxk-spin" style={{animation:"spin 1s linear infinite"}}/>
          <style>{`@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style>
          Loading Doc's Point…
        </div>
      </div>
    );
  }

  return (
    <div className="rxk" style={{minHeight:640, background:"var(--bg)", display:"flex"}}>
      <style>{CSS}</style>
      <Toast message={toast?.message} type={toast?.type}/>

      {viewingRx && (
        <PrescriptionPad
          rx={viewingRx}
          patient={patients.find(p=>p.id===viewingRx.patientId)}
          doctor={doctors.find(d=>d.id===viewingRx.doctorId)}
          onBack={()=>setViewingRxId(null)}
        />
      )}

      {!viewingRx && (
        <>
          <Sidebar view={view} setView={(v)=>{setView(v); setSelectedPatientId(null);}} />
          <div style={{flex:1, minWidth:0, display:"flex", flexDirection:"column"}}>
            <TopBar
              doctors={doctors}
              activeDoctor={activeDoctor}
              setActiveDoctorId={setActiveDoctorId}
              view={view}
            />
            <div className="rxk-scroll" style={{flex:1, overflowY:"auto", padding:"22px 28px 40px"}}>
              {view==="patients" && !selectedPatientId && (
                <PatientsView
                  patients={patients}
                  prescriptions={prescriptions}
                  onAdd={async(p)=>{ await persistPatients([...patients,p]); notify("Patient added"); }}
                  onOpen={(id)=>setSelectedPatientId(id)}
                  onNewRx={(id)=>{ setSelectedPatientId(id); setView("newRx"); }}
                  medsCount={medicines.length}
                  rxCount={prescriptions.length}
                />
              )}

              {view==="patients" && selectedPatientId && (
                <PatientProfile
                  patient={patients.find(p=>p.id===selectedPatientId)}
                  prescriptions={prescriptions.filter(r=>r.patientId===selectedPatientId).sort((a,b)=>b.date-a.date)}
                  doctors={doctors}
                  onBack={()=>setSelectedPatientId(null)}
                  onNewRx={()=>setView("newRx")}
                  onOpenRx={(id)=>setViewingRxId(id)}
                />
              )}

              {view==="newRx" && (
                <NewPrescriptionView
                  patients={patients}
                  medicines={medicines}
                  doctor={activeDoctor}
                  preselectedPatientId={selectedPatientId}
                  onAddPatient={async(p)=>{ await persistPatients([...patients,p]); return p; }}
                  onCancel={()=>{ setView("patients"); setSelectedPatientId(null); }}
                  onSave={async(rx)=>{
                    await persistPrescriptions([...prescriptions, rx]);
                    notify("Prescription generated");
                    setSelectedPatientId(null);
                    setViewingRxId(rx.id);
                  }}
                />
              )}

              {view==="history" && (
                <HistoryView
                  prescriptions={[...prescriptions].sort((a,b)=>b.date-a.date)}
                  patients={patients}
                  doctors={doctors}
                  onOpen={(id)=>setViewingRxId(id)}
                />
              )}

              {view==="meds" && (
                <MedicinesView
                  medicines={medicines}
                  onAdd={async(m)=>{ await persistMedicines([...medicines,m]); notify("Medicine added"); }}
                  onImport={async(list)=>{ await persistMedicines([...medicines,...list]); notify(list.length+" medicines imported"); }}
                />
              )}

              {view==="doctors" && (
                <DoctorsView
                  doctors={doctors}
                  activeDoctorId={activeDoctorId}
                  onSelect={setActiveDoctorId}
                  onAdd={async(d)=>{ await persistDoctors([...doctors,d]); notify("Doctor pad added"); }}
                  onDelete={async(id)=>{
                    if(doctors.length<=1){ notify("At least one doctor pad is required","error"); return; }
                    const next = doctors.filter(d=>d.id!==id);
                    await persistDoctors(next);
                    if(activeDoctorId===id) setActiveDoctorId(next[0].id);
                    notify("Doctor pad removed");
                  }}
                />
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Sidebar & TopBar                                                   */
/* ---------------------------------------------------------------- */
function Sidebar({view, setView}){
  const items = [
    {key:"patients", label:"Patients", icon:Users},
    {key:"newRx", label:"New Prescription", icon:FilePlus},
    {key:"history", label:"Rx History", icon:ClipboardList},
    {key:"meds", label:"Medicine Database", icon:Pill},
    {key:"doctors", label:"Doctor Pads", icon:Stethoscope},
  ];
  return (
    <div className="rxk-no-print" style={{width:230, flexShrink:0, background:"var(--primary-dark)", padding:"20px 14px", display:"flex", flexDirection:"column", gap:4}}>
      <div style={{display:"flex", alignItems:"center", gap:9, padding:"4px 8px 20px"}}>
        <div style={{width:34,height:34,borderRadius:9,background:"var(--accent)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"var(--font-display)",fontWeight:700,fontSize:17}}>℞</div>
        <div>
          <div style={{color:"#fff",fontFamily:"var(--font-display)",fontWeight:700,fontSize:17,lineHeight:1.1,letterSpacing:".01em"}}>Doc's Point</div>
          <div style={{color:"#8E8E88",fontSize:10.5,letterSpacing:".02em"}}>প্রেসক্রিপশন সফটওয়্যার</div>
        </div>
      </div>
      {items.map(it=>(
        <button key={it.key} className={"rxk-nav-btn"+(view===it.key?" active":"")} onClick={()=>setView(it.key)}>
          <it.icon size={16}/> {it.label}
        </button>
      ))}
      <div style={{flex:1}}/>
      <div style={{color:"#77776F", fontSize:10.5, padding:"10px 8px", lineHeight:1.4}}>
        Prototype software — verify medicine and patient data before clinical use.
      </div>
    </div>
  );
}

function TopBar({doctors, activeDoctor, setActiveDoctorId, view}){
  const titles = {
    patients:"Patients", newRx:"New Prescription", history:"Prescription History",
    meds:"Medicine Database", doctors:"Doctor Pads"
  };
  return (
    <div className="rxk-no-print" style={{display:"flex", alignItems:"center", justifyContent:"space-between", padding:"16px 28px", borderBottom:"1px solid var(--line)", background:"var(--surface)"}}>
      <div style={{fontFamily:"var(--font-display)", fontWeight:600, fontSize:20}}>{titles[view]}</div>
      <div style={{display:"flex", alignItems:"center", gap:14}}>
        <div style={{fontSize:12.5, color:"var(--muted)", display:"flex", alignItems:"center", gap:6}}>
          <Calendar size={14}/> {fmtDate(Date.now())}
        </div>
        <div style={{position:"relative"}}>
          <select
            value={activeDoctor?.id || ""}
            onChange={e=>setActiveDoctorId(e.target.value)}
            style={{appearance:"none", paddingRight:30, fontWeight:600, fontSize:13.5, minWidth:200}}
          >
            {doctors.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
          <ChevronDown size={14} style={{position:"absolute", right:9, top:10, pointerEvents:"none", color:"var(--muted)"}}/>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Patients                                                           */
/* ---------------------------------------------------------------- */
function PatientsView({patients, prescriptions, onAdd, onOpen, onNewRx, medsCount, rxCount}){
  const [q, setQ] = useState("");
  const [showForm, setShowForm] = useState(false);

  const filtered = useMemo(()=>{
    const query = q.trim().toLowerCase();
    if(!query) return patients;
    return patients.filter(p =>
      p.id.toLowerCase().includes(query) ||
      (p.nameEn||"").toLowerCase().includes(query) ||
      (p.nameBn||"").includes(q.trim()) ||
      (p.phone||"").includes(q.trim())
    );
  },[patients,q]);

  return (
    <div>
      <div style={{display:"flex", gap:14, marginBottom:20, flexWrap:"wrap"}}>
        <StatCard label="Total Patients" value={patients.length} icon={Users}/>
        <StatCard label="Prescriptions Issued" value={rxCount} icon={ClipboardList}/>
        <StatCard label="Medicines in Database" value={medsCount} icon={Pill}/>
      </div>

      <div style={{display:"flex", gap:10, marginBottom:16, alignItems:"center"}}>
        <div style={{position:"relative", flex:1, maxWidth:420}}>
          <Search size={15} style={{position:"absolute", left:10, top:10, color:"var(--muted)"}}/>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by ID, name (English/বাংলা) or phone…" style={{paddingLeft:32}}/>
        </div>
        <button className="rxk-btn-primary" onClick={()=>setShowForm(s=>!s)}>
          <UserPlus size={16}/> Add Patient
        </button>
      </div>

      {showForm && <AddPatientForm patients={patients} onCancel={()=>setShowForm(false)} onAdd={(p)=>{ onAdd(p); setShowForm(false); }} />}

      <div className="rxk-card" style={{overflow:"hidden", marginTop:16}}>
        <table style={{width:"100%", borderCollapse:"collapse", fontSize:13.5}}>
          <thead>
            <tr style={{background:"var(--bg)", textAlign:"left"}}>
              {["ID","Name","Age / Gender","Phone","Actions"].map(h=>(
                <th key={h} style={{padding:"10px 14px", fontSize:11.5, color:"var(--muted)", textTransform:"uppercase", letterSpacing:".04em", fontWeight:600, borderBottom:"1px solid var(--line)"}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length===0 && (
              <tr><td colSpan={5} style={{padding:24, textAlign:"center", color:"var(--muted)"}}>No patients found.</td></tr>
            )}
            {filtered.map(p=>(
              <tr key={p.id} style={{borderBottom:"1px solid var(--line)"}}>
                <td style={{padding:"10px 14px", fontFamily:"var(--font-mono)", fontSize:12.5}}>{p.id}</td>
                <td style={{padding:"10px 14px", cursor:"pointer"}} onClick={()=>onOpen(p.id)}>
                  <div style={{fontWeight:600}}>{p.nameEn}</div>
                  <div style={{fontSize:12.5, color:"var(--muted)"}}>{p.nameBn}</div>
                </td>
                <td style={{padding:"10px 14px"}}>{p.age} / {p.gender}</td>
                <td style={{padding:"10px 14px"}}>{p.phone}</td>
                <td style={{padding:"10px 14px"}}>
                  <div style={{display:"flex", gap:8}}>
                    <button className="rxk-btn-ghost" style={{padding:"5px 10px"}} onClick={()=>onOpen(p.id)}><Eye size={13}/> View</button>
                    <button className="rxk-btn-ghost" style={{padding:"5px 10px"}} onClick={()=>onNewRx(p.id)}><FilePlus size={13}/> New Rx</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AddPatientForm({patients, onAdd, onCancel}){
  const [nameEn, setNameEn] = useState("");
  const [nameBn, setNameBn] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Male");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  function submit(){
    if(!nameEn.trim() && !nameBn.trim()) return;
    const p = { id:nextPatientId(patients), nameEn:nameEn.trim(), nameBn:nameBn.trim(), age, gender, phone, address, createdAt:Date.now() };
    onAdd(p);
  }

  return (
    <div className="rxk-card" style={{padding:18, marginBottom:6}}>
      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:14}}>
        <div>
          <label className="rxk-label">Name (English)</label>
          <input value={nameEn} onChange={e=>setNameEn(e.target.value)} placeholder="e.g. Md. Karim Mia"/>
        </div>
        <div>
          <label className="rxk-label">নাম (বাংলা)</label>
          <input value={nameBn} onChange={e=>setNameBn(e.target.value)} placeholder="যেমনঃ মোঃ করিম মিয়া" style={{fontFamily:"var(--font-ui)"}}/>
        </div>
        <div>
          <label className="rxk-label">Age</label>
          <input value={age} onChange={e=>setAge(e.target.value)} placeholder="e.g. 45"/>
        </div>
        <div>
          <label className="rxk-label">Gender</label>
          <select value={gender} onChange={e=>setGender(e.target.value)}>
            <option>Male</option><option>Female</option><option>Other</option>
          </select>
        </div>
        <div>
          <label className="rxk-label">Phone</label>
          <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="01XXX-XXXXXX"/>
        </div>
        <div>
          <label className="rxk-label">Address</label>
          <input value={address} onChange={e=>setAddress(e.target.value)} placeholder="Area, District"/>
        </div>
      </div>
      <div style={{display:"flex", gap:10, marginTop:16}}>
        <button className="rxk-btn-primary" onClick={submit} disabled={!nameEn.trim() && !nameBn.trim()}><Save size={15}/> Save Patient</button>
        <button className="rxk-btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}

function PatientProfile({patient, prescriptions, doctors, onBack, onNewRx, onOpenRx}){
  if(!patient) return null;
  return (
    <div>
      <button className="rxk-btn-ghost" style={{marginBottom:16}} onClick={onBack}><ArrowLeft size={14}/> Back to patients</button>
      <div className="rxk-card" style={{padding:20, marginBottom:20, display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:14}}>
        <div>
          <div style={{fontFamily:"var(--font-mono)", fontSize:12, color:"var(--muted)"}}>{patient.id}</div>
          <div style={{fontSize:21, fontWeight:600, fontFamily:"var(--font-display)"}}>{patient.nameEn}</div>
          <div style={{fontSize:15, color:"var(--muted)"}}>{patient.nameBn}</div>
          <div style={{display:"flex", gap:16, marginTop:10, fontSize:13, color:"var(--muted)"}}>
            <span>{patient.age} yrs · {patient.gender}</span>
            <span style={{display:"flex",alignItems:"center",gap:4}}><Phone size={13}/>{patient.phone}</span>
            <span style={{display:"flex",alignItems:"center",gap:4}}><MapPin size={13}/>{patient.address}</span>
          </div>
        </div>
        <button className="rxk-btn-primary" onClick={onNewRx}><FilePlus size={16}/> New Prescription</button>
      </div>

      <div style={{fontWeight:700, fontFamily:"var(--font-ui)", marginBottom:10}}>Prescription History ({prescriptions.length})</div>
      {prescriptions.length===0 && <div style={{color:"var(--muted)", fontSize:13.5}}>No prescriptions yet for this patient.</div>}
      <div style={{display:"flex", flexDirection:"column", gap:8}}>
        {prescriptions.map(rx=>{
          const doc = doctors.find(d=>d.id===rx.doctorId);
          return (
            <div key={rx.id} className="rxk-card" style={{padding:14, display:"flex", justifyContent:"space-between", alignItems:"center", cursor:"pointer"}} onClick={()=>onOpenRx(rx.id)}>
              <div>
                <div style={{fontWeight:600, fontSize:13.5}}>{fmtDate(rx.date)} · {doc?.name || "—"}</div>
                <div style={{fontSize:12.5, color:"var(--muted)"}}>{rx.meds.length} medicine(s) · {rx.tests.filter(t=>t.test).length} test result(s)</div>
              </div>
              <Printer size={16} color="var(--muted)"/>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* New Prescription                                                    */
/* ---------------------------------------------------------------- */
function NewPrescriptionView({patients, medicines, doctor, preselectedPatientId, onAddPatient, onSave, onCancel}){
  const [patientId, setPatientId] = useState(preselectedPatientId || "");
  const [patientQuery, setPatientQuery] = useState("");
  const [showPatientList, setShowPatientList] = useState(false);
  const [quickAdd, setQuickAdd] = useState(false);

  const [complaints, setComplaints] = useState("");
  const [tests, setTests] = useState([{test:"", result:""}]);
  const [rxMeds, setRxMeds] = useState([]);
  const [medQuery, setMedQuery] = useState("");
  const [advice, setAdvice] = useState("");
  const [followUp, setFollowUp] = useState("");

  const selectedPatient = patients.find(p=>p.id===patientId);

  const patientMatches = useMemo(()=>{
    const q = patientQuery.trim().toLowerCase();
    if(!q) return [];
    return patients.filter(p =>
      p.id.toLowerCase().includes(q) || (p.nameEn||"").toLowerCase().includes(q) || (p.nameBn||"").includes(patientQuery.trim())
    ).slice(0,6);
  },[patients, patientQuery]);

  const medMatches = useMemo(()=>{
    const q = medQuery.trim().toLowerCase();
    if(!q) return [];
    return medicines.filter(m =>
      m.generic.toLowerCase().includes(q) || m.brand.toLowerCase().includes(q)
    ).slice(0,8);
  },[medicines, medQuery]);

  function addTestRow(){ setTests([...tests, {test:"", result:""}]); }
  function updateTest(i, field, val){ const next=[...tests]; next[i][field]=val; setTests(next); }
  function removeTest(i){ setTests(tests.filter((_,idx)=>idx!==i)); }

  function addMed(m){
    setRxMeds([...rxMeds, { medId:m.id, brand:m.brand, generic:m.generic, strength:m.strength, form:m.form, dosage:"1+0+1", duration:"5 days", instruction:"After meal" }]);
    setMedQuery("");
  }
  function updateMed(i, field, val){ const next=[...rxMeds]; next[i][field]=val; setRxMeds(next); }
  function removeMed(i){ setRxMeds(rxMeds.filter((_,idx)=>idx!==i)); }

  function submit(){
    if(!selectedPatient || rxMeds.length===0 || !doctor) return;
    const rx = {
      id: uid("RX"),
      patientId: selectedPatient.id,
      doctorId: doctor.id,
      date: Date.now(),
      complaints,
      tests: tests.filter(t=>t.test.trim()),
      meds: rxMeds,
      advice,
      followUp,
    };
    onSave(rx);
  }

  return (
    <div style={{maxWidth:920}}>
      {!selectedPatient && (
        <div className="rxk-card" style={{padding:18, marginBottom:18}}>
          <label className="rxk-label">Select Patient</label>
          <div style={{position:"relative", maxWidth:420}}>
            <Search size={15} style={{position:"absolute", left:10, top:10, color:"var(--muted)"}}/>
            <input
              value={patientQuery}
              onChange={e=>{ setPatientQuery(e.target.value); setShowPatientList(true); }}
              placeholder="Search by ID or name (English/বাংলা)…"
              style={{paddingLeft:32}}
            />
            {showPatientList && patientMatches.length>0 && (
              <div className="rxk-card" style={{position:"absolute", top:40, left:0, right:0, zIndex:20, maxHeight:220, overflowY:"auto"}}>
                {patientMatches.map(p=>(
                  <div key={p.id} style={{padding:"9px 12px", cursor:"pointer", borderBottom:"1px solid var(--line)", fontSize:13.5}}
                    onClick={()=>{ setPatientId(p.id); setShowPatientList(false); setPatientQuery(""); }}>
                    <b>{p.nameEn}</b> <span style={{color:"var(--muted)"}}>{p.nameBn}</span>
                    <div style={{fontSize:11.5, color:"var(--muted)", fontFamily:"var(--font-mono)"}}>{p.id}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div style={{marginTop:10}}>
            <button className="rxk-btn-ghost" onClick={()=>setQuickAdd(s=>!s)}><UserPlus size={14}/> Add new patient</button>
          </div>
          {quickAdd && (
            <div style={{marginTop:12}}>
              <AddPatientForm patients={patients} onCancel={()=>setQuickAdd(false)} onAdd={async(p)=>{ await onAddPatient(p); setPatientId(p.id); setQuickAdd(false); }} />
            </div>
          )}
        </div>
      )}

      {selectedPatient && (
        <>
          <div className="rxk-card" style={{padding:14, marginBottom:18, display:"flex", justifyContent:"space-between", alignItems:"center"}}>
            <div>
              <b>{selectedPatient.nameEn}</b> <span style={{color:"var(--muted)"}}>{selectedPatient.nameBn}</span>
              <div style={{fontSize:12, color:"var(--muted)"}}>{selectedPatient.id} · {selectedPatient.age} yrs · {selectedPatient.gender}</div>
            </div>
            <button className="rxk-btn-ghost" onClick={()=>setPatientId("")}>Change patient</button>
          </div>

          <div className="rxk-card" style={{padding:18, marginBottom:18}}>
            <label className="rxk-label">Chief Complaints / History</label>
            <textarea rows={2} value={complaints} onChange={e=>setComplaints(e.target.value)} placeholder="Type in English or বাংলা…" style={{fontFamily:"var(--font-ui)"}}/>
          </div>

          <div className="rxk-card" style={{padding:18, marginBottom:18}}>
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10}}>
              <label className="rxk-label" style={{marginBottom:0}}>Test Results</label>
              <button className="rxk-btn-ghost" style={{padding:"5px 10px"}} onClick={addTestRow}><Plus size={13}/> Add Row</button>
            </div>
            {tests.map((t,i)=>(
              <div key={i} style={{display:"flex", gap:8, marginBottom:8}}>
                <input placeholder="Test name (e.g. Fasting Blood Sugar)" value={t.test} onChange={e=>updateTest(i,"test",e.target.value)}/>
                <input placeholder="Result (e.g. 6.2 mmol/L)" value={t.result} onChange={e=>updateTest(i,"result",e.target.value)}/>
                <button onClick={()=>removeTest(i)} style={{background:"transparent", border:"none", color:"var(--muted)"}}><Trash2 size={15}/></button>
              </div>
            ))}
          </div>

          <div className="rxk-card" style={{padding:18, marginBottom:18}}>
            <label className="rxk-label">℞ Medicines</label>
            <div style={{position:"relative", marginBottom:12}}>
              <Search size={15} style={{position:"absolute", left:10, top:10, color:"var(--muted)"}}/>
              <input value={medQuery} onChange={e=>setMedQuery(e.target.value)} placeholder="Search by generic or brand name…" style={{paddingLeft:32}}/>
              {medMatches.length>0 && (
                <div className="rxk-card" style={{position:"absolute", top:40, left:0, right:0, zIndex:20, maxHeight:260, overflowY:"auto"}}>
                  {medMatches.map(m=>(
                    <div key={m.id} style={{padding:"9px 12px", cursor:"pointer", borderBottom:"1px solid var(--line)", fontSize:13.5}} onClick={()=>addMed(m)}>
                      <b>{m.brand}</b> <span style={{color:"var(--muted)"}}>— {m.generic}, {m.strength}, {m.form}</span>
                      <div style={{fontSize:11.5, color:"var(--muted)"}}>{m.company}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {rxMeds.length===0 && <div style={{color:"var(--muted)", fontSize:13, textAlign:"center", padding:"14px 0"}}>No medicines added yet. Search above to add.</div>}

            <div style={{display:"flex", flexDirection:"column", gap:10}}>
              {rxMeds.map((m,i)=>(
                <div key={i} style={{border:"1px solid var(--line)", borderRadius:10, padding:12}}>
                  <div style={{display:"flex", justifyContent:"space-between", marginBottom:8}}>
                    <div><b>{i+1}. {m.brand}</b> <span style={{color:"var(--muted)", fontSize:12.5}}>({m.generic}, {m.strength}, {m.form})</span></div>
                    <button onClick={()=>removeMed(i)} style={{background:"transparent", border:"none", color:"var(--muted)"}}><Trash2 size={15}/></button>
                  </div>
                  <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8}}>
                    <div><label className="rxk-label">Dosage</label><input value={m.dosage} onChange={e=>updateMed(i,"dosage",e.target.value)} placeholder="1+0+1"/></div>
                    <div><label className="rxk-label">Duration</label><input value={m.duration} onChange={e=>updateMed(i,"duration",e.target.value)} placeholder="7 days"/></div>
                    <div><label className="rxk-label">Instruction</label><input value={m.instruction} onChange={e=>updateMed(i,"instruction",e.target.value)} placeholder="After meal"/></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rxk-card" style={{padding:18, marginBottom:18}}>
            <div style={{display:"grid", gridTemplateColumns:"2fr 1fr", gap:16}}>
              <div>
                <label className="rxk-label">Advice</label>
                <textarea rows={3} value={advice} onChange={e=>setAdvice(e.target.value)} placeholder="General advice — English or বাংলা…" style={{fontFamily:"var(--font-ui)"}}/>
              </div>
              <div>
                <label className="rxk-label">Follow-up Date</label>
                <input type="date" value={followUp} onChange={e=>setFollowUp(e.target.value)}/>
              </div>
            </div>
          </div>

          <div style={{display:"flex", gap:10}}>
            <button className="rxk-btn-primary" onClick={submit} disabled={rxMeds.length===0}><FilePlus size={16}/> Save &amp; Generate Prescription</button>
            <button className="rxk-btn-ghost" onClick={onCancel}>Cancel</button>
          </div>
        </>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* History                                                             */
/* ---------------------------------------------------------------- */
function HistoryView({prescriptions, patients, doctors, onOpen}){
  const [q, setQ] = useState("");
  const filtered = useMemo(()=>{
    const query = q.trim().toLowerCase();
    if(!query) return prescriptions;
    return prescriptions.filter(rx=>{
      const p = patients.find(pt=>pt.id===rx.patientId);
      if(!p) return false;
      return p.id.toLowerCase().includes(query) || (p.nameEn||"").toLowerCase().includes(query) || (p.nameBn||"").includes(q.trim());
    });
  },[prescriptions, patients, q]);

  return (
    <div>
      <div style={{position:"relative", maxWidth:420, marginBottom:16}}>
        <Search size={15} style={{position:"absolute", left:10, top:10, color:"var(--muted)"}}/>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by patient ID or name…" style={{paddingLeft:32}}/>
      </div>
      <div className="rxk-card" style={{overflow:"hidden"}}>
        <table style={{width:"100%", borderCollapse:"collapse", fontSize:13.5}}>
          <thead>
            <tr style={{background:"var(--bg)", textAlign:"left"}}>
              {["Date","Patient","Doctor","Medicines","Action"].map(h=>(
                <th key={h} style={{padding:"10px 14px", fontSize:11.5, color:"var(--muted)", textTransform:"uppercase", letterSpacing:".04em", fontWeight:600, borderBottom:"1px solid var(--line)"}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length===0 && <tr><td colSpan={5} style={{padding:24, textAlign:"center", color:"var(--muted)"}}>No prescriptions found.</td></tr>}
            {filtered.map(rx=>{
              const p = patients.find(pt=>pt.id===rx.patientId);
              const d = doctors.find(doc=>doc.id===rx.doctorId);
              return (
                <tr key={rx.id} style={{borderBottom:"1px solid var(--line)", cursor:"pointer"}} onClick={()=>onOpen(rx.id)}>
                  <td style={{padding:"10px 14px"}}>{fmtDate(rx.date)}</td>
                  <td style={{padding:"10px 14px"}}>
                    <div style={{fontWeight:600}}>{p?.nameEn || "Unknown"}</div>
                    <div style={{fontSize:11.5, color:"var(--muted)", fontFamily:"var(--font-mono)"}}>{p?.id}</div>
                  </td>
                  <td style={{padding:"10px 14px"}}>{d?.name || "—"}</td>
                  <td style={{padding:"10px 14px"}}>{rx.meds.length}</td>
                  <td style={{padding:"10px 14px"}}><Printer size={15} color="var(--muted)"/></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Medicines                                                           */
/* ---------------------------------------------------------------- */
function MedicinesView({medicines, onAdd, onImport}){
  const [q, setQ] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [csv, setCsv] = useState("");

  const [generic, setGeneric] = useState("");
  const [brand, setBrand] = useState("");
  const [company, setCompany] = useState("");
  const [strength, setStrength] = useState("");
  const [form, setForm] = useState("Tablet");

  const filtered = useMemo(()=>{
    const query = q.trim().toLowerCase();
    if(!query) return medicines.slice(0,200);
    return medicines.filter(m => m.generic.toLowerCase().includes(query) || m.brand.toLowerCase().includes(query) || m.company.toLowerCase().includes(query)).slice(0,200);
  },[medicines,q]);

  function submitAdd(){
    if(!generic.trim() || !brand.trim()) return;
    onAdd({ id:uid("MED"), generic:generic.trim(), brand:brand.trim(), company:company.trim()||"—", strength:strength.trim()||"—", form });
    setGeneric(""); setBrand(""); setCompany(""); setStrength(""); setForm("Tablet"); setShowAdd(false);
  }

  function submitImport(){
    const lines = csv.split("\n").map(l=>l.trim()).filter(Boolean);
    const list = [];
    lines.forEach((line,idx)=>{
      const parts = line.split(",").map(s=>s.trim());
      if(parts.length>=2 && parts[0] && parts[1]){
        list.push({ id:uid("MED")+idx, generic:parts[0], brand:parts[1], company:parts[2]||"—", strength:parts[3]||"—", form:parts[4]||"Tablet" });
      }
    });
    if(list.length){ onImport(list); setCsv(""); setShowImport(false); }
  }

  return (
    <div>
      <div className="rxk-card" style={{padding:"12px 16px", marginBottom:16, display:"flex", gap:8, alignItems:"flex-start", background:"var(--accent-soft)", border:"1px solid var(--accent-soft)"}}>
        <AlertCircle size={16} color="var(--accent)" style={{flexShrink:0, marginTop:2}}/>
        <div style={{fontSize:12.5, color:"var(--ink)"}}>
          These {medicines.length} entries were pulled directly from Medex.com.bd across common therapeutic classes (analgesics, PPIs, antibiotics, antihypertensives, antidiabetics, and more). Prices and availability change often, so re-check anything price-sensitive against Medex.com.bd or DGDA before clinical use — and use <b>Bulk Import</b> below to add the rest of your working formulary.
        </div>
      </div>

      <div style={{display:"flex", gap:10, marginBottom:16, flexWrap:"wrap"}}>
        <div style={{position:"relative", flex:1, minWidth:240}}>
          <Search size={15} style={{position:"absolute", left:10, top:10, color:"var(--muted)"}}/>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search generic, brand, or company…" style={{paddingLeft:32}}/>
        </div>
        <button className="rxk-btn-ghost" onClick={()=>{setShowImport(s=>!s); setShowAdd(false);}}><Upload size={15}/> Bulk Import</button>
        <button className="rxk-btn-primary" onClick={()=>{setShowAdd(s=>!s); setShowImport(false);}}><Plus size={15}/> Add Medicine</button>
      </div>

      {showAdd && (
        <div className="rxk-card" style={{padding:18, marginBottom:16}}>
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12}}>
            <div><label className="rxk-label">Generic Name</label><input value={generic} onChange={e=>setGeneric(e.target.value)} placeholder="Paracetamol"/></div>
            <div><label className="rxk-label">Brand Name</label><input value={brand} onChange={e=>setBrand(e.target.value)} placeholder="Napa"/></div>
            <div><label className="rxk-label">Company</label><input value={company} onChange={e=>setCompany(e.target.value)} placeholder="Beximco"/></div>
            <div><label className="rxk-label">Strength</label><input value={strength} onChange={e=>setStrength(e.target.value)} placeholder="500 mg"/></div>
            <div>
              <label className="rxk-label">Form</label>
              <select value={form} onChange={e=>setForm(e.target.value)}>
                {["Tablet","Capsule","Syrup","Injection","Cream","Ointment","Drop","Inhaler","Nebule","Suspension","Powder","Gel","IV Fluid"].map(f=><option key={f}>{f}</option>)}
              </select>
            </div>
          </div>
          <div style={{display:"flex", gap:10, marginTop:14}}>
            <button className="rxk-btn-primary" onClick={submitAdd}><Save size={15}/> Save Medicine</button>
            <button className="rxk-btn-ghost" onClick={()=>setShowAdd(false)}>Cancel</button>
          </div>
        </div>
      )}

      {showImport && (
        <div className="rxk-card" style={{padding:18, marginBottom:16}}>
          <label className="rxk-label">Paste CSV rows — one per line: generic, brand, company, strength, form</label>
          <textarea rows={6} value={csv} onChange={e=>setCsv(e.target.value)} placeholder={"Paracetamol, Napa, Beximco, 500 mg, Tablet\nOmeprazole, Seclo, Square, 20 mg, Capsule"} style={{fontFamily:"var(--font-mono)", fontSize:12.5}}/>
          <div style={{display:"flex", gap:10, marginTop:12}}>
            <button className="rxk-btn-primary" onClick={submitImport}><Upload size={15}/> Import Rows</button>
            <button className="rxk-btn-ghost" onClick={()=>setShowImport(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="rxk-card" style={{overflow:"hidden"}}>
        <table style={{width:"100%", borderCollapse:"collapse", fontSize:13.5}}>
          <thead>
            <tr style={{background:"var(--bg)", textAlign:"left"}}>
              {["Generic","Brand","Company","Strength","Form"].map(h=>(
                <th key={h} style={{padding:"10px 14px", fontSize:11.5, color:"var(--muted)", textTransform:"uppercase", letterSpacing:".04em", fontWeight:600, borderBottom:"1px solid var(--line)"}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(m=>(
              <tr key={m.id} style={{borderBottom:"1px solid var(--line)"}}>
                <td style={{padding:"9px 14px"}}>{m.generic}</td>
                <td style={{padding:"9px 14px", fontWeight:600}}>{m.brand}</td>
                <td style={{padding:"9px 14px", color:"var(--muted)"}}>{m.company}</td>
                <td style={{padding:"9px 14px"}}>{m.strength}</td>
                <td style={{padding:"9px 14px"}}>{m.form}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {medicines.length>200 && q.trim()==="" && (
          <div style={{padding:"10px 14px", fontSize:12, color:"var(--muted)"}}>Showing first 200 of {medicines.length}. Use search to narrow results.</div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Doctors                                                             */
/* ---------------------------------------------------------------- */
function DoctorsView({doctors, activeDoctorId, onSelect, onAdd, onDelete}){
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState("");
  const [nameBn, setNameBn] = useState("");
  const [degrees, setDegrees] = useState("");
  const [reg, setReg] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [chamber, setChamber] = useState("");
  const [phone, setPhone] = useState("");

  function submit(){
    if(!name.trim()) return;
    onAdd({ id:nextDoctorId(doctors), name:name.trim(), nameBn:nameBn.trim(), degrees:degrees.trim(), reg:reg.trim(), specialty:specialty.trim(), chamber:chamber.trim(), phone:phone.trim() });
    setName(""); setNameBn(""); setDegrees(""); setReg(""); setSpecialty(""); setChamber(""); setPhone(""); setShowAdd(false);
  }

  return (
    <div style={{maxWidth:820}}>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16}}>
        <div style={{fontSize:13.5, color:"var(--muted)"}}>Each doctor "pad" carries its own letterhead, registration number, and signature line on generated prescriptions. Switch the active pad from the top bar.</div>
        <button className="rxk-btn-primary" onClick={()=>setShowAdd(s=>!s)}><Plus size={15}/> Add Doctor Pad</button>
      </div>

      {showAdd && (
        <div className="rxk-card" style={{padding:18, marginBottom:18}}>
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}>
            <div><label className="rxk-label">Name (English)</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Dr. Jane Doe"/></div>
            <div><label className="rxk-label">নাম (বাংলা)</label><input value={nameBn} onChange={e=>setNameBn(e.target.value)} style={{fontFamily:"var(--font-ui)"}}/></div>
            <div><label className="rxk-label">Degrees</label><input value={degrees} onChange={e=>setDegrees(e.target.value)} placeholder="MBBS, FCPS"/></div>
            <div><label className="rxk-label">BMDC Registration No.</label><input value={reg} onChange={e=>setReg(e.target.value)} placeholder="A-00000"/></div>
            <div><label className="rxk-label">Specialty</label><input value={specialty} onChange={e=>setSpecialty(e.target.value)} placeholder="Medicine Specialist"/></div>
            <div><label className="rxk-label">Phone</label><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="01XXX-XXXXXX"/></div>
            <div style={{gridColumn:"1 / -1"}}><label className="rxk-label">Chamber / Hospital Address</label><input value={chamber} onChange={e=>setChamber(e.target.value)} placeholder="Chamber name, area, district"/></div>
          </div>
          <div style={{display:"flex", gap:10, marginTop:14}}>
            <button className="rxk-btn-primary" onClick={submit}><Save size={15}/> Save Doctor Pad</button>
            <button className="rxk-btn-ghost" onClick={()=>setShowAdd(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:14}}>
        {doctors.map(d=>(
          <div key={d.id} className="rxk-card" style={{padding:16, border: d.id===activeDoctorId ? "2px solid var(--primary)" : "1px solid var(--line)"}}>
            <div style={{display:"flex", justifyContent:"space-between"}}>
              <div>
                <div style={{fontWeight:600, fontSize:16, fontFamily:"var(--font-display)"}}>{d.name}</div>
                <div style={{fontSize:12.5, color:"var(--muted)"}}>{d.nameBn}</div>
              </div>
              {d.id===activeDoctorId && <span style={{fontSize:11, background:"var(--primary-soft)", color:"var(--primary-dark)", padding:"3px 8px", borderRadius:20, fontWeight:700, height:"fit-content"}}>Active Pad</span>}
            </div>
            <div style={{fontSize:12.5, color:"var(--muted)", marginTop:8, lineHeight:1.6}}>
              {d.degrees}<br/>
              {d.specialty}<br/>
              Reg: {d.reg}<br/>
              {d.chamber}
            </div>
            <div style={{display:"flex", gap:8, marginTop:12}}>
              {d.id!==activeDoctorId && <button className="rxk-btn-ghost" style={{padding:"5px 10px"}} onClick={()=>onSelect(d.id)}>Use this pad</button>}
              <button className="rxk-btn-ghost" style={{padding:"5px 10px", color:"var(--accent)"}} onClick={()=>onDelete(d.id)}><Trash2 size={13}/> Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Printable Prescription Pad                                          */
/* ---------------------------------------------------------------- */
function PrescriptionPad({rx, patient, doctor, onBack}){
  return (
    <div style={{position:"fixed", inset:0, background:"rgba(24,24,26,.55)", zIndex:100, overflowY:"auto", padding:"28px 16px"}}>
      <div className="rxk-no-print" style={{maxWidth:800, margin:"0 auto 14px", display:"flex", justifyContent:"space-between"}}>
        <button className="rxk-btn-ghost" style={{background:"#fff"}} onClick={onBack}><ArrowLeft size={15}/> Back</button>
        <button className="rxk-btn-primary" onClick={()=>window.print()}><Printer size={15}/> Print Prescription</button>
      </div>

      <div className="rxk-print-area rxk-card" style={{maxWidth:800, margin:"0 auto", padding:"32px 36px", fontFamily:"var(--font-body)"}}>
        {/* Letterhead */}
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", borderBottom:"3px double var(--primary)", paddingBottom:14}}>
          <div>
            <div style={{fontSize:22, fontWeight:600, fontFamily:"var(--font-display)", color:"var(--primary-dark)", letterSpacing:".01em"}}>{doctor?.name}</div>
            <div style={{fontSize:14, color:"var(--ink)", fontFamily:"var(--font-display)"}}>{doctor?.nameBn}</div>
            <div style={{fontSize:12, color:"var(--muted)", marginTop:2}}>{doctor?.degrees}</div>
            <div style={{fontSize:12, color:"var(--muted)"}}>{doctor?.specialty} · BMDC Reg: {doctor?.reg}</div>
          </div>
          <div style={{textAlign:"right", fontSize:12, color:"var(--muted)"}}>
            <div>{doctor?.chamber}</div>
            <div>{doctor?.phone}</div>
          </div>
        </div>

        {/* Patient bar */}
        <div style={{display:"flex", justifyContent:"space-between", padding:"12px 0", borderBottom:"1px solid var(--line)", fontSize:13, marginBottom:16}}>
          <div><b>{patient?.nameEn}</b> <span style={{color:"var(--muted)"}}>{patient?.nameBn}</span></div>
          <div>{patient?.age} yrs / {patient?.gender}</div>
          <div style={{fontFamily:"var(--font-mono)"}}>{patient?.id}</div>
          <div>{fmtDate(rx.date)}</div>
        </div>

        {/* Body: two columns */}
        <div style={{display:"grid", gridTemplateColumns:"180px 1fr", gap:20}}>
          <div>
            <div style={{fontSize:54, color:"var(--accent)", fontFamily:"var(--font-display)", fontWeight:600, lineHeight:1}}>℞</div>

            {rx.complaints && (
              <div style={{marginTop:10}}>
                <div style={{fontSize:11, fontWeight:700, color:"var(--muted)", textTransform:"uppercase", marginBottom:4}}>Complaints</div>
                <div style={{fontSize:12.5, whiteSpace:"pre-wrap"}}>{rx.complaints}</div>
              </div>
            )}

            {rx.tests?.length>0 && (
              <div style={{marginTop:14}}>
                <div style={{fontSize:11, fontWeight:700, color:"var(--muted)", textTransform:"uppercase", marginBottom:4}}>Investigations</div>
                {rx.tests.map((t,i)=>(
                  <div key={i} style={{fontSize:12.5, marginBottom:2}}>{t.test}: <b>{t.result}</b></div>
                ))}
              </div>
            )}
          </div>

          <div>
            {rx.meds.map((m,i)=>(
              <div key={i} style={{marginBottom:14}}>
                <div style={{fontSize:14, fontWeight:700}}>{i+1}. {m.brand} <span style={{fontWeight:400, color:"var(--muted)", fontSize:12.5}}>({m.generic}, {m.strength}, {m.form})</span></div>
                <div style={{fontSize:12.5, color:"var(--ink)", marginLeft:16}}>{m.dosage} &nbsp;·&nbsp; {m.duration} &nbsp;·&nbsp; {m.instruction}</div>
              </div>
            ))}
          </div>
        </div>

        {rx.advice && (
          <div style={{marginTop:10, paddingTop:14, borderTop:"1px solid var(--line)"}}>
            <div style={{fontSize:11, fontWeight:700, color:"var(--muted)", textTransform:"uppercase", marginBottom:4}}>Advice</div>
            <div style={{fontSize:12.5, whiteSpace:"pre-wrap"}}>{rx.advice}</div>
          </div>
        )}

        <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginTop:40}}>
          <div style={{fontSize:12.5}}>
            {rx.followUp ? <>Follow-up: <b>{rx.followUp}</b></> : <span>&nbsp;</span>}
          </div>
          <div style={{textAlign:"center"}}>
            <div style={{width:170, borderTop:"1px solid var(--ink)", marginBottom:4}}/>
            <div style={{fontSize:12}}>Signature</div>
          </div>
        </div>
      </div>
    </div>
  );
}
