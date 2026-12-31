// SITI site behaviour. External file so the page can run a strict CSP (script-src 'self').
function applyLang(code){
  var base=(window.I18N&&I18N.en)||{};
  var d=Object.assign({},base,(window.I18N&&I18N[code])||{});
  document.documentElement.lang=code;
  document.documentElement.dir=(code==='ar')?'rtl':'ltr';
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var k=el.getAttribute('data-i18n'); if(d[k]!=null) el.innerHTML=d[k];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(function(el){
    var k=el.getAttribute('data-i18n-ph'); if(d[k]!=null) el.setAttribute('placeholder',d[k]);
  });
}
function setLang(code){
  try{localStorage.setItem('siti_lang',code);}catch(e){}
  var sel=document.getElementById('lang'); if(sel) sel.value=code;
  applyLang(code);
}
function okCookie(){
  try{localStorage.setItem('siti_notice','1');}catch(e){}
  var c=document.getElementById('cookie'); if(c) c.style.display='none';
}
function sendMail(e){
  e.preventDefault();
  var n=document.getElementById('nm').value, em=document.getElementById('em').value, m=document.getElementById('ms').value;
  var subj=encodeURIComponent('Inquiry via SITI website — '+n);
  var body=encodeURIComponent('Name: '+n+'\nEmail: '+em+'\n\n'+m);
  window.location.href='mailto:setyawan.anwar.siti2026@gmail.com?subject='+subj+'&body='+body;
  return false;
}
(function(){
  // language init
  var saved=null;try{saved=localStorage.getItem('siti_lang');}catch(e){}
  var code=saved||'en';
  if(!(window.I18N&&I18N[code]))code='en';
  var sel=document.getElementById('lang');
  if(sel){ sel.value=code; sel.addEventListener('change',function(){setLang(sel.value);}); }
  applyLang(code);
  // cookie notice
  var show=true;try{show=!localStorage.getItem('siti_notice');}catch(e){show=true;}
  var cookie=document.getElementById('cookie');
  if(cookie&&show) cookie.style.display='flex';
  var ok=document.getElementById('okcookie');
  if(ok) ok.addEventListener('click',okCookie);
  // contact form
  var form=document.getElementById('cform');
  if(form) form.addEventListener('submit',sendMail);
})();
