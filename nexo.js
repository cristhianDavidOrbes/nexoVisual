'use strict';
(() => {
  const $ = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const { whatsapp, planes, desarrollo } = window.NEXO_CONFIG;
  const phone = whatsapp.replace(/\D/g, '').replace(/^(?=3\d{9}$)/, '57');
  const url = message => 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
  const money = n => '$' + n.toLocaleString('es-CO');
  const icon = (id, css='') => '<svg aria-hidden="true" class="'+css+'"><use href="#'+id+'"/></svg>';
  all('.whatsapp').forEach(a => a.href=url('Hola, Nexo Visual. Quiero cotizar un proyecto para mi negocio.'));
  $('.direct').lastChild.textContent=' +' + phone.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})$/, '$1 $2 $3 $4');

  // Un solo trazo de longitud fija viaja entre los enlaces.
  const menu = $('#nav'), toggle = $('.navtoggle'), stroke = $('.nav-stroke');
  const compact = matchMedia('(max-width:780px)');
  const links = all('#nav a');
  const selected = () => links.find(a => a.hash === location.hash);
  const pointTo = link => {
    if(!link){
      stroke.classList.remove('visible');
      return;
    }
    const x = link.offsetLeft + (link.offsetWidth - stroke.getBoundingClientRect().width) / 2;
    const y = link.offsetTop + link.offsetHeight - (compact.matches ? 11 : 1);
    stroke.style.transform = 'translate3d('+x+'px,'+y+'px,0)';
    if(!stroke.classList.contains('visible')) stroke.getBoundingClientRect();
    stroke.classList.add('visible');
  };
  function syncLocation(){
    const current = selected();
    links.forEach(a => a===current ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
    pointTo(current);
  }
  let closing;
  function showMenu(visible){
    clearTimeout(closing);
    menu.classList.toggle('open',visible);
    menu.inert = compact.matches && !visible;
    toggle.setAttribute('aria-expanded',String(visible));
    toggle.setAttribute('aria-label',visible?'Cerrar menú':'Abrir menú');
    if(visible) syncLocation();
  }
  toggle.addEventListener('click', () => showMenu(!menu.classList.contains('open')));
  links.forEach(a => {
    a.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')pointTo(a);});
    a.addEventListener('focus',()=>pointTo(a));
    a.addEventListener('click',event=>{
      pointTo(a);
      if(!compact.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
      if(motion.matches){showMenu(false);return;}
      event.preventDefault();
      clearTimeout(closing);
      closing=setTimeout(()=>{
        showMenu(false);
        if(location.hash===a.hash)$(a.hash).scrollIntoView();
        else location.hash=a.hash;
      },290);
    });
  });
  menu.addEventListener('pointerleave',()=>pointTo(menu.querySelector(':focus-visible') || selected()));
  menu.addEventListener('focusout',e=>{if(!menu.contains(e.relatedTarget))pointTo(selected());});
  document.addEventListener('click',e=>{
    if(menu.classList.contains('open') && !toggle.contains(e.target) && !menu.contains(e.target))showMenu(false);
  });
  document.addEventListener('focusin',e=>{if(!e.target.closest('.top') && menu.classList.contains('open'))showMenu(false);});
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && menu.classList.contains('open')){showMenu(false);toggle.focus();}
  });
  toggle.addEventListener('keydown',e=>{
    if(e.key==='Tab' && !e.shiftKey && menu.classList.contains('open')){
      e.preventDefault();
      links[0].focus();
    }
  });
  links[links.length-1].addEventListener('keydown',e=>{
    if(e.key==='Tab' && !e.shiftKey && compact.matches)showMenu(false);
  });
  compact.addEventListener('change',()=>showMenu(false));
  window.addEventListener('hashchange', syncLocation);
  new ResizeObserver(()=>pointTo(menu.querySelector(':focus-visible, a:hover') || selected())).observe(menu);
  showMenu(false);
  document.fonts.ready.then(syncLocation);
  $('.track').append($('.line').cloneNode(true));
  const stage = $('.stage');
  // Coordenadas desde el centro de la pantalla, en centésimas del ancho del escenario.
  // Cada pieza tiene su propia posición final, tamaño, giro y retardo.
  const scenes = [
    {name:'hamburguesa', size:64, tilt:0, parts:[
      ['papa',-31,-25,18,54,85], ['papa',-37,-4,14,44,130],
      ['papa',38,-4,16,146,80], ['papa',34,19,21,-43,145],
      ['lechuga',35,-24,12,-3,115], ['lechuga',-36,19,11,-92,70],
      ...[[-24,-27,11],[-30,-18,-13],[-32,-8,75],[-30,13,-10],[32,-14,86],
        [30,-9,-18],[35,6,44],[22,30,70],[-20,27,30]].map(([x,y,r],i)=>
          ['ajonjoli',x,y,1.8+i%3*.25,r,110+i*16])
    ]},
    {name:'tenis',size:69,tilt:-2,parts:[
      ['rayo',-33,-18,10,-24,80],['rayo',36,9,11,12,110],
      ['estrella',-37,-2,7,12,125],['estrella',30,-24,7,19,95],
      ['estrella',-14,30,5,-12,190,85],['rayo',-26,-10,4,15,155,165],
      ['estrella',39,-9,4,-10,205,185],['estrella',18,24,4,9,125],
      ['estrella',-21,-21,3,14,170,184]
    ]},
    {name:'audifonos',size:61,tilt:4,parts:[
      ['notas',-36,10,11,-20,85],['nota',34,-21,9,18,120],
      ['nota',-34,-14,7,-17,140,277],['notas',37,6,11,15,100,36],
      ['nota',-28,24,6,20,160],['nota',15,28,5,-12,150,236],
      ['estrella',-39,-2,4,-16,170],['estrella',31,-7,5,16,195,180],
      ['estrella',-30,-22,4,-8,138,86],['nota',25,-16,4,-18,155,215]
    ]},

    {name:'dona',size:65,tilt:6,parts:[
      ['chocolate',34,-22,10,18,90],['chocolate',-34,15,10,82,122],
      ...[[-31,-23],[-37,-12],[-32,-8],[-39,2],[-27,25],[25,-27],[36,-10],
        [40,-2],[34,6],[31,18],[24,26],[-26,-18],[-29,9],[37,13]].map(([x,y],i)=>
          ['chispa',x,y,[6,4,3,5][i%4],i*67,60+i*13,[0,145,225,95,300][i%5]])
    ]}
  ];
  const artboard = $('.pop-scene');
  const viewer = $('#viewer');
  const source = name=>'assets/pop/'+name+'.webp';
  let remaining = [], last = '', timer, onScreen=false, busy=false;
  try { last = sessionStorage.getItem('nexo-producto'); } catch {}
  function createPart([name,x,y,width,angle,delay,hue=0], main=false){
    const img=new Image();
    img.src=source(name);
    img.alt='';
    img.className=main?'product':'ingredient';
    img.style.cssText='--x:'+x+'cqw;--y:'+y+'cqw;--w:'+width+'%;--angle:'+angle+'deg;--delay:'+delay+'ms;--spin:'+(x<0?95:-95)+'deg';
    if(hue)img.style.filter='hue-rotate('+hue+'deg) saturate(1.5)';
    return img;
  }
  function canRotate(){
    return onScreen && !document.hidden && !motion.matches && !viewer.open && !menu.classList.contains('open');
  }
  function schedule(){
    clearTimeout(timer);
    if(!busy && canRotate())timer=setTimeout(()=>changeProduct(),6000);
  }
  async function changeProduct(first=false){
    if(busy)return;
    busy=true;
    try {
      if(!remaining.length)remaining=scenes.slice();
      const choices=remaining.filter(s=>s.name!==last);
      const scene=choices[Math.floor(Math.random()*choices.length)];
      const layers=scene.parts.map(p=>createPart(p));
      layers.push(createPart([scene.name,0,1,scene.size,scene.tilt,0],true));
      await Promise.all([...layers,$('.device')].map(img=>img.decode()));
      if(!first && !canRotate())return;
      if(!first){
        const exit=artboard.animate([
          {transform:'scale(1)',opacity:1},
          {transform:'scale(1.035) translateY(-1%)',opacity:1,offset:.23},
          {transform:'scale(.19) rotate(9deg)',opacity:0}
        ],{duration:310,easing:'ease-in',fill:'forwards'});
        await exit.finished;
        exit.cancel();
        if(!canRotate())return;
      }
      artboard.replaceChildren(...layers);
      last=artboard.dataset.product=scene.name;
      remaining=remaining.filter(s=>s!==scene);
      try {sessionStorage.setItem('nexo-producto',last);}catch{}
    }catch{
      // Conservar la última escena si la red interrumpe la carga.
      if(first)artboard.innerHTML='<img class="product" src="'+source('hamburguesa')+'" alt="">';
    }finally{
      busy=false;
      schedule();
    }
  }
  new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;schedule();}).observe(stage);
  const states=new MutationObserver(schedule);
  states.observe(viewer,{attributes:true,attributeFilter:['open']});
  states.observe(menu,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',schedule);
  motion.addEventListener('change',schedule);
  changeProduct(true);

  stage.addEventListener('pointermove', e => {
    if(e.pointerType !== 'mouse' || motion.matches)return;
    const rect=stage.getBoundingClientRect();
    stage.style.setProperty('--dx', (e.clientX-rect.left-rect.width/2)*.034+'px');
    stage.style.setProperty('--dy', (e.clientY-rect.top-rect.height/2)*.036+'px');
  });
  stage.addEventListener('pointerleave',()=>{ for(const axis of ['--dx','--dy'])stage.style.setProperty(axis,'0px'); });
  $('.love').addEventListener('click',e => {
    if(motion.matches) {
      e.currentTarget.toggleAttribute('data-liked');
      return;
    }
    for(let i=0;i<9;i++){
      const heart=document.createElement('span');
      heart.className='pop';
      heart.setAttribute('aria-hidden','true');
      heart.textContent=i%3 ? '♥' : '✦';
      heart.style.color=['#ff1266','#04a6ed','#ffb400','#ff1266'][i%4];
      stage.append(heart);
      const x=(i-4)*24+(Math.random()-.5)*18;
      const y= -70-Math.random()*130;
      heart.animate([
        {transform:'scale(0)',opacity:0},
        {transform:'translate('+x*.4+'px,-50px) scale(1)',opacity:1,offset:.35},
        {transform:'translate('+x+'px,'+y+'px) scale(.6) rotate('+x+'deg)',opacity:0}
      ],{duration:680+Math.random()*420,easing:'ease-out',fill:'forwards'}).onfinish=()=>heart.remove();
    }
  });

  const carousel=$('#projects'), works=all('.project');
  const spacing=()=>works[1].offsetLeft-works[0].offsetLeft;
  const active=()=>Math.max(0,Math.min(works.length-1,Math.round(carousel.scrollLeft/spacing())));
  const shift=dir=>carousel.scrollTo({left:((active()+dir+works.length)%works.length)*spacing(),behavior:motion.matches?'instant':'smooth'});
  $('#past').onclick=()=>shift(-1);
  $('#future').onclick=()=>shift(1);
  carousel.addEventListener('scroll',()=>{ $('#position').textContent=(active()+1)+' de '+works.length; },{passive:true});
  for(const key of ['burger','torta']){
    const art=$('.art.'+key);
    const clip=document.createElement('video');
    clip.setAttribute('aria-hidden','true');
    clip.setAttribute('tabindex','-1');
    clip.loop=clip.muted=clip.playsInline=true;
    clip.addEventListener('playing',()=>clip.classList.add('on'));
    art.addEventListener('pointerenter',event=>{
      if(event.pointerType!=='mouse' || motion.matches || navigator.connection?.saveData)return;
      if(!clip.src){
        clip.src='assets/avance-'+key+'.mp4';
        art.querySelector('.chip').before(clip);
      }
      clip.play().catch(()=>{});
    });
    art.addEventListener('pointerleave',()=>{clip.pause();clip.classList.remove('on');});
  }
  // Reproductor local con navegación táctil y por teclado
  const pieces = [
    {id:'reel', title:'Nexo Visual · Reel', video:'reel.mp4'},
    {id:'burger',title:'Burgerland · Clásica',video:'burgerland.mp4'},
    {id:'ritmo',title:'Ritmo · Afiche'},
    {id:'cafe',title:'Caffeto · Chocofresa',video:'caffeto.mp4'}
  ];
  const dialog=$('#viewer'), media=$('#media');
  let current=0, from=null;
  function clearMedia(){
    const clip=media.querySelector('video');
    if(clip){clip.pause();clip.removeAttribute('src');clip.load();}
    media.replaceChildren();
  }
  function play(index){
    clearMedia();
    current=(index+pieces.length)%pieces.length;
    const piece=pieces[current];
    $('#viewer-title').textContent=piece.title;
    if(piece.video) {
      const v=document.createElement('video');
      v.controls=true;
      v.playsInline=true;
      v.src='assets/'+piece.video;
      v.setAttribute('aria-label',piece.title+' con música instrumental');
      media.append(v);
    } else media.append($('.poster .print').cloneNode(true));
    if(!dialog.open)dialog.showModal();
    media.querySelector('video')?.play().catch(()=>{ /* El control nativo queda disponible. */ });
  }
  all('[data-work]').forEach(b=>b.addEventListener('click',()=>{
    from=b;
    play(pieces.findIndex(p=>p.id===b.dataset.work));
  }));
  $('#prev').onclick=()=>play(current-1);
  $('#next').onclick=()=>play(current+1);
  $('#close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  dialog.addEventListener('close',()=>{clearMedia();from?.focus({preventScroll:true});});
  dialog.addEventListener('keydown',e=>{
    if(e.target.tagName==='VIDEO')return;
    if(e.key==='ArrowLeft')play(current-1);
    if(e.key==='ArrowRight')play(current+1);
  });
  let start=null;
  media.addEventListener('touchstart', e=>{
    const t=e.touches[0];
    start=t.clientY<media.getBoundingClientRect().bottom-80 ? [t.clientX,t.clientY] : null;
  },{passive:true});
  media.addEventListener('touchend',e=>{
    if(!start)return;
    const t=e.changedTouches[0],dx=t.clientX-start[0];
    if(Math.abs(dx)>65 && Math.abs(dx)>Math.abs(t.clientY-start[1])*1.8)play(current+(dx>0?-1:1));
    start=null;
  },{passive:true});

  // Un bloque de producción equivale a quince segundos.
  const sketches=[
    '<path fill="#ffce20" d="M34 4 9 36l17-2-5 26 33-38-20 2 6-19Z"/><path d="m5 11 7 5m31 30 9 7M9 51l4-6" fill="none"/>',
    '<path fill="#fe3377" d="m24 25-12-1-8 10 13 2m21 4 2 13-10 7-1-12"/><path d="M16 34Q27 5 59 5q-3 35-29 43Z" fill="#fffcf1"/><circle cx="40" cy="23" r="7" fill="#46c9ff"/><path fill="#ff3d76" d="M37 10q7-4 22-5l-6 21Z"/><path d="M16 42q-9 0-11 17 19-4 17-11Z" fill="#ff6750"/>',
    '<path d="M9 47 5 12l14 13L32 6l12 19 15-13-5 35Z" fill="#ffd123"/><path d="M10 45h44v10H10Z" fill="#f8519c"/><path d="m32 24 6 7-6 7-6-7Z" fill="#5ddbff"/>',
    '<circle cx="32" cy="30" r="23" fill="#42bff8"/><path d="M13 22q15 6 31-10M22 51q16-2 27-14" stroke="#087dc3" fill="none"/><path d="M10 28q-24 28 27 8Q67 24 54 17q22 12-22 29Q-11 60 10 28Z" fill="#ffd123"/><path d="m52 1 3 6 7 3-7 2-3 7-3-7-6-2 6-3Z" fill="#ff427d"/>'
  ];
  const planSelect=$('#package'), duration=$('#duration'), form=$('#quote');
  let mode=15;
  function lengthText(p,secs) {
    const sec=p.bloques<2?15:secs, quantity=p.bloques*15/sec;
    return quantity+(quantity===1?' video de ':' videos de ')+sec+' s';
  }
  function updateTimes(){
    const p=planes[planSelect.selectedIndex];
    duration.replaceChildren();
    duration.add(new Option(lengthText(p,15),'15'));
    if(p.bloques>=2)duration.add(new Option(lengthText(p,30),'30'));
    if(p.bloques>=4)duration.add(new Option('Combinar de 15 a 60 s','mixto'));
    duration.value=p.bloques>1?String(mode):'15';
    duration.disabled=p.bloques===1;
  }
  planes.forEach((p,i)=>{
    const title=p.nombre+' · '+money(p.precio)+(p.mensual?'/mes':'');
    planSelect.add(new Option(title,String(i)));
    const card=document.createElement('article');
    card.className='plan'+(i===1?' hot':'');
    card.innerHTML=(i===1?'<span class="tag">Oferta de lanzamiento</span>':'')+
      '<svg viewBox="0 0 64 64" class="plan-icon" aria-hidden="true" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+sketches[i]+'</svg>'+
      '<h3>'+p.nombre+'</h3><div class="price">'+money(p.precio)+(p.mensual?' <small>/ mes</small>':'')+'</div>'+
      '<div class="plan-contents"><p>'+icon('check')+'<span class="timing">'+lengthText(p,15)+'</span></p><p>'+icon('check')+p.imagenes+' imágenes</p><small>'+p.detalle+'</small></div>'+
      '<a href="#cotizar" aria-label="Elegir paquete '+p.nombre+'" class="pill choose">Elegir paquete '+icon('arrow','ne')+'</a>';
    card.querySelector('.choose').addEventListener('click',()=>{
      planSelect.value=String(i);
      updateTimes();
      chooseKind('ads');
    });
    $('#prices').append(card);
  });
  planSelect.value='1';
  updateTimes();
  all('[data-seconds]').forEach(button=>button.addEventListener('click',()=>{
    mode=Number(button.dataset.seconds);
    all('[data-seconds]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    all('.timing').forEach((el,i)=>{
      el.textContent=lengthText(planes[i],mode);
      if(!motion.matches && i)el.animate([{opacity:.2,translate:'0 5px'},{opacity:1,translate:'0'}],{duration:280});
    });
    updateTimes();
    chooseKind('ads');
  }));
  planSelect.addEventListener('change',()=>{updateTimes();updateMessage();});

  // La misma selección alimenta las tarjetas, el formulario y la vista previa.
  const siteSelect = $('#web-type'), care = $('#maintenance');
  const adsPanel = $('#ads-fields'), webPanel = $('#web-fields');
  const currentProject = () => desarrollo.find(item => item.id === siteSelect.value);
  const startPrice = item => item.precio ? 'Desde '+money(item.precio) : 'Cotización personalizada';
  const monthly = item => item.mantenimiento
    ? (item.mensualDesde ? 'desde ' : '')+money(item.mantenimiento)+'/mes'
    : 'a cotizar';
  function setSwitch(group, option){
    group.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===option)));
    group.classList.toggle('second',option===group.lastElementChild);
  }
  function updateProject(){
    const item=currentProject();
    $('#development-price').textContent=startPrice(item)+(item.precio?' COP':'');
    $('#care-label').textContent='Incluir mantenimiento · '+monthly(item);
    $('#web-question').textContent=item.pregunta;
    form.elements.necesidades.placeholder=item.ejemplo;
  }
  function chooseKind(kind){
    const web=kind==='web';
    setSwitch($('#kind'),web ? $('[data-kind="web"]') : $('[data-kind="ads"]'));
    adsPanel.disabled=adsPanel.hidden=web;
    webPanel.disabled=webPanel.hidden=!web;
    $('#activity').textContent=web?'¿A qué se dedica?':'¿Qué vendes?';
    form.elements.producto.placeholder=web?'Ej. Servicios de belleza':'Ej. Café y postres';
    if(web)updateProject();
    updateMessage();
  }
  function setCare(enabled){
    care.checked=enabled;
    setSwitch($('#care-switch'),enabled ? $('[data-care="si"]') : $('[data-care="no"]'));
    $('#web').classList.toggle('with-care',enabled);
    chooseKind('web');
  }
  desarrollo.forEach(item=>{
    siteSelect.add(new Option(item.nombre,item.id));
    const main=!!item.incluye;
    const element=document.createElement(main?'article':'a');
    const maintenance='<span class="monthly">+ Mantenimiento '+monthly(item)+'</span>';
    if(main){
      element.className='web-card';
      element.innerHTML=
        '<div class="web-art">'+icon('tech-'+item.id)+'</div>'+
        '<h3>'+item.nombre+'</h3>'+
        '<div class="price"><small>Desde </small>'+money(item.precio)+'</div>'+maintenance+
        '<ul>'+item.incluye.map(text=>'<li>'+icon('check')+text+'</li>').join('')+'</ul>'+
        '<a href="#cotizar" class="pill web-cta" aria-label="Cotizar '+item.nombre+'">Cotizar '+icon('arrow','ne')+'</a>';
      $('#web-cards').append(element);
    }else{
      element.href='#cotizar';
      element.className='web-extra';
      element.innerHTML='<span><b>'+item.nombre+'</b><span>'+startPrice(item)+'</span>'+maintenance+'</span>'+icon('arrow','ne');
      $('#web-extras').append(element);
    }
    const link=main?element.querySelector('a'):element;
    link.dataset.service=item.id;
    link.addEventListener('click',()=>{
      siteSelect.value=item.id;
      chooseKind('web');
    });
  });
  const artEntrance=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      entry.target.classList.add('arrived');
      artEntrance.unobserve(entry.target);
    }
  },{threshold:.35});
  all('.web-art').forEach(art=>artEntrance.observe(art));
  all('[data-care]').forEach(b=>b.addEventListener('click',()=>setCare(b.dataset.care==='si')));
  all('[data-kind]').forEach(b=>b.addEventListener('click',()=>chooseKind(b.dataset.kind)));
  siteSelect.addEventListener('change',()=>{updateProject();updateMessage();});
  care.addEventListener('change',()=>setCare(care.checked));
  function webRequest(data){
    const item=currentProject();
    return [
      '¡Hola, Nexo Visual! Quiero cotizar un proyecto de desarrollo.',
      '',
      'Mi negocio es '+(data.get('negocio').trim()||'…'),
      'Actividad del negocio · '+(data.get('producto').trim()||'…'),
      item.nombre+' · '+startPrice(item)+(item.precio?' COP':''),
      care.checked?'Me interesa incluir mantenimiento · '+monthly(item):'Solo desarrollo, sin mantenimiento.',
      '',
      'Lo que necesito',
      data.get('necesidades').trim()||'…'
    ].join('\n');
  }
  function requestText(){
    const data=new FormData(form);
    if(!webPanel.hidden)return webRequest(data);
    const p=planes[planSelect.selectedIndex];
    const available=data.getAll('material');
    const lines=[
      '¡Hola, Nexo Visual! Quiero cotizar un anuncio.',
      '',
      'Mi negocio es '+(data.get('negocio').trim()||'…'),
      'Vendo '+(data.get('producto').trim()||'…'),
      'Paquete '+p.nombre+' · '+money(p.precio)+' COP'+(p.mensual?' al mes':''),
      duration.options[duration.selectedIndex].text+' y '+p.imagenes+' imágenes.',
      '',
      'Mi idea para el anuncio',
      data.get('mensaje').trim()||'…'
    ];
    if(available.length)lines.push('','Tengo material para enviar',available.join(', ')+'.');
    return lines.join('\n');
  }
  function updateMessage(){ $('#message').textContent=requestText(); }
  form.addEventListener('input',()=>{form.elements.mensaje.setCustomValidity('');form.elements.necesidades.setCustomValidity('');updateMessage();});
  form.addEventListener('change',updateMessage);
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const idea=webPanel.hidden?form.elements.mensaje:form.elements.necesidades;
    if(!idea.value.trim()){
      idea.setCustomValidity(webPanel.hidden?'Escribe qué te gustaría mostrar.':'Cuéntanos qué necesita tu negocio.');
      form.reportValidity();return;
    }
    updateMessage();
    window.location.assign(url(requestText()));
  });
  chooseKind(location.hash==='#web'?'web':'ads');
  window.addEventListener('hashchange',()=>{
    if(location.hash==='#web')chooseKind('web');
    if(location.hash==='#paquetes')chooseKind('ads');
  });
})();
