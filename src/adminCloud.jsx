import React from 'react';
import {PUBLIC_KEY,PROJECT_URL} from './publicConfig.js';
const PROJECT=PROJECT_URL;
const keyName='liftmarket-public-api-key';
const isPublic=key=>{if(key.startsWith('sb_publishable_'))return true;try{return JSON.parse(atob(key.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).role==='anon'}catch{return false}};
export async function requestCloud(key,path,options={},token=''){
 if(!isPublic(key))throw Error('Introduce una clave pública publishable o anon.');
 const response=await fetch(PROJECT+path,{...options,headers:{apikey:key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),...(options.headers||{})}});
 const raw=await response.text();let data;try{data=JSON.parse(raw)}catch{data=raw}
 if(!response.ok){const error=new Error(data?.message||data?.msg||data?.error_description||'Error HTTP '+response.status);error.status=response.status;throw error;}return data;
}
export async function loginCloud(key,email,password){const session=await requestCloud(key,'/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email,password})});if(!session.access_token||!session.user?.id)throw Error('Sesión no válida.');return {...session,key};}
export const readWorkspace=session=>requestCloud(session.key,'/rest/v1/liftmarket_workspaces?select=payload,revision&owner_id=eq.'+session.user.id,{},session.access_token);
export async function writeWorkspace(session,revision,payload){
 const base='/rest/v1/liftmarket_workspaces';const options={headers:{Prefer:'return=representation'}};
 const rows=revision===null?await requestCloud(session.key,base,{...options,method:'POST',body:JSON.stringify({owner_id:session.user.id,payload})},session.access_token):await requestCloud(session.key,base+'?owner_id=eq.'+session.user.id+'&revision=eq.'+revision,{...options,method:'PATCH',body:JSON.stringify({payload,revision:revision+1,updated_at:new Date().toISOString()})},session.access_token);
 if(!Array.isArray(rows)||rows.length!==1){const e=new Error('El respaldo cambió en otro dispositivo. Descarga una copia y recarga los datos antes de continuar.');e.conflict=true;throw e;}return rows[0].revision;
}
export function AdminLogin({onLogin}){
 const [key,setKey]=React.useState(()=>{try{return PUBLIC_KEY||localStorage.getItem(keyName)||''}catch{return ''}}),[email,setEmail]=React.useState(''),[password,setPassword]=React.useState(''),[busy,setBusy]=React.useState(false),[error,setError]=React.useState('');
 const submit=async e=>{e.preventDefault();setBusy(true);setError('');try{await onLogin(key.trim(),email.trim(),password);try{localStorage.setItem(keyName,key.trim())}catch{}setPassword('');}catch(e){setError(e.message||'No se pudo iniciar sesión.')}finally{setBusy(false)}};
 return <main className="container main"><section className="admin-panel admin-login"><span className="eyebrow">ACCESO ADMINISTRATIVO</span><h1>Tu espacio de trabajo</h1><p className="muted">Inicia sesión con el usuario que creaste en Supabase. Plataforma en desarrollo. Acceso exclusivo del propietario autorizado.</p><form className="direct-grid" onSubmit={submit}>{!PUBLIC_KEY&&<label className="direct-wide">Clave pública de API<input required value={key} onChange={e=>setKey(e.target.value)} placeholder="sb_publishable_..."/></label>}<label>Correo del administrador<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="username"/></label><label>Contraseña<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/></label><button className="btn primary" disabled={busy}>{busy?'Conectando…':'Iniciar sesión'}</button></form>{error&&<p role="alert" className="mini-notice">{error}</p>}<p className="muted">Acceso protegido mediante Supabase. No introduzcas datos reales mientras el sistema esté en pruebas.</p></section></main>;
}

export async function refreshCloud(session){const next=await requestCloud(session.key,'/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:session.refresh_token})});if(!next.access_token||next.user?.id!==session.user.id)throw Error('Renovación de sesión inválida');return {...session,...next,key:session.key};}
