/* Showroom 3D: semua kereta satu jenama tersusun di atas jalan emas berbentuk bulatan.
   Gambar kereta ialah gambar rasmi pengeluar, saiznya ikut panjang sebenar setiap model. */
import * as T from '../../vendor/three.module.min.js';
export function mula({pentas,kanvas,senarai,mula:id0,ubah}){
  const R=new T.WebGLRenderer({canvas:kanvas,antialias:true,alpha:true,powerPreference:'low-power'});R.setPixelRatio(Math.min(devicePixelRatio,3));
  const sc=new T.Scene();const cam=new T.PerspectiveCamera(26,1,.1,60),muat=new T.TextureLoader(),tenang=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const kan=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
  const sinar=kan(256,256,g=>{const r=g.createRadialGradient(128,128,8,128,128,127);r.addColorStop(0,'rgba(255,244,222,.62)');r.addColorStop(.45,'rgba(255,226,170,.24)');r.addColorStop(1,'rgba(255,214,140,0)');g.fillStyle=r;g.fillRect(0,0,256,256)});
  let N=0,J=7,LK=1,rot=0,arah=0,indeks=0,jenama='',kereta=[],jalan=new T.Group(),sapu=2,tx=0,ty=0,px=0,py=0,perlu=true,nampak=true;
  sc.add(jalan);
  const cincin=(a,b,c,o,y)=>{const m=new T.Mesh(new T.RingGeometry(a,b,160),new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=y;return m};
  function binaJalan(){jalan.clear();const L=1.75;
    const a=cincin(J-L,J+L,0x7a808a,.9,-.004);a.renderOrder=1;jalan.add(a);
    for(const[x,w]of[[J+L,.1],[J-L,.07]]){const g=cincin(x-w/2,x+w/2,0xffc65c,1,0);g.renderOrder=3;jalan.add(g);const h=cincin(x-.35,x+.35,0xffc65c,.13,-.002);h.renderOrder=2;jalan.add(h)}
    const n=Math.round(J*5),d=new T.InstancedMesh(new T.PlaneGeometry(.62,.055),new T.MeshBasicMaterial({color:0xffe0a3,transparent:true,opacity:.75,depthWrite:false}),n),o=new T.Object3D();
    for(let i=0;i<n;i++){const t=i/n*Math.PI*2;o.position.set(Math.sin(t)*(J+1.1),0,Math.cos(t)*(J+1.1));o.rotation.set(-Math.PI/2,0,t);o.updateMatrix();d.setMatrixAt(i,o.matrix)}d.renderOrder=3;jalan.add(d)}
  const satah=new T.PlaneGeometry(1,1);satah.translate(0,.5,0);
  const cahaya=new T.Mesh(new T.PlaneGeometry(8.6,5.2),new T.MeshBasicMaterial({map:sinar,transparent:true,depthWrite:false}));cahaya.rotation.x=-Math.PI/2;cahaya.renderOrder=3.5;sc.add(cahaya);
  // alfa pradarab: tepi kereta bersih, tiada garis gelap atau putih
  const bahan=()=>new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,toneMapped:false});
  const muatkan=(src,f)=>muat.load(src,t=>{t.colorSpace=T.SRGBColorSpace;t.premultiplyAlpha=true;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());f(t)});
  function pasang(k,src,penuh){const n=k.no=(k.no||0)+1;muatkan(src,t=>{if(n!==k.no||!kereta.includes(k)){t.dispose();return}const lama=k.m.material.map;k.m.material.map=t;k.m.material.needsUpdate=true;if(lama&&lama!==t)lama.dispose();k.h=k.len*t.image.height/t.image.width;k.m.scale.set(k.len,k.h,1);k.b.scale.set(k.len*620/480,k.h*(480*k.h/k.len+140)/(480*k.h/k.len),1);k.b.position.y=-k.h*70/(480*k.h/k.len);k.penuh=penuh;k.m.visible=k.b.visible=true;if(k.i===indeks)pentas.classList.add('siap');perlu=true;if(!penuh&&dekat(k))tajam(k)})}
  const dekat=k=>{const d=Math.abs(k.i-indeks);return Math.min(d,N-d)<=1};
  const tajam=k=>{if(!k.penuh||k.penuh!==k.src){k.penuh=k.src;pasang(k,k.src,k.src)}};
  const hampir=()=>{const c=kereta[indeks];if(c)tajam(c);kereta.forEach(k=>{if(k!==c&&dekat(k))tajam(k)})};
  function isi(b){jenama=b;kereta.forEach(k=>{sc.remove(k.g);k.m.material.map?.dispose()});const L=senarai().filter(k=>k.b===b);N=L.length;LK=Math.PI*2/N;J=Math.max(7.2,N*6.5/(Math.PI*2));binaJalan();
    kereta=L.map((k,i)=>{const g=new T.Group(),len=k.len/1000*.97,u={value:2},a={value:1},m=new T.Mesh(satah,bahan()),s=new T.Mesh(satah,bahan());
      m.material.onBeforeCompile=s=>{s.uniforms.uS=u;s.uniforms.uA=a;s.fragmentShader=s.fragmentShader.replace('void main() {','uniform float uS;uniform float uA;\nvoid main() {').replace('#include <map_fragment>','#include <map_fragment>\n#ifdef USE_MAP\nfloat q=vMapUv.x+vMapUv.y*.35-uS;diffuseColor.rgb+=smoothstep(0.,.1,q)*(1.-smoothstep(.1,.24,q))*.3*diffuseColor.a;diffuseColor*=uA;\n#endif')};
      s.material.onBeforeCompile=s=>{s.uniforms.uA=a;s.fragmentShader=s.fragmentShader.replace('void main() {','uniform float uA;\nvoid main() {').replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor*=uA;')};
      s.renderOrder=5;m.renderOrder=6;s.position.z=-.02;m.visible=s.visible=false;g.add(s,m);sc.add(g);const o={...k,i,g,m,b:s,len,u,a};muatkan(k.bayang,t=>{s.material.map=t;s.material.needsUpdate=true;perlu=true});return o});
    return L}
  function letak(){for(const k of kereta){const t=rot-k.i*LK;k.g.position.set(Math.sin(t)*J,0,Math.cos(t)*J);const c=Math.cos(t);k.a.value=T.MathUtils.smoothstep(c,-.05,.55);k.g.renderOrder=c;const e=T.MathUtils.smoothstep(c,Math.cos(LK*.8),1);const kc=cam.aspect>1.5?.68:.74;k.g.scale.setScalar(kc+(1-kc)*e);k.m.material.color.setScalar(.72+.28*e);k.g.rotation.y=Math.atan2(cam.position.x-k.g.position.x,cam.position.z-k.g.position.z)*.85;k.u.value=k.i===indeks?sapu:2;k.g.visible=c>-.04;k.b.renderOrder=5+c;k.m.renderOrder=5.5+c}cahaya.position.set(0,.001,J);jalan.rotation.y=rot}
  function saiz(){const w=pentas.clientWidth,h=pentas.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();perlu=true}
  function kamera(){const a=cam.aspect,t=Math.tan(cam.fov*Math.PI/360),L=a>1.5,d=Math.max(5.35/(2*t*a),L?8.7:8);cam.position.set(px*1.1,1.62+py*.35,J+d);cam.lookAt(px*.15,L?1.2:1.13,J);}
  const singkat=x=>Math.atan2(Math.sin(x),Math.cos(x));
  const cari=id=>kereta.findIndex(k=>k.id===id);
  function pergi(id){const s=senarai().find(k=>k.id===id);if(!s)return;if(s.b!==jenama){pentas.classList.remove('siap');isi(s.b);indeks=cari(id);rot=indeks*LK-(tenang?0:1.5);kereta.forEach(k=>pasang(k,k.kecil,''))}else indeks=cari(id);
    arah=rot+singkat(indeks*LK-rot);if(tenang)rot=arah;sapu=-.3;perlu=true;hampir()}
  function warna(id,src){const k=kereta[cari(id)];if(k){k.src=src;k.penuh=src;pasang(k,src,src);sapu=-.3}}
  // seret untuk pandu kereta seterusnya
  let sx=null,sr=0,lx=0,v=0;
  pentas.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;sx=lx=e.clientX;sr=rot;v=0;pentas.setPointerCapture(e.pointerId)});
  pentas.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!tenang){const b=pentas.getBoundingClientRect();tx=(e.clientX-b.left)/b.width-.5;ty=(e.clientY-b.top)/b.height-.5}if(sx===null){perlu=true;return}v=e.clientX-lx;lx=e.clientX;rot=arah=sr+(e.clientX-sx)/Math.min(pentas.clientWidth,760)*LK*1.25;perlu=true});
  const lepas=e=>{if(sx===null)return;const d=e.clientX-sx;sx=null;if(e.type==='pointercancel'||Math.abs(d)<24&&Math.abs(v)<3){arah=sr+singkat(indeks*LK-sr);perlu=true;return}
    const n=((indeks+Math.sign(d)*Math.max(1,Math.round(Math.abs(d)/Math.min(pentas.clientWidth,760)*1.25)))%N+N)%N;indeks=n;arah=rot+singkat(n*LK-rot);sapu=-.3;perlu=true;hampir();ubah(kereta[n].id)};
  pentas.addEventListener('pointerup',lepas);pentas.addEventListener('pointercancel',lepas);
  let dulu=0;function lukis(t){requestAnimationFrame(lukis);if(!nampak)return;const dt=Math.min(.05,(t-dulu)/1000);dulu=t;const f=1-Math.exp(-dt*5.2);
    if(Math.abs(arah-rot)>.0004&&sx===null){rot+=(arah-rot)*f;perlu=true}if(sapu<1.6){sapu=tenang?2:sapu+dt*1.5;perlu=true}if(Math.abs(tx-px)+Math.abs(ty-py)>.002){px+=(tx-px)*f*.6;py+=(ty-py)*f*.6;perlu=true}
    if(perlu){perlu=false;kamera();letak();R.render(sc,cam)}}
  new ResizeObserver(saiz).observe(pentas);new IntersectionObserver(([e])=>{nampak=e.isIntersecting;perlu=true}).observe(pentas);
  kanvas.addEventListener('webglcontextlost',()=>pentas.classList.remove('siap'));
  saiz();pergi(id0);requestAnimationFrame(lukis);
  return{pergi,warna};
}
