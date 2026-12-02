const b=document.getElementById('burger'),n=document.querySelector('nav');
if(b)b.onclick=()=>{b.classList.toggle('open');n.classList.toggle('open')};
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('show')),{threshold:.15});
document.querySelectorAll('.fade').forEach(el=>io.observe(el));
const f=document.getElementById('contactForm');
if(f)f.addEventListener('submit',async e=>{e.preventDefault();
const m=document.getElementById('msg');m.className='';
if(!f.checkValidity()){m.className='err';m.textContent='Veuillez remplir tous les champs correctement.';return}
const btn=f.querySelector('button');btn.disabled=true;btn.textContent='Envoi...';
try{const r=await fetch('contact.php',{method:'POST',body:new FormData(f)});const d=await r.json();
m.className=d.success?'ok':'err';m.textContent=d.message;if(d.success)f.reset()}
catch(_){m.className='err';m.textContent="Erreur d'envoi. Appelez le 691450249."}
btn.disabled=false;btn.textContent='Envoyer le message'});
