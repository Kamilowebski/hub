(() => {
 const root=document.documentElement;
 const apps=[['hub','Hub','M3 11l9-8 9 8 M5 10v10h14V10'],['rejestr','Maszyny','M3 4h18v6H3z M3 14h18v6H3z M6 7h1 M6 17h1'],['diary','Dziennik pracy','M6 3h12v18H6z M9 8h6 M9 12h6 M9 16h4'],['todo','Zadania','M9 11l3 3 8-8 M20 12v7H4V5h9'],['snippety','Komendy','M4 5l7 7-7 7 M13 19h7'],['checklisty','Checklisty','M9 6h11 M9 12h11 M9 18h11 M4 6l1 1 2-2 M4 12l1 1 2-2 M4 18l1 1 2-2'],['kalkulator','Kalkulator','M5 3h14v18H5z M8 7h8 M8 12h1 M12 12h1 M16 12h1 M8 16h1 M12 16h1 M16 16h1']];
 const svg=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
 const current=document.body.dataset.suite;
 const main=document.querySelector('[data-suite-main]');
 if(!main||!current)return;
 main.classList.add('registry-main');
 const rail=document.createElement('aside');rail.className='registry-rail';rail.setAttribute('aria-label','Nawigacja główna');
 rail.innerHTML='<a class="registry-brand" href="https://kamilowebski.github.io/hub/" aria-label="Hub"><span class="brand-mark">H</span><span class="rail-label">hub<span class="brand-mark">.</span></span></a><nav class="rail-nav">'+apps.map(([id,label,d])=>'<a href="https://kamilowebski.github.io/'+id+'/" title="'+label+'" aria-label="'+label+'"'+(id===current?' class="rail-active" aria-current="page"':'')+'>'+svg(d)+'<span class="rail-label">'+label+'</span></a>').join('')+'</nav><div class="rail-bottom"><button id="suiteTheme" type="button" aria-label="Przełącz motyw" title="Przełącz motyw">'+svg('M12 3a9 9 0 1 0 9 9A7 7 0 0 1 12 3z')+'<span id="suiteThemeLabel" class="rail-label">Ciemny motyw</span></button></div>';
 document.body.prepend(rail);
 if(!document.querySelector('.registry-footer')) { const footer=document.createElement('footer');footer.className='registry-footer';const name=document.createElement('span');name.textContent=apps.find(x=>x[0]===current)?.[1]||current;const source=document.createElement('span');source.textContent='Źródło: '+(current==='hub'?'lista aplikacji':current==='kalkulator'?'obliczenia lokalne':'Supabase');footer.append(name,source);document.body.append(footer); }
 const toggle=document.getElementById('suiteTheme'),label=document.getElementById('suiteThemeLabel');
 function apply(theme){root.dataset.theme=theme;toggle.setAttribute('aria-pressed',String(theme==='dark'));label.textContent=theme==='dark'?'Jasny motyw':'Ciemny motyw';const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=theme==='dark'?'#111519':'#f5f6f8';try{localStorage.setItem('hub-theme',theme)}catch{}}
 let saved;try{saved=localStorage.getItem('hub-theme')}catch{}apply(saved==='dark'||saved==='light'?saved:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');toggle.addEventListener('click',()=>apply(root.dataset.theme==='dark'?'light':'dark'));
 window.addEventListener('storage',e=>{if(e.key==='hub-theme'&&['dark','light'].includes(e.newValue))apply(e.newValue)});
})();