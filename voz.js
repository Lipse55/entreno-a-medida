// Voz grabada gratis (Kokoro) y sonidos de correcto e incorrecto. Cada voz es un solo archivo con todas las frases.
let AC=null;const BUF={},MAP={};let fuente=null,vozT=0,vozQ='',tonoT=0;
const vozOn=()=>S.voz!==false;
// En iPhone: que suene aunque esté en silencio, y "despertar" el audio con un sonido mudo dentro del toque.
function audio(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}try{if(!EL){EL=new Audio();EL.preload='auto';EL.setAttribute('playsinline','')}if(!EL.src||!EL.src.includes('voz-'+S.who)){EL.src='voz-'+S.who+'.mp3';EL.load()}if(!EL.ok){EL.muted=true;const p=EL.play();p&&p.then(()=>{EL.pause();EL.muted=false;EL.ok=1}).catch(()=>{EL.muted=false})}}catch(e){}
  if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}
  try{if(AC.state!=='running')AC.resume().catch(()=>{});const b=AC.createBuffer(1,1,22050),s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start(0)}catch(e){}
return AC}
let EL=null,elT=0;
// Plan B: el reproductor común del celular, saltando a cada frase.
function porElemento(keys,m){if(!EL)return false;let i=0;const sig=()=>{if(i>=keys.length)return;if(EL.readyState<1){EL.addEventListener('loadedmetadata',sig,{once:true});return}const[st,d]=m[keys[i++]];clearTimeout(elT);try{EL.currentTime=Math.max(0,st-.03);const p=EL.play();p&&p.catch(()=>{});elT=setTimeout(()=>{EL.pause();sig()},(d+.08)*1000)}catch(e){}};sig();return true}
function cargarVoz(v=S.who){if(v in BUF)return BUF[v];if(!audio()){BUF[v]=fetch(`voz-${v}.json`).then(r=>r.json()).then(m=>{MAP[v]=m;return BUF[v]=null}).catch(()=>BUF[v]=null);return BUF[v]}BUF[v]=Promise.all([fetch(`voz-${v}.json`).then(r=>r.json()),fetch(`voz-${v}.mp3`).then(r=>r.arrayBuffer())]).then(([m,b])=>{MAP[v]=m;return new Promise((ok,no)=>AC.decodeAudioData(b,ok,no))}).then(b=>BUF[v]=b).catch(()=>{BUF[v]=null;if(!MAP[v])fetch(`voz-${v}.json`).then(r=>r.json()).then(m=>MAP[v]=m).catch(()=>{})});return BUF[v]}
const normT=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f¡!¿?.,…]/g,'').replace(/\s+/g,' ').trim();
let KEYOF=null;const clave=t=>{t=String(t).trim();if(/^\d+$/.test(t))return'n'+t;const s=t.match(/^(\d+) segundos$/);if(s)return's'+s[1];const m=MAP[S.who];if(!m)return null;if(!KEYOF||KEYOF._v!==S.who){KEYOF={_v:S.who};for(const k in m)KEYOF[normT(m[k][2])]=k}return KEYOF[normT(t)]||null};
// decir(['ahora','x_sentadilla']) encadena frases. Sin la voz cargada, usa la del celular.
function decir(keys,ya){if(!vozOn())return;keys=[].concat(keys).filter(Boolean);if(!keys.length)return;const n=Date.now(),q=keys.join();if(!ya&&(n-vozT<2600||(q===vozQ&&n-vozT<6500)))return;vozT=n;vozQ=q;
  const b=BUF[S.who],m=MAP[S.who];if(m&&keys.every(k=>m[k])&&(!b||b instanceof Promise||!AC||AC.state!=='running')&&porElemento(keys,m))return;if(b&&!(b instanceof Promise)&&m&&keys.every(k=>m[k])){try{if(fuente)fuente.stop()}catch(e){}let t=AC.currentTime+.02;for(const k of keys){const[st,d]=m[k],s=AC.createBufferSource(),g=AC.createGain();g.gain.value=1;s.buffer=b;s.connect(g).connect(AC.destination);s.start(t,Math.max(0,st-.04),d+.08);t+=d+.05;fuente=s}return}
  cargarVoz();if(!window.speechSynthesis)return;const tx=keys.map(k=>m&&m[k]?m[k][2]:k).join(' ');try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(tx);u.lang='es-AR';speechSynthesis.speak(u)}catch(e){}}
function hablar(t,ya){const k=clave(t);if(k)decir(k,ya);else decir(t,ya)}
// Sonidos hechos en el momento: un "clin" brillante para bien y un "tuc-tuc" grave para mal.
function tono(ok){const a=audio();if(!a||!vozOn())return;const n=Date.now();if(!ok&&n-tonoT<1200)return;tonoT=n;const t=a.currentTime+.01;
  const nota=(f,d,dur,tipo,vol,filtro)=>{const o=a.createOscillator(),g=a.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(vol,t+d+.006);g.gain.exponentialRampToValueAtTime(.0008,t+d+dur);let x=o;if(filtro){const fl=a.createBiquadFilter();fl.type='lowpass';fl.frequency.value=filtro;o.connect(fl);x=fl}x.connect(g).connect(a.destination);o.start(t+d);o.stop(t+d+dur+.02)};
  if(ok){nota(1318.5,0,.5,'sine',.3);nota(1975.5,.075,.65,'sine',.26);nota(3951,.075,.25,'sine',.05)}else{nota(155,0,.13,'square',.16,800);nota(130,.17,.17,'square',.16,800)}}
