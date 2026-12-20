(() => {
  'use strict';
  const root=document.documentElement;
  const themeToggle=document.querySelector('[data-theme-toggle]');
  function updateTheme(){const dark=root.dataset.theme==='dark';themeToggle.setAttribute('aria-pressed',String(dark));document.querySelector('meta[name=theme-color]').content=dark?'#171b1a':'#f7f8f6';}
  themeToggle.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('prometei-browser-theme',root.dataset.theme);}catch{}updateTheme();});updateTheme();
  const tabs=[...document.querySelectorAll('[data-mode]')];
  const descriptions=[...document.querySelector('[data-mode-descriptions]').content.querySelectorAll('p')].map(p=>p.textContent);
  function setMode(i){tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.mode===String(i))));document.querySelectorAll('[data-scene]').forEach(s=>s.hidden=s.dataset.scene!==String(i));document.querySelector('[data-mode-description]').textContent=descriptions[i];}
  tabs.forEach(t=>t.addEventListener('click',()=>setMode(t.dataset.mode)));
  function syncLegacyAnchor(){if(location.hash==='#browser-project')setMode(0);else if(location.hash==='#browser-beauty')setMode(1);}
  window.addEventListener('hashchange',syncLegacyAnchor);syncLegacyAnchor();
  document.querySelectorAll('[data-jump-mode]').forEach(b=>b.addEventListener('click',()=>{setMode(b.dataset.jumpMode);document.querySelector('[data-browser-demo]').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});tabs[Number(b.dataset.jumpMode)].focus({preventScroll:true});}));
  const roles=[...document.querySelectorAll('[data-role]')];
  roles.forEach(r=>r.addEventListener('click',()=>{roles.forEach(x=>x.setAttribute('aria-pressed',String(x===r)));document.querySelectorAll('[data-role-panel]').forEach(p=>p.hidden=p.dataset.rolePanel!==r.dataset.role);}));
  const form=document.querySelector('[data-settings]');
  const options={context:['selection','question_only'],sources:['project_knowledge','provided_text'],permission:['confirm_draft','reply_only'],model:['local_ollama','api_provider']};
  function update(){for(const field of form.querySelectorAll('select')){form.querySelector('[data-setting='+field.name+']').textContent=field.selectedOptions[0].textContent;}}
  form.addEventListener('change',update);
  form.querySelector('[data-export]').addEventListener('click',()=>{const config={type:'prometei-consultant-sample',data:'synthetic'};for(const [key,values] of Object.entries(options))config[key]=values[Number(form.elements[key].value)];const file=new Blob([JSON.stringify(config,null,2)+'\n'],{type:'application/json'});const url=URL.createObjectURL(file);const link=document.createElement('a');link.href=url;link.download='prometei-consultant-sample.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);form.querySelector('[data-settings-status]').textContent=root.lang==='ru'?'Пример конфигурации подготовлен.':'Your sample configuration is ready.';});
})();
