"use client";
import {useState} from "react";
import {createClient} from "@/lib/supabase/client";
export function LoginForm(){
 const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [message,setMessage]=useState("");const [busy,setBusy]=useState(false);
 async function signIn(e:React.FormEvent){e.preventDefault();setBusy(true);setMessage("");try{const s=createClient();const {error}=await s.auth.signInWithPassword({email,password});if(error)throw error;window.location.href="/account";}catch(err:any){setMessage(err.message||"Sign in failed");}finally{setBusy(false)}}
 async function signUp(){setBusy(true);setMessage("");try{const s=createClient();const {error}=await s.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin+"/account"}});if(error)throw error;setMessage("Check your email to confirm your account.");}catch(err:any){setMessage(err.message||"Sign up failed");}finally{setBusy(false)}}
 return <form className="panel" onSubmit={signIn}><div className="formrow"><label>Email</label><input required type="email" value={email} onChange={e=>setEmail(e.target.value)}/></div><div className="formrow"><label>Password</label><input required type="password" minLength={8} value={password} onChange={e=>setPassword(e.target.value)}/></div><button className="btn" disabled={busy}>Sign in</button><button type="button" className="btn secondary" style={{marginLeft:8}} disabled={busy} onClick={signUp}>Create account</button>{message&&<p className="muted" role="status">{message}</p>}</form>
}
