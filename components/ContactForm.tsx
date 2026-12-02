'use client';
import {useState} from 'react';
export default function ContactForm(){
 const [kind,setKind]=useState('Brand campaign');
 const [sent,setSent]=useState(false);
 const [error,setError]=useState('');
 const [loading,setLoading]=useState(false);

 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  setError('');
  setSent(false);
  const form=e.currentTarget;
  const f=new FormData(form);
  const name=String(f.get('name')||'').trim();
  const email=String(f.get('email')||'').trim();
  const message=String(f.get('message')||'').trim();

  if(!name||!email||!message){
   setError('Please fill in your name, email and message.');
   return;
  }
  if(!/^\S+@\S+\.\S+$/.test(email)){
   setError('Please enter a valid email address.');
   return;
  }

  f.append('access_key','6aacfdff-770f-448d-88dd-2ba303ed6da1');
  f.append('subject',`${kind} — ${name}`);
  f.append('from_name','CreatorBridge Website');
  f.append('inquiry_type',kind);

  setLoading(true);
  try{
   const res=await fetch('https://api.web3forms.com/submit',{
    method:'POST',
    body:f
   });
   const data=await res.json();
   if(data.success){
    setSent(true);
    form.reset();
    setKind('Brand campaign');
   }else{
    setError(data.message||'Submission failed. Please try again.');
   }
  }catch{
   setError('Something went wrong. Please try again.');
  }finally{
   setLoading(false);
  }
 }

 return <form className="contact-form" onSubmit={submit}>
 <div className="form-row">
 <label>Name<input name="name" required placeholder="Your name"/></label>
 <label>Email<input name="email" type="email" required placeholder="you@email.com"/></label>
 </div>
 <label>I'm reaching out as
 <select value={kind} onChange={e=>setKind(e.target.value)}>
 <option>Brand campaign</option><option>Creator application</option><option>General inquiry</option>
 </select></label>
 <label>Company / Creator name<input name="company" placeholder="Name of your brand or creator profile"/></label>
 {kind==='Brand campaign'&&<label>Campaign budget (optional)<input name="budget" placeholder="e.g. ₹15,000–₹30,000"/></label>}
 {kind==='Creator application'&&<label>Creator niche (optional)<input name="niche" placeholder="Lifestyle, fashion, food, tech…"/></label>}
 <label>Tell us a little more<textarea name="message" rows={4} required placeholder="What are you looking to create or collaborate on?"/></label>
 {error&&<p className="form-error" role="alert">{error}</p>}
 {sent&&<p className="form-note">Your inquiry has been sent successfully! We'll get back to you soon.</p>}
 <button className="button primary" type="submit" disabled={loading}>{loading?'Sending...':'Send inquiry'} <span>↗</span></button>
 </form>
}
