
const toggle=document.querySelector('.menu-toggle');
const menu=document.querySelector('nav ul');
if(toggle&&menu){toggle.addEventListener('click',()=>menu.classList.toggle('open'));}
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>menu?.classList.remove('open')));

document.querySelectorAll('.quote-form').forEach(form=>{
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const d=new FormData(form);
    const summary=`Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nCity: ${d.get('city')}\nService: ${d.get('service')}\nDetails: ${d.get('details') || 'Not provided'}`;
    const status=form.querySelector('.form-status');
    if(status) status.textContent='Opening your email app with the request filled in…';
    const subject=encodeURIComponent('Free junk removal estimate request');
    const body=encodeURIComponent(summary);
    window.location.href=`mailto:tyler@nextleveljunksolutions.com?subject=${subject}&body=${body}`;
  });
});
const y=document.getElementById('year'); if(y)y.textContent=new Date().getFullYear();
