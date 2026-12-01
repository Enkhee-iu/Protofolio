{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const projects=[
 {t:"Asuu.Travel — Mongolia Travel Marketplace",url:"https://asuu.travel/en",items:["Аялагчдыг Монголын баталгаажсан хөтөч, жуулчны бааз, аяллын компаниудтай шууд холбодог marketplace платформ.","Чиглэл, огноо, хүний тоогоор хайх; хөтөч, бааз, багц аяллын жагсаалт; шууд асууж, аюулгүй захиалах flow.","6 хэлтэй (Монгол, English, Русский, 中文, 日本語, 한국어), QPay болон Visa/Mastercard төлбөртэй."],tags:["Marketplace","Booking","Multilingual","QPay"]},
 {t:"Ulaanbaatar Circus — Вэбсайт",url:"https://ulaanbaatar-circus-ztmb.vercel.app/",items:["Улаанбаатар Цирк уран бүтээлийн хамтлагийн тоглолт, эвент, төслүүдийг танилцуулах вэбсайт.","Altara, Lumira тоглолтын танилцуулга, фото галерей, багийн хэсэг.","Эвент захиалгын холбоо барих хэсэг, Instagram, Facebook, YouTube холбоосууд."],tags:["Vercel","Cloudinary","Gallery"]},
 {t:"Pet World — Амьтны PWA апп",url:"https://paw-ruby.vercel.app/",items:["Тэжээвэр амьтдад зориулсан Progressive Web App — утсан дээр апп шиг суулгаж ашиглах боломжтой.","Амьтан хайх, аврах зар (rescue posts) нийтлэх, хэрэглэгчийн профайл бүхий dashboard.","Clerk-ээр нэвтрэлт, бүртгэл; монгол хэлээр хариулдаг AI чат туслах."],tags:["Next.js","Clerk","PWA","AI Chat"]},
 {t:"Company Benefits Management System",url:"https://team-8-frontend.team8pinequest.workers.dev/employee-panel/dashboard",items:["Next.js, TypeScript, Apollo GraphQL ашиглан ажилтны мэдээлэл, байгууллагын benefit системийг удирдах full-stack платформ хөгжүүлэлтэд оролцож, type-safe GraphQL architecture дээр ажилласан.","Cloudflare D1, Drizzle ORM дээр өгөгдлийн сангийн бүтэц, query/mutation, resolver болон CRUD бизнес логик хэрэгжүүлсэн.","GitHub Actions, GraphQL Code Generator, Cloudflare Workers бүхий monorepo-д CI/CD, type safety, production deployment-ийг сайжруулсан."],tags:["Next.js","TypeScript","Apollo GraphQL","Cloudflare D1","Drizzle","GitHub Actions"]},
 {t:"PineExam — Online Examination Platform",url:"https://pinequest-e2-team-8.vercel.app/login?role=admin",items:["Шалгалт үүсгэх, өгөх, үр дүн боловсруулах үндсэн flow-г хөгжүүлсэн.","Exam Runtime — session, timer, хариулт хадгалалт, шалгалт үргэлжлүүлэх логик.","Supabase, Redis ашиглан өгөгдөл, caching, rate limiting шийдсэн."],tags:["Supabase","Redis","Caching","Rate limiting"]}
];
const skills=[["Хэл, вэб","JavaScript, TypeScript, SQL, HTML, CSS, PWA (Progressive Web App)"],["Framework & Library","React, Next.js, NestJS, Express.js, GraphQL (Apollo), Three.js, Tailwind CSS"],["Backend & Data","Node.js, Prisma, Drizzle ORM, Supabase, Redis (caching, rate limiting), JWT, bcrypt"],["Архитектур","MVC — Models, Routing, Controllers; Monorepo; type-safe GraphQL"],["Auth","Authentication & authorization, password hashing, JWT, Clerk"],["Өгөгдлийн сан & Storage","PostgreSQL, MongoDB, Supabase, Cloudflare D1, R2, Cloudinary"],["Cloud & Deployment","Vercel, Cloudflare Workers, CI/CD (GitHub Actions)"],["AI","AI chat assistant интеграц, AI хэрэгслүүдийг хөгжүүлэлтэд ашиглах"],["Хэрэгслүүд","Git, GitHub, Docker, GitHub Actions, GraphQL Code Generator, ESLint, Postman, Wrangler"],["UI","Tailwind CSS, Daisy UI, Radix UI, shadcn/ui"]];

const views={
 home:{label:"Өрөө"},
 about:{label:"Миний тухай",obj:"Неон самбар",pos:[-1.6,2.35,-0.4],tgt:[-1.6,2.35,-2.95],html:`<span class="kick">Миний тухай</span><h2>Урлагаас кодруу</h2>
  <p>React, Next.js, TypeScript болон cloud технологи ашиглан веб аппликейшн хөгжүүлэх, өгөгдлийн сан төлөвлөх, API болон frontend/backend системүүдийг интеграцчлах чиглэлээр ажилладаг Full-stack хөгжүүлэгч.</p>
  <p>Шинэ технологи, AI хэрэгслүүдийг хурдан суралцаж бодит төсөлд нэвтрүүлдэг. 2016 оноос соёл урлагийн салбарт ажиллаж, хажуугаар нь програмчлалыг бие даан сурч Pinecone Academy-г төгссөн.</p>
  <p>Маркетингийн стратеги, эвент зохион байгуулалт, PR-ыг технологийн шийдлүүдтэй хослуулан байгууллагын өсөлтөд хувь нэмэр оруулж ирсэн.</p>
  <div class="stats"><div class="stat"><b>15</b><span>төсөл дээр ажилласан</span></div><div class="stat"><b>3</b><span>багийн төсөл ахалсан</span></div><div class="stat"><b>1.6</b><span>жилийн хөгжүүлэлтийн туршлага</span></div><div class="stat"><b>2016</b><span>оноос урлагийн салбарт</span></div></div>`},
 work:{label:"Төслүүд",obj:"Монитор",pos:[0,1.78,-0.35],tgt:[0,1.72,-2.2],html:`<span class="kick">Pinecone Academy · Software Developer</span><h2>Төслүүд</h2><p class="when" style="margin-bottom:14px">2025.08 – 2026.05</p>`+projects.map(p=>`<div class="card"><h3>${esc(p.t)}</h3>${p.url?`<a class="live" href="${esc(p.url)}" target="_blank" rel="noopener">Сайт үзэх ↗</a>`:''}<ul>${p.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul><div class="tags">${p.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div></div>`).join('')},
 skills:{label:"Ур чадвар",obj:"Номын тавиур",pos:[-0.2,1.6,-0.6],tgt:[-3.8,1.2,-1.0],html:`<span class="kick">Номын тавиур</span><h2>Технологийн стек</h2>`+skills.map(s=>`<div class="sk"><h3>${esc(s[0])}</h3><div>${esc(s[1])}</div></div>`).join('')},
 edu:{label:"Боловсрол",obj:"Диплом",pos:[2.2,2.15,-0.7],tgt:[2.2,2.15,-2.95],html:`<span class="kick">Хананд өлгөөтэй</span><h2>Боловсрол</h2>
  <div class="card"><span class="when">2025 – 2026</span><h3 style="margin-top:6px">Pinecone Academy</h3><p style="margin:0">Software Developer хөтөлбөр — амжилттай төгссөн</p><a class="cert" href="img/pinecone-certificate.png" target="_blank" rel="noopener"><img src="img/pinecone-certificate.png" alt="Pinecone Academy — Certificate of Completion, Enhee Tuyatsetseg, 2026.04.18" loading="lazy"></a></div>
  <div class="card"><span class="when">2010 – 2014</span><h3 style="margin-top:6px">Үндэсний Техникийн Их Сургууль</h3><p style="margin:0">Бизнесийн удирдлага — Бакалавр</p><a class="cert" href="img/utds-diploma.jpg" target="_blank" rel="noopener"><img src="img/utds-diploma.jpg" alt="Үндэсний Техникийн Дээд Сургууль — Бакалаврын диплом, Бизнесийн менежмент" loading="lazy"></a></div>`},
 contact:{label:"Холбогдох",obj:"Утас",pos:[-0.75,2.0,-0.75],tgt:[-1.0,1.06,-1.55],html:`<span class="kick">Утсаа аваарай</span><h2>Хамтдаа бүтээе</h2><p>Шинэ төсөл, ажлын санал, хамтын ажиллагааны талаар чөлөөтэй холбогдоорой.</p>
  <div class="contact"><div class="row"><small>Имэйл</small><a id="mail" href="mailto:Enkheetuyatsetseg@gmail.com">Enkheetuyatsetseg@gmail.com</a><button class="copy" data-c="mail" type="button">Хуулах</button></div>
  <div class="row"><small>Утас</small><a id="tel" href="tel:+97691025707">+976 9102 5707</a><button class="copy" data-c="tel" type="button">Хуулах</button></div>
  <div class="row"><small>Байршил</small><span>Баянгол дүүрэг, Улаанбаатар</span></div></div>`}
};

const dock=document.getElementById('dock'),panel=document.getElementById('panel'),pbody=document.getElementById('pbody');
dock.innerHTML=Object.keys(views).map(k=>`<button type="button" data-v="${k}" aria-pressed="${k==='home'}">${esc(views[k].label)}</button>`).join('');
let current='home';
const go=k=>{
  current=k;
  dock.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===k));
  if(k==='home'){panel.classList.remove('open');document.body.classList.remove('sheet')}
  else{pbody.innerHTML=views[k].html;panel.scrollTop=0;panel.classList.add('open');document.body.classList.add('sheet');bindCopy()}
  document.getElementById('hint').style.opacity=k==='home'?1:0;
};
dock.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(b.dataset.v)});
document.getElementById('close').addEventListener('click',()=>go('home'));
addEventListener('keydown',e=>{if(e.key==='Escape')go('home')});
function bindCopy(){pbody.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',()=>{const t=document.getElementById(b.dataset.c).textContent;try{navigator.clipboard.writeText(t).then(()=>{b.textContent='Хуулсан!';setTimeout(()=>b.textContent='Хуулах',1500)},()=>{b.textContent='Гараар хуулна уу'})}catch(err){b.textContent='Гараар хуулна уу'}}))}

const loader=document.getElementById('loader');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fail=()=>{document.getElementById('ldt').textContent='3D ачаалж чадсангүй — доорх цэсээр үзнэ үү';setTimeout(()=>loader.classList.add('done'),1400);document.body.style.background='radial-gradient(900px 600px at 60% 30%,#3a1c16,#111116)'};

const start=()=>{
 if(!window.THREE){fail();return}
 const canvas=document.getElementById('stage');
 let R;try{R=new THREE.WebGLRenderer({canvas,antialias:true})}catch(e){fail();return}
 R.setPixelRatio(Math.min(devicePixelRatio,2));
 R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
 R.outputEncoding=THREE.sRGBEncoding;
 const scene=new THREE.Scene();
 scene.background=new THREE.Color(0x111116);
 scene.fog=new THREE.Fog(0x111116,12,26);
 const cam=new THREE.PerspectiveCamera(45,1,.05,60);

 /* helpers */
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.75,metalness:.05},o));
 const box=(w,h,d,mat,x,y,z,parent=scene)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m};
 const allTex=[];const texCanvas=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;const o={c,t,draw:()=>{const g=c.getContext('2d');g.clearRect(0,0,w,h);draw(g,w,h);t.needsUpdate=true}};allTex.push(o);return o};
 const hot={};const tag=(k,obj)=>{obj.traverse(o=>o.userData.k=k);hot[k]=obj};

 /* lights */
 scene.add(new THREE.HemisphereLight(0x9fb4d0,0x2a1a14,.45));
 const moon=new THREE.DirectionalLight(0xbcd4ff,.55);moon.position.set(4,7,5);moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);
 Object.assign(moon.shadow.camera,{left:-6,right:6,top:6,bottom:-6});scene.add(moon);
 const lampL=new THREE.PointLight(0xffa070,1.6,7,2);lampL.position.set(1.35,2.05,-2.0);lampL.castShadow=true;lampL.shadow.mapSize.set(512,512);scene.add(lampL);
 const neonL=new THREE.PointLight(0xff6b4a,1.1,5,2);neonL.position.set(-1.6,2.35,-2.4);scene.add(neonL);
 const screenL=new THREE.PointLight(0xcfe8ff,.7,3.5,2);screenL.position.set(0,1.7,-1.8);scene.add(screenL);

 /* room */
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(14,14),M(0x3a2c26,{roughness:.9}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
 box(8,7,.1,M(0x2a2a33),0,3.5,-3.05);
 box(.1,7,7,M(0x25252d),-4.05,3.5,.45);
 const rug=new THREE.Mesh(new THREE.CircleGeometry(1.9,48),M(0xff6b4a,{roughness:1}));rug.rotation.x=-Math.PI/2;rug.position.set(0,.005,-.6);rug.receiveShadow=true;scene.add(rug);
 const rug2=new THREE.Mesh(new THREE.RingGeometry(1.5,1.62,48),M(0xcfe8ff,{roughness:1}));rug2.rotation.x=-Math.PI/2;rug2.position.set(0,.008,-.6);scene.add(rug2);
 /* window on left wall */
 const win=texCanvas(512,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0b1730');gr.addColorStop(1,'#26304d');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.fillStyle=`rgba(255,255,255,${Math.random()*.8})`;g.fillRect(Math.random()*w,Math.random()*h*.6,2,2)}g.fillStyle='#f6f1d8';g.beginPath();g.arc(370,120,42,0,7);g.fill();g.fillStyle='#141a2c';for(let i=0;i<9;i++){const bw=40+Math.random()*30,bh=80+Math.random()*180;g.fillRect(i*60-10,h-bh,bw,bh)}g.fillStyle='#ffcf7a';for(let i=0;i<60;i++)g.fillRect(Math.random()*w,h-Math.random()*200,4,6)});
 const winM=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.6),new THREE.MeshBasicMaterial({map:win.t}));winM.rotation.y=Math.PI/2;winM.position.set(-3.99,2.4,1.5);scene.add(winM);
 box(.08,.08,1.7,M(0x1a1a20),-3.96,2.4,1.5);box(.08,1.7,.08,M(0x1a1a20),-3.96,2.4,1.5);

 /* desk */
 const wood=M(0x8a5a3c,{roughness:.6});
 box(3.2,.08,1.3,wood,0,1.0,-2.05);
 [[-1.5,-2.6],[1.5,-2.6],[-1.5,-1.5],[1.5,-1.5]].forEach(([x,z])=>box(.07,1,.07,M(0x1c1c22),x,.5,z));
 /* monitor */
 const mon=new THREE.Group();scene.add(mon);
 box(.12,.5,.08,M(0x1c1c22,{metalness:.6,roughness:.3}),0,1.28,-2.42,mon);
 box(.5,.03,.3,M(0x1c1c22,{metalness:.6,roughness:.3}),0,1.055,-2.4,mon);
 box(1.7,1.0,.06,M(0x15151a,{metalness:.5,roughness:.3}),0,1.75,-2.35,mon);
 const scr=texCanvas(1024,600,()=>{});
 const scrM=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.92),new THREE.MeshBasicMaterial({map:scr.t}));scrM.position.set(0,1.75,-2.315);mon.add(scrM);
 tag('work',mon);
 box(1.0,.03,.32,M(0x22222a),0,1.055,-1.65);
 box(.12,.03,.2,M(0x22222a),.75,1.055,-1.65);
 /* mug */
 const mug=new THREE.Mesh(new THREE.CylinderGeometry(.08,.07,.18,24),M(0xcfe8ff,{roughness:.4}));mug.position.set(1.05,1.13,-1.7);mug.castShadow=true;scene.add(mug);
 /* lamp */
 box(.25,.04,.25,M(0x1c1c22),1.35,1.06,-2.3);
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.9),M(0x1c1c22));pole.position.set(1.35,1.5,-2.3);scene.add(pole);
 const shade=new THREE.Mesh(new THREE.ConeGeometry(.22,.25,24,1,true),M(0xff6b4a,{side:THREE.DoubleSide,emissive:0x5a1a0a}));shade.position.set(1.35,2.0,-2.15);shade.rotation.x=.5;shade.castShadow=true;scene.add(shade);
 const bulb=new THREE.Mesh(new THREE.SphereGeometry(.06,16,16),new THREE.MeshBasicMaterial({color:0xffe2c4}));bulb.position.set(1.35,1.94,-2.1);scene.add(bulb);
 /* phone */
 const ph=new THREE.Group();scene.add(ph);
 box(.26,.025,.48,M(0x101014,{metalness:.6,roughness:.2}),-1.0,1.055,-1.55,ph);
 const phT=texCanvas(256,480,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#ff6b4a');gr.addColorStop(1,'#cfe8ff');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#111';g.font='700 54px Unbounded, sans-serif';g.textAlign='center';g.fillText('Hi!',w/2,200);g.font='600 26px Manrope, sans-serif';g.fillText('Холбогдох',w/2,260)});
 const phS=new THREE.Mesh(new THREE.PlaneGeometry(.22,.42),new THREE.MeshBasicMaterial({map:phT.t}));phS.rotation.x=-Math.PI/2;phS.position.set(-1.0,1.069,-1.55);ph.add(phS);
 tag('contact',ph);
 /* chair */
 const ch=new THREE.Group();scene.add(ch);
 box(.8,.08,.75,M(0x2b2b35),0,.6,-.95,ch);box(.8,.85,.08,M(0x2b2b35),0,1.05,-.55,ch);
 const cp=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.55),M(0x111));cp.position.set(0,.3,-.95);ch.add(cp);
 box(.7,.04,.7,M(0x111),0,.04,-.95,ch);ch.rotation.y=.35;
 /* neon sign */
 const neon=texCanvas(1024,384,(g,w,h)=>{g.clearRect(0,0,w,h);g.shadowColor='#ff6b4a';g.shadowBlur=40;g.strokeStyle='#ffb09c';g.lineWidth=8;g.font='700 130px Unbounded, sans-serif';g.textAlign='center';g.textBaseline='middle';g.strokeText('Энхээ',w/2,h/2-20);g.fillStyle='#fff1ec';g.fillText('Энхээ',w/2,h/2-20);g.shadowColor='#cfe8ff';g.font='600 46px Manrope, sans-serif';g.fillStyle='#cfe8ff';g.fillText('< software developer />',w/2,h-50)});
 const neonG=new THREE.Group();scene.add(neonG);
 box(2.0,.85,.04,M(0x16161c),-1.6,2.35,-2.98,neonG);
 const nm=new THREE.Mesh(new THREE.PlaneGeometry(1.9,.71),new THREE.MeshBasicMaterial({map:neon.t,transparent:true}));nm.position.set(-1.6,2.35,-2.955);neonG.add(nm);
 tag('about',neonG);
 /* diploma */
 const dip=texCanvas(640,480,(g,w,h)=>{g.fillStyle='#f4efe4';g.fillRect(0,0,w,h);g.strokeStyle='#b8925a';g.lineWidth=10;g.strokeRect(24,24,w-48,h-48);g.fillStyle='#2a2a33';g.textAlign='center';g.font='700 46px Unbounded, sans-serif';g.fillText('ДИПЛОМ',w/2,130);g.font='600 28px Manrope, sans-serif';g.fillText('Үндэсний Техникийн Их Сургууль',w/2,210);g.fillText('Бизнесийн удирдлага · Бакалавр',w/2,255);g.font='600 24px Manrope, sans-serif';g.fillStyle='#7a6a55';g.fillText('Т.Энхээ · 2014',w/2,330);g.fillStyle='#ff6b4a';g.beginPath();g.arc(w/2,395,30,0,7);g.fill()});
 const dipG=new THREE.Group();scene.add(dipG);
 box(1.05,.8,.05,M(0x3b2a1c),2.2,2.15,-2.97,dipG);
 const dm=new THREE.Mesh(new THREE.PlaneGeometry(.95,.7),new THREE.MeshStandardMaterial({map:dip.t,roughness:.9}));dm.position.set(2.2,2.15,-2.94);dipG.add(dm);
 box(.55,.42,.04,M(0x3b2a1c),3.1,1.55,-2.97,dipG);
 const pc=texCanvas(320,240,(g,w,h)=>{g.fillStyle='#cfe8ff';g.fillRect(0,0,w,h);g.fillStyle='#2a2a33';g.textAlign='center';g.font='700 30px Unbounded, sans-serif';g.fillText('Pinecone',w/2,105);g.font='600 22px Manrope, sans-serif';g.fillText('Academy · 2026',w/2,150)});
 const pm=new THREE.Mesh(new THREE.PlaneGeometry(.48,.35),new THREE.MeshStandardMaterial({map:pc.t}));pm.position.set(3.1,1.55,-2.945);dipG.add(pm);
 tag('edu',dipG);
 /* bookshelf with skill books */
 const shelf=new THREE.Group();scene.add(shelf);
 const sw=M(0x5b3b28,{roughness:.7});
 box(.45,2.6,.06,sw,-3.75,1.3,-2.25,shelf);box(.45,2.6,.06,sw,-3.75,1.3,.25,shelf);
 [.05,.7,1.35,2.0,2.6].forEach(y=>box(.45,.05,2.5,sw,-3.75,y,-1.0,shelf));
 const bookNames=["React","Next.js","TS","Node","Nest","SQL","Prisma","GraphQL","Mongo","Docker","Git","Redis","Tailwind","Vercel","D1","JWT"];
 const bcol=[0xff6b4a,0xcfe8ff,0xf3f4f7,0x6b7cff,0xffc36b,0x3dd6b5,0xe86b9a];
 let bi=0;
 [.1,.75,1.4,2.05].forEach((y,row)=>{let z=-2.15;while(z<.05){const th=.1+((bi*7)%5)*.02,hh=.38+((bi*3)%4)*.05;
   const idx=bi;const spine=texCanvas(64,256,(g,w,h)=>{g.fillStyle='#'+bcol[idx%bcol.length].toString(16).padStart(6,'0');g.fillRect(0,0,w,h);g.save();g.translate(w/2,h/2);g.rotate(-Math.PI/2);g.fillStyle='#16161c';g.font='700 26px Manrope, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(bookNames[idx%bookNames.length],0,0);g.restore()});
   const side=M(bcol[idx%bcol.length],{roughness:.8}),sp=M(0xffffff,{map:spine.t,roughness:.8});const mats=[sp,side,M(0xf1ece0),M(0xf1ece0),side,side];
   const b=new THREE.Mesh(new THREE.BoxGeometry(.3,hh,th),mats);b.position.set(-3.62,y+hh/2,z+th/2);
   if(row%2&&bi%6===5){b.rotation.x=.25;b.position.z+=.04}
   b.castShadow=true;shelf.add(b);z+=th+.012;bi++;if(bi>60)break}});
 tag('skills',shelf);
 /* plant */
 const pot=new THREE.Mesh(new THREE.CylinderGeometry(.22,.17,.4,20),M(0xcfe8ff));pot.position.set(3.2,.2,-2.4);pot.castShadow=true;scene.add(pot);
 for(let i=0;i<9;i++){const lf=new THREE.Mesh(new THREE.ConeGeometry(.08,.9,6),M(0x3b8f5a));const a=i/9*Math.PI*2;lf.position.set(3.2+Math.cos(a)*.08,.75,-2.4+Math.sin(a)*.08);lf.rotation.set(Math.sin(a)*.4,0,-Math.cos(a)*.4);lf.castShadow=true;scene.add(lf)}

 /* hotspot markers */
 const markers=[];
 const mk=(k,x,y,z)=>{const t=texCanvas(512,160,(g,w,h)=>{g.fillStyle='rgba(18,18,24,.88)';g.beginPath();g.moveTo(80,10);g.arcTo(w-10,10,w-10,h-10,70);g.arcTo(w-10,h-10,10,h-10,70);g.arcTo(10,h-10,10,10,70);g.arcTo(10,10,w-10,10,70);g.fill();g.strokeStyle='#ff6b4a';g.lineWidth=6;g.stroke();g.fillStyle='#ff6b4a';g.beginPath();g.arc(80,h/2,22,0,7);g.fill();g.fillStyle='#f3f4f7';g.font='700 50px Manrope, sans-serif';g.textBaseline='middle';g.fillText(views[k].label,124,h/2+3)});
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t.t,depthTest:false,transparent:true}));s.scale.set(.96,.3,1);s.position.set(x,y,z);s.renderOrder=10;s.userData.k=k;s.userData.y=y;scene.add(s);markers.push(s)};
 mk('about',-1.6,2.98,-2.85);mk('work',0,2.45,-2.3);mk('skills',-3.55,2.95,-1.0);mk('edu',2.2,2.78,-2.85);mk('contact',-1.0,1.38,-1.5);

 /* dust */
 const N=260,pp=new Float32Array(N*3);for(let i=0;i<N;i++){pp[i*3]=(Math.random()-.5)*8;pp[i*3+1]=Math.random()*4;pp[i*3+2]=-3+Math.random()*6}
 const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(pp,3));
 const dust=new THREE.Points(dg,new THREE.PointsMaterial({color:0xffd9c8,size:.02,transparent:true,opacity:.6}));scene.add(dust);

 /* monitor typing */
 const code=[["const ","enkhee"," = {"],["  role:",' "Full-stack Developer",'],["  stack:",' ["React","Next.js","TS"],'],["  backend:",' ["NestJS","GraphQL","Prisma"],'],["  projects:"," 15,"],["  teamsLed:"," 3,"],["  openToWork:"," true"],["};"],[""],["enkhee",".build(","yourIdea",");"]];
 const full=code.map(l=>l.join(''));const total=full.reduce((a,l)=>a+l.length+1,0);let typed=0,lastT=0;
 const drawScreen=n=>{const g=scr.c.getContext('2d'),w=1024,h=600;g.fillStyle='#0f1420';g.fillRect(0,0,w,h);g.fillStyle='#1a2133';g.fillRect(0,0,w,44);['#ff6b4a','#ffc36b','#3dd6b5'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.arc(28+i*26,22,8,0,7);g.fill()});g.fillStyle='#a9adbb';g.font='500 20px JetBrains Mono, monospace';g.fillText('enkhee.ts',110,29);
  g.font='500 30px JetBrains Mono, monospace';let left=n,y=100;
  for(let i=0;i<code.length&&left>0;i++){let x=40;g.fillStyle='#5a6175';g.fillText(String(i+1).padStart(2,' '),x-20,y);x+=40;
   const cols=['#ff6b4a','#cfe8ff','#f3f4f7','#ffc36b'];
   for(let j=0;j<code[i].length&&left>0;j++){const part=code[i][j].slice(0,left);left-=part.length;g.fillStyle=cols[j%cols.length];g.fillText(part,x,y);x+=g.measureText(part).width}
   left-=1;if(left<=0&&Math.floor(performance.now()/450)%2){g.fillStyle='#ff6b4a';g.fillRect(x+2,y-26,14,32)}y+=46}
  scr.t.needsUpdate=true};

 /* camera control */
 const tgt=new THREE.Vector3(0,1.3,-1.4),camPos=new THREE.Vector3();
 let theta=.55,phi=1.12,rad=7.2,dTheta=theta,dPhi=phi;
 const curT=new THREE.Vector3(0,1.3,-1.2),curP=new THREE.Vector3(5,6,9);
 const ray=new THREE.Raycaster(),pt=new THREE.Vector2();
 let down=null,moved=0,mx=0,my=0;
 const pick=e=>{const r=canvas.getBoundingClientRect();pt.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pt,cam);
  const hits=ray.intersectObjects([...markers,...Object.values(hot)],true);return hits.length?hits[0].object.userData.k:null};
 canvas.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,t:dTheta,p:dPhi};moved=0;canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;
  if(down){const dx=e.clientX-down.x,dy=e.clientY-down.y;moved=Math.max(moved,Math.hypot(dx,dy));if(moved>5){canvas.classList.add('drag');if(current!=='home')go('home');dTheta=Math.max(-.35,Math.min(1.25,down.t-dx*.005));dPhi=Math.max(.75,Math.min(1.42,down.p-dy*.004))}}
  else if(e.pointerType==='mouse'){canvas.classList.toggle('hot',!!pick(e))}});
 canvas.addEventListener('pointerup',e=>{canvas.classList.remove('drag');if(down&&moved<6){const k=pick(e);if(k)go(k)}down=null});
 canvas.addEventListener('wheel',e=>{if(current==='home'){rad=Math.max(4.5,Math.min(9.5,rad+e.deltaY*.004))}},{passive:true});

 let W=0,H=0,narrow=false;
 const size=()=>{W=innerWidth;H=innerHeight;narrow=W<700;R.setSize(W,H,false);cam.aspect=W/H;cam.fov=narrow?62:45;cam.updateProjectionMatrix();rad=narrow?7.4:7.2;tgt.y=narrow?1.1:1.3;if(narrow&&!size.done){dTheta=theta=.3}size.done=1};
 size();addEventListener('resize',size);
 let offX=0,offY=0;
 const clock=new THREE.Clock();
 let first=true;
 const tick=()=>{
  const t=clock.getElapsedTime(),dt=Math.min(clock.getDelta(),.05);
  theta+=(dTheta-theta)*.08;phi+=(dPhi-phi)*.08;
  const v=views[current];
  if(current==='home'){
   const sway=reduce?0:Math.sin(t*.2)*.04;
   camPos.set(tgt.x+rad*Math.sin(phi)*Math.sin(theta+sway+mx*.08),tgt.y+rad*Math.cos(phi)-my*.3,tgt.z+rad*Math.sin(phi)*Math.cos(theta+sway+mx*.08));
   curT.lerp(tgt,.06);curP.lerp(camPos,.05);
  }else{
   const p=new THREE.Vector3(...v.pos),q=new THREE.Vector3(...v.tgt);
   if(narrow){const back=p.clone().sub(q).normalize().multiplyScalar(.9);p.add(back)}
   p.x+=mx*.15;p.y-=my*.1;curT.lerp(q,.07);curP.lerp(p,.06)}
  cam.position.copy(curP);cam.lookAt(curT);
  const open=current!=='home';
  offX+=(((open&&!narrow)?Math.min(220,W*.2):0)-offX)*.1;
  offY+=(((open&&narrow)?H*.28:(narrow?-H*.06:0))-offY)*.1;
  cam.setViewOffset(W,H,offX,offY,W,H);
  markers.forEach((m,i)=>{m.position.y=m.userData.y+(reduce?0:Math.sin(t*2+i)*.04);m.material.opacity+=((open?0:1)-m.material.opacity)*.1;m.visible=m.material.opacity>.02});
  if(t-lastT>.045){lastT=t;typed=typed>total+60?0:typed+1;drawScreen(Math.min(typed,total))}
  lampL.intensity=1.6+(reduce?0:Math.sin(t*3)*.03);
  neonL.intensity=1.1+(reduce?0:(Math.random()<.01?-.6:0));
  dust.rotation.y=t*.02;
  R.render(scene,cam);
  if(first){first=false;loader.classList.add('done')}
  requestAnimationFrame(tick)};
 const fontsReady=document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))]):Promise.resolve();
 fontsReady.then(()=>{allTex.forEach(x=>{if(x!==scr&&x!==win)x.draw()});tick()});
};
try{start()}catch(err){console.error(err);fail()}
}
