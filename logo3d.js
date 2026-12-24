// Объёмный логотип на главной (Three.js r160 лежит рядом в three.min.js).
function startLogo(cv){
 if(!window.THREE)return false;
 const T=THREE;let R;try{R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});}catch{return false;}
 R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
 const S=new T.Scene(),C=new T.PerspectiveCamera(30,1,.1,60);C.position.z=11;
 const E=new T.Scene();E.background=new T.Color("#0a1630");
 const lamp=(c,p,w,h,k)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:2}));m.position.set(...p);m.lookAt(0,0,0);E.add(m);};
 lamp("#ffffff",[-4,6,4],5,1.6,9);lamp("#83aaff",[7,1,2],1.6,8,6);lamp("#83aaff",[-7,-1,1],1.2,7,5);lamp("#ffffff",[2,3,8],3,.7,5);lamp("#ff424b",[0,-7,2],8,2,2);
 const P=new T.PMREMGenerator(R);S.environment=P.fromScene(E,.03).texture;
 const key=new T.DirectionalLight("#fff",1.6);key.position.set(-3,5,6);S.add(key);
 const G=new T.Group();S.add(G);
 const shape=new T.Shape(),N=120;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,c=Math.cos(a),s=Math.sin(a),x=Math.sign(c)*Math.abs(c)**.42*2,y=Math.sign(s)*Math.abs(s)**.5*1.38;i?shape.lineTo(x,y):shape.moveTo(x,y);}
 const ext=(s,d,b)=>{const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:14,curveSegments:24});g.center();return g;};
 const phys=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.24,clearcoat:1,clearcoatRoughness:.06,...o});
 G.add(new T.Mesh(ext(shape,.34,.2),phys("#ff2f3c",{emissive:"#ff2030",emissiveIntensity:.16})));
 const tri=new T.Shape(),r=.13,pts=[[-.52,.72],[.76,0],[-.52,-.72]];pts.forEach((p,i)=>{const a=pts[(i+2)%3],b=pts[(i+1)%3],u=(q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return[p[0]+(q[0]-p[0])/l*r*1.5,p[1]+(q[1]-p[1])/l*r*1.5]};const s=u(a),e=u(b);i?tri.lineTo(...s):tri.moveTo(...s);tri.quadraticCurveTo(...p,...e);});
 const tm=new T.Mesh(ext(tri,.16,.07),phys("#ffffff",{roughness:.32,emissive:"#ffffff",emissiveIntensity:.42}));tm.position.set(.08,0,.46);G.add(tm);
 const fc=document.createElement("canvas");fc.width=950;fc.height=560;const x=fc.getContext("2d");for(let i=0;i<13;i++){x.fillStyle=i%2?"#fff":"#e3202f";x.fillRect(0,i*560/13,950,560/13+1);}x.fillStyle="#173c8f";x.fillRect(0,0,400,560/13*7);x.fillStyle="#fff";for(let row=0;row<9;row++)for(let col=0;col<(row%2?5:6);col++){const cx=(row%2?66:33)+col*66,cy=30+row*30;x.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,q=k%2?5:12;x.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q);}x.fill();}
 const ft=new T.CanvasTexture(fc);ft.colorSpace=T.SRGBColorSpace;ft.anisotropy=8;
 const fw=1.5,fh=.9,fr=.13,fs=new T.Shape();fs.moveTo(-fw/2+fr,-fh/2);fs.lineTo(fw/2-fr,-fh/2);fs.quadraticCurveTo(fw/2,-fh/2,fw/2,-fh/2+fr);fs.lineTo(fw/2,fh/2-fr);fs.quadraticCurveTo(fw/2,fh/2,fw/2-fr,fh/2);fs.lineTo(-fw/2+fr,fh/2);fs.quadraticCurveTo(-fw/2,fh/2,-fw/2,fh/2-fr);fs.lineTo(-fw/2,-fh/2+fr);fs.quadraticCurveTo(-fw/2,-fh/2,-fw/2+fr,-fh/2);
 const fg=ext(fs,.1,.045),fp=fg.attributes.position,fu=fg.attributes.uv;for(let i=0;i<fp.count;i++)fu.setXY(i,fp.getX(i)/(fw+.09)+.5,fp.getY(i)/(fh+.09)+.5);
 const flag=new T.Mesh(fg,phys("#fff",{map:ft,roughness:.3,emissive:"#fff",emissiveMap:ft,emissiveIntensity:.38}));flag.position.set(1.62,-1.12,.72);G.add(flag);
 const rings=[[2.95,.022,"#83aaff",1.25,.2],[3.45,.014,"#83aaff",1.42,-.5]].map(([rad,t,c,rx,ry],i)=>{const g=new T.Group(),m=new T.Mesh(new T.TorusGeometry(rad,t,12,220),new T.MeshStandardMaterial({color:c,metalness:1,roughness:.2,emissive:c,emissiveIntensity:.35}));g.add(m);const b=new T.Mesh(new T.SphereGeometry(i?.1:.15,32,24),phys(i?"#ff424b":"#a9c4ff"));b.position.x=rad;m.add(b);g.rotation.set(rx,ry,0);S.add(g);return m;});
 let mx=0,my=0,cx=0,cy=0,t=0;addEventListener("pointermove",e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;},{passive:true});
 const draw=dt=>{const b=cv.getBoundingClientRect();if(!b.width||b.bottom<0)return;const w=Math.round(b.width),h=Math.round(b.height);if(cv.dataset.s!==w+"x"+h){cv.dataset.s=w+"x"+h;R.setSize(w,h,false);C.aspect=w/h;const m=w<=860;C.position.z=m?25*Math.max(1,.5/C.aspect):Math.max(14,20/C.aspect);C.setViewOffset(w,h,m?0:-w*.225,m?h*.235:-h*.02,w,h);C.updateProjectionMatrix();}
  t+=dt;cx+=(mx-cx)*Math.min(1,dt*4);cy+=(my-cy)*Math.min(1,dt*4);G.rotation.set(.1+cy*.22+Math.sin(t*.7)*.05,-.34+cx*.42+Math.sin(t*.5)*.14,.03);G.position.y=Math.sin(t*.9)*.08;flag.position.z=.72+Math.sin(t*1.1)*.07;rings[0].rotation.z=t*.35;rings[1].rotation.z=-t*.25+2;R.render(S,C);};
 const calm=matchMedia("(prefers-reduced-motion:reduce)");let raf=0,last=0,visible=true;
 function frame(now){raf=0;if(!cv.isConnected)return;draw(Math.min(.05,(now-last)/1000||0));last=now;wake();}
 function wake(){if(!raf&&visible&&!calm.matches&&cv.isConnected)raf=requestAnimationFrame(frame);}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(cv.isConnected){last=performance.now();wake();}else{R.dispose();R.forceContextLoss();}}).observe(cv);
 new ResizeObserver(()=>draw(0)).observe(cv);calm.addEventListener("change",()=>{draw(0);wake();});
 draw(0);wake();return true;
}
