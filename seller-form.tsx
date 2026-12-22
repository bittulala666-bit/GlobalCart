"use client";
import {useState} from "react";
export function SellerForm(){
 const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [country,setCountry]=useState("India"); const [business,setBusiness]=useState(""); const [msg,setMsg]=useState(""); const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setMsg("");try{const r=await fetch("/api/seller-applications",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,email,country,business})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Could not submit");setMsg("Application received. Reference: "+d.id);setName("");setEmail("");setBusiness("");}catch(err:any){setMsg(err.message)}finally{setBusy(false)}}
 return <form className="panel" onSubmit={submit}>
  <div className="formrow"><label>Contact name</label><input required minLength={2} value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name"/></div>
  <div className="formrow"><label>Business email</label><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@business.com"/></div>
  <div className="formrow"><label>Business / store name</label><input required minLength={2} value={business} onChange={e=>setBusiness(e.target.value)} placeholder="Business name"/></div>
  <div className="formrow"><label>Country</label><select value={country} onChange={e=>setCountry(e.target.value)}>{["India","United States","United Kingdom","United Arab Emirates","Germany","Other"].map(c=><option key={c}>{c}</option>)}</select></div>
  <button className="btn" disabled={busy}>{busy?"Submitting…":"Submit seller application"}</button>
  {msg&&<p className="muted" role="status">{msg}</p>}
 </form>
}
