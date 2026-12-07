
(() => {
 const canvas=document.getElementById('level-world'); if(!canvas||!window.THREE)return;
 // Original portfolio interaction sound, resolved relative to the copied asset folder.
 const hitAudio=document.querySelector('audio');
 const scene=new THREE.Scene(); scene.background=null;
 const camera=new THREE.PerspectiveCamera(34,1,.1,100); camera.position.set(8,9,11); camera.lookAt(0,0.5,0);
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.shadowMap.enabled=true;
 scene.add(new THREE.AmbientLight(0x9fcaff,1.25)); const key=new THREE.DirectionalLight(0xffffff,1.7);key.position.set(5,10,6);key.castShadow=true;scene.add(key);
 const blue=new THREE.MeshStandardMaterial({color:0x286fc0,metalness:.22,roughness:.48}); const light=new THREE.MeshStandardMaterial({color:0x78baff,metalness:.12,roughness:.42}); const dark=new THREE.MeshStandardMaterial({color:0x142d4d,metalness:.15,roughness:.7}); const cyan=new THREE.MeshStandardMaterial({color:0x00cfff,emissive:0x005577,emissiveIntensity:.6});
 const world=new THREE.Group();scene.add(world);
 function block(x,z,w,d,h,mat){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,h/2,z);m.castShadow=true;m.receiveShadow=true;world.add(m);return m;}
 // Level-design blockout: readable sequence of platforms, route and checkpoints.
 block(0,0,3.1,2.4,.42,dark);block(-2.5,-1.7,1.7,1.5,.75,blue);block(2.25,-1.55,1.8,1.5,.55,blue);block(2.55,1.45,2,1.55,.9,light);block(-.25,2.65,1.8,1.4,.52,blue);block(-3.15,1.45,1.6,1.4,.42,light);
 const routePts=[[-2.5,-1.7],[-.2,-.25],[2.25,-1.55],[2.55,1.45],[-.25,2.65],[-3.15,1.45]];
 const points=routePts.map(([x,z])=>new THREE.Vector3(x,.78,z)); const curve=new THREE.CatmullRomCurve3(points); const tube=new THREE.Mesh(new THREE.TubeGeometry(curve,100,.035,8,false),cyan);world.add(tube);
 routePts.forEach(([x,z],i)=>{const ring=new THREE.Mesh(new THREE.TorusGeometry(.23,.035,8,32),i===routePts.length-1?cyan:light);ring.rotation.x=Math.PI/2;ring.position.set(x,.86,z);world.add(ring);const pin=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.42,10),cyan);pin.position.set(x,1.12,z);world.add(pin);});
 // Small player marker and goal arch.
 const player=new THREE.Mesh(new THREE.CapsuleGeometry(.16,.35,4,8),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x255c9b,emissiveIntensity:.5}));player.position.set(-2.5,1.15,-1.7);world.add(player);
 const arch=new THREE.Group(); const post1=new THREE.Mesh(new THREE.BoxGeometry(.12,1.2,.12),light);post1.position.set(-.55,.6,0);const post2=post1.clone();post2.position.x=.55;const top=new THREE.Mesh(new THREE.BoxGeometry(1.2,.12,.12),cyan);top.position.y=1.2;arch.add(post1,post2,top);arch.position.set(-3.15,.42,1.45);world.add(arch);
 const floor=new THREE.GridHelper(12,24,0x24558c,0x17365b);floor.position.y=-.015;world.add(floor);
 function resize(){const r=canvas.getBoundingClientRect();const w=Math.max(1,r.width),h=Math.max(1,r.height);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}new ResizeObserver(resize).observe(canvas);resize();
 let t=0;function animate(){requestAnimationFrame(animate);t+=.008;world.rotation.y=Math.sin(t*.45)*.11;player.position.y=1.15+Math.sin(t*2)*.07;renderer.render(scene,camera);}animate();
})();
