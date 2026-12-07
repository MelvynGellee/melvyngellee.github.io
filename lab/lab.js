(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const header = $('.topbar'), progress = $('#progress');
  addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${max > 0 ? scrollY/max*100 : 0}%`;
    header.classList.toggle('scrolled', scrollY > 24);
  }, {passive:true});

  // Mobile navigation
  const menu = $('.mobile-menu'), nav = $('.topbar nav');
  menu?.addEventListener('click', () => nav.classList.toggle('open'));
  $$('.topbar nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

  // Scroll reveals: GSAP when available, native observer fallback.
  const revealTargets = $$('.section-top,.about-grid,.work-heading,.project,.tool,.contact h2,.contact-row');
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    revealTargets.forEach((el, i) => {
      gsap.fromTo(el, {y:32, opacity:0}, {
        y:0, opacity:1, duration:.85, ease:'power3.out',
        delay: el.classList.contains('project') ? (i%3)*.07 : 0,
        scrollTrigger:{trigger:el,start:'top 88%',once:true}
      });
    });
    gsap.from('.hero-copy > *', {y:24,opacity:0,duration:1,stagger:.11,ease:'power3.out',delay:.15});
  } else {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}
    }),{threshold:.12});
    revealTargets.forEach(el=>{el.classList.add('reveal');io.observe(el)});
  }

  // Real project data and original assets are reused from the untouched source copy.
  const projects = {
    chrome:{title:'CHROMESTESIA',kicker:'01 / TEAM PROJECT · 2.5D PLATFORMER',description:'A 2.5D platformer where sound frequencies reveal and transform the world. The challenge: turn an invisible phenomenon into a readable, satisfying gameplay language.',video:'../assets/chrome_trailer.mp4',image:'../assets/Glados_Chromestesia_Logo.png',sections:[
      {title:'Making sound visible',text:'The central mechanic connects audio frequencies to the environment: the player experiments with sound to reveal platforms and understand how the space works. This makes the level itself part of the learning process.',image:'../assets/docs/chromesthesia/colors.png',alt:'Chromestesia colour and frequency exploration'},
      {title:'Building the level language',text:'I worked on level design elements and on how each space introduces, tests and reinforces the mechanic. The goal was to make experimentation intuitive, then gradually combine ideas to create more expressive challenges.',image:'../assets/docs/chromesthesia/ld_ideas.png',alt:'Chromestesia level design ideas'},
      {title:'From concept to playable experience',text:'The project involved translating a shared creative direction into concrete design material and communicating it across a multidisciplinary team.',image:'../assets/docs/chromesthesia/screen_3.jpg',alt:'Chromestesia gameplay screenshot'}
    ],links:[['WATCH THE WALKTHROUGH','../assets/docs/chromesthesia/chrome_walkthrough.mp4'],['PITCH DECK','../assets/docs/chromesthesia/pitch_deck.pdf'],['LEVEL DESIGN ELEMENTS','../assets/docs/chromesthesia/ld_elements.xlsx'],['CONCEPT DOCUMENT','../assets/docs/chromesthesia/concept_doc.pdf']]},
    bloodlust:{title:'BLOODLUST',kicker:'02 / TEAM PROJECT · COMBAT & GAME FEEL',description:'A 3D brawler focused on readable, impactful combat. My work brought together combat design and sound design to make every action communicate clearly to the player.',video:'../assets/bloodlust_trailer.mp4',image:'../assets/bloodlust.png',sections:[
      {title:'Designing the impact',text:'A hit needs to be understood as much as it needs to be felt. I worked on the relationship between timing, hitstop, screen shake and sound so that attacks have a clear sense of weight and consequence.',image:'../assets/docs/bloodlust/screenshot03.png',alt:'Bloodlust combat screenshot'},
      {title:'Feedback as a gameplay system',text:'The feedback is not decoration: it reinforces timing, communicates success and helps the player read what happened during a fast encounter. I focused on coordinating audiovisual cues with the combat rhythm.',image:'../assets/docs/bloodlust/screenshot06.png',alt:'Bloodlust combat feedback'},
      {title:'Iterating and documenting',text:'Playtests and iteration helped us refine the experience. I documented the intended feel and the design decisions so the team could work toward a consistent result.',image:'../assets/docs/bloodlust/screenshot08.png',alt:'Bloodlust in-game scene'}
    ],links:[['WATCH THE WALKTHROUGH','../assets/docs/bloodlust/bloodlust_walkthrough.mp4'],['GAME FEEL DOCUMENT','../assets/docs/bloodlust/gamefeel_doc.pdf'],['GAME DESIGN DOCUMENT','../assets/docs/bloodlust/gdd.pdf'],['CONCEPT DOCUMENT','../assets/docs/bloodlust/game_concept_v1.pdf']]},
    ungor:{title:'UNGOR BOK',kicker:'03 / SOLO PROJECT · ONE-BUTTON PLATFORMER',description:'A one-button platformer built around a grappling hook. With no conventional movement or jump input, the player learns to read trajectories, momentum and timing.',video:'../assets/ungor_trailer.mp4',image:'../assets/ungor_bok.jpg',sections:[
      {title:'One input, many decisions',text:'The player only uses Space. Holding it launches and maintains the grapple, while the challenge comes from choosing when to commit, where to attach and how to carry momentum through the level.',image:'../assets/docs/ungor/screen_1.jpg',alt:'Ungor Bok gameplay'},
      {title:'Teaching through level design',text:'The level introduces the grappling hook in controlled situations, then asks the player to combine distance, speed and timing. Optional routes and destructible shortcuts reward mastery without blocking the main path.',image:'../assets/GelleeMelvyn_GD1A_Screenshot_2.png',alt:'Ungor Bok level design'},
      {title:'Tuning the game feel',text:'I iterated on grapple feedback, bounce, camera response and movement limits to make traversal readable and satisfying. The project is also an exploration of how a strict input constraint can create expressive gameplay.',image:'../assets/ungor_bok.jpg',alt:'Ungor Bok project artwork'}
    ],links:[['PLAY THE GAME ON ITCH.IO','https://melvyng.itch.io/ungor-bok'],['WATCH THE WALKTHROUGH','../assets/docs/ungor/ungor_walkthrough.mp4'],['ONE-PAGE CONCEPT','../assets/docs/ungor/one_page_document_concept.pdf']]},
    monster:{title:'MONSTER HUNTER: UX REFOCUS',kicker:'04 / UX CASE STUDY · RESEARCH & PROTOTYPING',description:'A UX case study exploring how to make a dense action-game interface easier to understand without removing its depth.',image:'../assets/mh.jpg',sections:[
      {title:'Understanding the friction',text:'We used task analysis and journey mapping to identify moments where information density or navigation slowed players down. The aim was to work from player goals rather than redesign screens for appearance alone.',image:'../assets/mh_hta.jpg',alt:'Monster Hunter hierarchical task analysis'},
      {title:'Reworking information hierarchy',text:'The research informed a clearer structure for key information and actions. We explored how grouping, labels and visual priority could reduce cognitive load while keeping advanced information available.',image:'../assets/mh_figma_heuristics.png',alt:'Monster Hunter UX heuristics'},
      {title:'From research to prototype',text:'Wireframes and interactive Figma work helped turn the findings into a testable direction, connecting the initial problems to concrete interface decisions.',image:'../assets/mh_wireframes.jpg',alt:'Monster Hunter interface wireframes'}
    ],links:[['OPEN FIGMA RESEARCH BOARD','https://www.figma.com/board/p2ecsPdw0Nsvcc8RyfKGwx/PES?node-id=0-1&t=nz2nZEmIFNTCWgEf-1'],['VIEW PROTOTYPE DEMO','../assets/mh_prototype_demo.mp4'],['UX WIREFRAMES','../assets/mh_wireframes.jpg'],['HTA ANALYSIS','../assets/mh_hta.jpg']]},
    soisy:{title:'SOISY TON JEU',kicker:'05 / VOLUNTEERING · COMMUNITY EXPERIENCE',description:'Helping create welcoming board-game events where newcomers and enthusiasts can meet, discover games and enjoy playing together.',image:'../assets/stj.png',sections:[
      {title:'Making games approachable',text:'A key part of the experience is helping people choose a game and understand its rules. I enjoy turning complex rules into clear explanations that get a group playing quickly.',image:'../assets/stj.png',alt:'Soisy Ton Jeu association'},
      {title:'Creating a welcoming event',text:'The project strengthened my interest in player onboarding beyond digital games: reading an audience, adapting explanations and making sure everyone can take part.'}
    ],links:[['BACK TO THE ORIGINAL PORTFOLIO','../index.html']]}
  };
  const modal = $('#project-modal'), modalVideo = $('#modal-video'), modalImage = $('#modal-image');
  const title = $('#modal-title'), kicker = $('#modal-kicker'), desc = $('#modal-description'), actions = $('#modal-actions'), story = $('#modal-story');
  function openProject(key){
    const p = projects[key]; if(!p) return;
    title.textContent=p.title; kicker.textContent=p.kicker; desc.textContent=p.description; actions.replaceChildren(); story.replaceChildren();
    if(p.video){
      modalImage.style.display='none'; modalVideo.style.display='block';
      modalVideo.src=p.video; modalVideo.load();
    } else {
      modalVideo.pause(); modalVideo.removeAttribute('src'); modalVideo.load(); modalVideo.style.display='none';
      modalImage.src=p.image; modalImage.alt=p.title; modalImage.style.display='block';
    }
    (p.sections||[]).forEach((section,i)=>{
      const article=document.createElement('article');article.className='story-row'+(i%2?' reverse':'');
      if(section.image){const figure=document.createElement('figure');const img=document.createElement('img');img.src=section.image;img.alt=section.alt||'';img.loading='lazy';figure.append(img);article.append(figure)}
      const copy=document.createElement('div');copy.className='story-copy';const h=document.createElement('h3');h.textContent=section.title;const para=document.createElement('p');para.textContent=section.text;copy.append(h,para);article.append(copy);story.append(article);
    });
    p.links.forEach(([label,url])=>{
      const a=document.createElement('a');a.href=url;a.textContent=label+' ↗';
      if(/^https?:/.test(url)){a.target='_blank';a.rel='noreferrer'} else if(/\.(pdf|xlsx|mp4|jpg|png)$/i.test(url)){a.target='_blank';a.rel='noreferrer'}
      actions.append(a);
    });
    modal.classList.add('active');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  }
  function closeProject(){
    modal.classList.remove('active');modal.setAttribute('aria-hidden','true');
    modalVideo.pause();modalVideo.removeAttribute('src');modalVideo.load();
    document.body.style.overflow='';
  }
  $$('.project').forEach(card=>{
    const key=card.dataset.project, video=$('video',card);
    card.addEventListener('mouseenter',()=>{if(video) video.play().catch(()=>{})});
    card.addEventListener('mouseleave',()=>{if(video){video.pause();video.currentTime=0}});
    card.addEventListener('click',e=>{if(e.target.closest('a,button')) return;openProject(key)});
    card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProject(key)}});
  });
  $('.modal-close').addEventListener('click',closeProject);
  modal.addEventListener('click',e=>{if(e.target===modal)closeProject()});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('active'))closeProject()});

  // Three.js: a miniature level-design blockout with a traversable path and checkpoints.
  const canvas=$('#world');
  if(canvas && window.THREE){
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.set(6,5.5,8);camera.lookAt(0,.35,0);
    const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setClearColor(0x000000,0);
    const world=new THREE.Group();scene.add(world);
    const mat=(color,roughness=.72,metalness=.08)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
    const ground=mat(0x202a32),side=mat(0x111820),top=mat(0x35434b),accent=mat(0xc8f169,.35,.2),cyan=mat(0x62cfc7,.35,.25),warm=mat(0xffa66b,.5,.1);
    function block(x,y,z,w,h,d,m){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);mesh.position.set(x,y,z);world.add(mesh);return mesh;}
    // Floating terrain islands, deliberately composed like a level-design greybox.
    block(0,-.28,0,6.4,.42,4.6,side);block(0,-.045,0,6.25,.08,4.45,ground);
    block(-1.75,.28,-1.05,1.7,.58,1.5,top);block(.15,.43,.15,1.8,.88,1.55,top);block(2.05,.25,1.25,1.55,.52,1.45,top);
    block(-.1,.08,-1.75,1.25,.18,.62,cyan);block(1.05,.08,.82,1.15,.18,.62,accent);
    // Stepping stones and a curved luminous route between platforms.
    [[-.9,.2,-.55],[.75,.23,-.35],[1.35,.2,.35],[1.75,.2,.8]].forEach((v,i)=>{const s=new THREE.Mesh(new THREE.BoxGeometry(.48,.13,.48),i===2?warm:accent);s.position.set(...v);s.rotation.y=.35;world.add(s)});
    const points=[new THREE.Vector3(-2,.62,-1.05),new THREE.Vector3(-1.25,.8,-.72),new THREE.Vector3(-.4,.83,-.35),new THREE.Vector3(.35,.9,.05),new THREE.Vector3(1.2,.72,.72),new THREE.Vector3(2,.52,1.25)];
    const path=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),80,.025,8,false),new THREE.MeshBasicMaterial({color:0xc8f169}));world.add(path);
    // Checkpoint gates: a clear visual metaphor for progression and player guidance.
    function gate(x,y,z,color){const ring=new THREE.Mesh(new THREE.TorusGeometry(.36,.035,10,48),new THREE.MeshBasicMaterial({color}));ring.position.set(x,y,z);ring.rotation.x=Math.PI/2;world.add(ring);const pole=block(x,y-.38,z,.035,.75,.035,color===0x62cfc7?cyan:accent);return ring;}
    gate(-1.72,1.02,-1.05,0x62cfc7);gate(2.02,.92,1.25,0xc8f169);
    // Small player marker moving along the designed route.
    const player=new THREE.Mesh(new THREE.SphereGeometry(.14,20,16),new THREE.MeshStandardMaterial({color:0xffa66b,emissive:0x5b2410,roughness:.3}));world.add(player);
    // A few modular blocks and a flag make the scene read as a playable level, not an abstract orb.
    block(-2.7,.2,1.35,.55,.42,.55,warm);block(2.7,.18,-1.35,.55,.38,.55,cyan);
    const flagPole=block(.15,1.35,-.65,.035,.9,.035,accent);const flag=new THREE.Mesh(new THREE.PlaneGeometry(.48,.25),new THREE.MeshBasicMaterial({color:0xc8f169,side:THREE.DoubleSide}));flag.position.set(.39,1.58,-.65);world.add(flag);
    scene.add(new THREE.AmbientLight(0xffffff,.8));const key=new THREE.DirectionalLight(0xc8f169,2.1);key.position.set(4,7,5);scene.add(key);const fill=new THREE.PointLight(0x62cfc7,1.5,18);fill.position.set(-4,2,-3);scene.add(fill);
    let targetX=0,targetY=0;canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();targetY=((e.clientX-r.left)/r.width-.5)*.42;targetX=((e.clientY-r.top)/r.height-.5)*.22});canvas.addEventListener('pointerleave',()=>{targetX=0;targetY=0});
    function resize(){const r=canvas.getBoundingClientRect();renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();}const ro=new ResizeObserver(resize);ro.observe(canvas);resize();
    let t=0;function render(){t+=.008;world.rotation.y+=(targetY+Math.sin(t*.3)*.07-world.rotation.y)*.035;world.rotation.x+=(targetX-world.rotation.x)*.035;const u=(Math.sin(t*.65)+1)/2;const idx=u*(points.length-1),i=Math.min(points.length-2,Math.floor(idx)),f=idx-i;player.position.lerpVectors(points[i],points[i+1],f);player.position.y+=.13+Math.sin(t*2)*.035;player.rotation.y+=.025;flag.rotation.y=Math.sin(t*1.5)*.18;renderer.render(scene,camera);requestAnimationFrame(render);}render();
  } else if(canvas) {
    canvas.style.display='none';
  }
})();
