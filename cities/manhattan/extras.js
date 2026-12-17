/* 맨해튼 전용 코드 (ENGINE_PLAN 6단계). 엔진 index.html이 city.js·map.js 다음에 읽는다.
   엔진은 window.CITY_X의 자리만 부른다 (cities/paris/extras.js 설명 참고)
   - lmWall(lm,X): 명소 건물 벽 재질 (다코타 노란 벽돌). 없으면 엔진 기본
   - landmark(lm,b,X): 명소 건물에 붙이는 모양 (새해 공, 다코타 지붕·탑, 성당 첨탑·장미창, 메트라이프 타워, 헬름슬리 지붕, 그랜드 센트럴 정면, 월도프 쌍둥이 지붕, 세인트 바트 돔, 콜럼버스 서클 쌍둥이 유리 탑, 크라이슬러 왕관, 공공도서관 정면·사자·분수). city.js landmarks의 ball·dakota·cathedral·metlife·helmsley·gct
   - afterLandmarks(X): 명소를 다 만든 뒤 한 번 (링컨센터 광장 분수, 애플 큐브, 퓰리처 분수, 록펠러 스케이트장, 콜럼버스 서클 기념탑·지구본·메인 기념비. landmarks의 fountain·apple·pulitzer·rink·ccircle·ccGlobe·maine) */
window.CITY_X=(()=>{
const CX={};Object.defineProperty(CX,'part',{set(f){(CX.cityParts||(CX.cityParts=[])).push(f)}});   // CX.part=f: 엔진이 첫 화면 뒤 도시 만들기 줄에서 하나씩 부르는 명소 조각(2026-12-16 FD2, 학교·실내 걷기는 afterLandmarks로 바로)
// 다코타: 노란 벽돌에 창이 촘촘한 벽
let _dak=null;const dakotaMat=X=>_dak||(_dak=(()=>{const m=X.windowMat('#b89a62',X.WARM,.45,31);m.color.setHex(0xe2cfa4);return m})());
let _gct=null;const gctMat=()=>_gct||(_gct=new THREE.MeshLambertMaterial({color:0xcdb98c,emissive:0x2a2418}));   // 그랜드 센트럴 크림색 돌
let _wal=null;const waldorfMat=X=>_wal||(_wal=(()=>{const m=X.windowMat('#a89a78',X.WARM,.5,53);m.color.setHex(0xd6c8a2);return m})());   // 월도프 크림색 돌
let _ccg=null;const ccGlass=X=>_ccg||(_ccg=(()=>{const m=X.windowMat('#4a6a8c',X.COOL,.35,91);m.color.setHex(0x9cc4e4);return m})());   // 콜럼버스 서클 쌍둥이 탑 유리
const NIGHT={mats:[],spr:[]};   // 밤에만 켜는 것(2026-12-08 시안 3·6): mats는 emissiveIntensity, spr는 불빛 스프라이트 opacity를 k.win에 맞춤
const tiled=m=>{NIGHT.mats.push(m);return m};   // 낮엔 창 불빛을 줄이고 밤엔 켬(엔진 tiledMats에 넣으면 먼 건물 단색 처리와 섞여 넣지 않음)
let _mar=null;const marbleMat=X=>_mar||(_mar=tiled((()=>{const W=256,H=384,[a,x]=X.cnv(W,H),[b,y]=X.cnv(W,H);   // 세인트 패트릭 하얀 대리석 + 뾰족 아치 창(창은 밤에 빛남)
  x.fillStyle='#e9e4d8';x.fillRect(0,0,W,H);y.fillStyle='#000';y.fillRect(0,0,W,H);
  for(let r=0;r<H;r+=12){x.fillStyle='rgba(90,80,60,.12)';x.fillRect(0,r,W,1.5);for(let c=(r/12)%2*16;c<W;c+=32)x.fillRect(c,r,1.5,12)}
  for(let i=0;i<900;i++){x.fillStyle=Math.random()<.5?'rgba(0,0,0,.05)':'rgba(255,255,255,.08)';x.fillRect(Math.random()*W,Math.random()*H,2,2)}
  const arch=(c,cx,top,w,h)=>{c.beginPath();c.moveTo(cx-w/2,top+h);c.lineTo(cx-w/2,top+w*.6);c.quadraticCurveTo(cx-w/2,top,cx,top-w*.35);c.quadraticCurveTo(cx+w/2,top,cx+w/2,top+w*.6);c.lineTo(cx+w/2,top+h);c.closePath();c.fill()};
  for(const cx of [64,192]){x.fillStyle='#c9c1ae';arch(x,cx,146,48,178);x.fillStyle='#3a3a5a';arch(x,cx,150,40,170);y.fillStyle='#ffc070';arch(y,cx,150,40,170)}
  const t1=new THREE.CanvasTexture(a),t2=new THREE.CanvasTexture(b);for(const t of [t1,t2]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=X.aniso}
  return new THREE.MeshLambertMaterial({map:t1,emissive:0xffffff,emissiveMap:t2,color:0xcfcabe})})()));
let _lib=null;const libMat=X=>_lib||(_lib=tiled((()=>{const m=X.windowMat('#dcd5c4',X.WARM,.22,61);m.color.setHex(0xd8d3c8);return m})()));   // 공공도서관 하얀 대리석
let _chr=null;const chrMat=X=>_chr||(_chr=tiled((()=>{const m=X.windowMat('#9a9eac',X.MIX,.4,67);m.color.setHex(0xdfe2ea);return m})()));   // 크라이슬러 회백색 벽돌·창
let _jkoW=null;const jkoWall=X=>_jkoW||(_jkoW=tiled((()=>{const m=X.windowMat('#8e4a36',X.WARM,.4,71);m.color.setHex(0xc07a62);return m})()));   // 학교 옆·뒤 벽: 붉은 벽돌
CX.lmWall=(lm,X)=>lm.jko?(lm.b&&(lm.b.noShop=1),jkoWall(X)):lm.dakota?dakotaMat(X):lm.gct?gctMat():lm.waldorf?waldorfMat(X):lm.ccTwin?ccGlass(X):lm.cathedral?marbleMat(X):lm.nypl?libMat(X):lm.chrysler?chrMat(X):null;
const glow=(X,col,sc,o,x,y,z,night)=>{const g=new THREE.Sprite(new THREE.SpriteMaterial({map:X.texGlow,color:col,transparent:true,opacity:night?0:o,depthWrite:false,blending:THREE.AdditiveBlending}));g.position.set(x,y,z);g.scale.set(sc,sc,1);if(night){g.userData.o=o;NIGHT.spr.push(g)}X.scene.add(g);return g};
// 여러 조각을 한 덩어리로(그리는 횟수 줄이기)
const merge=parts=>{let n=0;const gs=parts.map(([g,m])=>{g=g.index?g.toNonIndexed():g;g.applyMatrix4(m);n+=g.attributes.position.count;return g});
  const P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;for(const g of gs){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count}
  const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.BufferAttribute(P,3));r.setAttribute('normal',new THREE.BufferAttribute(N,3));return r};
const M4=(x,y,z,ry,rz)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,ry||0,rz||0)),new THREE.Vector3(1,1,1));
CX.env=(k)=>{const w=k.win;for(const m of NIGHT.mats)m.emissiveIntensity=.05+w*1.1;for(const g of NIGHT.spr)g.material.opacity=g.userData.o*w};
// 글자판: 어두운 띠에 흰 글자(밤에도 보이게 늘 밝게)
const textPlane=(X,txt,w,h,bg,fg,glow)=>{const W=1024,H=Math.round(W*h/w),[c,x]=X.cnv(W,H);if(bg){x.fillStyle=bg;x.fillRect(0,0,W,H)}
  x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font='900 '+Math.round(H*.62)+'px "Arial Black",Arial,sans-serif';if(glow){x.shadowColor=glow;x.shadowBlur=H*.18}
  x.fillText(txt,W/2,H/2+H*.04);const t=new THREE.CanvasTexture(c);t.anisotropy=X.aniso;return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:!bg,side:THREE.DoubleSide}))};
// 게임 속 고등학교 '엘리스 하트먼 고등학교'(건물은 실제 120 W 46th St 재클린 케네디 오나시스 고, 2026-12-15 시안 D): 46번가 쪽 정면 그림(아래 두 층 붉은 갈색 돌, 위는 벽돌, 맨 위 아치 창, 빨간 문 아치 입구, 이름 현판) + 박공 + 성조기 + 지붕 위 이름 표시
function jkoSchool(lm,b,X){
  const P=b.pts,n=P.length,h=b.h;let A=0;for(let i=0;i<n;i++){const a=P[i],c=P[(i+1)%n];A+=a[0]*c[1]-c[0]*a[1]}const sg=A>0?1:-1;
  let f=null;for(let i=0;i<n;i++){const a=P[i],c=P[(i+1)%n],dx=c[0]-a[0],dz=c[1]-a[1],L=Math.hypot(dx,dz);if(L<6)continue;const nx=sg*dz/L,nz=-sg*dx/L;
    if(nz<-.7&&(!f||L>f.L))f={a,c,L,nx,nz,mx:(a[0]+c[0])/2,mz:(a[1]+c[1])/2}}   // 북쪽(46번가)을 보는 가장 긴 벽
  if(!f)return;
  const L=f.L,W=1024,H=Math.round(W*h/L),k=W/L,[cv,x]=X.cnv(W,H),[ce,y]=X.cnv(W,H);y.fillStyle='#000';y.fillRect(0,0,W,H);
  const Y=m=>H-m*k,fl=h/6,brick='#8e4a36',brown='#6e3b2c',stone='#c09272',win='#2c3440',lit='#ffcf7a';
  x.fillStyle=brick;x.fillRect(0,0,W,H);
  for(let r=0;r<H;r+=6){x.fillStyle='rgba(0,0,0,.08)';x.fillRect(0,r,W,1)}
  x.fillStyle=brown;x.fillRect(0,Y(fl*2),W,fl*2*k);for(let r=Y(fl*2);r<H;r+=14){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,r,W,2)}   // 아래 두 층: 거친 갈색 돌
  for(let i=0;i<2500;i++){x.fillStyle=Math.random()<.5?'rgba(0,0,0,.06)':'rgba(255,255,255,.05)';x.fillRect(Math.random()*W,Math.random()*H,2,2)}
  x.fillStyle=stone;for(const m of [fl*2,fl*4,h-1])x.fillRect(0,Y(m)-4,W,8);x.fillRect(0,0,W,10);   // 돌 띠·처마
  const cx0=W/2,cw=L*.3*k;x.fillStyle='rgba(0,0,0,.18)';x.fillRect(cx0-cw/2-4,0,4,Y(fl*2));x.fillRect(cx0+cw/2,0,4,Y(fl*2));   // 가운데 나온 부분 그림자
  const bays=Math.max(6,Math.round(L/4.4)),bw=W/bays,ww=bw*.5;
  const rect=(c,px,py,pw,ph)=>c.fillRect(px,py,pw,ph),arch=(c,px,py,pw,ph)=>{c.beginPath();c.moveTo(px,py+ph);c.lineTo(px,py+pw/2);c.arc(px+pw/2,py+pw/2,pw/2,Math.PI,0);c.lineTo(px+pw,py+ph);c.closePath();c.fill()};
  for(let i=0;i<bays;i++){const px=i*bw+(bw-ww)/2,mid=Math.abs(px+ww/2-cx0)<bw*.9;
    for(let fz=0;fz<6;fz++){if(fz===0&&mid)continue;const top=Y((fz+1)*fl)+fl*k*.22,ph=fl*k*.6,isA=fz===5||fz<=1,on=Math.random()<.45;
      const d=isA?arch:rect;x.fillStyle=stone;d(x,px-3,top-3,ww+6,ph+6);x.fillStyle=win;d(x,px,top,ww,ph);x.fillStyle='rgba(160,190,220,.35)';d(x,px+2,top+2,ww-4,ph*.4);
      if(on){y.fillStyle=lit;d(y,px,top,ww,ph)}}}
  const dw=4.4*k,dh=4.8*k;x.fillStyle=stone;arch(x,cx0-dw/2-14,H-dh-14,dw+28,dh+14);x.fillStyle='#b5281e';arch(x,cx0-dw/2,H-dh,dw,dh);   // 입구 아치 + 빨간 문
  x.fillStyle='#6d120c';x.fillRect(cx0-2,H-dh*.8,4,dh*.8);x.fillStyle=win;x.fillRect(cx0-dw*.4,H-dh*.7,dw*.28,dh*.22);x.fillRect(cx0+dw*.12,H-dh*.7,dw*.28,dh*.22);
  y.fillStyle='#ffdca0';arch(y,cx0-dw/2,H-dh,dw,dh*.35);
  const pw=Math.min(W*.5,16*k),ph=pw*.17,py=Y(fl*2)-ph-6;x.fillStyle='#13306b';x.fillRect(cx0-pw/2,py,pw,ph);x.strokeStyle='#e8c45a';x.lineWidth=4;x.strokeRect(cx0-pw/2,py,pw,ph);   // 이름 현판
  x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.font=`800 ${Math.round(ph*.42)}px Arial,sans-serif`;x.fillText(lm.sign2||'JACQUELINE KENNEDY ONASSIS',cx0,py+ph*.36,pw-20);
  x.fillStyle='#e8c45a';x.font=`800 ${Math.round(ph*.3)}px Arial,sans-serif`;x.fillText(lm.sub2||'HIGH SCHOOL',cx0,py+ph*.76,pw-20);
  y.fillStyle='#1c2440';y.fillRect(cx0-pw/2,py,pw,ph);
  const t1=new THREE.CanvasTexture(cv),t2=new THREE.CanvasTexture(ce);t1.anisotropy=X.aniso;
  const fm=tiled(new THREE.MeshLambertMaterial({map:t1,emissive:0xffffff,emissiveMap:t2}));
  const ry=Math.atan2(f.nx,f.nz),put=(o,out,yy,along)=>{const ax=-f.nz,az=f.nx;o.position.set(f.mx+f.nx*out+ax*(along||0),yy,f.mz+f.nz*out+az*(along||0));o.rotation.y=ry;X.scene.add(o);return o};
  put(new THREE.Mesh(new THREE.PlaneGeometry(L,h),fm),.12,h/2);
  const bm=new THREE.MeshLambertMaterial({color:0x9a5440}),sm=new THREE.MeshLambertMaterial({color:0xc09272});
  const gw=L*.3,gs=new THREE.Shape();gs.moveTo(-gw/2,0);gs.lineTo(0,6.5);gs.lineTo(gw/2,0);gs.closePath();   // 가운데 박공(세모 지붕)
  const gg=new THREE.ExtrudeGeometry(gs,{depth:1.2,bevelEnabled:false});put(new THREE.Mesh(gg,bm),-1.1,h);
  const tg=new THREE.ExtrudeGeometry(gs,{depth:.3,bevelEnabled:false});const tr=put(new THREE.Mesh(tg,sm),.05,h);tr.scale.set(1.06,1.06,1);
  put(new THREE.Mesh(new THREE.BoxGeometry(L,.7,.8),sm),.3,h-.35);   // 처마
  for(let s=0;s<3;s++)put(new THREE.Mesh(new THREE.BoxGeometry(7-s*1.2,.18,.6),sm),.4+s*.55,.09+s*.18).position.y=(s*.18)+.09;   // 입구 계단
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,5,6),new THREE.MeshLambertMaterial({color:0xdddddd}));const pg=new THREE.Group();pg.add(pole);pole.position.y=2.5;   // 성조기(3층 높이에서 비스듬히)
  const [fc,fx]=X.cnv(190,100);fx.fillStyle='#fff';fx.fillRect(0,0,190,100);fx.fillStyle='#c8102e';for(let i=0;i<13;i+=2)fx.fillRect(0,i*100/13,190,100/13);fx.fillStyle='#20307a';fx.fillRect(0,0,76,54);
  const flag=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.4),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(fc),side:THREE.DoubleSide}));flag.position.set(.05,4.2,1.3);flag.rotation.y=Math.PI/2;pg.add(flag);
  pg.rotation.x=.6;const pw2=new THREE.Group();pw2.add(pg);put(pw2,.2,fl*2.6,L*.22);
  const [lc,lx]=X.cnv(768,128),txt=lm.mm||lm.n;lx.fillStyle='#fff';lx.strokeStyle='#e0483a';lx.lineWidth=10;   // 지붕 위 떠 있는 이름 표시(멀리서도 보임)
  lx.beginPath();lx.roundRect(8,8,752,96,48);lx.fill();lx.stroke();lx.fillStyle='#e0483a';lx.beginPath();lx.moveTo(364,104);lx.lineTo(404,104);lx.lineTo(384,124);lx.fill();
  lx.fillStyle='#b02818';lx.font='900 54px Arial,sans-serif';lx.textAlign='center';lx.textBaseline='middle';lx.fillText('🏫 '+txt,384,58,720);
  const pin=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(lc),depthTest:false,transparent:true}));pin.scale.set(36,6,1);pin.renderOrder=5;
  const cxm=(b.bb[0]+b.bb[2])/2,czm=(b.bb[1]+b.bb[3])/2;pin.position.set(cxm,h+16,czm);X.scene.add(pin)}
CX.landmark=(lm,b,X)=>{
    if(lm.jko)jkoSchool(lm,b,X);
    if(lm.ball){let cx=0,cz=0;for(const p of b.pts){cx+=p[0];cz+=p[1]}cx/=b.pts.length;cz/=b.pts.length;   // 새해 공
      const pole=new THREE.Mesh(new THREE.CylinderGeometry(.15,.2,9,8),X.ironMat);pole.position.set(cx,b.h+4.5,cz);X.scene.add(pole);
      const ball=new THREE.Mesh(new THREE.IcosahedronGeometry(2.4,1),new THREE.MeshBasicMaterial({color:0xd8f0ff}));ball.position.set(cx,b.h+9.5,cz);X.scene.add(ball);
      const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:X.texGlow,color:0x9fd8ff,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending}));gl.position.copy(ball.position);gl.scale.set(14,14,1);X.scene.add(gl)}
    if(lm.dakota){const [x0,z0,x1,z1]=b.bb,h=b.h,cu=new THREE.MeshLambertMaterial({color:0x5f9a84,emissive:0x16302a}),slate=new THREE.MeshLambertMaterial({color:0x4a4a58,emissive:0x111118});   // 경사 지붕, 박공, 모서리 탑(구리 지붕)
      const w=x1-x0,d=z1-z0,roof=new THREE.Mesh(new THREE.CylinderGeometry(0,1,1,4,1).rotateY(Math.PI/4),slate);roof.scale.set(w*.72,9,d*.72);roof.position.set((x0+x1)/2,h+4.5,(z0+z1)/2);X.scene.add(roof);
      for(const [cx,cz] of [[x0+3,z0+3],[x1-3,z0+3],[x0+3,z1-3],[x1-3,z1-3]]){const t=new THREE.Mesh(new THREE.BoxGeometry(5,4,5),dakotaMat(X));t.position.set(cx,h+2,cz);X.scene.add(t);
        const c=new THREE.Mesh(new THREE.ConeGeometry(3.6,7,4).rotateY(Math.PI/4),cu);c.position.set(cx,h+7.5,cz);X.scene.add(c)}
      for(let k=0;k<5;k++){const gx=x0+w*(.18+k*.16);for(const gz of [z0+.3,z1-.3]){const gb=new THREE.Mesh(new THREE.CylinderGeometry(0,2.4,3.2,3).rotateX(gz<z0+1?-Math.PI/2:Math.PI/2).rotateZ(Math.PI/2),cu);gb.position.set(gx,h+1.6,gz);X.scene.add(gb)}}}

    if(lm.cathedral){const [x0,z0,x1,z1]=b.bb,wx=x0+5.5,sm=marbleMat(X),spm=new THREE.MeshLambertMaterial({color:0xd8d1c0,emissive:0x2a2620}),gold=new THREE.MeshBasicMaterial({color:0xe8c46a});   // 5번가 쪽(서쪽)에 첨탑 두 개(끝 약 104m), 작은 뾰족탑, 금색 십자가, 장미창(2026-12-08 시안 3: 하얀 대리석 + 밤 조명)
      for(const tz of [z0+6,z1-6]){const tw=new THREE.Mesh(X.buildingGeo(9,64,9),[sm,sm,spm,spm,sm,sm]);tw.position.set(wx,0,tz);X.scene.add(tw);
        const sp=new THREE.Mesh(new THREE.ConeGeometry(5.4,40,8),spm);sp.position.set(wx,64+20,tz);X.scene.add(sp);
        for(const [ox,oz] of [[-4,-4],[4,-4],[-4,4],[4,4]]){const pn=new THREE.Mesh(new THREE.ConeGeometry(.8,9,6),spm);pn.position.set(wx+ox,64+4.5,tz+oz);X.scene.add(pn)}
        const cv=new THREE.Mesh(new THREE.BoxGeometry(.35,4.2,.35),gold);cv.position.set(wx,104+2,tz);X.scene.add(cv);const ch=new THREE.Mesh(new THREE.BoxGeometry(.35,.35,2.4),gold);ch.position.set(wx,104+2.8,tz);X.scene.add(ch);
        glow(X,0xfff0c8,30,.5,x0-6,40,tz,1)}
      const rose=new THREE.Mesh(new THREE.CircleGeometry(4.2,24),new THREE.MeshBasicMaterial({color:0xffb46a}));rose.position.set(x0-.15,30,(z0+z1)/2);rose.rotation.y=-Math.PI/2;X.scene.add(rose);
      const door=new THREE.Mesh(new THREE.PlaneGeometry(5,9),new THREE.MeshBasicMaterial({color:0xffd9a0}));door.position.set(x0-.15,4.5,(z0+z1)/2);door.rotation.y=-Math.PI/2;X.scene.add(door);
      glow(X,0xfff0c8,46,.45,x0-8,22,(z0+z1)/2,1);glow(X,0xffd070,14,.6,x0-.6,30,(z0+z1)/2,1)}   // 밤: 정면을 비추는 빛, 장미창 번짐
    if(lm.metlife){const [x0,z0,x1,z1]=b.bb,cx=(x0+x1)/2,cz=(z0+z1)/2,rx=(x1-x0)*.42,rz=Math.min(20,(z1-z0)*.2),H=62,y0=b.h;   // 실제(246m)보다 낮게: 낮은 운전 카메라에서 꼭대기 글자가 화면에 들어오게(사용자 선택)   // 넓은 팔각 판 모양 타워, 꼭대기 MetLife 글자(남북 양쪽)
      const oct=(r1,h)=>new THREE.CylinderGeometry(1,1,h,8).rotateY(Math.PI/8);
      const t=new THREE.Mesh(oct(1,H),X.windowMat('#77748a',X.COOL,.55,77));t.scale.set(rx,1,rz);t.position.set(cx,y0+H/2,cz);X.scene.add(t);
      const band=new THREE.Mesh(oct(1,14),new THREE.MeshLambertMaterial({color:0x2a2836,emissive:0x0a0a12}));band.scale.set(rx*1.02,1,rz*1.04);band.position.set(cx,y0+H-7,cz);X.scene.add(band);
      for(const sg of [-1,1]){const sgn=textPlane(X,'MetLife',rx*.76,11,null,'#ffffff','#7fd0ff');sgn.material.fog=false;sgn.material.side=THREE.FrontSide;   /* 뒷면이 비쳐 거꾸로 보이지 않게 */sgn.position.set(cx,y0+H-7,cz+sg*(rz*1.04*Math.cos(Math.PI/8)+.25));if(sg<0)sgn.rotation.y=Math.PI;X.scene.add(sgn)}}

    if(lm.helmsley){const [x0,z0,x1,z1]=b.bb,cx=(x0+x1)/2,cz=(z0+z1)/2,h=b.h,cu=new THREE.MeshLambertMaterial({color:0x5f9a84,emissive:0x16302a}),gold=new THREE.MeshBasicMaterial({color:0xe0b04a});   // 초록 피라미드 지붕, 탑, 금빛 꼭대기, 북쪽 아치 두 개
      const w=Math.min(28,(x1-x0)*.4),d=Math.min(22,(z1-z0)*.5);
      const roof=new THREE.Mesh(new THREE.CylinderGeometry(0,1,1,4,1).rotateY(Math.PI/4),cu);roof.scale.set(w*.72,14,d*.72);roof.position.set(cx,h+7,cz);X.scene.add(roof);
      const tw=new THREE.Mesh(new THREE.BoxGeometry(6,10,6),cu);tw.position.set(cx,h+14+5,cz);X.scene.add(tw);
      const tip=new THREE.Mesh(new THREE.ConeGeometry(4,9,4).rotateY(Math.PI/4),gold);tip.position.set(cx,h+24+4.5,cz);X.scene.add(tip);
      const dark=new THREE.MeshBasicMaterial({color:0x140e1c});for(const ox of [-6,6]){const a=new THREE.Mesh(new THREE.PlaneGeometry(8,10),dark);a.position.set(cx+ox,5,z0-.2);a.rotation.y=Math.PI;X.scene.add(a);
        const top=new THREE.Mesh(new THREE.CircleGeometry(4,16,0,Math.PI),dark);top.position.set(cx+ox,10,z0-.2);top.rotation.y=Math.PI;X.scene.add(top)}}

    if(lm.gct){const [x0,z0,x1,z1]=b.bb,cx=(x0+x1)/2,fz=z1+.25,h=b.h;   // 42가 쪽(남쪽) 정면: 큰 아치 창 3개, 글자, 시계, 조각상
      const warm=new THREE.MeshBasicMaterial({color:0xffe2a0}),frame=new THREE.MeshBasicMaterial({color:0x8a7650}),stone=gctMat();
      for(const ox of [-26,0,26]){const W=13,top=Math.min(h-12,32),sh=new THREE.Shape();sh.moveTo(-W/2,6);sh.lineTo(W/2,6);sh.lineTo(W/2,top-W/2);sh.absarc(0,top-W/2,W/2,0,Math.PI,false);sh.lineTo(-W/2,6);
        const a=new THREE.Mesh(new THREE.ShapeGeometry(sh,12),warm);a.position.set(cx+ox,0,fz);X.scene.add(a);
        for(const [bw,bh,by,bx] of [[.5,top-6,(6+top)/2,0],[W,.5,(6+top)/2,0]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(bw,bh),frame);m.position.set(cx+ox+bx,by,fz+.05);X.scene.add(m)}}
      for(const ox of [-39,-13,13,39]){const col=new THREE.Mesh(new THREE.BoxGeometry(3,h-6,1.2),stone);col.position.set(cx+ox,(h-6)/2,fz+.4);X.scene.add(col)}
      // 지붕 위 장식은 실제의 약 2배(사용자 선택): 42가를 비스듬히 지나가도 보이게
      const ped=new THREE.Shape();ped.moveTo(-28,0);ped.lineTo(28,0);ped.lineTo(0,18);ped.lineTo(-28,0);const pm=new THREE.Mesh(new THREE.ShapeGeometry(ped),new THREE.MeshLambertMaterial({color:0xd8c493,emissive:0x3a3020,side:THREE.DoubleSide}));pm.position.set(cx,h,fz);X.scene.add(pm);
      const tx=textPlane(X,'GRAND CENTRAL',60,7,null,'#ffffff','#ffcf70');tx.material.fog=false;tx.position.set(cx,h-5,fz+.35);X.scene.add(tx);
      const cy=h+8,R=7;const clk=new THREE.Mesh(new THREE.CircleGeometry(R,32),new THREE.MeshBasicMaterial({color:0xfff4d6,fog:false}));clk.position.set(cx,cy,fz+.15);X.scene.add(clk);
      const ring=new THREE.Mesh(new THREE.RingGeometry(R,R+1.3,32),new THREE.MeshBasicMaterial({color:0xb08a3a,fog:false}));ring.position.set(cx,cy,fz+.16);X.scene.add(ring);
      for(const [len,ang] of [[5,0],[3.5,-2.0]]){const hd=new THREE.Mesh(new THREE.PlaneGeometry(.7,len),new THREE.MeshBasicMaterial({color:0x222222}));hd.geometry.translate(0,len/2,0);hd.position.set(cx,cy,fz+.2);hd.rotation.z=ang;X.scene.add(hd)}
      const verd=new THREE.MeshLambertMaterial({color:0x7c9a84,emissive:0x2a4a38});const body=new THREE.Mesh(new THREE.ConeGeometry(6,14,8),verd);body.position.set(cx,h+22,fz-2.5);X.scene.add(body);
      const head=new THREE.Mesh(new THREE.SphereGeometry(2.4,12,8),verd);head.position.set(cx,h+31,fz-2.5);X.scene.add(head);
      for(const sg of [-1,1]){const fig=new THREE.Mesh(new THREE.ConeGeometry(3.6,10,8),verd);fig.position.set(cx+sg*13,h+11,fz-2.5);X.scene.add(fig)}
      const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:X.texGlow,color:0xffcf70,transparent:true,opacity:.45,depthWrite:false,blending:THREE.AdditiveBlending}));gl.position.set(cx,cy,fz+1);gl.scale.set(40,40,1);X.scene.add(gl)}
    if(lm.waldorf){const [x0,z0,x1,z1]=b.bb,cx=(x0+x1)/2,cz=(z0+z1)/2,h=b.h,W=x1-x0,D=z1-z0,silver=new THREE.MeshPhongMaterial({color:0xc9d1dc,emissive:0x30343c,specular:0xffffff,shininess:80});   // 월도프 계단식(2026-12-08 사용자 선택 시안 1): 받침(h=62) → 세 번 좁아짐 → 쌍둥이 탑 + 은색 뾰족 지붕, 끝 약 190m
      const blk=(w,ht,d,x,y0,z)=>{const g=new THREE.BoxGeometry(w,ht,d),uv=g.attributes.uv;for(let f=0;f<6;f++){if(f===2||f===3)continue;const fw=f<2?d:w;for(let k=0;k<4;k++){const n=f*4+k;uv.setXY(n,uv.getX(n)*fw/48,uv.getY(n)*ht/56)}}   // 창문 크기를 보통 건물과 맞춤(가로 48m·세로 56m에 한 장)
        const m=new THREE.Mesh(g,waldorfMat(X));m.position.set(x,y0+ht/2,z);X.scene.add(m)};
      const tiers=[[.76,.77,105],[.6,.57,140],[.44,.4,165]];let y=h;for(const [fw,fd,top] of tiers){blk(W*fw,top-y,D*fd,cx,y,cz);y=top}
      for(const sg of [-1,1]){const tx=cx+sg*W*.12,tz=cz,TH=13;blk(10,TH,10,tx,y,tz);
        const r=new THREE.Mesh(new THREE.ConeGeometry(7,22,4).rotateY(Math.PI/4),silver);r.position.set(tx,y+TH+11,tz);X.scene.add(r);
        const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:X.texGlow,color:0xfff2b0,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}));gl.position.set(tx,y+TH+22.5,tz);gl.scale.set(10,10,1);X.scene.add(gl)}}
    if(lm.stbart){const [x0,z0,x1,z1]=b.bb,cx=(x0+x1)/2,cz=(z0+z1)/2,h=b.h,R=Math.min(9,(x1-x0)*.3,(z1-z0)*.3);   // 세인트 바트: 낮은 교회 + 주황 무늬 돔 + 금색 꼭지
      const dm=new THREE.Mesh(new THREE.SphereGeometry(R,20,10,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0xe08a3c,emissive:0x3a1a08}));dm.position.set(cx,h+2,cz);X.scene.add(dm);
      const drum=new THREE.Mesh(new THREE.CylinderGeometry(R,R,2,20),new THREE.MeshLambertMaterial({color:0xa8553a}));drum.position.set(cx,h+1,cz);X.scene.add(drum);
      for(let k=0;k<8;k++){const rib=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.18,4,16,Math.PI/2),new THREE.MeshBasicMaterial({color:0xf4c27a}));rib.rotation.y=k*Math.PI/4;rib.position.set(cx,h+2,cz);X.scene.add(rib)}
      const cup=new THREE.Mesh(new THREE.CylinderGeometry(.5,.9,3,8),new THREE.MeshLambertMaterial({color:0xe8c46a,emissive:0x40300a}));cup.position.set(cx,h+2+R+1.5,cz);X.scene.add(cup)}
    if(lm.ccTwin){const [x0,z0,x1,z1]=b.bb,h=b.h,TH=150;   // 콜럼버스 서클 서쪽 쌍둥이 유리 탑: 낮은 유리 받침(lm.h) 위 서쪽에 탑 둘(실제 229m, 운전 화면에 들어오게 낮춤)
      for(const tz of [z0+(z1-z0)*.22,z0+(z1-z0)*.78]){const tw=Math.min(48,(x1-x0)*.38),td=Math.min(34,(z1-z0)*.3),t=new THREE.Mesh(new THREE.BoxGeometry(tw,TH,td),ccGlass(X));t.position.set(x0+tw/2+6,h+TH/2,tz);X.scene.add(t);
        const cap=new THREE.Mesh(new THREE.BoxGeometry(tw+1,1.2,td+1),new THREE.MeshLambertMaterial({color:0xd8e4ee}));cap.position.set(x0+tw/2+6,h+TH+.6,tz);X.scene.add(cap)}}
    if(lm.chrysler){const [x0,z0,x1,z1]=b.bb,cx=(x0+x1)/2,cz=(z0+z1)/2,h=b.h,silver=new THREE.MeshPhongMaterial({color:0x8a92a2,emissive:0x22252e,specular:0x606878,shininess:40}),   // 크라이슬러(2026-12-08 시안 6): 받침(lm.h) → 탑 → 61층 독수리 → 은색 아치 왕관 6단 + 삼각 창(밤에 빛남) + 바늘, 끝 약 319m(실제)
        tri=new THREE.MeshLambertMaterial({color:0x2c3550,emissive:0xfff4d8,emissiveIntensity:.05});NIGHT.mats.push(tri);
      const blk=(w,ht,d,y0)=>{const g=new THREE.BoxGeometry(w,ht,d),uv=g.attributes.uv;for(let f=0;f<6;f++){if(f===2||f===3)continue;const fw=f<2?d:w;for(let k=0;k<4;k++){const n=f*4+k;uv.setXY(n,uv.getX(n)*fw/48,uv.getY(n)*ht/56)}}
        const m=new THREE.Mesh(g,chrMat(X));m.position.set(cx,y0+ht/2,cz);X.scene.add(m)};
      blk(44,130,44,h);blk(36,30,36,200);   // 탑(70→200m), 위 탑(200→230m)
      const eg=[];for(const [sx,sz] of [[1,1],[1,-1],[-1,1],[-1,-1]]){const ry=Math.atan2(sx,sz);eg.push([new THREE.BoxGeometry(1.6,1.4,6),M4(cx+sx*22,201,cz+sz*22,ry)],[new THREE.ConeGeometry(.9,3,4),M4(cx+sx*24.8,201.4,cz+sz*24.8,ry,0)])}   // 61층 모서리 독수리(밖으로 내민 은색 장식)
      X.scene.add(new THREE.Mesh(merge(eg),silver));
      const ar=[],tr=[];let y=230,w=36;
      for(let i=0;i<6;i++){const th=8,r=w/2*.92,nw=w*.84;ar.push([new THREE.BoxGeometry(w,th,w),M4(cx,y+th/2,cz)]);
        for(let f=0;f<4;f++){const ry=f*Math.PI/2,ox=Math.sin(ry),oz=Math.cos(ry),d=w/2+.3;
          ar.push([new THREE.CylinderGeometry(r,r,.8,18,1,false,Math.PI/2,Math.PI).rotateX(Math.PI/2).scale(1,.62,1),M4(cx+ox*d,y+th,cz+oz*d,ry)]);   // 해살 모양 아치
          for(let j=-2;j<=2;j++){const a=j*.5,px=Math.sin(a)*r*.68,py=Math.cos(a)*r*.68*.62;   // 아치 안쪽 삼각 창 5개
            tr.push([new THREE.CircleGeometry(1.3,3).rotateZ(Math.PI/2).scale(.8,1.4,1),new THREE.Matrix4().multiplyMatrices(M4(cx+ox*(d+.45),y+th,cz+oz*(d+.45),ry),new THREE.Matrix4().makeTranslation(px,py,0))])}}
        y+=th;w=nw}
      X.scene.add(new THREE.Mesh(merge(ar),silver));X.scene.add(new THREE.Mesh(merge(tr),tri));
      const nd=new THREE.Mesh(new THREE.ConeGeometry(1.4,319-y,8),silver);nd.position.set(cx,y+(319-y)/2,cz);X.scene.add(nd);
      glow(X,0xfff6dc,60,.45,cx,y-18,cz,1)}   // 밤: 왕관 번짐
    if(lm.nypl){const [x0,z0,x1,z1]=b.bb,cz=(z0+z1)/2,h=b.h,fx=x1,mar=new THREE.MeshLambertMaterial({color:0xddd8cc,emissive:0x3a3830}),dark=new THREE.MeshLambertMaterial({color:0x3e4258,emissive:0x0c0d14}),   // 뉴욕 공공도서관(2026-12-08 시안 8): 5번가(동쪽) 정면 기둥 6개·아치 3개, 넓은 계단, 사자상 둘, 양쪽 분수
        step=[0xe0dacb,0xd6cfbf,0xccc5b3,0xc2bba8].map(c=>new THREE.MeshLambertMaterial({color:c})),water=new THREE.MeshLambertMaterial({color:0x8fc4f0,emissive:0x1a4a7a}),jet=new THREE.MeshBasicMaterial({color:0xdff0ff,transparent:true,opacity:.8});
      const add=(g,m,x,y,z,ry)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);if(ry)o.rotation.y=ry;X.scene.add(o);return o};
      add(new THREE.BoxGeometry(7,h+6,44),mar,fx+1.5,(h+6)/2,cz);add(new THREE.BoxGeometry(8,1.4,46),mar,fx+1.5,h+6.7,cz);   // 가운데 정면(앞으로 나오고 조금 높음) + 처마
      for(let i=0;i<3;i++){const az=cz+(i-1)*12;add(new THREE.PlaneGeometry(7,12),dark,fx+5.05,7.5,az,Math.PI/2);add(new THREE.CircleGeometry(3.5,16,0,Math.PI),dark,fx+5.05,13.5,az,Math.PI/2)}   // 아치 3개
      const cg=[];for(let i=0;i<6;i++)cg.push([new THREE.CylinderGeometry(.85,.95,h+2,10),M4(fx+6.6,(h+2)/2+1,cz-18+i*7.2)]);add(merge(cg),mar,0,0,0);   // 기둥 6개
      for(let k=0;k<4;k++)add(new THREE.BoxGeometry(2.2,.5*(4-k),50+k*6),step[k],fx+6+k*2.2,.25*(4-k),cz);   // 계단 4단
      for(const sg of [-1,1]){const lz=cz+sg*29,lx=fx+12;add(new THREE.BoxGeometry(3.4,3.2,6.4),step[1],lx,1.6,lz);   // 사자상: 받침 + 엎드린 몸 + 머리·갈기(5번가 쪽을 봄)
        add(new THREE.BoxGeometry(5,1.5,1.9),mar,lx,4,lz);add(new THREE.SphereGeometry(1.15,10,8),mar,lx+2.4,5.1,lz);add(new THREE.BoxGeometry(1.4,.9,1),mar,lx+3.3,4.9,lz)}
      for(const sg of [-1,1]){const qz=cz+sg*47,qx=fx+9;add(new THREE.CylinderGeometry(4.2,4.4,.9,20),step[2],qx,.45,qz);add(new THREE.CylinderGeometry(3.7,3.7,.1,20),water,qx,.92,qz);   // 분수: 돌 수반 + 물 + 물줄기
        add(new THREE.ConeGeometry(.7,4.5,8),jet,qx,3.2,qz)}}
};
// 링컨센터 광장 분수
CX.part=X=>{
for(const lm of X.LANDMARKS){
    if(lm.ccircle){const cx=lm.x,cz=lm.z,stone=new THREE.MeshLambertMaterial({color:0xd9d1c0,emissive:0x2a2620}),wt=new THREE.MeshPhongMaterial({color:0x6fb8ff,emissive:0x1a4a80,specular:0xffffff,shininess:120});   // 콜럼버스 서클 한가운데: 화강암 기둥 + 하얀 조각상 + 둥근 분수 + 벤치·나무
      const ring=new THREE.Mesh(new THREE.RingGeometry(9,17,40).rotateX(-Math.PI/2),wt);ring.position.set(cx,.35,cz);X.scene.add(ring);
      for(const r of [8.6,17.4]){const w=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.7,40,1,true),stone);w.position.set(cx,.35,cz);X.scene.add(w)}
      const jm=new THREE.MeshBasicMaterial({color:0xe0f4ff,transparent:true,opacity:.7});for(let a=0;a<16;a++){const an=a/16*Math.PI*2,j=new THREE.Mesh(new THREE.CylinderGeometry(.12,.35,2.2,6),jm);j.position.set(cx+Math.cos(an)*15.5,1.3,cz+Math.sin(an)*15.5);j.rotation.set(Math.sin(an)*.5,0,-Math.cos(an)*.5);X.scene.add(j)}
      const ped=new THREE.Mesh(new THREE.BoxGeometry(6,4,6),stone);ped.position.set(cx,2,cz);X.scene.add(ped);
      const prow=new THREE.MeshLambertMaterial({color:0x8a7a5a,emissive:0x1a140a});for(let a=0;a<4;a++){const pr=new THREE.Mesh(new THREE.ConeGeometry(.9,3,6).rotateZ(Math.PI/2),prow);const an=a*Math.PI/2;pr.position.set(cx+Math.cos(an)*3.6,5.6,cz+Math.sin(an)*3.6);pr.rotation.y=-an;X.scene.add(pr)}
      const col=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.35,22,16),stone);col.position.set(cx,4+11,cz);X.scene.add(col);
      const cap=new THREE.Mesh(new THREE.BoxGeometry(3.2,1.2,3.2),stone);cap.position.set(cx,26.6,cz);X.scene.add(cap);
      const marble=new THREE.MeshLambertMaterial({color:0xf6f2ea,emissive:0x3a3834});const body=new THREE.Mesh(new THREE.CylinderGeometry(.7,1.1,3.6,10),marble);body.position.set(cx,29,cz);X.scene.add(body);
      const head=new THREE.Mesh(new THREE.SphereGeometry(.6,10,8),marble);head.position.set(cx,31.3,cz);X.scene.add(head);
      const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:X.texGlow,color:0xffe6a8,transparent:true,opacity:.12,depthWrite:false,blending:THREE.AdditiveBlending}));gl.position.set(cx,16,cz);gl.scale.set(7,30,1);X.scene.add(gl);
      const bench=new THREE.MeshLambertMaterial({color:0x8a7f70}),tr=new THREE.MeshLambertMaterial({color:0x3f7f45,emissive:0x0c2010}),trunk=new THREE.MeshLambertMaterial({color:0x4a3a2a});
      for(let a=0;a<12;a++){const an=a/12*Math.PI*2+.13,bx=cx+Math.cos(an)*19.5,bz=cz+Math.sin(an)*19.5,bn=new THREE.Mesh(new THREE.BoxGeometry(4,.5,1),bench);bn.position.set(bx,.45,bz);bn.rotation.y=-an+Math.PI/2;X.scene.add(bn);
        if(a%2===0){const tx=cx+Math.cos(an+.26)*23,tz=cz+Math.sin(an+.26)*23;const tk=new THREE.Mesh(new THREE.CylinderGeometry(.25,.3,2.6,6),trunk);tk.position.set(tx,1.3,tz);X.scene.add(tk);const cr=new THREE.Mesh(new THREE.SphereGeometry(2.3,8,6),tr);cr.position.set(tx,3.8,tz);X.scene.add(cr)}}}
    if(lm.ccGlobe||lm.maine){let fx=lm.x,fz=lm.z;const need=lm.maine?7:6,ok=(x,z)=>!X.inBuilding(x,z,need)&&X.roadD(x,z)<-need*.6;   // 지구본·메인 기념비: 가까운 빈 자리
      if(!ok(fx,fz)){let bd=1e9;for(let a=0;a<24;a++)for(const r of [4,8,12,16,20,26,32]){const x=lm.x+Math.cos(a/24*6.28)*r,z=lm.z+Math.sin(a/24*6.28)*r;if(ok(x,z)&&r<bd){bd=r;fx=x;fz=z}}}
      lm.x=fx;lm.z=fz;
      if(lm.ccGlobe){const sil=new THREE.MeshPhongMaterial({color:0xd8dde6,emissive:0x30343c,specular:0xffffff,shininess:110}),R=5,y=7.5;   // 큰 은색 지구본 조각(이름 간판 없음)
        const base=new THREE.Mesh(new THREE.CylinderGeometry(1.4,2.2,1.2,12),new THREE.MeshLambertMaterial({color:0x4a4658}));base.position.set(fx,.6,fz);X.scene.add(base);
        const post=new THREE.Mesh(new THREE.CylinderGeometry(.35,.45,y-R+.5,8),sil);post.position.set(fx,(y-R+.5)/2+1,fz);X.scene.add(post);
        for(let k=0;k<6;k++){const m=new THREE.Mesh(new THREE.TorusGeometry(R,.14,6,40),sil);m.rotation.y=k*Math.PI/6;m.position.set(fx,y,fz);X.scene.add(m)}
        for(const la of [-.6,-.3,0,.3,.6]){const m=new THREE.Mesh(new THREE.TorusGeometry(R*Math.cos(la*Math.PI/2*1.1),.13,6,40),sil);m.rotation.x=Math.PI/2;m.position.set(fx,y+R*Math.sin(la*Math.PI/2*1.1),fz);X.scene.add(m)}
        const tilt=new THREE.Mesh(new THREE.TorusGeometry(R*1.08,.18,6,48),sil);tilt.rotation.set(Math.PI/2+.4,0,.2);tilt.position.set(fx,y,fz);X.scene.add(tilt)}
      if(lm.maine){const stone=new THREE.MeshLambertMaterial({color:0xd4ccb8,emissive:0x26221a}),gold=new THREE.MeshPhongMaterial({color:0xf0c040,emissive:0x5a3a08,specular:0xfff0b0,shininess:90}),wt=new THREE.MeshPhongMaterial({color:0x6fb8ff,emissive:0x1a4a80,specular:0xffffff,shininess:120});   // 메인 기념비: 돌 탑 + 꼭대기 금색 조각 + 앞 분수
        const py=new THREE.Mesh(new THREE.BoxGeometry(5,13,3.4),stone);py.position.set(fx,6.5,fz);X.scene.add(py);
        const st=new THREE.Mesh(new THREE.BoxGeometry(9,1.6,6),stone);st.position.set(fx,.8,fz);X.scene.add(st);
        const shell=new THREE.Mesh(new THREE.SphereGeometry(2.4,12,8,0,Math.PI*2,0,Math.PI/2),gold);shell.scale.set(1.3,.7,1);shell.position.set(fx,13.2,fz);X.scene.add(shell);
        const fig=new THREE.Mesh(new THREE.ConeGeometry(.9,3.8,8),gold);fig.position.set(fx,16,fz);X.scene.add(fig);const hd=new THREE.Mesh(new THREE.SphereGeometry(.55,10,8),gold);hd.position.set(fx,18.2,fz);X.scene.add(hd);
        for(const sg of [-1,1]){const hs=new THREE.Mesh(new THREE.BoxGeometry(1.6,1.6,.9),gold);hs.position.set(fx+sg*1.8,14.2,fz);X.scene.add(hs)}
        const pool=new THREE.Mesh(new THREE.CircleGeometry(4,24).rotateX(-Math.PI/2),wt);pool.position.set(fx,1.7,fz+3.6);X.scene.add(pool);
        const g=new THREE.Sprite(new THREE.SpriteMaterial({map:X.texGlow,color:0xffd070,transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending}));g.position.set(fx,15,fz);g.scale.set(12,12,1);X.scene.add(g)}}
    if(lm.apple||lm.pulitzer||lm.rink){const need=lm.rink?20:lm.apple?5:9;let fx=lm.x,fz=lm.z;   // 건물·도로를 피한 빈 자리 찾기(애플 큐브는 5번가 길가에 붙여 작게 비켜 세움)
      const ok=(x,z)=>!X.inBuilding(x,z,need)&&X.roadD(x,z)<-need*.8;if(!ok(fx,fz)){let bd=1e9;for(let a=0;a<24;a++)for(const r of [4,8,12,16,20,25,30,36,42,50]){const x=lm.x+Math.cos(a/16*6.28)*r,z=lm.z+Math.sin(a/16*6.28)*r;if(ok(x,z)&&r<bd){bd=r;fx=x;fz=z}}}
      lm.fx=fx;lm.fz=fz;lm.free&&(lm.x=fx,lm.z=fz);const glow=(x,y,z,c,sz,o)=>{const g=new THREE.Sprite(new THREE.SpriteMaterial({map:X.texGlow,color:c,transparent:true,opacity:o,depthWrite:false,blending:THREE.AdditiveBlending}));g.position.set(x,y,z);g.scale.set(sz,sz,1);X.scene.add(g)};
      if(lm.apple){const S=9;   // 애플 5번가: 밤에 하얗게 빛나는 유리 정육면체(로고 없음)
        const cube=new THREE.Mesh(new THREE.BoxGeometry(S,S,S),new THREE.MeshPhongMaterial({color:0xdff3ff,emissive:0x5a7890,specular:0xffffff,shininess:120,transparent:true,opacity:.55}));cube.position.set(fx,S/2,fz);X.scene.add(cube);
        const ed=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(S,S,S)),new THREE.LineBasicMaterial({color:0xffffff}));ed.position.copy(cube.position);X.scene.add(ed);
        for(const y of [S/3,S*2/3]){const ln=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(S+.02,.01,S+.02)),new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.6}));ln.position.set(fx,y,fz);X.scene.add(ln)}
        const core=new THREE.Mesh(new THREE.BoxGeometry(S*.5,S*.9,S*.5),new THREE.MeshBasicMaterial({color:0xffffff}));core.position.set(fx,S*.45,fz);X.scene.add(core);
        glow(fx,S*.5,fz,0xcfefff,S*3.2,.5)}
      if(lm.pulitzer){const st=new THREE.MeshLambertMaterial({color:0x9aa0b0,emissive:0x1a1c22}),wt=new THREE.MeshPhongMaterial({color:0x6fb8ff,emissive:0x1a4a80,specular:0xffffff,shininess:120}),gold=new THREE.MeshPhongMaterial({color:0xe8b838,emissive:0x4a3008,specular:0xfff0b0,shininess:90});   // 퓰리처 분수: 층층 물그릇 + 금색 조각상
        const rim=new THREE.Mesh(new THREE.CylinderGeometry(8,8.3,.8,28,1,true),st);rim.position.set(fx,.4,fz);X.scene.add(rim);
        const pool=new THREE.Mesh(new THREE.CircleGeometry(8,28).rotateX(-Math.PI/2),wt);pool.position.set(fx,.6,fz);X.scene.add(pool);
        for(const [r,y] of [[4.6,2.2],[3.2,3.6],[2,4.8]]){const bw=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.6,.6,20),st);bw.position.set(fx,y,fz);X.scene.add(bw)}
        const col=new THREE.Mesh(new THREE.CylinderGeometry(.6,.9,5.4,10),st);col.position.set(fx,2.7,fz);X.scene.add(col);
        const fig=new THREE.Mesh(new THREE.ConeGeometry(.9,3.6,8),gold);fig.position.set(fx,7.1,fz);X.scene.add(fig);
        const hd=new THREE.Mesh(new THREE.SphereGeometry(.5,10,8),gold);hd.position.set(fx,9.2,fz);X.scene.add(hd);
        glow(fx,3,fz,0x9fd8ff,18,.45)}
      if(lm.rink){const W=30,D=18,ice=new THREE.MeshPhongMaterial({color:0xeaf4ff,emissive:0x4a5a70,specular:0xffffff,shininess:140}),gold=new THREE.MeshPhongMaterial({color:0xf0c040,emissive:0x5a3a08,specular:0xfff0b0,shininess:90});   // 록펠러 센터 스케이트장: 하얀 링크 + 금색 프로메테우스 + 깃발 + 트리(늘 켜 둠, 사용자 선택)
        const rinkM=new THREE.Mesh(new THREE.PlaneGeometry(W,D).rotateX(-Math.PI/2),ice);rinkM.position.set(fx,.12,fz);X.scene.add(rinkM);
        const wall=new THREE.Mesh(new THREE.BoxGeometry(W+1,.9,D+1),new THREE.MeshLambertMaterial({color:0x8a8aa0}));wall.position.set(fx,.45,fz);X.scene.add(wall);rinkM.position.y=.92;
        const px=fx,pz=fz-D/2-2.5;const body=new THREE.Mesh(new THREE.SphereGeometry(2,12,8),gold);body.scale.set(1.6,.8,1);body.rotation.z=-.4;body.position.set(px,4.6,pz);X.scene.add(body);
        const ring=new THREE.Mesh(new THREE.TorusGeometry(3.4,.25,6,24,Math.PI*1.3),gold);ring.position.set(px,4.6,pz-.6);ring.rotation.z=Math.PI*1.15;X.scene.add(ring);
        const base=new THREE.Mesh(new THREE.BoxGeometry(6,2.4,1.6),new THREE.MeshLambertMaterial({color:0x4a4658}));base.position.set(px,1.2,pz-.4);X.scene.add(base);glow(px,4.6,pz,0xffd070,14,.5);
        const cols=[0xdd2233,0x2266cc,0x22aa44,0xffcc22,0xffffff,0xaa33cc];let ci=0;for(const sx of [-1,1])for(let t=0;t<5;t++){const x=fx+sx*(W/2+1.2),z=fz-D/2+t*D/4,pole=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,7,6),new THREE.MeshLambertMaterial({color:0xcccccc}));pole.position.set(x,3.5,z);X.scene.add(pole);
          const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.1),new THREE.MeshBasicMaterial({color:cols[ci++%cols.length],side:THREE.DoubleSide}));fl.position.set(x,6.4,z+.9);fl.rotation.y=Math.PI/2;X.scene.add(fl)}
        const tz=fz+D/2+5,tr=new THREE.MeshLambertMaterial({color:0x1f6a3a,emissive:0x0a2a14});for(const [r,y,hh] of [[5,5,8],[4,10,7],[2.8,14.5,6]]){const c=new THREE.Mesh(new THREE.ConeGeometry(r,hh,10),tr);c.position.set(fx,y,tz);X.scene.add(c)}
        const star=new THREE.Mesh(new THREE.OctahedronGeometry(1),new THREE.MeshBasicMaterial({color:0xffe56a}));star.position.set(fx,18.3,tz);X.scene.add(star);glow(fx,18.3,tz,0xffe070,8,.9);
        const lights=[];for(let n=0;n<40;n++){const a=n*2.4,y=2+n*.38,r=5.2*(1-(y-1)/17.5);lights.push(new THREE.Vector3(fx+Math.cos(a)*r,y,tz+Math.sin(a)*r))}
        X.scene.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(lights),new THREE.PointsMaterial({color:0xffd34d,size:.7})))}}
    if(lm.fountain){let fx=lm.x,fz=lm.z;if(X.inBuilding(fx,fz,9)){let bd=1e9;for(let a=0;a<12;a++)for(const r of [14,22,30]){const x=lm.x+Math.cos(a/12*6.28)*r,z=lm.z+Math.sin(a/12*6.28)*r;if(!X.inBuilding(x,z,9)&&X.roadD(x,z)<-6&&r<bd){bd=r;fx=x;fz=z}}}   // 링컨센터 광장 분수
      const st=new THREE.MeshLambertMaterial({color:0x2a2630,emissive:0x0c0a10}),wt=new THREE.MeshPhongMaterial({color:0x6fb8ff,emissive:0x1a4a80,specular:0xffffff,shininess:120});
      const rim=new THREE.Mesh(new THREE.CylinderGeometry(7,7.3,.7,28,1,true),st);rim.position.set(fx,.35,fz);X.scene.add(rim);
      const pool=new THREE.Mesh(new THREE.CircleGeometry(7,28).rotateX(-Math.PI/2),wt);pool.position.set(fx,.55,fz);X.scene.add(pool);
      const jet=new THREE.Mesh(new THREE.CylinderGeometry(.25,1.2,5,10),new THREE.MeshBasicMaterial({color:0xd8f0ff,transparent:true,opacity:.65}));jet.position.set(fx,3,fz);X.scene.add(jet);
      const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:X.texGlow,color:0x9fd8ff,transparent:true,opacity:.6,depthWrite:false,blending:THREE.AdditiveBlending}));gl.position.set(fx,2,fz);gl.scale.set(16,8,1);X.scene.add(gl);
      lm.fx=fx;lm.fz=fz}
}
};
/* ---- 2026-12-08 명소 5곳(시안 docs/mockups/ny_next5_*.png, 모두 3안: 실제 모양 + 밤 불빛) ----
   카네기 홀(carnegie)·라디오 시티(radio)·더 플라자(plazaH)·억만장자 거리 탑 셋(cpt·one57·steinway)·허스트 타워(hearst). city.js landmarks에 표시 */
const wbox=(X,mat,w,ht,d,x,y0,z)=>{const g=new THREE.BoxGeometry(w,ht,d),uv=g.attributes.uv;   // 벽 무늬가 엔진 벽과 같은 크기(가로 32m·세로 48m에 한 번)
  for(let f=0;f<6;f++){const fw=f<2?d:w,fh=f===2||f===3?d:ht;for(let k=0;k<4;k++){const n=f*4+k;uv.setXY(n,uv.getX(n)*fw/32,uv.getY(n)*fh/48)}}
  const m=new THREE.Mesh(g,mat);m.position.set(x,y0+ht/2,z);X.scene.add(m);return m};
const canvasMat=(X,draw,col)=>{const W=256,H=384,[a,x]=X.cnv(W,H),[b,y]=X.cnv(W,H);y.fillStyle='#000';y.fillRect(0,0,W,H);draw(x,y,W,H,m=>(48-m)*8);   // 256×384 = 32m×48m(1m=8px), Y(m): 높이 m → 그림 y
  const t1=new THREE.CanvasTexture(a),t2=new THREE.CanvasTexture(b);for(const t of [t1,t2]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=X.aniso}
  return tiled(new THREE.MeshLambertMaterial({map:t1,emissive:0xffffff,emissiveMap:t2,color:col||0xffffff}))};
const archP=(c,cx,bt,top,r)=>{c.beginPath();c.moveTo(cx-r,bt);c.lineTo(cx-r,top+r);c.arc(cx,top+r,r,Math.PI,0);c.lineTo(cx+r,bt);c.closePath();c.fill()};
let _car=null;const carnMat=X=>_car||(_car=canvasMat(X,(x,y,W,H,Y)=>{   // 카네기 홀: 갈색 벽돌, 1층 밝은 돌·아치 입구, 2층 큰 아치 창, 3층 작은 아치 창, 처마, 위층 네모 창
  x.fillStyle='#a6623f';x.fillRect(0,0,W,H);for(let r=0;r<H;r+=5){x.fillStyle='rgba(60,25,10,.16)';x.fillRect(0,r,W,1)}
  x.fillStyle='#c79a72';x.fillRect(0,Y(9),W,H-Y(9));x.fillStyle='#e6cfa6';x.fillRect(0,Y(10),W,8);x.fillRect(0,Y(35.5),W,20);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,Y(33),W,3);
  const A=(c,cx,y0,w,h)=>archP(c,cx,Y(y0),Y(y0+h),w*4);
  for(let i=0;i<4;i++){const cx=i*64+32;
    for(const [y0,w,h] of [[.2,4,7],[12,3.2,10],[25,2.4,6.5]]){x.fillStyle='#e6cfa6';A(x,cx,y0-.4,w+.8,h+.8);x.fillStyle='#2a1c18';A(x,cx,y0,w,h);y.fillStyle=y0<1?'#ffcf70':'#ffc060';A(y,cx,y0,w,h)}
    for(const dx of [-14,14])for(const yy of [38,42.5]){x.fillStyle='#3b2a26';x.fillRect(cx+dx-6,Y(yy+3),12,24);if((i+dx+yy)%3){y.fillStyle='#ffd890';y.fillRect(cx+dx-6,Y(yy+3),12,24)}}}
},0xf0e6dc));
let _rad=null;const radMat=X=>_rad||(_rad=tiled((()=>{const m=X.windowMat('#c9c3b4',X.WARM,.3,83);m.color.setHex(0xe2ddd0);return m})()));   // 라디오 시티 뒤 석회암 탑
let _plz=null;const plzMat=X=>_plz||(_plz=tiled((()=>{const m=X.windowMat('#ece6da',X.WARM,.45,85);m.color.setHex(0xf4efe4);return m})()));   // 플라자 하얀 벽돌
let _cpt=null;const cptMat=X=>_cpt||(_cpt=tiled((()=>{const m=X.windowMat('#6f86a4',X.COOL,.3,71);m.color.setHex(0xbccbe0);return m})()));   // 센트럴 파크 타워 유리
let _o57=null;const o57Mat=X=>_o57||(_o57=tiled((()=>{const m=X.windowMat('#4f7cb8',X.COOL,.3,73);m.color.setHex(0xa2c2ee);return m})()));   // 원57 파란 유리
let _stw=null;const stwMat=X=>_stw||(_stw=canvasMat(X,(x,y,W,H)=>{   // 스타인웨이 테라코타 + 세로 청동 줄 + 좁은 창
  x.fillStyle='#c4a284';x.fillRect(0,0,W,H);for(let c=0;c<W;c+=16){x.fillStyle='#e2cbb0';x.fillRect(c,0,4,H);x.fillStyle='#4a4038';x.fillRect(c+7,0,6,H);for(let r=0;r<H;r+=32)if(Math.random()<.35){y.fillStyle='#ffd890';y.fillRect(c+7,r+4,6,22)}}
  for(let r=0;r<H;r+=32){x.fillStyle='rgba(90,60,40,.35)';x.fillRect(0,r,W,2)}},0xffffff));
let _hb=null;const hbMat=X=>_hb||(_hb=tiled((()=>{const m=X.windowMat('#c9b892',X.WARM,.35,79);m.color.setHex(0xeadcb8);return m})()));   // 허스트 옛 돌 받침
let _hg=null;const hgMat=X=>_hg||(_hg=canvasMat(X,(x,y,W,H)=>{   // 허스트 유리 + 대각선 철골(4층=16m마다 삼각형)
  x.fillStyle='#7e9cbc';x.fillRect(0,0,W,H);for(let r=0;r<H;r+=8){x.fillStyle='rgba(255,255,255,.08)';x.fillRect(0,r,W,1)}
  for(let i=0;i<260;i++){const px=Math.random()*W|0,py=(Math.random()*H/8|0)*8+2;if(Math.random()<.4){y.fillStyle='#ffe0a0';y.fillRect(px,py,6,4)}}
  x.strokeStyle='#eef2f6';x.lineWidth=7;x.beginPath();for(let r=0;r<=H;r+=128)for(let c=-128;c<=W;c+=128){x.moveTo(c,r);x.lineTo(c+64,r-128);x.lineTo(c+128,r)}x.stroke();
  x.lineWidth=4;x.beginPath();for(let r=0;r<=H;r+=128){x.moveTo(0,r);x.lineTo(W,r)}x.stroke()},0xffffff));
{const w0=CX.lmWall;CX.lmWall=(lm,X)=>{const m=lm.carnegie?carnMat(X):lm.radio?radMat(X):lm.plazaH?plzMat(X):lm.cpt?cptMat(X):lm.one57?o57Mat(X):lm.steinway?stwMat(X):lm.hearst?hbMat(X):null;
  if(m){if(lm.noShop&&lm.b)lm.b.noShop=1;return m}return w0(lm,X)}}
// 플라자: 초록 구리 망사르 지붕(엔진 CX.mansard·roofMat)
let _cop=null,_MSP=null;const copper=()=>_cop||(_cop=new THREE.MeshLambertMaterial({color:0x6fae98,emissive:0x0e221c}));
CX.roofMat=(b,X)=>b.lm&&b.lm.plazaH?copper():X.roofMat;
CX.mansard=b=>{if(!(b.lm&&b.lm.plazaH))return null;if(!_MSP){const d=new THREE.MeshLambertMaterial({color:0x5e9884}),w=new THREE.MeshLambertMaterial({color:0x2b3346,emissive:0x1a1408});d.userData.shared=w.userData.shared=1;_MSP={mh:11,ins:4,dormer:d,win:w,gap:6}}return _MSP};
{const L0=CX.landmark;CX.landmark=(lm,b,X)=>{L0(lm,b,X);const [x0,z0,x1,z1]=b.bb,cx=(x0+x1)/2,cz=(z0+z1)/2,h=b.h;
  const add=(g,m,x,y,z,ry)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);if(ry)o.rotation.y=ry;X.scene.add(o);return o};
  if(lm.carnegie){const red=new THREE.MeshLambertMaterial({color:0xb0182a,emissive:0x300408});NIGHT.mats.push(red);   // 7번가(서쪽) 정면 빨간 세로 깃발 둘 + 처마 선반
    for(const sz of [-1,1]){add(new THREE.BoxGeometry(.2,9,2.2),red,x0-1.4,22,cz+sz*16);add(new THREE.BoxGeometry(1.4,.2,.2),X.ironMat,x0-.7,26.4,cz+sz*16)}
    add(new THREE.BoxGeometry(x1-x0+1.6,.8,z1-z0+1.6),new THREE.MeshLambertMaterial({color:0xe6cfa6}),cx,34.6,cz);
    glow(X,0xffc870,26,.5,x0-4,4,cz,1);glow(X,0xffc870,22,.4,cx,4,z0-4,1)}
  if(lm.radio){const fx=x0,sz=z1,bandM=new THREE.MeshLambertMaterial({color:0x1b1a22}),blue=new THREE.MeshBasicMaterial({color:0x3a8cff}),Y=6;   // 6번가(서쪽)를 따라 남쪽 모퉁이(50번가)를 감아 도는 띠 간판 + 세로 간판
    const L1=z1-z0;add(new THREE.BoxGeometry(1.6,3.6,L1),bandM,fx-.8,Y,cz);const t1=textPlane(X,'RADIO CITY MUSIC HALL',L1*.9,3,'#1b1a22','#ff4050','#ff2a3a');t1.position.set(fx-1.62,Y,cz);t1.rotation.y=-Math.PI/2;X.scene.add(t1);
    const L2=Math.min(28,x1-x0);add(new THREE.BoxGeometry(L2,3.6,1.6),bandM,fx+L2/2,Y,sz+.8);const t2=textPlane(X,'RADIO CITY',L2*.85,3,'#1b1a22','#ff4050','#ff2a3a');t2.position.set(fx+L2/2,Y,sz+1.62);X.scene.add(t2);
    add(new THREE.CylinderGeometry(1.6,1.6,3.6,12,1,false,Math.PI,Math.PI/2),bandM,fx,Y,sz);
    for(const dy of [-1.85,1.85]){add(new THREE.BoxGeometry(.25,.18,L1),blue,fx-1.62,Y+dy,cz);add(new THREE.BoxGeometry(L2,.18,.25),blue,fx+L2/2,Y+dy,sz+1.62)}
    const door=new THREE.MeshLambertMaterial({color:0x3b3a46,emissive:0xffd98a,emissiveIntensity:.05});NIGHT.mats.push(door);
    for(let z=z0+4;z<z1-3;z+=6)add(new THREE.PlaneGeometry(3,3.6),door,fx-.05,1.9,z,-Math.PI/2);
    const [c,xx]=X.cnv(128,768);xx.fillStyle='#14101c';xx.fillRect(0,0,128,768);xx.shadowColor='#ff2a3a';xx.shadowBlur=18;xx.fillStyle='#ff4050';xx.font='900 70px "Arial Black",Impact,sans-serif';xx.textAlign='center';xx.textBaseline='middle';
    [...'RADIOCITY'].forEach((ch,i)=>xx.fillText(ch,64,50+i*76));const bm=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide});
    add(new THREE.BoxGeometry(3.4,26,.5),bandM,fx-2.4,9+13,sz-3);for(const s of [-1,1])add(new THREE.PlaneGeometry(3.2,25.6),bm,fx-2.4,22,sz-3+s*.27,s<0?Math.PI:0);
    glow(X,0xff3040,30,.55,fx-3,20,sz-3,1);glow(X,0xff3040,40,.45,fx-3,Y,cz,1);glow(X,0x4aa0ff,20,.35,fx+10,Y,sz+3,1)}
  if(lm.plazaH){const tur=copper();for(const tz of [z0+3,z1-3]){add(new THREE.CylinderGeometry(4.2,4.2,8,12),plzMat(X),x1-3,h-11-4,tz);add(new THREE.ConeGeometry(5,16,12),tur,x1-3,h-11+8,tz)}   // 5번가 쪽 모서리 둥근 탑 + 뾰족 구리 지붕
    glow(X,0xfff0c8,70,.45,x1,h-6,cz,1);glow(X,0xffd890,40,.5,x1+4,3,cz,1)}
  if(lm.cpt){const cap=new THREE.MeshLambertMaterial({color:0xd8e2ee,emissive:0xffffff,emissiveIntensity:.05,fog:false});NIGHT.mats.push(cap);   // 동쪽으로 튀어나온 부분(30층쯤부터) + 꼭대기 빛 띠
    wbox(X,cptMat(X),10,h-110,(z1-z0)*.55,x1+5,110,cz);add(new THREE.BoxGeometry(x1-x0+1,5,z1-z0+1),cap,cx,h-2,cz);glow(X,0xffffff,90,.35,cx,h+4,cz,1).material.fog=false}
  if(lm.one57){const top=306,n=6,st=(top-h)/n;   // 물결처럼 남쪽으로 흘러내리는 꼭대기: 서쪽에 붙여 점점 좁아지는 칸(파란 유리 + 가로 빛줄)
    const ln=new THREE.MeshLambertMaterial({color:0x5d84b8,emissive:0x9fd0ff,emissiveIntensity:.05,fog:false});NIGHT.mats.push(ln);   // 공원(북쪽)·남쪽 어디서 봐도 보이게 동쪽에 붙여 서쪽으로 흘러내림
    for(let i=0;i<n;i++){const w=(x1-x0)*(1-i*.15),xc=x1-w/2;wbox(X,o57Mat(X),w,st,z1-z0,xc,h+i*st,cz);add(new THREE.BoxGeometry(w+.4,.6,z1-z0+.4),ln,xc,h+(i+1)*st-.3,cz)}}
  if(lm.steinway){const top=435,n=7,st=(top-h)/n;   // 가는 탑, 동쪽이 계단처럼 깎여 올라감 + 꼭대기 왕관 조명
    for(let i=0;i<n;i++){const w=(x1-x0)*(1-i*.11);wbox(X,stwMat(X),w,st,z1-z0,x0+w/2,h+i*st,cz)}
    const cr=new THREE.MeshLambertMaterial({color:0xe8d8b8,emissive:0xffe7a8,emissiveIntensity:.05,fog:false});NIGHT.mats.push(cr);const tw=(x1-x0)*(1-(n-1)*.11);
    add(new THREE.BoxGeometry(tw+.6,6,z1-z0+.6),cr,x0+tw/2,top-3,cz);glow(X,0xffe7a8,60,.5,x0+tw/2,top+3,cz,1).material.fog=false}
  if(lm.hearst){const w=Math.min(48,x1-x0-8),d=Math.min(38,z1-z0-8),top=182,dark=new THREE.MeshLambertMaterial({color:0x2a3040});   // 6층 돌 받침 위 유리 탑(대각선 철골), 모서리 파임은 어두운 세로 줄
    add(new THREE.BoxGeometry(w-1,4,d-1),dark,cx,h+2,cz);wbox(X,hgMat(X),w,top-h-4,d,cx,h+4,cz);
    for(const [sx,sz] of [[1,1],[1,-1],[-1,1],[-1,-1]])add(new THREE.BoxGeometry(2.4,top-h-4,2.4),dark,cx+sx*(w/2-.9),(top+h+4)/2,cz+sz*(d/2-.9));
    const band=new THREE.MeshLambertMaterial({color:0xd8c8a0,emissive:0xffd98a,emissiveIntensity:.05});NIGHT.mats.push(band);add(new THREE.BoxGeometry(x1-x0+.6,.8,z1-z0+.6),band,cx,h-.4,cz)}
}}
/* ---- 2026-12-09 타임스퀘어 개선(시안 docs/mockups/ny_tsq_*.png, 사용자 선택: 밤 바닥 2안·전광판 3안·TKTS 3안·원 타임스스퀘어 3안·소품 2안) ----
   전광판: 엔진이 광장 둘레 상점 면마다 CX.tsqFace를 부름 → 큰 화면·세로 띠·흐르는 글자 띠를 재질별로 모았다가 afterLandmarks에서 한 덩어리로.
   밤 바닥: 전광판 앞 분홍·파랑 빛 웅덩이 + 광장 가운데 흰빛 + 화면 색 반사 줄(NIGHT.op, 밤에만). TKTS: 더피 광장(47번가 쪽) 빨간 계단 + 앉은 사람 + 매표소.
   원 타임스스퀘어: 지도 건물(4m)을 110m 탑으로, 모든 면을 화면으로 + 뉴스 띠 + 꼭대기 볼 빛. 소품: 빨간 탁자·의자, 노점 카트 2, NYPD 초소 */
NIGHT.op=[];{const E0=CX.env;CX.env=k=>{E0(k);for(const [m,o] of NIGHT.op)m.opacity=o*k.win}}
const mergeG=gs=>{let n=0;gs=gs.map(g=>{g=g.index?g.toNonIndexed():g;n+=g.attributes.position.count;return g});const r=new THREE.BufferGeometry();
  for(const [k,s] of [['position',3],['normal',3],['uv',2]]){const A=new Float32Array(n*s);let o=0;for(const g of gs){A.set(g.attributes[k].array,o);o+=g.attributes[k].array.length}r.setAttribute(k,new THREE.BufferAttribute(A,s))}return r};
const TSG=new Map(),tsAdd=(m,g,mat4)=>{if(mat4)g.applyMatrix4(mat4);let l=TSG.get(m);if(!l)TSG.set(m,l=[]);l.push(g)};
const TSW=['BROADWAY','NYC','LIVE','SHOW','JAZZ','TONIGHT','24H','NEWS','HITS','DANCE'],TSC=[['#ff2f6d','#ffd23f'],['#00d1ff','#2a3cff'],['#ffe14a','#ff5a1f'],['#b04dff','#ff4fd8'],['#00e08a','#00a0c8'],['#ff4040','#ff9a1f'],['#ffffff','#e0002a'],['#2af0ff','#7a2aff']];
// 전광판 글꼴(2026-12-09 시안 docs/mockups/ny_tsq_font.png 2안: 굵은체·굵은 세리프 이탤릭·손글씨·네온 외곽선, 큰 제목 + 작은 부제로 굵기·크기 대비)
// 글꼴은 여기서 따로 받고, 다 받으면 그림을 다시 그려 바꿔 끼움(그 전엔 기본 글꼴로 보임)
const TSF_URL='https://fonts.googleapis.com/css2?family=Anton&family=Abril+Fatface&family=Bebas+Neue&family=Lobster&family=Monoton&family=Montserrat:wght@300;900&family=Oswald:wght@700&family=Pacifico&family=Playfair+Display:ital,wght@1,900&display=swap';
const TSF_LOAD=['40px Anton','40px "Abril Fatface"','40px "Bebas Neue"','40px Lobster','40px Monoton','300 40px Montserrat','900 40px Montserrat','700 40px Oswald','40px Pacifico','italic 900 40px "Playfair Display"'];
// 글줄: [글자, 글꼴(크기 빼고), 색, 높이 비율, 자간(px/글자크기), 빛]
const AN='"Anton",Impact,sans-serif',PF='italic 900 "Playfair Display",Georgia,serif',PC='"Pacifico",cursive',MO='"Monoton",sans-serif',AB='"Abril Fatface",Georgia,serif',LB='"Lobster",cursive',BB='"Bebas Neue",Impact,sans-serif',MS3='300 "Montserrat",Arial,sans-serif',MS9='900 "Montserrat",Arial,sans-serif',OS='700 "Oswald",Arial,sans-serif';
const TSD=[   // [배경 두 색(같으면 단색), 글줄...]
  [['#ff2f6d','#ffd23f'],['BROADWAY',AN,'#fff',.46],['Tonight only',PF,'#fff',.15]],
  [['#2a3cff','#00d1ff'],['Jazz Night',PC,'#fff',.34]],
  [['#1a1814','#3a2a14'],['SHOW',AB,'#f2d58a',.44],['NOW PLAYING',MS3,'#f2d58a',.08,.45]],
  [['#00e08a','#00a0c8'],['Dance',LB,'#fff',.42],['NEW YORK CITY',MS9,'#063',.08,.3]],
  [['#0a0618','#0a0618'],['LIVE',MO,'#ff4fd8',.42,0,'#ff4fd8']],
  [['#b04dff','#ff4fd8'],['TONIGHT 8PM',BB,'#fff',.4],['LIVE ON STAGE',OS,'#ffe',.1,.35]],
  [['#ff4040','#ff9a1f'],['New York',PF,'#fff',.26],['24H',AN,'#fff',.34]],
  [['#06070d','#14101c'],['HITS',AN,'#ffd23f',.44],['the top forty',PC,'#fff',.15]],
  [['#1a1430','#5a2a6a'],['Musical',PF,'#fff',.32],['NOW ON BROADWAY',MS3,'#f0d8ff',.08,.4]],
  [['#2af0ff','#7a2aff'],['NEWS',BB,'#fff',.46],['BREAKING · LIVE',MS9,'#0a1a5c',.09,.25]],
  [['#0a0618','#0a0618'],['NYC',MO,'#36c8ff',.4,0,'#36c8ff'],['open all night',LB,'#ffd23f',.14]],
  [['#e8e0d0','#bfb39a'],['JAZZ',AB,'#7a1020',.44],['AT MIDNIGHT',MS9,'#1a1814',.08,.35]]];
const TSS=[['HITS',AN,'#fff'],['LIVE',MO,'#ff4fd8','#ff4fd8'],['SHOW',AB,'#f2d58a'],['NEWS',BB,'#fff'],['JAZZ',AN,'#1a0b3a'],['NYC',MO,'#36c8ff','#36c8ff']];
const fontOf=(f,px)=>{const m=f.match(/^((?:italic )?(?:\d+ )?)(.*)$/);return m[1]+px+'px '+m[2]};
const spaced=(x,t,cx,cy,sp)=>{if(!sp){x.fillText(t,cx,cy);return}const w=[...t].map(c=>x.measureText(c).width),tot=w.reduce((a,b)=>a+b,0)+sp*(t.length-1);let px=cx-tot/2;x.textAlign='left';[...t].forEach((c,i)=>{x.fillText(c,px,cy);px+=w[i]+sp});x.textAlign='center'};
function drawCard(x,W,H,d,k){const [bg,...ls]=d,g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,bg[0]);g.addColorStop(1,bg[1]);x.shadowBlur=0;x.fillStyle=g;x.fillRect(0,0,W,H);
  if(bg[0]!==bg[1])for(let q=0;q<4;q++){x.fillStyle='rgba(255,255,255,.1)';x.beginPath();x.arc((k*97+q*131)%W,(k*53+q*71)%H,30+q*22,0,7);x.fill()}
  const tall=H>W,sz=ls.map(l=>H*l[3]*(tall?.62:1));   // 세로 화면은 줄을 작게
  x.textAlign='center';x.textBaseline='middle';
  for(let i=0;i<ls.length;i++){const l=ls[i],sp=(l[4]||0);let s=sz[i];x.font=fontOf(l[1],s);const mw=()=>x.measureText(l[0]).width+sp*s*(l[0].length-1);while(mw()>W*.88&&s>8){s*=.94;x.font=fontOf(l[1],s)}sz[i]=s}
  const gap=H*.04,tot=sz.reduce((a,b)=>a+b*1.05,0)+gap*(ls.length-1);let y=H/2-tot/2;
  ls.forEach((l,i)=>{const s=sz[i];x.font=fontOf(l[1],s);x.fillStyle=l[2];if(l[5]){x.shadowColor=l[5];x.shadowBlur=s*.35}else{x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=s*.12}
    spaced(x,l[0],W/2,y+s*.55,(l[4]||0)*s);if(l[5])spaced(x,l[0],W/2,y+s*.55,(l[4]||0)*s);x.shadowBlur=0;y+=s*1.05+gap})}
function drawStrip(x,W,H,d,k){const cc=d[3]?['#0a0618','#0a0618']:TSC[(k+3)%TSC.length],g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,cc[0]);g.addColorStop(1,cc[1]);x.shadowBlur=0;x.fillStyle=g;x.fillRect(0,0,W,H);
  const t=d[0].slice(0,6),s=Math.min(W*.66,H*.86/t.length);x.font=fontOf(d[1],s);x.fillStyle=d[2];x.textAlign='center';x.textBaseline='middle';if(d[3]){x.shadowColor=d[3];x.shadowBlur=s*.3}
  [...t].forEach((ch,i)=>x.fillText(ch,W/2,H*.07+s*.5+i*(H*.86/t.length)));x.shadowBlur=0}
function drawTick(x,W,H){x.shadowBlur=0;x.fillStyle='#06070d';x.fillRect(0,0,W,H);x.textBaseline='middle';x.textAlign='left';const parts=[['▸ ',OS,'#ffd23f'],['LIVE NOW  ',OS,'#ffd23f'],['▸ ',OS,'#ff4fd8'],['Broadway tonight  ',PF,'#fff'],['▸ ',OS,'#36c8ff'],['NYC 24H  ',BB,'#36c8ff'],['▸ ',OS,'#ffd23f'],['Jazz Night  ',PC,'#ffd23f'],['▸ ',OS,'#ff6a3a'],['BREAKING NEWS  ',MS9,'#ff6a3a']];
  let px=0;while(px<W)for(const [t,f,c] of parts){x.font=fontOf(f,H*.62);x.fillStyle=c;x.fillText(t,px,H*.54);px+=x.measureText(t).width}}
let _ads=null;const tsAds=X=>_ads||(_ads=(()=>{const all=[],mk=(w,h,fn,d,k,ar)=>{const [c,x]=X.cnv(w,h);x.fillStyle='#0a0618';x.fillRect(0,0,w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=X.aniso;const m=new THREE.MeshBasicMaterial({map:t});if(ar)m.userData.ar=ar;all.push([x,w,h,fn,d,k,t]);return m};
  const big=TSD.map((d,k)=>mk(512,320,drawCard,d,k,1.6)),tall=TSD.slice(0,8).map((d,k)=>mk(320,480,drawCard,TSD[(k+3)%TSD.length],k+3,320/480));
  const strip=TSS.map((d,k)=>{const m=mk(128,512,drawStrip,d,k);m.map.wrapT=THREE.RepeatWrapping;m.userData.vr=.25;return m});
  const tick=mk(2048,64,drawTick);tick.map.wrapS=THREE.RepeatWrapping;
  try{const draw=n=>{let i=0;const step=()=>{const t0=performance.now();while(i<all.length&&performance.now()-t0<6){const [x,w,h,fn,d,k,t]=all[i++];fn(x,w,h,d,k);t.needsUpdate=true}if(i<all.length)setTimeout(step,16);else window.__tsqFonts=n}; step()},   // 처음엔 바탕만 칠해 두고, 글꼴이 오면(못 받으면 기본 글꼴로) 한 장면에 6ms씩 나눠 그림(2026-12-16 FD2: 예전엔 두 번 그려 0.12초+0.12초 멈칫)
      go=()=>Promise.all(TSF_LOAD.map(f=>document.fonts.load(f,'ABCabc').then(r=>r.length).catch(()=>0))).then(n=>draw(n.filter(v=>v>0).length));   // 글꼴 목록(CSS)을 받은 뒤에 글꼴을 불러야 실제로 받음
    const l=document.createElement('link');l.rel='stylesheet';l.href=TSF_URL;l.onload=go;l.onerror=()=>draw(0);document.head.appendChild(l)}catch(e){for(const [x,w,h,fn,d,k,t] of all){fn(x,w,h,d,k);t.needsUpdate=true}}
  return {big,tall,strip,tick,tt:tick.map}})());
const adFor=(A,w,h)=>{const a=w/h;return a<1.05?A.tall[Math.floor(Math.random()*A.tall.length)]:A.big[Math.floor(Math.random()*A.big.length)]};   // 화면 비율에 맞는 그림
const crop=(g,m,a)=>{const ta=m.userData.ar,uv=g.attributes.uv;if(m.userData.vr){const r=Math.max(1,Math.round(m.userData.vr/a));for(let i=0;i<uv.count;i++)uv.setY(i,uv.getY(i)*r);return}if(!ta)return;   // 그림이 늘어나지 않게 가운데를 잘라 씀
  if(a<ta){const k=Math.max(a/ta,.8);for(let i=0;i<uv.count;i++)uv.setX(i,.5+(uv.getX(i)-.5)*k)}else{const k=Math.max(ta/a,.8);for(let i=0;i<uv.count;i++)uv.setY(i,.5+(uv.getY(i)-.5)*k)}};
const TSF=[];
let TKB=null;{const B0=CX.building;CX.building=(b,X)=>{if(B0&&B0(b,X))return true;const T=X.TSQ;   // 더피 광장의 TKTS 자리 상자(지도 건물, 높이 4m)는 안 그리고 빨간 계단을 세움(부딪힘은 그대로)
  if(!TKB&&b.h<=6&&b.bb){const cx=(b.bb[0]+b.bb[2])/2,cz=(b.bb[1]+b.bb[3])/2;if(cz>T.z0&&cz<T.z0+60&&Math.abs(cx-T.x)<80&&X.PLAZAS.some(p=>p.name==='BROADWAY'&&p.pts.some((a,i)=>{const c=p.pts[i+1];if(!c)return false;const dx=c[0]-a[0],dz=c[1]-a[1],t=Math.max(0,Math.min(1,((cx-a[0])*dx+(cz-a[1])*dz)/(dx*dx+dz*dz)));return Math.hypot(a[0]+dx*t-cx,a[1]+dz*t-cz)<6}))){TKB=b;return true}}
  return false}}   // 전광판 붙은 면(밤 바닥 빛 자리)
CX.tsqFace=(b,mx,mz,nx,nz,fw,h,X)=>{if(b.lm&&b.lm.ball)return true;   // 원 타임스스퀘어는 명소 코드에서 따로
  const A=tsAds(X),top=Math.min(h-1,80),tx=nz,tz=-nx,ry=Math.atan2(nx,nz);
  const put=(m,w,hh,off,y,out,rep)=>{if(m===0)m=adFor(A,w,hh);const g=new THREE.PlaneGeometry(w,hh);crop(g,m,w/hh);if(rep){const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*rep)}tsAdd(m,g,M4(mx+tx*off+nx*out,y,mz+tz*off+nz*out,ry))};
  const W=fw*.96;if(top>9)put(A.tick,W,1.3,0,6.6,.2,W/40);   // 1층 차양 위 흐르는 띠
  const y0=8.2;if(top<y0+5){TSF.push([mx,mz,nx,nz,fw]);return true}
  let sw=W>=16?Math.min(W*.38,13):0;const ns=sw?Math.max(1,Math.round(sw/4.2)):0,side=X.R()<.5?1:-1,bw=W-sw-(sw?.6:0);
  for(let i=0;i<ns;i++){const w=sw/ns;put(X.pick(A.strip),w-.35,top-y0,side*(W/2-sw+(i+.5)*w),(top+y0)/2,.17)}   // 세로 띠(한쪽 끝)
  const cols=Math.max(1,Math.ceil(bw/30)),cw=bw/cols,c0=-side*(W/2)+side*cw/2;
  for(let c=0;c<cols;c++){let y=y0;while(y<top-2){const hh=Math.min(X.rr(10,20),top-y);if(hh<3)break;put(0,cw-.5,hh-.4,c0+side*c*cw,y+hh/2,.15);y+=hh}}
  TSF.push([mx,mz,nx,nz,fw]);return true};
{const T0=CX.tick;CX.tick=(dt,K)=>{T0&&T0(dt,K);if(_ads)_ads.tt.offset.x=(_ads.tt.offset.x+dt*.045)%1}}
// 원 타임스스퀘어(2026-12-09 시안 docs/mockups/ny_ots.png 2안): 지도의 103m 건물(19×43m) 모든 면을 화면으로 + 뉴스 띠 + 꼭대기 볼, 북쪽 끝 낮은 건물은 높이 12m 화면 받침
let _otsW=null;{const W0=CX.lmWall;CX.lmWall=(lm,X)=>lm.ball?(_otsW||(_otsW=new THREE.MeshLambertMaterial({color:0x1c1a28}))):W0(lm,X)}
const faceScreens=(X,A,a,c,cx,cz,y0,y1,tkY)=>{const ex=c[0]-a[0],ez=c[1]-a[1],L=Math.hypot(ex,ez);if(L<3)return;let nx=ez/L,nz=-ex/L;const mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;if(nx*(mx-cx)+nz*(mz-cz)<0){nx=-nx;nz=-nz}   // 바깥쪽
  const ry=Math.atan2(nx,nz),px=mx+nx*.25,pz=mz+nz*.25;
  const put=(m,ww,hh,y,rep)=>{if(m===0)m=adFor(A,ww,hh);const g=new THREE.PlaneGeometry(ww,hh);crop(g,m,ww/hh);if(rep){const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*rep)}tsAdd(m,g,M4(px,y,pz,ry))};
  if(tkY)put(A.tick,L+.3,2.2,tkY,L/30);const cols=Math.max(1,Math.round(L/24)),cw=L/cols;
  for(let c2=0;c2<cols;c2++){const off=-L/2+cw*(c2+.5);let y=y0,k=c2;
    while(y<y1-.5){let hh=Math.min(k%3===1?16:X.rr(9,14),y1-y);if(tkY&&y<tkY&&y+hh>tkY-1.4)hh=tkY-1.4-y;if(hh<2.5){y=tkY&&y<tkY?tkY+1.4:y+hh+.1;continue}   // 뉴스 띠 아래까지 채우고 띠 위로 넘어감
      const m=adFor(A,cw-.3,hh-.3),g=new THREE.PlaneGeometry(cw-.3,hh-.3);crop(g,m,(cw-.3)/(hh-.3));tsAdd(m,g,M4(px+(-nz)*-off*-1,y+hh/2,pz+nx*-off*-1,ry));
      y+=hh;if(tkY&&Math.abs(y-(tkY-1.4))<.01)y=tkY+1.4;k++}}};
{const L1=CX.landmark;CX.landmark=(lm,b,X)=>{if(!lm.ball)return L1(lm,b,X);const [x0,z0,x1,z1]=b.bb,A=tsAds(X),H=b.h;let cx=0,cz=0;for(const q of b.pts){cx+=q[0];cz+=q[1]}cx/=b.pts.length;cz/=b.pts.length;
  const P=b.pts;for(let i=0;i<P.length;i++)faceScreens(X,A,P[i],P[(i+1)%P.length],cx,cz,5,H-5,H*.42);
  const crown=new THREE.MeshLambertMaterial({color:0x3a3848,emissive:0x9fd8ff,emissiveIntensity:.05});NIGHT.mats.push(crown);tsAdd(crown,new THREE.BoxGeometry(x1-x0+.4,1.6,z1-z0+.4),M4((x0+x1)/2,H-.8,(z0+z1)/2));
  L1(lm,b,X);glow(X,0xbfe6ff,70,.6,cx,H+9.5,cz,1).material.fog=false;   // 엔진 볼(막대·공·빛)은 건물 꼭대기
  OTSB=b}}
let OTSB=null;
const otsBase=X=>{const b=OTSB;if(!b)return;const [x0,z0,x1,z1]=b.bb,cx=(x0+x1)/2;let t=null;   // 북쪽 끝 낮은 건물 찾기
  for(let z=z0-2;z>z0-30&&!t;z-=2)for(let x=x0-6;x<=x1+6&&!t;x+=2){const q=X.inBuilding(x,z,0);if(q&&q!==b&&q.h<=8)t=q}
  if(!t)return;const [a0,c0,a1,c1]=t.bb,w=a1-a0+.8,d=c1-c0+.8,bx=(a0+a1)/2,bz=(c0+c1)/2,BH=12,A=tsAds(X);
  tsAdd(new THREE.MeshLambertMaterial({color:0x1c1a28}),new THREE.BoxGeometry(w,BH,d),M4(bx,BH/2,bz));
  const R4=[[bx-w/2,bz-d/2],[bx+w/2,bz-d/2],[bx+w/2,bz+d/2],[bx-w/2,bz+d/2]];
  for(let i=0;i<4;i++)faceScreens(X,A,R4[i],R4[(i+1)%4],bx,bz,1.2,BH-1.6,0);
  for(let i=0;i<4;i++){const a=R4[i],c=R4[(i+1)%4],ex=c[0]-a[0],ez=c[1]-a[1],L=Math.hypot(ex,ez);let nx=ez/L,nz=-ex/L;const mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;if(nx*(mx-bx)+nz*(mz-bz)<0){nx=-nx;nz=-nz}
    const g=new THREE.PlaneGeometry(L+.3,1.4),uv=g.attributes.uv;for(let k=0;k<uv.count;k++)uv.setX(k,uv.getX(k)*L/30);tsAdd(A.tick,g,M4(mx+nx*.3,BH-.8,mz+nz*.3,Math.atan2(nx,nz)))}   // 받침 위 흐르는 띠
  window.__otsBase=[bx,bz,w,d]};
const tsPlane=(X,col,o,add)=>{const m=new THREE.MeshBasicMaterial({map:X.texGlow,color:col,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending});NIGHT.op.push([m,o]);return m};
let _fade=null;const fadeTex=X=>_fade||(_fade=(()=>{const [c,x]=X.cnv(16,128),g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,16,128);return new THREE.CanvasTexture(c)})());
{const A1=CX.afterCity;CX.afterCity=X=>{A1&&A1(X);const T=X.TSQ;   // afterCity: 엔진이 건물(genBld, CX.tsqFace가 TSF를 채움)을 다 만든 뒤 부름(2026-12-16 도시 만들기 미루기)
 if(T.none)return;const pick=X.pick,rr=X.rr;
  const ground=(m,w,l,x,z,ry,y)=>{const g=new THREE.PlaneGeometry(w,l).rotateX(-Math.PI/2);tsAdd(m,g,M4(x,y||.19,z,ry))};
  // ① 밤 바닥 빛
  const pink=tsPlane(X,0xff4fb0,.55),blue=tsPlane(X,0x36c8ff,.55),white=tsPlane(X,0xfff0d8,.4),str=TSC.map(c=>{const m=new THREE.MeshBasicMaterial({map:fadeTex(X),color:new THREE.Color(c[0]),transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending});NIGHT.op.push([m,.16]);return m});
  TSF.forEach(([mx,mz,nx,nz,fw],i)=>{const ry=Math.atan2(nx,nz);ground(i%2?blue:pink,fw*1.15,16,mx+nx*7,mz+nz*7,ry);
    for(let s=-fw/2+3;s<fw/2-2;s+=rr(4,7)){const L=rr(8,14);ground(pick(str),.7,L,mx+nz*s+nx*(L/2+.5),mz-nx*s+nz*(L/2+.5),ry+Math.PI,.2)}});   // 반사 줄: 벽에서 밖으로 흐려짐
  const PL=X.PLAZAS.filter(p=>p.name==='BROADWAY');
  for(const p of PL)for(let i=1;i<p.pts.length;i++){const a=p.pts[i-1],c=p.pts[i],L=Math.hypot(c[0]-a[0],c[1]-a[1]),ry=Math.atan2(c[0]-a[0],c[1]-a[1]);
    for(let t=12;t<L;t+=26){const f=t/L;ground(white,22,26,a[0]+(c[0]-a[0])*f,a[1]+(c[1]-a[1])*f,ry,.06)}}
  // 광장 가운데 선 위의 자리(f: 남→북 0~1). 광장 선은 남쪽(42번가)에서 북쪽(47번가)
  const seg=PL.map(p=>[p.pts[0],p.pts[p.pts.length-1]]).sort((s,t)=>Math.min(t[0][1],t[1][1])-Math.min(s[0][1],s[1][1]));   // 남쪽부터
  const at=(z)=>{for(const [a,c] of seg){const lo=Math.min(a[1],c[1]),hi=Math.max(a[1],c[1]);if(z>=lo&&z<=hi){const f=(z-a[1])/(c[1]-a[1]);return {x:a[0]+(c[0]-a[0])*f,z,dx:(c[0]-a[0]),dz:(c[1]-a[1])}}}return null};
  const dirOf=q=>{const L=Math.hypot(q.dx,q.dz);let dx=q.dx/L,dz=q.dz/L;if(dz<0){dx=-dx;dz=-dz}return [dx,dz]};   // 남쪽(+z) 방향
  CX.solids=CX.solids||[];
  // ③ TKTS 빨간 계단(더피 광장, 북쪽 끝에서 약 22m)
  const q0=TKB?at((TKB.bb[1]+TKB.bb[3])/2):at(T.z0+22),q=q0&&(TKB?Object.assign(q0,{x:(TKB.bb[0]+TKB.bb[2])/2,z:(TKB.bb[1]+TKB.bb[3])/2}):q0);if(q){const [dx,dz]=dirOf(q),ry=Math.atan2(dx,dz),SW=9.6,N=13,SH=.36,SD=.95;const c0=new THREE.MeshLambertMaterial({color:0xc81e2c,emissive:0xff1a2a,emissiveIntensity:.05}),c1=new THREE.MeshLambertMaterial({color:0xe23a48,emissive:0xff3a48,emissiveIntensity:.05});NIGHT.mats.push(c0,c1);
    const L=(lx,y,lz)=>M4(q.x+dz*lx+dx*lz,y,q.z-dx*lx+dz*lz,ry);   // 계단 좌표: lx 옆, lz 남쪽(+)
    for(let i=0;i<N;i++){const hh=(i+1)*SH;tsAdd(i%2?c1:c0,new THREE.BoxGeometry(SW,hh,SD),L(0,hh/2,N*SD/2-(i+.5)*SD))}
    const kiosk=new THREE.MeshLambertMaterial({color:0x2a2a33}),win=new THREE.MeshLambertMaterial({color:0x6a5a2a,emissive:0xffd23f,emissiveIntensity:.05});NIGHT.mats.push(win);
    tsAdd(kiosk,new THREE.BoxGeometry(3.6,1.9,1.2),L(0,.95,N*SD/2+1));tsAdd(win,new THREE.PlaneGeometry(3,.5),L(0,1.35,N*SD/2+1.61));
    const sg=textPlane(X,'TKTS',5.2,1.6,null,'#ffffff','#ff2a3a');sg.position.set(q.x-dx*(N*SD/2-.4),N*SH+1.1,q.z-dz*(N*SD/2-.4));sg.rotation.y=ry;X.scene.add(sg);
    const cols=[0x2b3a67,0x7a2d3a,0x2d5a3a,0x3a3a3a,0xc8a020,0xe8e4dc].map(c=>new THREE.MeshLambertMaterial({color:c})),skin=new THREE.MeshLambertMaterial({color:0xc99a7e});
    for(let k=0;k<24;k++){const i=2+Math.floor(X.R()*(N-2)),lx=rr(-SW/2+.6,SW/2-.6),lz=N*SD/2-(i+.5)*SD+.15,y=(i+1)*SH,m=pick(cols);   // 계단에 앉은 사람(남쪽=광장을 봄)
      tsAdd(m,new THREE.BoxGeometry(.42,.55,.28),L(lx,y+.3,lz));tsAdd(m,new THREE.BoxGeometry(.38,.16,.5),L(lx,y+.1,lz+.3));tsAdd(skin,new THREE.SphereGeometry(.12,8,6),L(lx,y+.72,lz))}
    for(const lx of [-3.5,0,3.5])for(const lz of [-5,-1.5,2,5.5])CX.solids.push([q.x+dz*lx+dx*lz,q.z-dx*lx+dz*lz,1.9]);
    CX.solids.push([q.x+dx*(N*SD/2+1),q.z+dz*(N*SD/2+1),1.3]);
    glow(X,0xff2d40,34,.5,q.x,2.5,q.z,1);window.__tkts=[q.x,q.z,X.carRoad(q.x,q.z)]}
  // ⑤ 소품: 빨간 탁자·의자(TKTS 남쪽부터 42번가까지), 노점 카트 2, NYPD 초소
  let NT=0;const red=new THREE.MeshLambertMaterial({color:0xd42a3a}),dred=new THREE.MeshLambertMaterial({color:0x8a1824});
  for(let z=(window.__tkts?window.__tkts[1]+18:T.z0+52);z<T.z1-14;z+=rr(13,18)){const p=at(z);if(!p)continue;const [dx,dz]=dirOf(p);for(const s of [-1,1]){if(X.R()<.25)continue;const o=s*rr(4.5,6.5),x=p.x+dz*o,zz=p.z-dx*o;{const r=X.carRoad(x,zz,1.6);if(r&&r!=='BROADWAY')continue}NT++;   // 차도(7번가와 겹치는 곳) 위에는 안 놓음
    tsAdd(red,new THREE.CylinderGeometry(.5,.5,.05,12),M4(x,.74,zz));tsAdd(dred,new THREE.CylinderGeometry(.05,.05,.72,6),M4(x,.37,zz));
    for(let c=0;c<3;c++){const a=X.R()*6.28+c*2.1,cx=x+Math.sin(a)*.85,cz=zz+Math.cos(a)*.85;tsAdd(red,new THREE.BoxGeometry(.42,.05,.42),M4(cx,.45,cz,a));tsAdd(red,new THREE.BoxGeometry(.42,.45,.05),M4(cx+Math.sin(a)*.2,.68,cz+Math.cos(a)*.2,a));tsAdd(dred,new THREE.CylinderGeometry(.03,.03,.45,5),M4(cx,.22,cz))}
    CX.solids.push([x,zz,1.1])}}
  const steel=new THREE.MeshLambertMaterial({color:0xc9ccd4}),umb=new THREE.MeshLambertMaterial({color:0xf0b020,emissive:0x3a2400});
  for(const zf of [.42,.7]){const p=at(T.z0+(T.z1-T.z0)*zf);if(!p)continue;const [dx,dz]=dirOf(p),sd=(r=>r&&r!=='BROADWAY')(X.carRoad(p.x+dz*-6.5,p.z-dx*-6.5,1.6))?-1:1,x=p.x+dz*-6.5*sd,z=p.z-dx*-6.5*sd,ry=Math.atan2(dx,dz);{const r=X.carRoad(x,z,1.6);if(r&&r!=='BROADWAY')continue}   // 차도 아닌 쪽
    tsAdd(steel,new THREE.BoxGeometry(1.2,1.1,2.2),M4(x,.85,z,ry));tsAdd(dred,new THREE.CylinderGeometry(.04,.04,1.6,5),M4(x,2.2,z));tsAdd(umb,new THREE.ConeGeometry(1.7,.6,10),M4(x,3.1,z));
    for(const s of [-1,1])tsAdd(dred,new THREE.CylinderGeometry(.3,.3,.12,10).rotateZ(Math.PI/2),M4(x+dz*s*.62,.3,z-dx*s*.62,0));
    glow(X,0xffd56a,8,.5,x,2,z,1);CX.solids.push([x,z,1.4])}
  const p=at(T.z1-38);if(p){const [dx,dz]=dirOf(p),ry=Math.atan2(dx,dz),wht=new THREE.MeshLambertMaterial({color:0xe8ecf4}),nb=new THREE.MeshLambertMaterial({color:0x1d3c8f}),gl=new THREE.MeshLambertMaterial({color:0x6a7da0,emissive:0xffe9a0,emissiveIntensity:.05});NIGHT.mats.push(gl);
    tsAdd(wht,new THREE.BoxGeometry(3.2,3,3.2),M4(p.x,1.5,p.z,ry));tsAdd(nb,new THREE.BoxGeometry(3.3,.7,3.3),M4(p.x,2.75,p.z,ry));
    for(let k=0;k<4;k++){const a=ry+k*Math.PI/2;tsAdd(gl,new THREE.PlaneGeometry(2.2,1.1),M4(p.x+Math.sin(a)*1.62,1.6,p.z+Math.cos(a)*1.62,a));const t=textPlane(X,'NYPD',2.2,.55,'#1d3c8f','#ffffff');t.position.set(p.x+Math.sin(a)*1.67,2.75,p.z+Math.cos(a)*1.67);t.rotation.y=a;X.scene.add(t)}
    CX.solids.push([p.x,p.z,2.3])}
  otsBase(X);
  window.__tsq={tables:NT,tkts:window.__tkts};for(const [m,l] of TSG){const o=new THREE.Mesh(mergeG(l),m);X.scene.add(o);X.addFar(o,T.x,T.z,260)}TSG.clear()}}

/* ---- 2026-12-09 LOVE 조각(시안 docs/mockups/ny_love.png, 사용자 선택: 3안 밤 조명 + 사진 찍는 사람, 4안 1.3배 크기) ----
   실제: 로버트 인디애나 LOVE, 6번가·55번가 남동 모퉁이(2000~2019), 3.66×3.66×0.9m, 앞면 빨강·안쪽 파랑, 검은 받침. 여기선 1.3배(4.76m). 6번가(서쪽)를 봄 */
{const A2=null;CX.part=X=>{A2&&A2(X);
  let fx=134,fz=-336;const ok=(x,z)=>!X.inBuilding(x,z,3.6)&&X.roadD(x,z)<-2.9;
  if(!ok(fx,fz)){let bd=1e9;for(let a=0;a<24;a++)for(const r of [2,4,6,8,10,13,16]){const x=134+Math.cos(a/24*6.28)*r,z=-336+Math.sin(a/24*6.28)*r;if(ok(x,z)&&r<bd){bd=r;fx=x;fz=z}}}
  window.__love={x:fx,z:fz};
  const C=2.38,D=1.17,PH=.75,red=new THREE.MeshPhongMaterial({color:0xe0201b,emissive:0x3a0604,specular:0x553333,shininess:30}),
    blue=new THREE.MeshPhongMaterial({color:0x2450c8,emissive:0x0a1a48,specular:0xffffff,shininess:110}),blk=new THREE.MeshLambertMaterial({color:0x1a1b1f});
  const P=pts=>{const sh=new THREE.Shape();sh.moveTo(pts[0]*C,pts[1]*C);for(let i=2;i<pts.length;i+=2)sh.lineTo(pts[i]*C,pts[i+1]*C);return sh};
  const L=P([.02,0,.95,0,.95,.32,.85,.32,.8,.22,.45,.22,.45,.88,.56,.88,.56,1,.02,1,.02,.88,.12,.88,.12,.22,.02,.22]);
  const V=P([0,1,.42,1,.42,.9,.35,.9,.55,.3,.73,.9,.64,.9,.64,1,1,1,1,.9,.93,.9,.6,0,.42,0,.08,.9,0,.9]);
  const E=P([.02,0,.95,0,.95,.3,.85,.3,.8,.17,.45,.17,.45,.45,.62,.45,.66,.37,.74,.37,.74,.63,.66,.63,.62,.55,.45,.55,.45,.83,.8,.83,.85,.7,.95,.7,.95,1,.02,1,.02,.9,.12,.9,.12,.1,.02,.1]);
  const O=new THREE.Shape();O.absellipse(.5*C,.5*C,.49*C,.5*C,0,Math.PI*2);const hole=new THREE.Path();hole.absellipse(.5*C,.5*C,.19*C,.33*C,0,Math.PI*2,true);O.holes.push(hole);
  const g=new THREE.Group(),ex=sh=>new THREE.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:20});
  for(const [sh,cx,cy,rot] of [[L,0,1,0],[O,1,1,-.36],[V,0,0,0],[E,1,0,0]]){const m=new THREE.Mesh(ex(sh),[red,blue]);
    if(rot){m.geometry.translate(-.5*C,-.5*C,0);m.rotation.z=rot;m.position.set(cx*C+.5*C,PH+cy*C+.5*C,-D/2)}else m.position.set(cx*C,PH+cy*C,-D/2);g.add(m)}
  const base=new THREE.Mesh(new THREE.BoxGeometry(2*C+.5,PH,D+1.3),blk);base.position.set(C,PH/2,0);g.add(base);
  // 2026-12-09 LOVE 다듬기 4안(시안 docs/mockups/ny_love_fix.png): 둥근 사람 6명 — 받침 위 기대기·O 안에 앉기·손 흔들기, 앞에서 쪼그려 찍기·서서 찍기, 차례 기다리기
  const skin=new THREE.MeshLambertMaterial({color:0xd9a882}),cols=[0xd9534f,0x4a6fa5,0x5a9e8a,0x8a5a9e,0xe0a030,0x777777].map(c=>new THREE.MeshLambertMaterial({color:c})),leg=new THREE.MeshLambertMaterial({color:0x24262c}),ph=new THREE.MeshLambertMaterial({color:0x111111});
  const cyl=(r1,r2,h)=>new THREE.CylinderGeometry(r1,r2,h,8),legG=cyl(.075,.065,.8),shinG=cyl(.075,.065,.42),torG=cyl(.2,.16,.58),shG=new THREE.SphereGeometry(.2,8,5,0,6.29,0,1.6),hdG=new THREE.SphereGeometry(.13,10,8),armG=cyl(.055,.045,.55),phG=new THREE.BoxGeometry(.09,.15,.02);
  const man=(x,y,z,m,pose,ry)=>{const b=new THREE.Group();const a=(geo,mt,px,py,pz,rx=0,rz=0,par=b)=>{const o=new THREE.Mesh(geo,mt);o.position.set(px,py,pz);o.rotation.set(rx,0,rz);par.add(o);return o};
    let hip=.8;
    if(pose=='sit'){hip=.1;for(const s of [-1,1])a(shinG,leg,s*.09,.1,.21,1.5708)}
    else if(pose=='crouch'){hip=.42;for(const s of [-1,1]){a(shinG,leg,s*.1,.21,.12,.5);a(shinG,leg,s*.1,.45,.05,-1.2)}}
    else for(const s of [-1,1])a(legG,leg,s*.09,.4,0);
    a(torG,m,0,hip+.29,0);a(shG,m,0,hip+.58,0);a(hdG,skin,0,hip+.86,0);
    const arm=(s,rx,rz,phone)=>{const p=new THREE.Group();p.position.set(s*.21,hip+.62,0);p.rotation.set(rx,0,rz);b.add(p);a(armG,m,0,-.27,0,0,0,p);if(phone)a(phG,ph,0,-.58,.02,0,0,p)};
    if(pose=='cam'||pose=='crouch'){arm(-1,-1.35,-.35,0);arm(1,-1.35,.35,1)}
    else if(pose=='wave'){arm(-1,0,-.12);arm(1,0,2.6)}
    else if(pose=='lean'){arm(-1,0,-1.15);arm(1,0,.12)}
    else if(pose=='sit'){arm(-1,-.5,-.25);arm(1,-.5,.25)}
    else{arm(-1,0,-.12);arm(1,0,.12)}
    b.position.set(x,y,z);b.rotation.y=ry||0;g.add(b);return b};
  const ft=D/2+.35;
  man(C*.12,PH,ft,cols[0],'lean');man(2*C-.15,PH,ft,cols[2],'wave');
  man(1.5*C-.28,PH+1.5*C-.78,0,cols[1],'sit');            // O 구멍 아래쪽에 걸터앉음(O는 -0.36 기울어짐)
  man(C*.85,0,4.4,cols[3],'crouch',Math.PI);man(C*1.45,0,4.9,cols[4],'cam',Math.PI);man(2*C+1.7,0,3.1,cols[5],'stand',-1.2);
  // 밤: 받침 앞면 아래 숨은 줄 조명(낮엔 검정, 밤만 켜짐) — 예전 바닥등 상자는 낮에 흰 네모로 보여 뺌
  const strip=new THREE.MeshLambertMaterial({color:0x111111,emissive:0xffe2a8,emissiveIntensity:.05});NIGHT.mats.push(strip);
  {const l=new THREE.Mesh(new THREE.BoxGeometry(2*C+.5,.07,.05),strip);l.position.set(C,.06,(D+1.3)/2+.03);g.add(l)}
  g.rotation.y=-Math.PI/2;   // 로컬 앞(+z) = 서쪽(6번가), 로컬 x(글자 줄) = 남쪽. 글자 가운데가 (fx,fz)에 오게
  g.position.set(fx,0,fz-C);X.scene.add(g);X.addFar(g,fx,fz,320);
  glow(X,0xffd8a0,8,.32,fx-2.2,2.6,fz,true);glow(X,0xff5a40,6,.35,fx-1.4,3.4,fz,true);
  CX.solids=CX.solids||[];for(const t of [.35,1,1.65])CX.solids.push([fx,fz-C+t*C,1.9]);
}}

/* ---- 2026-12-09 새 명소 셋(맨해튼8, 사용자 선택 docs/decisions.md "맨해튼 새 명소 시안 선택": 모두 3안) ----
   ① 엠파이어 스테이트(esb, 시안 ny_esb.png): 5번가·34번가, 지도 남쪽 밖 약 370m라 보이기만. 실제 높이(지붕 381m, 안테나 443m). 안개가 닿지 않게 fog:false로 그리고 색을 안개 쪽으로 섞어 멀리 있는 느낌
      밤: 72층 위 꼭대기 색 조명(날마다 색이 바뀜), 매시 정각부터 5분 반짝임. 날짜는 뉴욕 오늘(시험: ?date=YYYY-MM-DD)
   ② 유엔 본부(un·unGA, 시안 ny_new_un.png): 사무국(지도의 156m 건물)에 녹색 유리 + 남북 흰 대리석 옆면, 총회 건물(오목한 지붕·작은 돔), 북쪽 정원 매듭 총 조각,
      1번가 깃발 줄(아침에 올리고 밤엔 내림), 밤 사무국 창 불빛
   ③ 브라이언트 파크(bpark, 시안 ny_new_bp.png): 잔디밭·플라타너스 줄·초록 접이 의자·가로등, 6번가 쪽 분수(지도의 둥근 4m 덩어리를 받침으로), 40번가 쪽 회전목마(실제 자리),
      10월 25일~3월 1일엔 잔디 대신 윈터 빌리지 스케이트장·유리 가게(실제처럼). 나무도 겨울엔 잎이 없음 */
const QS8=new URLSearchParams(location.search);
const nyDate=(()=>{const q=QS8.get('date');if(q&&/^\d{4}-\d\d-\d\d$/.test(q))return q.split('-').map(Number);
  try{const o={};for(const p of new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date()))o[p.type]=+p.value;return [o.year,o.month,o.day]}catch(e){const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()]}})();
const WINTER=(m=>m[1]>=11||m[1]<=2||(m[1]===10&&m[2]>=25)||(m[1]===3&&m[2]<=1))(nyDate);   // 브라이언트 파크 윈터 빌리지 철
let _una=null;const unGlass=X=>_una||(_una=tiled((()=>{const m=X.windowMat('#3f7f76',X.WARM,.62,97);m.color.setHex(0x9fd8c8);return m})()));   // 유엔 사무국 녹색 유리(밤 창 불빛)
{const w0=CX.lmWall;CX.lmWall=(lm,X)=>lm.un?unGlass(X):lm.unPod?(lm.b&&(lm.b.noShop=1),new THREE.MeshLambertMaterial({color:0xb8b2a4})):lm.bpf?(lm.b&&(lm.b.noShop=1),new THREE.MeshLambertMaterial({color:0xcfc6b2})):w0(lm,X)}
const HAZE=[];   // 안개 밖 물체: [재질, 본래 색, 섞는 비율] — 하늘 바뀔 때 안개 색 쪽으로 섞음
const ESB={lit:[],spark:[],tipR:null,on:false};
{const E0=CX.env;CX.env=(k,h)=>{E0&&E0(k,h);const fc=new THREE.Color(k.fog);for(const [m,c,f] of HAZE)m.color.copy(c).lerp(fc,f);
  const night=k.win>.35;ESB.on=night;ESB.h=h;
  for(const [m,c,day] of ESB.lit){if(night)m.color.set(c);else m.color.copy(day).lerp(fc,.38)}
  if(ESB.tipR)ESB.tipR.material.opacity=night?.9:0;if(ESB.glow)ESB.glow.material.opacity=night?.35:0;
  if(UNF.flags)UNF.flags.visible=!(h>=19.5||h<7.5);   // 깃발: 아침 8시 전에 올리고 저녁에 내림(밤엔 빈 깃대)
}}
const UNF={flags:null};window.__unf=UNF;
{const T0=CX.tick;CX.tick=(dt,T)=>{T0&&T0(dt,T);
  const sp=ESB.on&&ESB.h!=null&&(ESB.h%1)<5/60;for(const g of ESB.spark)g.material.opacity=sp&&Math.random()<.35?1:0;   // 정각부터 5분 반짝임
  if(BPK.car){BPK.car.rotation.y+=dt*.55}
  if(BPK.sk){BPK.t+=dt;for(const s of BPK.sk){const a=s.a0+BPK.t*s.v;s.o.position.set(BPK.rx+Math.cos(a)*s.r*1.6,0,BPK.rz+Math.sin(a)*s.r);s.o.rotation.y=-a+(s.v>0?Math.PI:0)}}
}}
const BPK={car:null,sk:null,t:0};
{const A3=null;CX.part=X=>{A3&&A3(X);
  const add=(g,m,x,y,z,par)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);(par||X.scene).add(o);return o};
  for(const lm of X.LANDMARKS){
  /* ① 엠파이어 스테이트 */
  if(lm.esb){const cx=lm.x,cz=lm.z;
    const tex=(()=>{const W=256,H=384,[a,x]=X.cnv(W,H),[b,y]=X.cnv(W,H);x.fillStyle='#d9d0bc';x.fillRect(0,0,W,H);y.fillStyle='#000';y.fillRect(0,0,W,H);
      for(let c=0;c<W;c+=16){x.fillStyle='#8f8a80';x.fillRect(c+5,0,6,H);x.fillStyle='#ece5d4';x.fillRect(c,0,3,H);if(Math.random()<.45){y.fillStyle='#ffd890';y.fillRect(c+6,Math.random()*H|0,4,40+Math.random()*120)}}
      for(let r=0;r<H;r+=12){x.fillStyle='rgba(120,110,90,.25)';x.fillRect(0,r,W,2)}
      const t1=new THREE.CanvasTexture(a),t2=new THREE.CanvasTexture(b);for(const t of [t1,t2]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=X.aniso}
      return tiled(new THREE.MeshLambertMaterial({map:t1,emissive:0xffffff,emissiveMap:t2,color:0xffffff,fog:false}))})();
    HAZE.push([tex,new THREE.Color(0xffffff),.4]);
    const roof=new THREE.MeshLambertMaterial({color:0xb8b0a0,fog:false});HAZE.push([roof,new THREE.Color(0xb8b0a0),.4]);
    for(const [w,d,y0,y1] of [[129,60,0,25],[96,50,25,125],[60,42,125,265]]){const m=wbox(X,tex,w,y1-y0,d,cx,y0,cz);m.material=[tex,tex,roof,roof,tex,tex]}
    const pal=[['#ffffff','#ffffff','#ffffff'],['#ff2a2a','#ffffff','#2a5cff'],['#ff2a2a','#2ad06a','#ffffff'],['#ff8a1a','#ffffff','#ff8a1a'],['#2ad06a','#ffffff','#2ad06a'],['#b04aff','#ffffff','#b04aff'],['#ff4fa0','#ffffff','#ff4fa0'],['#ffd23f','#2a5cff','#ffd23f'],['#2a8cff','#ffffff','#2a8cff']];
    const di=Math.floor(Date.UTC(nyDate[0],nyDate[1]-1,nyDate[2])/864e5),P=nyDate[1]===12?pal[di%2?2:1]:pal[(di*5)%pal.length];   // 12월은 빨강·초록 / 빨강·하양·파랑을 번갈아
    window.__esb={x:cx,z:cz,pal:P,date:nyDate};
    const litM=(ci,day)=>{const m=new THREE.MeshBasicMaterial({color:day,fog:false});ESB.lit.push([m,new THREE.Color(P[ci]),new THREE.Color(day)]);return m};
    const stone=0xcfc6b2;
    for(const [w,d,y0,y1,ci] of [[44,32,265,285,0],[34,26,285,300,0],[26,20,300,320,1]]){const g=new THREE.BoxGeometry(w,y1-y0,d);add(g,litM(ci,stone),cx,(y0+y1)/2,cz)}
    add(new THREE.CylinderGeometry(5,8,45,8),litM(2,stone),cx,342.5,cz);add(new THREE.CylinderGeometry(1.6,5,10,8),litM(2,stone),cx,370,cz);
    const ant=new THREE.MeshLambertMaterial({color:0x9a9a9a,fog:false});HAZE.push([ant,new THREE.Color(0x9a9a9a),.45]);add(new THREE.CylinderGeometry(.35,.9,68,6),ant,cx,409,cz);
    ESB.tipR=new THREE.Sprite(new THREE.SpriteMaterial({map:X.texGlow,color:0xff3030,transparent:true,opacity:0,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));ESB.tipR.position.set(cx,443,cz);ESB.tipR.scale.set(10,10,1);X.scene.add(ESB.tipR);
    ESB.glow=new THREE.Sprite(new THREE.SpriteMaterial({map:X.texGlow,color:new THREE.Color(P[1]),transparent:true,opacity:0,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));ESB.glow.position.set(cx,315,cz);ESB.glow.scale.set(120,120,1);X.scene.add(ESB.glow);
    for(let i=0;i<46;i++){const g=new THREE.Sprite(new THREE.SpriteMaterial({map:X.texGlow,color:0xffffff,transparent:true,opacity:0,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));
      const y=268+Math.random()*100,r=y<285?22:y<300?17:y<320?13:6.5,a=Math.random()*6.28;g.position.set(cx+Math.cos(a)*r,y,cz+Math.sin(a)*r);g.scale.set(3.2,3.2,1);X.scene.add(g);ESB.spark.push(g)}}
  /* ② 유엔 사무국: 남북 옆면 흰 대리석, 기계실 층 어두운 띠 둘, 지붕 띠 */
  if(lm.un&&lm.b){const [x0,z0,x1,z1]=lm.b.bb,cx=(x0+x1)/2,cz=(z0+z1)/2,h=lm.b.h,mar=new THREE.MeshLambertMaterial({color:0xece6d8,emissive:0x1a1814}),band=new THREE.MeshLambertMaterial({color:0x2c4a44});
    for(const z of [z0-.35,z1+.35])add(new THREE.BoxGeometry(x1-x0+.9,h+.6,.8),mar,cx,(h+.6)/2,z);
    for(const y of [h*.36,h*.7])add(new THREE.BoxGeometry(x1-x0+.5,2.6,z1-z0),band,cx,y,cz);add(new THREE.BoxGeometry(x1-x0+.5,4,z1-z0),band,cx,h-2,cz)}
  /* 총회 건물: 하얀 벽, 가운데가 내려앉은 오목한 지붕, 작은 돔 */
  if(lm.unGA){const L=128,W=58,g=new THREE.Group();const sh=new THREE.Shape();sh.moveTo(-L/2,0);const N=24;for(let i=0;i<=N;i++){const u=i/N*2-1;sh.lineTo(u*L/2,24+10*u*u)}sh.lineTo(L/2,0);sh.closePath();
    const geo=new THREE.ExtrudeGeometry(sh,{depth:W,bevelEnabled:false});geo.translate(0,0,-W/2);geo.rotateY(Math.PI/2);   // 길이가 z(남북)
    const wm=new THREE.MeshLambertMaterial({color:0xbdb7a8,emissive:0x141210}),dm=new THREE.MeshLambertMaterial({color:0xcfd3d6});
    add(geo,wm,0,0,0,g);const dome=new THREE.Mesh(new THREE.SphereGeometry(9,20,10,0,6.29,0,1.2),dm);dome.position.set(0,21.5,0);g.add(dome);
    const ln=new THREE.MeshLambertMaterial({color:0x2a2e36,emissive:0xffe0a0,emissiveIntensity:.05});NIGHT.mats.push(ln);add(new THREE.BoxGeometry(.3,5,L*.7),ln,-W/2-.2,10,0,g);   // 1번가 쪽 유리 띠(밤 불빛)
    g.position.set(lm.x,0,lm.z);g.rotation.y=-.1;X.scene.add(g);X.addFar(g,lm.x,lm.z,90)}
  /* 매듭 총 조각(Non-Violence): 받침 + 청동 권총, 총열 끝이 매듭 */
  if(lm.unGun){let fx=lm.x,fz=lm.z;const ok=(x,z)=>!X.inBuilding(x,z,2.5)&&X.roadD(x,z)<-2.5;
    if(!ok(fx,fz)){let bd=1e9,bx=fx,bz=fz;for(let a=0;a<24;a++)for(const r of [3,6,10,15,20,26,34]){const x=lm.x+Math.cos(a/24*6.28)*r,z=lm.z+Math.sin(a/24*6.28)*r;if(ok(x,z)&&r<bd){bd=r;bx=x;bz=z}}fx=bx;fz=bz}
    window.__ungun={x:fx,z:fz};const g=new THREE.Group(),br=new THREE.MeshPhongMaterial({color:0x8a6a3a,emissive:0x1e140a,specular:0xffe0a0,shininess:60}),st=new THREE.MeshLambertMaterial({color:0x6a6a6e});
    add(new THREE.BoxGeometry(1.6,1.3,1.6),st,0,.65,0,g);add(new THREE.BoxGeometry(.9,1.5,.5),br,-.2,2.2,0,g);   // 받침, 손잡이·몸통
    const bar=add(new THREE.CylinderGeometry(.24,.24,1.9,12),br,.9,2.7,0,g);bar.rotation.z=Math.PI/2;add(new THREE.CylinderGeometry(.42,.42,.55,12),br,.1,2.65,0,g).rotation.x=Math.PI/2;
    add(new THREE.TorusKnotGeometry(.45,.2,48,8),br,2.15,2.7,0,g).rotation.y=Math.PI/2;
    g.position.set(fx,0,fz);g.rotation.y=Math.PI;X.scene.add(g);X.addFar(g,fx,fz,160);CX.solids=CX.solids||[];CX.solids.push([fx,fz,1.4])}
  /* 1번가 깃발 줄: 42번가~48번가, 1번가 동쪽 보도. 깃발 그림 묶음 한 장 + 한 덩어리 */
  if(lm.unFlags){const xs=lm.x,zA=lm.z0,zB=lm.z1,FC=['#d52b1e','#ffffff','#0039a6','#ffd100','#009739','#000000','#ff7f00','#75aadb','#ce1126','#002868'];
    const [c,x]=X.cnv(512,512);for(let i=0;i<64;i++){const ox=(i%8)*64,oy=(i>>3)*64,a=FC[i%10],b=FC[(i*3+1)%10],d=FC[(i*7+4)%10];
      if(i%3===0){x.fillStyle=a;x.fillRect(ox,oy,22,64);x.fillStyle=b;x.fillRect(ox+21,oy,22,64);x.fillStyle=d;x.fillRect(ox+42,oy,22,64)}
      else{x.fillStyle=a;x.fillRect(ox,oy,64,22);x.fillStyle=b;x.fillRect(ox,oy+21,64,22);x.fillStyle=d;x.fillRect(ox,oy+42,64,22);if(i%4===1){x.fillStyle=FC[(i+5)%10];x.beginPath();x.arc(ox+32,oy+32,10,0,6.29);x.fill()}}}
    const tex=new THREE.CanvasTexture(c);const P=[],U=[],pole=[];let k=0;
    for(let z=zA;z>=zB;z-=4.2){if(X.roadD(xs,z)>-.5||X.inBuilding(xs,z,.6))continue;pole.push([xs,z]);const u=(k%8)/8,v=1-((k>>3)%8+1)/8;k++;
      const y0=5.6,y1=6.8,za=z+.1,zb=z+1.9;   // 깃발: 깃대 북쪽으로 1.8m
      P.push(xs,y0,za, xs,y0,zb, xs,y1,zb, xs,y0,za, xs,y1,zb, xs,y1,za);U.push(u,v, u+.125,v, u+.125,v+.125, u,v, u+.125,v+.125, u,v+.125)}
    const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));fg.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));fg.computeVertexNormals();
    UNF.flags=new THREE.Mesh(fg,new THREE.MeshLambertMaterial({map:tex,side:THREE.DoubleSide,emissive:0x202020}));X.scene.add(UNF.flags);
    const pm=new THREE.InstancedMesh(new THREE.CylinderGeometry(.05,.07,7,5),new THREE.MeshLambertMaterial({color:0xe8e8ec}),pole.length),mm=new THREE.Matrix4();
    pole.forEach(([px,pz],i)=>{mm.makeTranslation(px,3.5,pz);pm.setMatrixAt(i,mm)});X.scene.add(pm);window.__unflags=pole.length}
  /* ③ 브라이언트 파크 */
  if(lm.bpark){const [bx0,bz0,bx1,bz1]=lm.box,fx=lm.fx,fz=lm.fz,g=new THREE.Group();
    const plane=(w,d,col,y,x,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({color:col}));m.position.set(x,y,z);g.add(m);return m};
    plane(bx1-bx0,bz1-bz0,0x6e6656,.05,(bx0+bx1)/2,(bz0+bz1)/2);   // 자갈 길
    const [lx0,lz0,lx1,lz1]=lm.lawn,lcx=(lx0+lx1)/2,lcz=(lz0+lz1)/2;
    // 나무: 잔디 남북 두 줄씩(플라타너스). 겨울엔 잎 없이 가지 색
    const T=[];for(const z of [bz0+9,bz0+17,bz1-17,bz1-9])for(let x=bx0+12;x<lx1+6;x+=9)if(!X.inBuilding(x,z,1.5)&&Math.hypot(x-lm.car[0],z-lm.car[1])>8)T.push([x,z]);
    const tm=new THREE.Matrix4(),trunk=new THREE.InstancedMesh(new THREE.CylinderGeometry(.25,.35,5,6),new THREE.MeshLambertMaterial({color:0x6a5a48}),T.length),
      crown=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(WINTER?3.2:4.6,1),new THREE.MeshLambertMaterial(WINTER?{color:0x4a4038,transparent:true,opacity:.5}:{color:0x2f5a26}),T.length);
    T.forEach(([x,z],i)=>{tm.makeTranslation(x,2.5,z);trunk.setMatrixAt(i,tm);tm.makeTranslation(x,WINTER?6.4:7,z);crown.setMatrixAt(i,tm)});g.add(trunk);g.add(crown);
    CX.solids=CX.solids||[];for(const [x,z] of T)CX.solids.push([x,z,.45]);
    // 가로등(밤 불빛): 나무 줄 사이
    const lp=new THREE.InstancedMesh(new THREE.CylinderGeometry(.08,.1,4,5),new THREE.MeshLambertMaterial({color:0x2a2e2a}),16);let li=0;
    for(const z of [bz0+13,bz1-13])for(let i=0;i<8;i++){const x=bx0+16+i*((lx1-bx0-16)/7.5);tm.makeTranslation(x,2,z);lp.setMatrixAt(li++,tm);glow(X,0xfff0c8,5,.7,x,4.2,z,1)}g.add(lp);
    // 분수(조세핀 쇼 로웰 분수): 지도의 둥근 덩어리를 받침으로 낮춤(lm.h) → 그 위에 대야·가운데 그릇·물
    {const st=new THREE.MeshLambertMaterial({color:0x9a9484}),wt=new THREE.MeshPhongMaterial({color:0x7fb8e8,emissive:0x163a5a,specular:0xffffff,shininess:100});
      add(new THREE.CylinderGeometry(5.2,5.4,.7,28,1,true),st,fx,.95,fz,g);add(new THREE.CircleGeometry(5,28).rotateX(-Math.PI/2),wt,fx,1.1,fz,g);
      add(new THREE.CylinderGeometry(.5,.8,2.2,10),st,fx,2.2,fz,g);add(new THREE.CylinderGeometry(2,.6,.5,16),st,fx,3.4,fz,g);
      const jm=new THREE.MeshBasicMaterial({color:0xe0f4ff,transparent:true,opacity:.7});add(new THREE.CylinderGeometry(.1,.3,1.8,6),jm,fx,4.4,fz,g);
      glow(X,0xbfe6ff,9,.45,fx,2.4,fz,1)}
    // 회전목마(르 카루셀, 40번가 쪽): 둥근 바닥, 빨간 줄무늬 지붕, 말, 천천히 돎
    {const [cx,cz]=lm.car,c=new THREE.Group(),yel=new THREE.MeshLambertMaterial({color:0xf2d27a,emissive:0x3a2a08}),red=new THREE.MeshLambertMaterial({color:0xc8102e,emissive:0x300408});NIGHT.mats.push(yel);yel.emissiveIntensity=.05;
      add(new THREE.CylinderGeometry(5.4,5.6,.5,24),new THREE.MeshLambertMaterial({color:0x8a5a3a}),0,.25,0,c);add(new THREE.CylinderGeometry(.6,.6,4,10),yel,0,2.4,0,c);
      const [tc,tx]=X.cnv(256,32);for(let i=0;i<16;i++){tx.fillStyle=i%2?'#f6efe0':'#c8102e';tx.fillRect(i*16,0,16,32)}const rm=new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(tc)});
      add(new THREE.ConeGeometry(6.2,2.6,16),rm,0,5.7,0,c);add(new THREE.CylinderGeometry(6.2,6.2,.6,16,1,true),red,0,4.15,0,c);
      const hc=[0xf4f0e6,0x8a5a3a,0x2a2a2a,0xd8b070];for(let i=0;i<10;i++){const a=i/10*6.28,r=4,h=new THREE.Group();add(new THREE.BoxGeometry(1.4,.6,.4),new THREE.MeshLambertMaterial({color:hc[i%4]}),0,0,0,h);add(new THREE.BoxGeometry(.35,.7,.35),new THREE.MeshLambertMaterial({color:hc[i%4]}),.6,.45,0,h);
        add(new THREE.CylinderGeometry(.04,.04,3.4,4),yel,0,.8,0,h);h.position.set(Math.cos(a)*r,1.6+(i%2)*.4,Math.sin(a)*r);h.rotation.y=-a+Math.PI/2;c.add(h)}
      c.position.set(cx,0,cz);g.add(c);BPK.car=c;glow(X,0xffd890,16,.55,cx,3.2,cz,1);CX.solids.push([cx,cz,5.8])}
    if(!WINTER){plane(lx1-lx0,lz1-lz0,0x355f26,.07,lcx,lcz);   // 잔디밭 + 둘레 초록 접이 의자
      const ch=new THREE.InstancedMesh(merge([[new THREE.BoxGeometry(.45,.05,.45),M4(0,.45,0)],[new THREE.BoxGeometry(.45,.5,.05),M4(0,.7,-.22)],[new THREE.BoxGeometry(.05,.45,.05),M4(-.2,.22,.2)],[new THREE.BoxGeometry(.05,.45,.05),M4(.2,.22,.2)]]),new THREE.MeshLambertMaterial({color:0x2f6b3a}),90);
      for(let i=0;i<90;i++){const s=i%4,t=Math.random(),x=s<2?lx0+t*(lx1-lx0):s===2?lx0-2.5:lx1+2.5,z=s<2?(s?lz1+2.5:lz0-2.5):lz0+t*(lz1-lz0);tm.makeRotationY(Math.random()*6.28).setPosition(x+Math.random()-.5,0,z+Math.random()-.5);ch.setMatrixAt(i,tm)}g.add(ch)}
    else{plane(lx1-lx0+6,lz1-lz0+6,0x4a4d55,.07,lcx,lcz);   // 윈터 빌리지: 스케이트장(둥근 네모) + 흰 판 울타리 + 타는 사람 + 유리 가게
      const RW=(lx1-lx0)*.62,RD=(lz1-lz0)*.62,sh=new THREE.Shape(),rr=6;sh.moveTo(-RW/2+rr,-RD/2);sh.lineTo(RW/2-rr,-RD/2);sh.quadraticCurveTo(RW/2,-RD/2,RW/2,-RD/2+rr);sh.lineTo(RW/2,RD/2-rr);sh.quadraticCurveTo(RW/2,RD/2,RW/2-rr,RD/2);sh.lineTo(-RW/2+rr,RD/2);sh.quadraticCurveTo(-RW/2,RD/2,-RW/2,RD/2-rr);sh.lineTo(-RW/2,-RD/2+rr);sh.quadraticCurveTo(-RW/2,-RD/2,-RW/2+rr,-RD/2);
      const ice=new THREE.Mesh(new THREE.ShapeGeometry(sh,8).rotateX(Math.PI/2),new THREE.MeshPhongMaterial({color:0x9fb6c8,emissive:0x0a1420,specular:0xffffff,shininess:90,side:THREE.DoubleSide}));ice.position.set(lcx,.1,lcz);g.add(ice);
      // 판 울타리: 테두리만 남긴 띠(안쪽 0.5m)
      const ring=new THREE.Shape(sh.getPoints(8)),inn=new THREE.Path(sh.getPoints(8).map(p=>new THREE.Vector2(p.x*(1-.5/RW*2),p.y*(1-.5/RD*2))).reverse());ring.holes.push(inn);
      const wall=new THREE.Mesh(new THREE.ExtrudeGeometry(ring,{depth:1.1,bevelEnabled:false}),new THREE.MeshLambertMaterial({color:0xbcbcbc}));wall.geometry.rotateX(Math.PI/2);wall.position.set(lcx,1.1,lcz);g.add(wall);
      for(const sx of [-1,1])glow(X,0xdfefff,RW*.9,.35,lcx+sx*RW*.25,3,lcz,1);
      BPK.rx=lcx;BPK.rz=lcz;BPK.sk=[];const cols=[0xd9534f,0x4a6fa5,0xe0a030,0x5a9e8a,0x8a5a9e,0xf4f4f4,0x2a2a2a],skin=new THREE.MeshLambertMaterial({color:0xd9a882}),leg=new THREE.MeshLambertMaterial({color:0x24262c});
      for(let i=0;i<16;i++){const o=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:cols[i%cols.length]});add(new THREE.CylinderGeometry(.075,.065,.8,6),leg,-.09,.4,0,o);add(new THREE.CylinderGeometry(.075,.065,.8,6),leg,.09,.4,0,o);
        add(new THREE.CylinderGeometry(.21,.17,.6,8),m,0,1.1,0,o);add(new THREE.SphereGeometry(.14,8,6),skin,0,1.55,0,o);add(new THREE.SphereGeometry(.15,8,4,0,6.29,0,1.3),m,0,1.62,0,o);
        o.position.y=.1;g.add(o);BPK.sk.push({o,a0:Math.random()*6.28,r:RD*(.18+Math.random()*.25),v:(i%5===0?-1:1)*(.18+Math.random()*.12)})}
      // 유리 가게: 스케이트장 둘레 길가에 박공 지붕 작은 집
      const gl=new THREE.MeshLambertMaterial({color:0x6f8a98,emissive:0x8a6a3a,emissiveIntensity:.05,transparent:true,opacity:.85}),rf=new THREE.MeshLambertMaterial({color:0x2e3a40});NIGHT.mats.push(gl);
      const hs=[];for(let x=lx0+3;x<lx1-2;x+=7.5)hs.push([x,lz0-4.5],[x,lz1+4.5]);for(let z=lz0+5;z<lz1-3;z+=7.5)hs.push([lx1+4.5,z]);
      for(const [x,z] of hs){add(new THREE.BoxGeometry(4.6,2.6,3.6),gl,x,1.3,z,g);const r=add(new THREE.CylinderGeometry(0,3.2,1.3,4,1),rf,x,3.25,z,g);r.rotation.y=Math.PI/4;r.scale.set(1.05,1,.8);
        const sl=new THREE.Mesh(new THREE.BoxGeometry(4.4,.18,.12),new THREE.MeshBasicMaterial({color:0xfff0c0}));sl.position.set(x,2.65,z+(z<lcz?1.85:-1.85));g.add(sl)}
      CX.solids.push(...hs.map(([x,z])=>[x,z,2.4]))}
    X.scene.add(g);X.addFar(g,(bx0+bx1)/2,(bz0+bz1)/2,110,true)}
  }
}}
/* ---- 2026-12-09 이스트강 강변(맨해튼9, 사용자 선택 3안, 시안 docs/mockups/ny_river_4.png) ----
   ① 이스트 미드타운 그린웨이(53~61번가, 2023 완공): FDR 동쪽 물 위 데크 폭 약 12m. 화단·자전거길·육각 보도블록·검은 철 난간·가로등·벤치. 걸어 들어갈 수 있음(CX.walkX1·walkBlock)
   ② 건너편(보이기만): 루스벨트섬(나무·코넬텍·북쪽 아파트·남쪽 끝 포 프리덤스), 롱아일랜드시티(원 코트 스퀘어 초록 유리, 스카이라인 타워, 강가 고층, 빨간 펩시콜라 간판)
   ③ 퀸즈보로 다리(59~60번가): 캔틸레버 철골(탑 위로 솟고 가운데로 내려앉는 트러스), 돌 교각, 탑 꼭대기 첨탑, 밤 불빛 줄. 다리 북쪽 루스벨트섬 트램(빨간 차, 오감)
   ④ 강물 물결(겹친 무늬가 천천히 흐름). 좌표는 실제 경위도를 city.js geo로 바꾼 값(맨해튼9 계산) */
const RV={x0:1874.6,x1:1888,z0:-925,z1:-228,tram:null,tramT:0,rip:null};window.__river=RV;
CX.walkX1=z=>z>RV.z0&&z<RV.z1?RV.x1-.6:null;
{const wb0=CX.walkBlock;CX.walkBlock=(x,z,y)=>{if(x>RV.x0-1&&x<RV.x1&&z>RV.z0&&z<RV.z1)return false;return wb0?wb0(x,z,y):undefined}}
{const T0=CX.tick;CX.tick=(dt,T)=>{T0&&T0(dt,T);
  if(RV.rip){RV.rip.offset.x+=dt*.004;RV.rip.offset.y+=dt*.0025}
  if(RV.tram){RV.tramT+=dt;const P=RV.tram.path,L=RV.tram.len,per=L/7,u=(RV.tramT%(per*2+40))-20;let d=Math.max(0,Math.min(per,u<per+20?u:per*2+20-u))/per*L;   // 양 끝에서 20초 쉼
    for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);if(d<=l||i===P.length-2){const f=Math.min(1,d/l);RV.tram.car.position.set(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f-4,a[2]+(b[2]-a[2])*f);break}d-=l}}
}}
{const A4=null;CX.part=X=>{A4&&A4(X);
  const add=(g,m,x,y,z,par)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);(par||X.scene).add(o);return o};
  const far=(col,f,extra)=>{const m=new THREE.MeshLambertMaterial(Object.assign({color:col,fog:false},extra||{}));HAZE.push([m,new THREE.Color(col),f]);return m};
  const B=(w,h,d,x,y,z,ry)=>[new THREE.BoxGeometry(w,h,d),M4(x,y,z,ry)];
  /* ① 그린웨이 */
  {const {x0,x1,z0,z1}=RV,L=z1-z0,cz=(z0+z1)/2,g=new THREE.Group();
    const hex=(()=>{const [c,x]=X.cnv(256,256);x.fillStyle='#b9b2a4';x.fillRect(0,0,256,256);x.strokeStyle='#a39c8e';x.lineWidth=3;
      const r=16,h=r*Math.sqrt(3);for(let j=-1;j<10;j++)for(let i=-1;i<12;i++){const cx=i*r*1.5,cy=j*h+(i%2?h/2:0);x.beginPath();for(let a=0;a<6;a++){const q=a/6*6.283;x.lineTo(cx+Math.cos(q)*r,cy+Math.sin(q)*r)}x.closePath();x.stroke()}
      const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=X.aniso;t.repeat.set((x1-x0-5.4)/4.8,L/4.8);return t})();
    const bike=(()=>{const [c,x]=X.cnv(64,256);x.fillStyle='#55585f';x.fillRect(0,0,64,256);x.fillStyle='#f2f2f2';x.fillRect(30,0,4,120);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,L/8);return t})();
    const pl=(w,col,map,x,y)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,L).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({color:col,map,polygonOffset:true,polygonOffsetFactor:-1}));m.position.set(x,y,cz);g.add(m)};
    pl(x1-x0-5.4,0x86847e,hex,x0+5.4+(x1-x0-5.4)/2,.12);pl(3.2,0x9a9aa0,bike,x0+3.8,.11);pl(2.2,0x6a6458,null,x0+1.1,.1);
    add(new THREE.BoxGeometry(x1-x0,1.6,L),new THREE.MeshLambertMaterial({color:0x5a554c}),(x0+x1)/2,-.72,cz,g);   // 데크 옆면(물 쪽)
    const parts=[];for(let z=z0+3;z<z1;z+=7)parts.push([new THREE.CylinderGeometry(.35,.35,3,6),M4(x1-.6,-2,z)]);   // 물속 말뚝
    for(let z=z0+2;z<z1-1;z+=3.2)parts.push(B(1.6,.5,2.6,x0+1.1,.25,z));   // 화단 상자
    add(merge(parts),new THREE.MeshLambertMaterial({color:0x6e6a62}),0,0,0,g);
    const sh=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.55,0),new THREE.MeshLambertMaterial({color:0x5f8040}),Math.floor(L/1.6)),tm=new THREE.Matrix4();
    for(let i=0;i<sh.count;i++){const s=.8+(i*37%10)/20;tm.makeScale(s,s*.8,s).setPosition(x0+1.1+((i*13)%5-2)*.12,.75,z0+1.5+i*1.6);sh.setMatrixAt(i,tm)}g.add(sh);
    // 난간: 검은 기둥 + 위 손잡이 + 가는 줄 셋
    const iron=new THREE.MeshLambertMaterial({color:0x23272d}),rp=[],rx=x1-.15;
    for(let z=z0;z<=z1;z+=1.6)rp.push(B(.07,1.1,.07,rx,.67,z));rp.push(B(.1,.08,L,rx,1.24,cz));for(const y of [.45,.7,.95])rp.push(B(.02,.02,L,rx,y,cz));
    // 가로등(30m마다) + 벤치(24m마다, 강 쪽을 봄)
    const LP=[];for(let z=z0+8;z<z1;z+=30){LP.push(z);rp.push(B(.16,5,.16,x1-.7,2.6,z),B(1.4,.14,.3,x1-1.25,5.1,z))}
    add(merge(rp),iron,0,0,0,g);
    const lampM=new THREE.MeshLambertMaterial({color:0xd8d2b8,emissive:0xfff0c8,emissiveIntensity:.05});NIGHT.mats.push(lampM);
    add(merge(LP.map(z=>B(1.1,.06,.22,x1-1.25,5.02,z))),lampM,0,0,0,g);for(const z of LP)glow(X,0xfff0c8,6,.6,x1-1.3,4.8,z,1);
    const wood=new THREE.MeshLambertMaterial({color:0xa06a3c}),bw=[],bi=[];
    for(let z=z0+20;z<z1-4;z+=24){bw.push(B(.5,.07,2.2,x1-2.6,.55,z),B(.06,.4,2.2,x1-2.88,.85,z));bi.push(B(.4,.5,.06,x1-2.6,.3,z-1),B(.4,.5,.06,x1-2.6,.3,z+1))}
    add(merge(bw),wood,0,0,0,g);add(merge(bi),iron,0,0,0,g);
    X.scene.add(g);X.addFar(g,(x0+x1)/2,cz,L/2+20,true)}
  /* ④ 물결: 강 위에 투명 무늬 한 장 */
  {const [c,x]=X.cnv(256,256);x.clearRect(0,0,256,256);x.lineWidth=3;
    for(let i=0;i<34;i++){const px=(i*83)%256,py=(i*53)%256,l=14+(i*7)%18;x.strokeStyle=i%2?'rgba(240,250,255,.7)':'rgba(20,70,110,.25)';x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+l/4,py-3,px+l/2,py);x.quadraticCurveTo(px+l*3/4,py+3,px+l,py);x.stroke()}
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(900/22,2800/22);RV.rip=t;
    const m=new THREE.Mesh(new THREE.PlaneGeometry(900,2800).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.8,depthWrite:false}));m.position.set(2320,.12,40);m.renderOrder=2;X.scene.add(m)}
  /* ② 건너편: 루스벨트섬 */
  {const A=[2068,227],Bn=[2476,-2031],len=Math.hypot(Bn[0]-A[0],Bn[1]-A[1]),ux=(Bn[0]-A[0])/len,uz=(Bn[1]-A[1])/len,nx=-uz,nz=ux;
    const at=(s,o)=>[A[0]+ux*s+nx*o,A[1]+uz*s+nz*o],hw=s=>s<160?10+s/160*95:s>len-150?20+(len-s)/150*85:105;
    const sh=new THREE.Shape();const L1=[],R1=[];for(let s=0;s<=len;s+=40){L1.push(at(s,-hw(s)));R1.push(at(s,hw(s)))}
    [...L1,...R1.reverse()].forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));
    const land=new THREE.ExtrudeGeometry(sh,{depth:2.5,bevelEnabled:false});land.rotateX(-Math.PI/2);add(land,far(0x4a6440,.3),0,0,0);
    const trees=[];for(let s=30;s<len-20;s+=14)for(const o of [-.8,-.35,.35,.8]){const q=at(s+(o*31%7),o*hw(s));if(Math.abs(at(s,0)[1]+725)<30)continue;trees.push(q)}
    const tr=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(5,0),far(0x3a5634,.3),trees.length),tm=new THREE.Matrix4();
    trees.forEach(([x,z],i)=>{const k=.8+(i*29%10)/20;tm.makeScale(k,k*.8,k).setPosition(x,6,z);tr.setMatrixAt(i,tm)});X.scene.add(tr);
    const bp=[],bpL=[];const onAx=(z,o)=>{const s=(z-A[1])/uz;return at(s,o)};
    for(const [z,h,o,w,d,lt] of [[-396,80,-20,30,22,1],[-455,55,30,40,30,0],[-1121,70,-40,24,40,1],[-1328,75,-45,24,40,1],[-1535,65,-50,24,40,1],[-1742,70,-50,24,40,1],[-1000,40,50,30,50,1],[-1250,30,55,30,60,1]]){const [x,zz]=onAx(z,o);(lt?bpL:bp).push(B(w,h,d,x,2.5+h/2,zz,.18))}
    const [rx,rz]=onAx(110,-10);bp.push(B(12,10,26,rx,7.5,rz,.18));   // 렌윅 병원 터(회색 돌)
    add(merge(bp),far(0x6e7080,.28),0,0,0);add(merge(bpL),far(0x8a7f6c,.35,{emissive:0x4a3c22,emissiveIntensity:.05}),0,0,0);NIGHT.mats.push(X.scene.children[X.scene.children.length-1].material)}
  /* ② 롱아일랜드시티: 강가 땅 + 고층들 + 펩시콜라 간판 */
  {const shore=[[2600,1330],[2586,957],[2430,535],[2451,15],[2732,-521],[2940,-1017],[2966,-1666],[2992,-2316],[3018,-2966]],sh=new THREE.Shape();
    shore.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));sh.lineTo(4600,2966);sh.lineTo(4600,-1330);
    const land=new THREE.ExtrudeGeometry(sh,{depth:1.6,bevelEnabled:false});land.rotateX(-Math.PI/2);add(land,far(0x3a3936,.3),0,0,0);
    const tex=(()=>{const W=128,H=256,[a,x]=X.cnv(W,H),[b,y]=X.cnv(W,H);x.fillStyle='#ffffff';x.fillRect(0,0,W,H);y.fillStyle='#000';y.fillRect(0,0,W,H);
      for(let r=0;r<H;r+=8)for(let c=0;c<W;c+=8){x.fillStyle='rgba(60,70,90,.35)';x.fillRect(c+2,r+2,4,4);if(Math.random()<.3){y.fillStyle='#ffd890';y.fillRect(c+2,r+2,4,4)}}
      const t1=new THREE.CanvasTexture(a),t2=new THREE.CanvasTexture(b);for(const t of [t1,t2]){t.wrapS=t.wrapT=THREE.RepeatWrapping}return [t1,t2]})();
    const winM=(col,f)=>{const m=new THREE.MeshLambertMaterial({color:col,map:tex[0],emissive:0xffffff,emissiveMap:tex[1],emissiveIntensity:.05,fog:false});HAZE.push([m,new THREE.Color(col),f]);NIGHT.mats.push(m);return m};
    const T=[[3608,-243,200,'g',46],[3722,-559,237,'s',40],[3380,-358,230,'s',34],[3745,-953,175,'s',36],[3872,-897,160,'s',36],[3774,-690,150,'s',34],[2589,701,125,'s',30],[2546,534,120,'s',30],[2502,368,110,'s',30],[2781,786,130,'s',32],[2935,891,115,'s',30],[2669,149,80,'s',36],[2934,193,70,'s',40],[3310,176,90,'s',40],[3199,-461,140,'s',32],[3369,-936,120,'s',34]];
    for(let i=0;i<46;i++){const x=2700+((i*137)%1300),z=-1500+((i*389)%2600),h=18+((i*53)%50);if(x<shoreX(z)+40)continue;T.push([x,z,h,'s',24+(i*7)%20])}
    function shoreX(z){for(let i=0;i<shore.length-1;i++){const [ax,az]=shore[i],[bx,bz]=shore[i+1];if(z<=az&&z>=bz)return ax+(bx-ax)*(z-az)/(bz-az)}return 3000}
    const gs={g:[],s:[],t:[]};T.forEach(([x,z,h,k,w],i)=>{const [geo,m]=B(w,h,w*(.7+(i%3)*.15),x,1.6+h/2,z,.4);const uv=geo.attributes.uv;for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)*w/16,uv.getY(j)*h/32);gs[k==='g'?'g':i%3?'s':'t'].push([geo,m])});
    const mg=parts=>{const r=merge(parts.map(([g,m])=>[g.toNonIndexed(),m]));let n=0;const U=new Float32Array(r.attributes.position.count*2);for(const [g] of parts){const gg=g.index?g.toNonIndexed():g;U.set(gg.attributes.uv.array,n*2);n+=gg.attributes.uv.count}r.setAttribute('uv',new THREE.BufferAttribute(U,2));return r};
    add(mg(gs.g),winM(0x2f665e,.22),0,0,0);add(mg(gs.s),winM(0x454a62,.25),0,0,0);add(mg(gs.t),winM(0x6a6256,.25),0,0,0);
    // 원 코트 스퀘어 꼭대기 단
    add(new THREE.BoxGeometry(38,8,38),far(0x2f6058,.3),3608,1.6+204,-243);
    // 펩시콜라 간판: 강가 철골 받침 위 빨간 글자(서쪽 맨해튼을 봄), 밤엔 빨간 불
    {const [c,x]=X.cnv(512,128);x.clearRect(0,0,512,128);x.fillStyle='#e0231c';x.font='italic bold 104px Georgia, serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=7;x.strokeStyle='#e0231c';x.strokeText('Pepsi-Cola',256,66);x.fillText('Pepsi-Cola',256,66);
      const m=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,fog:false,side:THREE.DoubleSide});const sg=new THREE.Mesh(new THREE.PlaneGeometry(58,14.5),m);sg.position.set(2436,22,380);sg.rotation.y=-Math.PI/2;X.scene.add(sg);
      const fr=[];for(let z=354;z<=406;z+=6.5)fr.push(B(.6,15,.6,2438,8.5,z));fr.push(B(.6,.6,56,2438,15.5,380),B(.6,.6,56,2438,6,380));add(merge(fr),far(0x4a1c18,.2),0,0,0)}}
  /* ③ 퀸즈보로 다리 */
  {const ZB=-725,DY=40,TW=[1778,1898,2125,2355,2930],HW=13,steel=far(0x6a6656,.22),stone=far(0x857b6a,.25),P=[],S=[];
    const topY=(x)=>{for(let i=0;i<TW.length-1;i++)if(x>=TW[i]&&x<=TW[i+1]){const u=(x-TW[i])/(TW[i+1]-TW[i]);return DY+24+40*(2*u-1)**2}return DY+24};
    const bar=(xa,ya,xb,yb,z,t)=>{const l=Math.hypot(xb-xa,yb-ya),g=new THREE.BoxGeometry(l,t,t);P.push([g,M4((xa+xb)/2,(ya+yb)/2,z,0,Math.atan2(yb-ya,xb-xa))])};
    for(const z of [ZB-HW,ZB+HW]){for(let x=TW[0];x<TW[TW.length-1];x+=10){const x2=Math.min(x+10,TW[TW.length-1]),ya=topY(x),yb=topY(x2);
      bar(x,ya,x2,yb,z,1.4);bar(x,DY,x2,DY,z,1.6);bar(x,DY,x,ya,z,.8);if(((x-TW[0])/10|0)%2)bar(x,DY,x2,yb,z,.6);else bar(x,ya,x2,DY,z,.6)}}
    for(let x=TW[0];x<TW[TW.length-1];x+=20)P.push(B(1,1,HW*2,x,topY(x),ZB));   // 위 가로 보
    P.push(B(TW[TW.length-1]-TW[0]+30,2.4,HW*2+2,(TW[0]+TW[TW.length-1])/2,DY-1.2,ZB));   // 다리판
    for(const x of TW){S.push(B(16,DY-2,HW*2+8,x,(DY-2)/2,ZB));for(const z of [ZB-HW,ZB+HW]){P.push(B(4,72-12,4,x,DY+30,z));P.push([new THREE.ConeGeometry(1.8,16,4),M4(x,DY+72+8,z)])}}
    P.push(B(60,DY,HW*2+6,TW[0]-30,DY/2,ZB));   // 맨해튼 쪽 접근 철골 끝
    add(merge(P),steel,0,0,0);add(merge(S),stone,0,0,0);
    const lm=new THREE.MeshLambertMaterial({color:0x6a6250,emissive:0xffd27a,emissiveIntensity:.05,fog:false});NIGHT.mats.push(lm);
    const LB=[];for(let x=TW[0];x<TW[TW.length-1];x+=8)for(const z of [ZB-HW-.8,ZB+HW+.8])LB.push(B(.9,.9,.9,x,DY+.6,z));add(merge(LB),lm,0,0,0);
    for(const x of TW.slice(1))glow(X,0xffd27a,60,.35,x,DY+30,ZB,1);
    /* 루스벨트섬 트램: 맨해튼 2번가·60번가 → 섬. 다리 북쪽 */
    const path=[[1466,22,-863],[1790,76,-858],[2170,76,-842],[2269,16,-837]];
    const cab=[];for(let i=0;i<path.length-1;i++){const [a,b]=[path[i],path[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),g=new THREE.BoxGeometry(l,.15,.15);
      const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1,0,0),new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize());cab.push([g,new THREE.Matrix4().compose(new THREE.Vector3((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),q,new THREE.Vector3(1,1,1))])}
    for(const [x,h,z] of [[1790,78,-858],[2170,78,-842]])cab.push(B(2.5,h,2.5,x,h/2,z));
    add(merge(cab),far(0x3a3a3a,.2),0,0,0);
    const car=new THREE.Group();add(new THREE.BoxGeometry(8,3.2,4.4),far(0xd9302a,.15,{emissive:0x3a0806}),0,0,0,car);add(new THREE.BoxGeometry(8.1,1.2,4.5),far(0xcfe6f5,.15),0,.5,0,car);add(new THREE.BoxGeometry(.3,4,.3),far(0x333333,.2),0,3.4,0,car);
    X.scene.add(car);let len=0;for(let i=0;i<path.length-1;i++)len+=Math.hypot(path[i+1][0]-path[i][0],path[i+1][1]-path[i][1],path[i+1][2]-path[i][2]);RV.tram={car,path,len}}
}}
/* ---- 2026-12-09 MoMA(맨해튼9, 사용자 선택 4안 = 3안 + 밤, 시안 docs/mockups/ny_moma.png) ----
   53번가 북쪽 면(z≈-202). 지도 건물 그대로: 53W53(320m, 장 누벨 사선 격자) · MoMA 본관(75m, 다니구치 짙은 화강암·유리 띠) · 뮤지엄 타워(180m, 펠리 색 유리) · 1939년 굿윈·스톤(33m, 흰 대리석·반투명 격자·지붕 피아노 차양)
   정면: 두 층 높이 유리 로비 + 검은 차양 글자, 세로 현수막 3개, 입구 앞 줄 선 사람. 밤: 로비·유리 격자 불빛, 53W53 꼭대기 빨간 항공등 */
const MOMA={};
const momaTex=(draw,lit)=>{const W=256,H=384,[a,x]=(window.CITY_X_cnv||((w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')]}))(W,H),[b,y]=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return [c,c.getContext('2d')]})();
  y.fillStyle='#000';y.fillRect(0,0,W,H);draw(x,y,W,H);const t1=new THREE.CanvasTexture(a),t2=new THREE.CanvasTexture(b);for(const t of [t1,t2]){t.wrapS=t.wrapT=THREE.RepeatWrapping}
  return tiled(new THREE.MeshLambertMaterial({map:t1,emissive:lit||0xffe0a8,emissiveMap:t2}))};
const momaMat=k=>MOMA[k]||(MOMA[k]=k==='moma'?momaTex((x,y,W,H)=>{x.fillStyle='#4a4d55';x.fillRect(0,0,W,H);x.fillStyle='#565a63';for(let r=0;r<H;r+=12)x.fillRect(0,r,W,2);for(let c=0;c<W;c+=24)x.fillRect(c,0,2,H);
    for(const [y0,h] of [[96,52],[250,30]]){x.fillStyle='#62758a';x.fillRect(8,y0,W-16,h);x.fillStyle='#3e4c5c';for(let c=8;c<W-8;c+=20)x.fillRect(c,y0,2,h);for(let c=8;c<W-8;c+=20)if(Math.random()<.55){y.fillStyle='#c8a070';y.fillRect(c+2,y0,18,h)}}})
  :k==='w53'?momaTex((x,y,W,H)=>{x.fillStyle='#5a6c86';x.fillRect(0,0,W,H);for(let r=0;r<H;r+=10)for(let c=0;c<W;c+=12){x.fillStyle=(r*7+c*3)%5?'#647892':'#506078';x.fillRect(c+1,r+1,10,8);if(Math.random()<.28){y.fillStyle='#ffd890';y.fillRect(c+2,r+2,8,6)}}
    x.strokeStyle='#d8d2c6';x.lineWidth=9;x.beginPath();for(let k=-2;k<4;k++){x.moveTo(k*128,0);x.lineTo(k*128+128,H/2);x.lineTo(k*128,H);x.moveTo(k*128+128,0);x.lineTo(k*128,H/2);x.lineTo(k*128+128,H)}x.stroke()})
  :k==='mtw'?momaTex((x,y,W,H)=>{const C=['#8aa0b8','#5e7088','#9bb0c2','#748aa2','#a89a86'];for(let r=0;r<H;r+=12)for(let c=0;c<W;c+=16){x.fillStyle=C[((r/12|0)*3+(c/16|0)*7)%5];x.fillRect(c,r,16,12);x.fillStyle='#3e4a5a';x.fillRect(c,r,16,1);x.fillRect(c,r,1,12);if(Math.random()<.3){y.fillStyle='#ffd890';y.fillRect(c+2,r+2,12,8)}}})
  :momaTex((x,y,W,H)=>{x.fillStyle='#eae6dc';x.fillRect(0,0,W,H);for(let r=40;r<H-60;r+=10)for(let c=8;c<W-8;c+=10){x.fillStyle='#d4dbe0';x.fillRect(c,r,9,9);y.fillStyle='#e8c890';y.fillRect(c,r,9,9)}x.fillStyle='#cfc8b8';x.fillRect(0,H-60,W,2)},0x7a6448));
{const w0=CX.lmWall;CX.lmWall=(lm,X)=>{for(const k of ['moma','w53','mtw','gws'])if(lm[k]){if(lm.b)lm.b.noShop=1;return momaMat(k)}return w0(lm,X)}}
// 줄 선 사람: 엔진 길 행인과 같은 생김새(X.pedCrowd, 2026-12-11 예전 상자 몸에서 바꿈). 크기도 길 행인처럼 약 90%
const momaPeds=()=>{const n=MOMA.q.length,C=MOMA.ped=MOMA.X.pedCrowd(n);let sd=11;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;MOMA.q.forEach((q,i)=>{C.look(i,R);q.sc=.86+R()*.08});C.done()};
const momaPedDraw=T=>{const C=MOMA.ped;MOMA.q.forEach((q,i)=>{const w=Math.sin(T*.7+q.ph*6)*.02;
  C.put(i,q.x,.12,q.z,q.h+w,q.sc,{nod:q.phone?.35:0,lL:.04,lR:-.04,aL:q.phone?-.55:0,zL:q.phone?.38:.06,aR:q.phone?-.55:q.hand?-.2:0,zR:q.phone?-.38:q.hand?-.12:-.06})});C.flush()};
{const T0=CX.tick;CX.tick=(dt,T)=>{T0&&T0(dt,T);if(MOMA.q&&!MOMA.ped)momaPeds();if(MOMA.ped)momaPedDraw(MOMA.t=(MOMA.t||0)+(dt||0));if(MOMA.av)MOMA.av.material.opacity=MOMA.av.userData.on?(Math.sin(T*3)>0?.95:.15):0}}
{const E1=CX.env;CX.env=(k,h)=>{E1&&E1(k,h);if(MOMA.av)MOMA.av.userData.on=k.win>.35}}
{const A5=null;CX.part=X=>{A5&&A5(X);
  const add=(g,m,x,y,z,par)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);(par||X.scene).add(o);return o};
  const L=k=>X.LANDMARKS.find(l=>l[k]&&l.b);const mo=L('moma'),gw=L('gws'),w5=L('w53');window.__moma={moma:!!mo,gws:!!gw,w53:!!w5,mtw:!!L('mtw')};
  const g=new THREE.Group(),FZ=-201.95;
  const txt=(t,w,h,bg,fg,font)=>{const cw=h>w?128:512,[c,x]=X.cnv(cw,Math.round(cw*h/w));if(h>w)font='900 '+Math.round(cw*.62)+'px Arial';x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.fillStyle=fg;x.font=font;x.textAlign='center';x.textBaseline='middle';
    if(h>w){x.save();x.translate(c.width/2,c.height/2);x.rotate(Math.PI/2);x.fillText(t,0,0);x.restore()}else x.fillText(t,c.width/2,c.height/2);return new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c),emissive:0xffffff,emissiveMap:new THREE.CanvasTexture(c),emissiveIntensity:.12})};
  if(mo){const [x0,,x1]=mo.b.bb,ax=x0+1,bx=Math.min(x1,258)-1,cx=(ax+bx)/2,W=bx-ax;
    // 두 층 높이 유리 로비(밤 불빛) + 문살 + 검은 차양 글자
    const gl=new THREE.MeshLambertMaterial({color:0x6f8494,emissive:0xa88650,emissiveIntensity:.05});NIGHT.mats.push(gl);add(new THREE.BoxGeometry(W,9,.3),gl,cx,4.5,FZ+.1,g);
    const mu=[];for(let x=ax;x<=bx;x+=3)mu.push([new THREE.BoxGeometry(.18,9,.2),M4(x,4.5,FZ+.3)]);mu.push([new THREE.BoxGeometry(W,.35,.25),M4(cx,9,FZ+.3)]);add(merge(mu),new THREE.MeshLambertMaterial({color:0x2a2c33}),0,0,0,g);
    add(new THREE.BoxGeometry(W*.8,.7,2.2),new THREE.MeshLambertMaterial({color:0x141518}),cx,9.6,FZ+1.1,g);
    add(new THREE.PlaneGeometry(W*.75,.6),txt('THE MUSEUM OF MODERN ART',512,24,'#141518','#ffffff','bold 17px Arial'),cx,9.6,FZ+2.22,g);
    for(let i=0;i<5;i++)glow(X,0xfff0c8,7,.5,ax+W*(i+.5)/5,4,FZ+1.5,1);
    // 현수막 셋(밝은 천, 밤에도 보이게 살짝 빛)
    [['MODERN','#e63a2e','#ffffff'],['MoMA','#1d1d1f','#ffffff'],['POP ART','#f2c230','#111111']].forEach(([t,bg,fg],i)=>{const bx2=cx+(i-1)*W*.22;
      add(new THREE.PlaneGeometry(3.6,14),txt(t,96,372,bg,fg,'900 70px Arial'),bx2,19,FZ+.35,g);add(new THREE.BoxGeometry(4,.2,.6),new THREE.MeshLambertMaterial({color:0x222222}),bx2,26.1,FZ+.5,g)});
    // 줄 선 사람(입구 앞 보도, 서쪽으로 줄): 게임 보행자와 같은 몸·옷 색·밤 밝힘(pedMat). pedMat은 엔진이 나중에 만들어서 첫 tick에 짓는다
    MOMA.sc=X.scene;MOMA.X=X;MOMA.q=window.__momaQ=[];for(let i=0;i<9;i++){const r=((i*7919)%97)/97;MOMA.q.push({x:cx-2-i*.75+(r-.5)*.15,z:FZ+1.6+(i%2)*.15,h:Math.PI/2+(i%3-1)*.3,ph:r,phone:i%4===1,hand:i%5===3})}
    CX.solids=CX.solids||[];for(let i=0;i<9;i+=2)CX.solids.push([cx-2-i*.75,FZ+1.6,.4])}
  if(gw){const [x0,,x1,z1]=gw.b.bb,h=gw.b.h,W=x1-x0,cx=(x0+x1)/2;
    // 지붕 피아노 차양: 흰 물결 판(앞쪽 4m), 아래 둥근 구멍 줄은 점으로
    const sh=new THREE.Shape();sh.moveTo(-W/2,0);for(let i=0;i<=40;i++){const u=i/40,x=-W/2+u*W;sh.lineTo(x,1.2+Math.sin(u*Math.PI*2.5)*.9+u*.8)}sh.lineTo(W/2,0);sh.closePath();
    const pg=new THREE.ExtrudeGeometry(sh,{depth:5,bevelEnabled:false});add(pg,new THREE.MeshLambertMaterial({color:0xf4f2ec,emissive:0x222220}),cx,h,z1-5.2,g);
    const dots=[];for(let x=x0+2;x<x1-1;x+=3)dots.push([new THREE.CylinderGeometry(.45,.45,.1,10),M4(x,h-.05,z1-2.6)]);add(merge(dots),new THREE.MeshLambertMaterial({color:0x6a6a6a}),0,0,0,g);
    const gl=new THREE.MeshLambertMaterial({color:0xa8b8c4,emissive:0xa88650,emissiveIntensity:.05});NIGHT.mats.push(gl);add(new THREE.BoxGeometry(W-1,5,.3),gl,cx,2.5,z1+.1,g)}
  if(w5){const [x0,z0,x1,z1]=w5.b.bb,h=w5.b.h,cx=(x0+x1)/2,cz=(z0+z1)/2;
    // 꼭대기: 비스듬히 깎인 뾰족 끝 둘 + 빨간 항공등
    const m=momaMat('w53');const t1=add(new THREE.ConeGeometry(14,46,4),m,cx-4,h+23,cz+4);t1.rotation.y=Math.PI/4;t1.scale.set(1,1,.7);const t2=add(new THREE.ConeGeometry(9,26,4),m,cx+8,h+13,cz-8);t2.rotation.y=Math.PI/4;
    MOMA.av=new THREE.Sprite(new THREE.SpriteMaterial({map:X.texGlow,color:0xff2020,transparent:true,opacity:0,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));MOMA.av.position.set(cx-4,h+47,cz+4);MOMA.av.scale.set(9,9,1);MOMA.av.userData.on=false;X.scene.add(MOMA.av)}
  X.scene.add(g);X.addFar(g,240,-205,90,true)}}

/* ---- 2026-12-10 레지던스 인 타임스스퀘어(맨해튼10, 사용자 선택 3안, 시안 docs/mockups/ny_resinn.png) ----
   6번 애비뉴 서쪽 38~39번가(지도 건물 128.6m 그대로, 정면은 동쪽 x≈102.5). 베이지 돌 + 파란 세로 창 띠 + 층마다 붉은 갈색 띠,
   꼭대기 들여 깎은 층, 아래 회색 유리층 + RESIDENCE INN 간판 + 성조기 둘. 밤: 창 불빛 무작위, 간판·로비 빛, 꼭대기 따뜻한 조명 */
const RI={},RI_Z=958;   // RI_Z: 6번 애비뉴 쪽 걸어 들어가는 로비 가운데(2026-12-11, 맨 아래 블록)
const riMat=()=>RI.m||(RI.m=momaTex((x,y,W,H)=>{x.fillStyle='#a8927c';x.fillRect(0,0,W,H);const fh=H/15;
  for(let r=0;r<15;r++)for(let c=0;c<8;c++){const px=c*32+10,py=r*fh+3;x.fillStyle='#4f79a8';x.fillRect(px,py,13,fh*.62);x.fillStyle='#8e4a34';x.fillRect(px,py+fh*.62,13,fh*.3);x.fillStyle='#9c7a5c';x.fillRect(px+13,py,2,fh);
    if(Math.random()<.38){y.fillStyle='#ffd890';y.fillRect(px,py,13,fh*.62)}}}));
{const w1=CX.lmWall;CX.lmWall=(lm,X)=>{if(lm.resinn){if(lm.b)lm.b.noShop=1;return riMat()}return w1(lm,X)}}
{const A6=null;CX.part=X=>{A6&&A6(X);
  const lm=X.LANDMARKS.find(l=>l.resinn&&l.b);window.__resinn=!!lm;if(!lm)return;
  const add=(g,m,x,y,z,par)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);(par||X.scene).add(o);return o};
  const [x0,z0,x1,z1]=lm.b.bb,h=lm.b.h,cx=(x0+x1)/2,cz=(z0+z1)/2,D=z1-z0,FX=x1,g=new THREE.Group();
  // 꼭대기: 3m 들여 깎은 두 층(같은 벽) + 얇은 갓돌
  add(new THREE.BoxGeometry(x1-x0-6,7,D-6),riMat(),cx,h+3.5,cz,g);add(new THREE.BoxGeometry(x1-x0-5.4,.5,D-5.4),new THREE.MeshLambertMaterial({color:0x9c7a5c}),cx,h+7.2,cz,g);
  glow(X,0xffd28a,34,.55,FX-2,h+4,cz,1);glow(X,0xffd28a,26,.4,cx,h+9,cz,1);
  // 아래 회색 유리층(정면 6번 애비뉴, 높이 9m)
  const gl=new THREE.MeshLambertMaterial({color:0x7d99ad,emissive:0xc8a060,emissiveIntensity:.05});NIGHT.mats.push(gl);   // 2026-12-11: 걸어 들어가는 로비 자리(RI_Z±5.4)는 1층 유리를 비우고 그 위만 둠
  const L0=RI_Z-5.4,L1=RI_Z+5.4;add(new THREE.BoxGeometry(.3,8,L0-z0-1),gl,FX+.35,4,(z0+1+L0)/2,g);add(new THREE.BoxGeometry(.3,8,z1-1-L1),gl,FX+.35,4,(L1+z1-1)/2,g);add(new THREE.BoxGeometry(.3,4.2,L1-L0),gl,FX+.35,5.9,RI_Z,g);
  const fr=new THREE.MeshLambertMaterial({color:0x5a5f68}),mu=[];for(let z=z0+1;z<=z1-1;z+=2.6)mu.push(z>L0-.2&&z<L1+.2?[new THREE.BoxGeometry(.25,4.2,.18),M4(FX+.55,5.9,z)]:[new THREE.BoxGeometry(.25,8,.18),M4(FX+.55,4,z)]);mu.push([new THREE.BoxGeometry(.9,1.4,D-1.6),M4(FX+.5,8.7,cz)]);add(merge(mu),fr,0,0,0,g);
  for(let i=0;i<4;i++)glow(X,0xfff0c8,7,.5,FX+1.5,3.5,z0+D*(i+.5)/4,1);
  // 간판: 어두운 판에 빨간 글자(밤에 빛남)
  const [c,t]=X.cnv(512,64);t.fillStyle='#1a1a1e';t.fillRect(0,0,512,64);t.fillStyle='#e23b2e';t.font='bold 40px Arial';t.textAlign='center';t.textBaseline='middle';t.fillText('RESIDENCE INN',256,34);
  const sm=new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c),emissive:0xffffff,emissiveMap:new THREE.CanvasTexture(c),emissiveIntensity:.3});
  const sg=add(new THREE.PlaneGeometry(12,1.5),sm,FX+1,8.7,cz,g);sg.rotation.y=Math.PI/2;glow(X,0xff5a4a,10,.35,FX+1.8,8.7,cz,1);
  // 성조기 둘(정면에서 비스듬히)
  const pole=new THREE.MeshLambertMaterial({color:0xcccccc}),[fc,fx]=X.cnv(48,32);fx.fillStyle='#fff';fx.fillRect(0,0,48,32);fx.fillStyle='#c33';for(let k=0;k<7;k++)fx.fillRect(0,k*32/6.5,48,32/13);fx.fillStyle='#2a3a7a';fx.fillRect(0,0,20,17);
  const fm=new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(fc),side:THREE.DoubleSide});
  for(const z of [cz-5,cz+5]){const p=add(new THREE.CylinderGeometry(.05,.05,3,6),pole,FX+1.6,7.3,z,g);p.rotation.z=-.6;const f=add(new THREE.PlaneGeometry(1.5,1),fm,FX+2.6,8.2,z,g);f.rotation.y=Math.PI/2}
  X.scene.add(g);X.addFar(g,cx,cz,140,true)}}
/* ---- 2026-12-10 뱅크 오브 아메리카 타워·뉴욕 타임스 빌딩(맨해튼11, 사용자 선택 둘 다 4안, 시안 docs/mockups/ny_boa.png·ny_nyt.png) ----
   BoA: 6번 애비뉴 서쪽 42~43번가(지도 건물 270.6m 그대로). 은빛 유리 + 가는 세로 창살, 비스듬히 솟은 결정 꼭대기 + 첨탑(지붕 위 약 95m),
        6번 애비뉴·42번가 쪽 면에 비스듬히 접힌 어두운 면과 빛나는 접힌 선. 밤: 꼭대기가 하얗게 빛남, 첨탑 끝 불빛
   NYT: 8번 애비뉴 동쪽 40~41번가(지도 건물 230.1m). 유리 + 하얀 가로 막대, 네 모서리는 막대 없이 유리 + X자 철골,
        지붕 위로 솟은 막대 가림막 + 마스트(약 91m), 8번 애비뉴 쪽 주황 로비 + 신문 이름 간판. 밤: 막대 사이 사무실 불빛, 마스트 끝 빨간 불 */
const BN={};
const boaMat=()=>BN.b||(BN.b=momaTex((x,y,W,H)=>{const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#c4d6e6');g.addColorStop(.5,'#8eaac4');g.addColorStop(1,'#b2c8db');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let r=0;r<H;r+=32){x.fillStyle='rgba(225,236,246,.55)';x.fillRect(0,r,W,2);for(let c=0;c<W;c+=12){if(Math.random()<.22){x.fillStyle='rgba(60,90,120,.18)';x.fillRect(c,r+2,12,30)}if(Math.random()<.3){y.fillStyle='#e8f0ff';y.fillRect(c+1,r+4,10,26)}}}
  x.fillStyle='rgba(240,246,252,.7)';for(let c=0;c<W;c+=12)x.fillRect(c,0,1.5,H)},0xe8f0ff));
const nytMat=()=>BN.n||(BN.n=momaTex((x,y,W,H)=>{x.fillStyle='#5f748a';x.fillRect(0,0,W,H);
  for(let r=0;r<H;r+=32)for(let c=0;c<W;c+=24){x.fillStyle='rgba(40,60,80,.25)';x.fillRect(c,r,1,32);if(Math.random()<.4){y.fillStyle='#ffe3a8';y.fillRect(c+1,r+3,22,27)}}
  for(let r=0;r<H;r+=32)for(let k=4;k<29;k+=4){x.fillStyle='#c9cccd';x.fillRect(0,r+k,W,2);y.fillStyle='#000';y.fillRect(0,r+k,W,2)}},0xffe3a8));
const nytCorner=()=>BN.c||(BN.c=momaTex((x,y,W,H)=>{x.fillStyle='#7f95a8';x.fillRect(0,0,W,H);
  for(let r=0;r<H;r+=32)if(Math.random()<.5){y.fillStyle='#ffe3a8';for(let c=0;c<W;c+=48)y.fillRect(c+6,r+6,36,22)}
  x.strokeStyle='#5c6672';x.lineWidth=4;x.beginPath();for(let r=0;r<H;r+=64)for(let c=0;c<W;c+=48){x.moveTo(c,r);x.lineTo(c+48,r+64);x.moveTo(c+48,r);x.lineTo(c,r+64);x.moveTo(c,r);x.lineTo(c+48,r)}x.stroke();},0xffe3a8));
const facePlane=(w,h,mat,u0)=>{const g=new THREE.PlaneGeometry(w,h),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,(u0||0)+uv.getX(i)*w/32,uv.getY(i)*h/48);return new THREE.Mesh(g,mat)};
{const w2=CX.lmWall;CX.lmWall=(lm,X)=>{if(lm.boa||lm.nyt){if(lm.b)lm.b.noShop=1;return lm.boa?boaMat():nytMat()}return w2(lm,X)}}
{const A7=null;CX.part=X=>{A7&&A7(X);
  const add=(g,m,x,y,z,par)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);(par||X.scene).add(o);return o};
  // ---------- 뱅크 오브 아메리카 타워 ----------
  {const lm=X.LANDMARKS.find(l=>l.boa&&l.b);window.__boa=!!lm;if(lm){
    const [x0,z0,x1,z1]=lm.b.bb,h=lm.b.h,cz=(z0+z1)/2,D=z1-z0,L=x1-x0,g=new THREE.Group();
    // 꼭대기: 서쪽 낮고 동쪽 높은 비스듬한 결정(능선 Q→P) + 첨탑
    const cm=new THREE.MeshLambertMaterial({color:0xd7e6f2,emissive:0x9fbfff,flatShading:true,fog:false});NIGHT.mats.push(cm);
    const A=[x0,h,z0],B=[x1,h,z0],C=[x1,h,z1],Dd=[x0,h,z1],P=[x1-12,h+62,cz+6],Q=[x0+L*.3,h+14,cz-4];
    const tris=[[Dd,C,P],[Dd,P,Q],[B,A,Q],[B,Q,P],[C,B,P],[A,Dd,Q]],pos=[];for(const t of tris)for(const v of t)pos.push(...v);
    const cg=new THREE.BufferGeometry();cg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));cg.computeVertexNormals();add(cg,cm,0,0,0,g);
    const sm=new THREE.MeshLambertMaterial({color:0xe6edf3});add(new THREE.CylinderGeometry(.25,1.6,36,8),sm,P[0],P[1]+16,P[2],g);
    for(const s of [glow(X,0xffffff,8,.9,P[0],P[1]+35,P[2],1),glow(X,0xcfe2ff,90,.35,P[0]-20,h+30,cz,1)])s.material.fog=false;
    // 접힌 면: 6번 애비뉴(동, x=x1)·42번가(남, z=z1) 면에 어두운 사다리꼴 + 빛나는 접힌 선
    const dm=new THREE.MeshLambertMaterial({color:0x6a8aa8,transparent:true,opacity:.55,depthWrite:false}),lm2=new THREE.MeshLambertMaterial({color:0xf4f9fd,emissive:0xcfe2ff,fog:false});NIGHT.mats.push(lm2);
    const quad=(pts,m)=>{const p=[];for(const k of [0,1,2,0,2,3])p.push(...pts[k]);const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(p,3));q.computeVertexNormals();const o=new THREE.Mesh(q,m);o.material.side=THREE.DoubleSide;g.add(o)};
    const e=.25,ezA=z0+D*.3,ezB=z0+D*.55;quad([[x1+e,0,z0],[x1+e,0,ezA],[x1+e,h,ezB],[x1+e,h,z0]],dm);
    const sxA=x1-L*.32,sxB=x1-L*.1;quad([[x1,0,z1+e],[sxA,0,z1+e],[sxB,h-20,z1+e],[x1,h-20,z1+e]],dm);
    const line=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dx,dy,dz),o=add(new THREE.BoxGeometry(.5,l,.5),lm2,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,g);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx/l,dy/l,dz/l))};
    line([x1+e+.1,0,ezA],[x1+e+.1,h,ezB]);line([sxA,0,z1+e+.1],[sxB,h-20,z1+e+.1]);
    X.scene.add(g);X.addFar(g,(x0+x1)/2,cz,170,true)}}
  // ---------- 뉴욕 타임스 빌딩 ----------
  {const lm=X.LANDMARKS.find(l=>l.nyt&&l.b);window.__nyt=!!lm;if(lm){
    const [x0,z0,x1,z1]=lm.b.bb,h=lm.b.h,cx=(x0+x1)/2,cz=(z0+z1)/2,D=z1-z0,L=x1-x0,g=new THREE.Group(),CW=6,e=.2,Y0=9;
    // 트인 모서리: 네 모서리 양쪽 면에 막대 없는 유리 + X 철골(폭 6m)
    const km=nytCorner(),hh=h-Y0;
    for(const [px,pz] of [[x0,z0],[x1,z0],[x1,z1],[x0,z1]]){const sx=px===x0?1:-1,sz=pz===z0?1:-1;
      const a=facePlane(CW,hh,km);a.position.set(px+sx*CW/2,Y0+hh/2,pz-sz*e);a.rotation.y=sz>0?Math.PI:0;g.add(a);
      const b=facePlane(CW,hh,km);b.position.set(px-sx*e,Y0+hh/2,pz+sz*CW/2);b.rotation.y=sx>0?-Math.PI/2:Math.PI/2;g.add(b)}
    // 지붕 위 막대 가림막(16m, 모서리는 비움) + 기둥
    const [rc,rx]=X.cnv(64,128);rx.clearRect(0,0,64,128);rx.fillStyle='#ecece8';for(let k=0;k<128;k+=8)rx.fillRect(0,k,64,4);
    const rt=new THREE.CanvasTexture(rc);rt.wrapS=rt.wrapT=THREE.RepeatWrapping;const rm=new THREE.MeshLambertMaterial({map:rt,transparent:true,alphaTest:.5,side:THREE.DoubleSide});
    const SH=16,scr=(w,x,z,ry)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,SH),rm);p.material.map.repeat.set(1,SH/4);p.position.set(x,h+SH/2,z);p.rotation.y=ry;g.add(p)};
    scr(L-2*CW,cx,z0,0);scr(L-2*CW,cx,z1,0);scr(D-2*CW,x0,cz,Math.PI/2);scr(D-2*CW,x1,cz,Math.PI/2);
    const pm=new THREE.MeshLambertMaterial({color:0xb8bcc2}),pp=[];for(let x=x0+CW;x<=x1-CW+.1;x+=(L-2*CW)/6){pp.push([new THREE.BoxGeometry(.4,SH,.4),M4(x,h+SH/2,z0)],[new THREE.BoxGeometry(.4,SH,.4),M4(x,h+SH/2,z1)])}
    for(let z=z0+CW;z<=z1-CW+.1;z+=(D-2*CW)/3){pp.push([new THREE.BoxGeometry(.4,SH,.4),M4(x0,h+SH/2,z)],[new THREE.BoxGeometry(.4,SH,.4),M4(x1,h+SH/2,z)])}add(merge(pp),pm,0,0,0,g);
    // 마스트
    add(new THREE.CylinderGeometry(.35,1.1,91,8),new THREE.MeshLambertMaterial({color:0xc9cdd3}),cx,h+45.5,cz,g);glow(X,0xff3020,7,.85,cx,h+91,cz,1).material.fog=false;
    // 8번 애비뉴(서, x=x0) 쪽 주황 로비 + 신문 이름
    const om=new THREE.MeshLambertMaterial({color:0xb04818,emissive:0xff8a3c,emissiveIntensity:.05});NIGHT.mats.push(om);
    const lo=add(new THREE.PlaneGeometry(D-2*CW-2,7),om,x0-.3,3.5,cz,g);lo.rotation.y=-Math.PI/2;
    const mu=[];for(let z=z0+CW+1;z<=z1-CW-1;z+=2.5)mu.push([new THREE.BoxGeometry(.2,7,.15),M4(x0-.4,3.5,z)]);add(merge(mu),new THREE.MeshLambertMaterial({color:0x9aa0a8}),0,0,0,g);
    const [c,t]=X.cnv(1024,96);t.fillStyle='#d8dadd';t.fillRect(0,0,1024,96);t.fillStyle='#1a1a1a';t.font='bold 64px "Old English Text MT",UnifrakturMaguntia,Georgia,serif';t.textAlign='center';t.textBaseline='middle';t.fillText('The New York Times',512,52);
    const sg=add(new THREE.PlaneGeometry(D-2*CW-2,(D-2*CW-2)*96/1024),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c)}),x0-.35,8.2,cz,g);sg.rotation.y=-Math.PI/2;
    for(let i=0;i<4;i++)glow(X,0xff9a50,8,.5,x0-1.5,3.5,z0+CW+(D-2*CW)*(i+.5)/4,1);
    X.scene.add(g);X.addFar(g,cx,cz,150,true)}}
}}
/* ---- 2026-12-10 30 록펠러 플라자(맨해튼11, 사용자 선택 4안, 시안 docs/mockups/ny_rock.png) ----
   지도 건물(254m 덩어리)은 city.js h:45로 낮춰 받침으로 쓰고, 그 위에 얇은 판 모양 탑을 층층이 쌓는다(꼭대기 259m).
   연한 석회석 + 세로 줄무늬 창. 위로 갈수록 남북 폭·서쪽 끝이 계단처럼 줄어듦. 꼭대기 동쪽 끝 세로 지느러미,
   꼭대기 세 칸에 유리 난간 전망대, 동쪽(록펠러 플라자 길) 입구 위 금빛 조각판. 밤: 꼭대기 두 칸을 아래에서 비춤, 빨간 항공등 */
const rockMat=()=>BN.r||(BN.r=momaTex((x,y,W,H)=>{x.fillStyle='#ddd5c4';x.fillRect(0,0,W,H);
  for(let c=0;c<W;c+=13){x.fillStyle='#5c6470';x.fillRect(c+4,0,5,H);x.fillStyle='#ece6d8';x.fillRect(c+1,0,2,H);
    for(let r=0;r<H;r+=30){x.fillStyle='#cfc6b2';x.fillRect(c+4,r+22,5,8);if(Math.random()<.3){y.fillStyle='#ffe0a0';y.fillRect(c+4,r+2,5,19)}}}},0xffe0a8));
{const w3=CX.lmWall;CX.lmWall=(lm,X)=>{if(lm.rock30){if(lm.b)lm.b.noShop=1;return rockMat()}return w3(lm,X)}}
{const A8=null;CX.part=X=>{A8&&A8(X);
  const lm=X.LANDMARKS.find(l=>l.rock30&&l.b);window.__rock30=!!lm;if(!lm)return;
  const g=new THREE.Group(),P0=lm.b.h,add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
  const [bx0,bz0,bx1,bz1]=lm.b.bb,CZ=(bz0+bz1)/2,XE=bx1-5;
  const wm=rockMat(),cm=new THREE.MeshLambertMaterial({map:wm.map,emissive:0xc8beaa,emissiveIntensity:0});NIGHT.mats.push(cm);
  const roof=new THREE.MeshLambertMaterial({color:0xc9c1b0});
  // [아래, 위, 남북 반폭, 서쪽 끝(동쪽 끝에서 떨어진 거리), 동쪽 들여쓰기]
  const T=[[P0,120,18,112,0],[120,175,17,94,.6],[175,215,16,74,1.2],[215,238,14.5,52,1.8],[238,252,12,34,2.6],[252,259,9,20,3.4]];
  T.forEach(([y0,y1,hz,len,ins],i)=>{const m=i>=4?cm:wm,h=y1-y0,xe=XE-ins,xw=xe-len,xc=(xe+xw)/2,ym=(y0+y1)/2;
    let p=facePlane(len,h,m);p.position.set(xc,ym,CZ+hz);g.add(p);
    p=facePlane(len,h,m,.3);p.position.set(xc,ym,CZ-hz);p.rotation.y=Math.PI;g.add(p);
    p=facePlane(hz*2,h,m,.1);p.position.set(xe,ym,CZ);p.rotation.y=Math.PI/2;g.add(p);
    p=facePlane(hz*2,h,m,.6);p.position.set(xw,ym,CZ);p.rotation.y=-Math.PI/2;g.add(p);
    const r=add(new THREE.PlaneGeometry(len,hz*2),roof,xc,y1,CZ);r.rotation.x=-Math.PI/2;
    if(i>=3){ // 전망대 유리 난간(위 세 칸)
      const gm=new THREE.MeshLambertMaterial({color:0xcfe8f4,transparent:true,opacity:.45,depthWrite:false,side:THREE.DoubleSide});
      for(const [w,x,z,ry] of [[len,xc,CZ+hz,0],[len,xc,CZ-hz,0],[hz*2,xe,CZ,Math.PI/2],[hz*2,xw,CZ,Math.PI/2]]){const q=add(new THREE.PlaneGeometry(w,2.6),gm,x,y1+1.3,z);q.rotation.y=ry}}});
  // 꼭대기 동쪽 끝 세로 지느러미
  const fm=new THREE.MeshLambertMaterial({color:0xe6dfcf,emissive:0xc8beaa,emissiveIntensity:0});NIGHT.mats.push(fm);
  [[-6,9],[-3,12],[0,15],[3,12],[6,9]].forEach(([dz,h])=>add(new THREE.BoxGeometry(2.2,h,1.4),fm,XE-5,259+h/2,CZ+dz));
  glow(X,0xff3030,7,.9,XE-5,276,CZ,1).material.fog=false;
  for(const s of [glow(X,0xfff4dc,70,.45,XE-30,240,CZ,1),glow(X,0xfff4dc,45,.4,XE-12,262,CZ,1)])s.material.fog=false;
  // 동쪽 입구 위 금빛 조각판 + 어두운 입구
  const gold=new THREE.MeshLambertMaterial({color:0xc9a24a,emissive:0xffc860,emissiveIntensity:0});NIGHT.mats.push(gold);
  add(new THREE.BoxGeometry(.6,5,14),gold,bx1+.3,11.5,CZ);
  add(new THREE.BoxGeometry(.4,8,9),new THREE.MeshLambertMaterial({color:0x2c2a30}),bx1+.2,4,CZ);
  glow(X,0xffd890,14,.55,bx1+2,6,CZ,1);
  X.scene.add(g);X.addFar(g,XE-60,CZ,180,true)}}
/* ---- 2026-12-10 FIVE LADIES 버거집(맨해튼11, 사용자 선택 4안, 시안 docs/mockups/ny_fiveladies.png) ----
   6번 애비뉴 서쪽 37~38번가 모퉁이(실제 버거 체인 자리, 이름은 지어냄). 지도 남쪽 끝 38번가 바로 밖 4층 건물(지도 2446번 등) 북쪽 면(38번가 쪽)과
   동쪽 면(6번 애비뉴 쪽) 1층에: 어두운 간판 띠 + 빨간 FIVE LADIES, 통유리 안 빨강·흰 체크무늬·OPEN 네온, 문 위 빨간 차양.
   밤: 간판·가게 안이 빛나고 보도에 불빛. 가게 앞 줄 선 손님 4명(MoMA 줄과 같은 사람 모양), 한 명은 체크무늬 종이봉투 */
{const A9=null;CX.part=X=>{A9&&A9(X);
  const XE=103,ZN=1017,X0=85.5,g=new THREE.Group(),add=(geo,m,x,y,z,ry)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.y=ry||0;g.add(o);return o};
  if(!X.inBuilding(94,1020,.1)){window.__fl=0;return}window.__fl=1;
  // 간판
  const [sc,st]=X.cnv(1024,96);st.fillStyle='#1d1a1c';st.fillRect(0,0,1024,96);st.font='900 70px "Arial Black",Arial,sans-serif';st.textAlign='center';st.textBaseline='middle';st.fillStyle='#e0281e';st.fillText('FIVE LADIES',512,52);
  const [se,sx]=X.cnv(1024,96);sx.fillStyle='#000';sx.fillRect(0,0,1024,96);sx.font='900 70px "Arial Black",Arial,sans-serif';sx.textAlign='center';sx.textBaseline='middle';sx.fillStyle='#ff5040';sx.fillText('FIVE LADIES',512,52);
  const sm=new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(sc),emissive:0xffffff,emissiveMap:new THREE.CanvasTexture(se),emissiveIntensity:0});NIGHT.mats.push(sm);
  // 가게 유리(안쪽 흰 벽·체크무늬 아랫벽·OPEN 네온·포스터)
  const glass=w=>{const W=Math.round(w*32),[c,x]=X.cnv(W,128);x.fillStyle='#f1ece4';x.fillRect(0,0,W,128);x.fillStyle='#c8c2b8';x.fillRect(0,34,W,3);
    for(let i=0;i*8<W;i++)for(let j=0;j<6;j++){x.fillStyle=(i+j)%2?'#f6f2ea':'#d42a2a';x.fillRect(i*8,80+j*8,8,8)}
    for(let k=0;k<W;k+=W/3){x.fillStyle='#8d9298';x.fillRect(k,0,4,128)}x.fillRect(0,0,W,4);x.fillRect(0,124,W,4);
    for(const ox of [.2,.75]){const cx=W*ox;x.fillStyle='#1a1a1a';x.beginPath();x.ellipse(cx,20,22,10,0,0,7);x.fill();x.strokeStyle='#ff3a2a';x.lineWidth=3;x.stroke();x.fillStyle='#ff6a50';x.font='bold 12px Arial';x.textAlign='center';x.fillText('OPEN',cx,25)}
    x.fillStyle='#d42a2a';x.fillRect(W*.42,44,46,26);x.fillStyle='#f6f2ea';x.fillRect(W*.42+3,47,40,20);x.fillStyle='#c01a1a';x.font='bold 8px Arial';x.textAlign='left';x.fillText('BEST BURGER',W*.42+5,60);
    return new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c),emissive:0xfff0d8,emissiveMap:new THREE.CanvasTexture(c),emissiveIntensity:0})};
  const gN=glass(XE-X0-1.2),gE=glass(13);NIGHT.mats.push(gN,gE);
  const wN=XE-X0;add(new THREE.PlaneGeometry(wN-.6,.95*1.7),sm,X0+wN/2,4.4,ZN-.25,Math.PI);
  add(new THREE.PlaneGeometry(wN-1.2,3.4),gN,X0+wN/2,1.9,ZN-.22,Math.PI);
  add(new THREE.PlaneGeometry(13,1.6),sm,XE+.25,4.4,ZN+7.2,Math.PI/2);
  add(new THREE.PlaneGeometry(13,3.4),gE,XE+.22,1.9,ZN+7.2,Math.PI/2);
  // 문 위 빨간 차양(북쪽 면 동쪽 끝)
  const aw=new THREE.MeshLambertMaterial({color:0xc4221a});const a=add(new THREE.BoxGeometry(3,.15,1.4),aw,XE-2.6,3.6,ZN-.7);a.rotation.x=-.25;
  add(new THREE.BoxGeometry(3,.08,.05),new THREE.MeshLambertMaterial({color:0xffffff}),XE-2.6,3.43,ZN-1.38);
  glow(X,0xffe2b0,16,.5,X0+wN/2,.3,ZN-3,1);glow(X,0xff5040,12,.35,X0+wN/2,4.4,ZN-1,1);
  // 줄 선 손님 4명(문 서쪽으로), 맨 끝 사람은 체크무늬 봉투
  if(MOMA.q&&!MOMA.ped){for(let i=0;i<4;i++){const r=((i*7919+13)%97)/97;MOMA.q.push({x:XE-4.2-i*.8+(r-.5)*.15,z:ZN-1.8-(i%2)*.15,h:Math.PI/2+(i%3-1)*.25,ph:r,phone:i===1,hand:0})}
    const [bc,bx]=X.cnv(16,16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){bx.fillStyle=(i+j)%2?'#f6f2ea':'#d42a2a';bx.fillRect(i*4,j*4,4,4)}const bt=new THREE.CanvasTexture(bc);bt.magFilter=THREE.NearestFilter;
    add(new THREE.BoxGeometry(.3,.34,.16),new THREE.MeshLambertMaterial({map:bt}),XE-4.2-3*.8,.62,ZN-1.8-.15-.32)}
  X.scene.add(g);X.addFar(g,94,ZN,120,true)}}
/* ---- 2026-12-10 원 밴더빌트(맨해튼12, 사용자 선택 4안, 시안 docs/mockups/ny_vand.png, 사진 ny_vand_ref) ----
   그랜드 센트럴 서쪽 42~43번가(지도 건물 427m 덩어리). city.js h:30으로 낮춰 받침으로 쓰고, 그 위에 위로 갈수록 좁아지는
   네 유리 기둥을 높이를 달리해 맞물려 세움(지붕 397m) + 첨탑(427m). 유리 + 층마다 연한 테라코타 띠.
   위쪽 전망대 SUMMIT 유리 상자, 밴더빌트 애비뉴(동) 쪽 1층 유리 입구. 밤: 창 불빛, 전망대·입구가 따뜻하게 빛남, 첨탑 흰빛, 빨간 항공등 */
const ovMat=()=>BN.v||(BN.v=momaTex((x,y,W,H)=>{const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'#7c8798');g.addColorStop(.5,'#9aa6b6');g.addColorStop(1,'#76808f');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let r=0;r<H;r+=32){x.fillStyle='#d6bfa2';x.fillRect(0,r,W,5);for(let c=0;c<W;c+=16){x.fillStyle='rgba(40,48,62,.35)';x.fillRect(c,r+5,1.5,27);if(Math.random()<.45){y.fillStyle=Math.random()<.3?'#fff2cc':'#f0c070';y.fillRect(c+2,r+7,12,22)}}}},0xffe0a8));
{const w4=CX.lmWall;CX.lmWall=(lm,X)=>{if(lm.ov){if(lm.b)lm.b.noShop=1;return ovMat()}return w4(lm,X)}}
{const A11=null;CX.part=X=>{A11&&A11(X);
  const lm=X.LANDMARKS.find(l=>l.ov&&l.b);window.__ov=!!lm;if(!lm)return;
  const [x0,z0,x1,z1]=lm.b.bb,P0=lm.b.h,cx=(x0+x1)/2,cz=(z0+z1)/2,g=new THREE.Group(),wm=ovMat(),
    add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o},roof=new THREE.MeshLambertMaterial({color:0x8a919c});
  // 네모 뿔대(위가 좁은 기둥): 아래 반폭 hx·hz, 위는 비율 t, 중심 이동 ox·oz
  const frust=(y0,y1,hx,hz,t,ox,oz)=>{const h=y1-y0,geo=new THREE.CylinderGeometry(Math.SQRT2*t,Math.SQRT2,h,4,1,true,Math.PI/4),uv=geo.attributes.uv,per=(hx+hz)*4*(1+t)/2;
    for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*per/32,uv.getY(i)*h/48);
    const o=add(geo,wm,cx+ox,(y0+y1)/2,cz+oz);o.scale.set(hx,1,hz);
    const r=add(new THREE.PlaneGeometry(hx*2*t,hz*2*t),roof,cx+ox,y1,cz+oz);r.rotation.x=-Math.PI/2};
  const hx=(x1-x0)/2-3,hz=(z1-z0)/2-3;
  frust(P0,150,hx,hz,.8,-2,2);frust(P0,262,hx*.84,hz*.84,.62,2,-1);frust(P0,345,hx*.62,hz*.62,.55,-1,0);frust(P0,397,hx*.38,hz*.38,.5,1,0);
  // 첨탑 + 항공등 + 밤 흰빛
  const sm=new THREE.MeshLambertMaterial({color:0xe6ebf0,emissive:0xffffff,emissiveIntensity:0});NIGHT.mats.push(sm);
  add(new THREE.CylinderGeometry(.3,1.2,30,8),sm,cx+1,412,cz);
  glow(X,0xff3030,7,.9,cx+1,428,cz,1).material.fog=false;glow(X,0xffffff,30,.5,cx+1,410,cz,1).material.fog=false;
  // 전망대 SUMMIT: 세 번째 기둥 위쪽(300~312m)을 둘러싼 유리 상자
  {const yS=300,f=(yS-P0)/(345-P0),w=hx*.62*(1-f*.45)+1.5,d=hz*.62*(1-f*.45)+1.5;
    const gm=new THREE.MeshLambertMaterial({color:0x9fc0d4,emissive:0xffd08c,emissiveIntensity:0,transparent:true,opacity:.75,depthWrite:false});NIGHT.mats.push(gm);
    add(new THREE.BoxGeometry(w*2,12,d*2),gm,cx-1,yS+6,cz);
    const fm=new THREE.MeshLambertMaterial({color:0xb8c4ce});add(new THREE.BoxGeometry(w*2+.6,.6,d*2+.6),fm,cx-1,yS+12.3,cz);add(new THREE.BoxGeometry(w*2+.6,.6,d*2+.6),fm,cx-1,yS,cz);
    glow(X,0xffd08c,60,.4,cx-1,yS+6,cz,1).material.fog=false}
  // 밴더빌트 애비뉴(동) 쪽 1층 유리 입구 + 위 테라코타 띠
  {const em=new THREE.MeshLambertMaterial({color:0xa8c4d4,emissive:0xffdca0,emissiveIntensity:0});NIGHT.mats.push(em);
    add(new THREE.BoxGeometry(.4,8,26),em,x1+.2,4,cz);add(new THREE.BoxGeometry(.8,.8,28),new THREE.MeshLambertMaterial({color:0xc8b49a}),x1+.4,8.4,cz);
    for(let k=-13;k<=13;k+=3.25)add(new THREE.BoxGeometry(.5,8,.2),roof,x1+.45,4,cz+k);
    glow(X,0xffd890,18,.5,x1+3,4,cz,1)}
  X.scene.add(g);X.addFar(g,cx,cz,240,true)}}
/* ---- 2026-12-10 42가–브라이언트 파크역 입구(맨해튼12, 사용자 선택 2 "실제 위치에 역 입구") ----
   실제: 6번 애비뉴·40번가 네 모퉁이 계단(북서는 건물 안이라 뺌) + 6번 애비뉴 서쪽 39~40번가 사이 엘리베이터(레지던스 인 바로 북쪽).
   모양은 엔진 지하철 입구와 같은 초록 난간·초록 둥근 등. 엘리베이터는 같은 초록 틀의 유리 상자 */
{const A10=null;CX.part=X=>{A10&&A10(X);
  const g=new THREE.Group(),add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
  const sub=new THREE.MeshLambertMaterial({color:0x1f6b45,emissive:0x06180f}),globe=new THREE.MeshBasicMaterial({color:0xa8ffc0}),hole=new THREE.MeshLambertMaterial({color:0x0c0a10});
  let n=0;
  const stair=(ux,uz,sz)=>{if(X.inBuilding(ux,uz,1))return;n++;   // sz: 입구가 열린 쪽 반대(엔진과 같음)
    for(const e of [-.85,.85])add(new THREE.BoxGeometry(.12,1.05,3.4),sub,ux+e,.52,uz);
    add(new THREE.BoxGeometry(1.82,1.05,.12),sub,ux,.52,uz+sz*1.7);add(new THREE.BoxGeometry(1.6,.02,3.2),hole,ux,.03,uz);
    for(const e of [-.85,.85]){add(new THREE.CylinderGeometry(.04,.04,1.5,6),sub,ux+e,1.45,uz-sz*1.7);add(new THREE.SphereGeometry(.2,10,8),globe,ux+e,2.3,uz-sz*1.7)}};
  stair(105.2,861.5,1);stair(131,861.5,1);stair(131,839.5,-1);
  {const ex=105.4,ez=897;if(!X.inBuilding(ex,ez,1)){n++;   // 엘리베이터: 초록 틀 유리 상자 + 지붕 + 둥근 등 하나
    const gl=new THREE.MeshLambertMaterial({color:0x9cc4c8,transparent:true,opacity:.45,depthWrite:false});
    add(new THREE.BoxGeometry(1.9,2.6,1.9),gl,ex,1.3,ez);
    for(const [a,b] of [[-.95,-.95],[.95,-.95],[-.95,.95],[.95,.95]])add(new THREE.BoxGeometry(.1,2.7,.1),sub,ex+a,1.35,ez+b);
    add(new THREE.BoxGeometry(2.1,.18,2.1),sub,ex,2.75,ez);add(new THREE.SphereGeometry(.2,10,8),globe,ex+.6,3.05,ez-.95)}}
  window.__subEnt=n;X.scene.add(g);X.addFar(g,118,870,120,true)}}
/* ---- 2026-12-11 걸어 들어가는 실내(맨해튼14, 사용자 선택: 레지던스 인 3안 · 그랜드 센트럴 3안, docs/decisions.md 맨 아래) ----
   엔진 X.walkIn(쓰는 법 docs/HANDOFF.md "어려운 일 14")으로 문을 열고 안을 꾸민다. 시안 docs/mockups/ny_walkin_ri.png·ny_walkin_gct.png
   레지던스 인: 6번 애비뉴(동쪽) 통유리 문 → 로비(마호가니 벽, 크림 대리석 바닥, 키오스크·가죽 의자, 오른쪽 프런트 + 검은 스카이라인 벽, 직원 2·금색 벨 카트·꽃)
               → 슬레이트 벽 BREAKFAST 문 → 조식실(식탁 3·빨간 의자, 체리색 카운터 + 은색 보온 그릇, 파랑·크림 접시 벽, 손님 2)
   그랜드 센트럴: 42번가(남쪽) 문 셋 → 앞 홀 → 대합실(84×37m, 둥근 초록 천장 38m + 금색 별자리, 동·서 아치 창 3개씩, 서쪽 대리석 계단 + 성조기,
               가운데 안내 부스 4면 금시계, 남쪽 벽 전광판, 오가는 사람 40, 낮 빛줄기). 밤: 창이 어두워지고 별자리·시계·등이 금빛 */
CX.noShop=(CX.noShop||[]).concat([[739,614]]);   // 그랜드 센트럴 1층에 엔진 기본 상점을 붙이지 않음(42번가 문을 가림)
const WIN={},wiLW=(e,u,s)=>[e.x+u*e.nz-s*e.nx,e.z-u*e.nx-s*e.nz],wiLH=(e,du,ds)=>Math.atan2(du*e.nz-ds*e.nx,-du*e.nx-ds*e.nz);
const wiQuads=qs=>{const p=[],n=[],a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();   // 네 점(u,y,s) 판 여러 장 → 모양 하나
  for(const q of qs){const v=q.map(t=>new THREE.Vector3(t[0],t[1],-t[2]));a.subVectors(v[1],v[0]);b.subVectors(v[2],v[0]);c.crossVectors(a,b).normalize();for(const i of [0,1,2,0,2,3]){p.push(v[i].x,v[i].y,v[i].z);n.push(c.x,c.y,c.z)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));return g};
const wiCrowd=(X,n,seed,f)=>{const CR=X.pedCrowd&&X.pedCrowd(n,f?{plain:1}:{});if(!CR)return null;let sd=seed;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;   // 길 행인과 같은 생김새(X.pedCrowd), 자세는 여기서 씀. f(i,L,PB): 생김새 직접 정하기
  for(let i=0;i<n;i++)CR.look(i,rnd,f&&((L,P)=>f(i,L,P)));CR.done();const ms=CR.M;for(const k in ms)ms[k].renderOrder=-.8;   // -0.8: 벽 가림 판보다 먼저 그려야 문 밖에서 보임
  const O=new THREE.Object3D(),C=new THREE.Object3D(),M=new THREE.Matrix4();
  const put=(i,x,z,h,sw,sit,y0)=>{O.position.set(x,(sit?-.39:0)+(y0||0),z);O.rotation.set(0,h,0);O.updateMatrix();const part=(m,px,py,rx)=>{C.position.set(px,py,0);C.rotation.set(rx,0,0);C.updateMatrix();M.multiplyMatrices(O.matrix,C.matrix);m.setMatrixAt(i,M)};
    part(ms.torso,0,.86,0);part(ms.head,0,1.62,0);if(sit){part(ms.legL,-.1,.86,-1.45);part(ms.legR,.1,.86,-1.45);part(ms.armL,-.29,1.44,-.45);part(ms.armR,.29,1.44,-.45)}
    else{part(ms.legL,-.1,.86,sw);part(ms.legR,.1,.86,-sw);part(ms.armL,-.29,1.44,-sw*.8);part(ms.armR,.29,1.44,sw*.8)}};
  let vis=true;return {rnd,put,show:v=>{if(v===vis)return;vis=v;for(const k in ms)ms[k].visible=v},flush:()=>{for(const k in ms)ms[k].instanceMatrix.needsUpdate=true}}};
const wiStu=(X,n,seed)=>(X.stuCrowd&&X.stuCrowd(n,seed))||wiCrowd(X,n,seed);   // 학교 학생: 학생 조연 모델(index.html stuCrowd, 2026-12-15 학생들2). 못 쓰면(?stu=0·?kay=0) 예전 행인 모양
const wiTex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};
{const A7=CX.afterLandmarks;CX.afterLandmarks=X=>{A7&&A7(X);if(!X.walkIn)return;WIN.X=X;
  /* ===== 레지던스 인 로비 + 조식실 ===== */
  {const ri=X.LANDMARKS.find(l=>l.resinn&&l.b);if(ri){const e={x:102.45+.12,z:RI_Z,nx:1,nz:0};WIN.ri=e;
    const MAH=0x7a3320,MAH2=0x8a3b1e,GOLD=0xc9a646;
    X.walkIn({name:'resinn',x:e.x,z:e.z,nx:1,nz:0,w:10.4,d:14.5,gh:3.6,h:3.6,counter:false,tables:false,
      k:{wall:MAH,wallE:0x2e1209,floor:0x4a4640,floorE:0x2c2822,ceil:0xb4b4b2,ceilE:0x3a3a38,frame:0x3a3c40},
      rooms:[{u:0,s:14.5,w:10.4,d:8,h:3.6,door:{at:0,hw:1.4,h:2.6},k:{wall:0x2f3f42,wallE:0x121a1c,floor:0x4a4844,floorE:0x2a2826,ceil:0xb4b4b2,ceilE:0x3a3a38}}],
      build(A){const {bx,pl,mesh}=A;
        for(let s=.6;s<14.4;s+=1.1)bx(5.16,1.8,s,.04,3.6,.05,0x5a2414);   // 오른쪽 벽 마호가니 판 줄눈
        // 프런트 뒤 검은 벽 + 회색 스카이라인
        mesh(new THREE.PlaneGeometry(7.8,3.3).rotateY(-Math.PI/2).translate(5.13,1.65,-9.5),new THREE.MeshLambertMaterial({map:wiTex(512,216,(x,W,H)=>{x.fillStyle='#2b2d31';x.fillRect(0,0,W,H);x.fillStyle='#c4c9cd';x.beginPath();x.moveTo(0,H);
          const sky=[[0,.62],[.05,.5],[.1,.58],[.15,.34],[.19,.34],[.2,.1],[.21,.34],[.26,.42],[.32,.26],[.35,.2],[.37,.26],[.42,.5],[.5,.4],[.55,.55],[.62,.3],[.66,.3],[.7,.52],[.78,.44],[.86,.6],[.93,.6],[1,.66]];for(const [a,b] of sky)x.lineTo(a*W,b*H);x.lineTo(W,H);x.fill();
          x.fillStyle='rgba(40,42,48,.5)';for(let i=0;i<120;i++)x.fillRect(Math.random()*W,H*.4+Math.random()*H*.6,3,4)}),emissive:0x181818}));
        bx(2.75,.55,9.4,1.1,1.1,6.4,MAH2,0x30120a,1);bx(2.75,1.13,9.4,1.25,.07,6.55,0xe8dfd0,0x1a1814);   // 프런트 데스크 + 크림 상판
        mesh(new THREE.PlaneGeometry(2.2,.32).rotateY(-Math.PI/2).translate(2.18,.8,-9.4),new THREE.MeshBasicMaterial({map:wiTex(256,40,(x,W,H)=>{x.fillStyle='#8a3b1e';x.fillRect(0,0,W,H);x.fillStyle='#e0c060';x.font='bold 26px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('FRONT DESK',W/2,H/2+1)})}));
        for(const [s,c] of [[6.9,0xff8a5a],[11.9,0xf07fb0]]){bx(2.7,1.3,s,.2,.28,.2,0xd9632b);pl(new THREE.SphereGeometry(.2,8,6).translate(2.7,1.58,-s),c,0x301008)}   // 꽃
        for(const [u,s] of [[.85,9.65],[1.55,9.65],[.85,10.15],[1.55,10.15]])bx(u,1,s,.05,1.9,.05,GOLD,0x2a1c04);   // 금색 벨 카트
        bx(1.2,1.92,9.9,.8,.06,.6,GOLD,0x2a1c04);bx(1.2,.2,9.9,.78,.1,.58,0x6b3b22,0,1);bx(1.2,1.6,9.9,.75,.04,.04,GOLD);bx(1.2,.5,9.9,.5,.5,.35,0x2a3a5a);
        bx(-4.6,.68,4.5,.6,1.35,.6,0x1e1b1a,0,1);bx(-4.6,1.55,4.5,.5,.4,.45,0x3a6ea8,0x1a3050);   // 키오스크
        for(const s of [7.2,9.6]){bx(-4.35,.22,s,.9,.45,.9,0x1e1b1a,0,1);bx(-4.68,.72,s,.25,.6,.9,0x241f1d)}bx(-3.25,.28,8.4,.7,.55,.6,0x6b3b22,0,1);   // 가죽 의자·탁자
        // 칸막이(로비 쪽 면) 슬레이트 + BREAKFAST 글자 + TV
        pl(new THREE.PlaneGeometry(3.8,3.6).translate(-3.3,1.8,-14.47),0x2f3f42,0x121a1c);pl(new THREE.PlaneGeometry(3.8,3.6).translate(3.3,1.8,-14.47),0x2f3f42,0x121a1c);pl(new THREE.PlaneGeometry(2.8,1).translate(0,3.1,-14.47),0x2f3f42,0x121a1c);
        bx(-3.3,.25,14.44,3.8,.5,.03,0xcfc3b0);bx(3.3,.25,14.44,3.8,.5,.03,0xcfc3b0);
        mesh(new THREE.PlaneGeometry(2.2,.34).translate(0,2.95,-14.44),new THREE.MeshBasicMaterial({map:wiTex(256,40,(x,W,H)=>{x.fillStyle='#2f3f42';x.fillRect(0,0,W,H);x.fillStyle='#e6dcc4';x.font='bold 26px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('BREAKFAST',W/2,H/2+1)})}));
        bx(-2.7,2.5,14.42,1,.6,.05,0x111111);bx(-2.7,2.5,14.39,.9,.5,.01,0x3d7fc4,0x2a5aa0);
        // 조식실: 식탁 3·빨간 의자, 안쪽 크림 벽 + 파랑·크림 접시 장식, 체리색 카운터 + 은색 보온 그릇 + 과일
        for(const [u,s] of [[-2.6,17.2],[2.6,17.2],[-2.6,19.4]]){bx(u,.75,s,1,.06,1,0x6b3b22,0,1);bx(u,.37,s,.1,.72,.1,0x222222);for(const du of [-.75,.75])bx(u+du,.24,s,.4,.48,.4,0x8a2f1c,0x100402,1)}
        pl(new THREE.PlaneGeometry(10.4,3.6).translate(0,1.8,-22.43),0xc4b9a2,0x403a30);
        const PC=[0xe6ddc4,0x8fb8de,0x1f4fb0,0xe6ddc4,0x8fb8de];let i=0;for(let u=-4.6;u<4.6;u+=.62)for(let y=1.7;y<3.3;y+=.55){const c=u>1.2?PC[2+(i%2)]:PC[(i*7)%5];i++;bx(u+.24,y+.21,22.41,.48,.42,.02,c,0x0c0c0c)}
        bx(0,.46,21.95,6.8,.92,.9,0x8a2f1c,0x300c06,1);bx(0,.95,21.95,6.9,.06,.95,0x1f2622);for(let u=-2.9;u<3.1;u+=.95){bx(u,1.1,21.95,.64,.26,.45,0xc9ccce,0x2a2c2e);bx(u,1.25,21.95,.08,.05,.08,GOLD)}
        bx(3.75,1,21.9,.7,.14,.6,0xc9a24a,0,1);for(const [du,c] of [[-.15,0xb8242a],[.15,0xe3c23a],[0,0xb8242a]])pl(new THREE.SphereGeometry(.12,8,6).translate(3.75+du,1.15,-21.9+du),c,0x200000)}});
    WIN.riMk=()=>{const P=wiCrowd(X,4,11);if(P){WIN.riP=P;const h0=wiLH(e,-1,0),h1=wiLH(e,1,0);   // 프런트 직원 2(로비 쪽을 봄) + 조식 손님 2(앉음)
      for(const [i,u,s,h,sit] of [[0,3.9,8,h0,0],[1,3.9,10.8,h0,0],[2,-3.35,17.2,h1,1],[3,1.85,17.2,h1,1]]){const [x,z]=wiLW(e,u,s);P.put(i,x,z,h,0,sit)}P.flush()}}}}   // 엔진 사람 묶음은 명소를 만든 뒤에 준비되므로 첫 프레임에 만든다
  /* ===== 그랜드 센트럴 대합실 ===== */
  {const gc=X.LANDMARKS.find(l=>l.gct&&l.b);if(gc){const e={x:738.8,z:657.9+.12,nx:-.007,nz:1};WIN.gc=e;
    const SC=32.5,HW=18.5,VY=24,VH=13.5,STONE=0xb39f7c,STE=0x1a150c,FL=0x655b4a,GOLD=0xc9a646;
    const winM=new THREE.MeshLambertMaterial({color:0xbcd0dc,emissive:0x8fa3ad,side:THREE.DoubleSide}),starM=new THREE.MeshBasicMaterial({color:0xd8c27a}),
      beamM=new THREE.MeshBasicMaterial({color:0xfff4d0,transparent:true,opacity:.14,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}),clockM=new THREE.MeshLambertMaterial({color:0xf4efe0,emissive:0x8a8470});
    WIN.gcM={winM,starM,beamM,clockM};
    X.walkIn({name:'gct',x:e.x,z:e.z,nx:e.nx,nz:e.nz,w:64,d:14,h:16,front:'doors',doorH:4.5,doors:[{u:-26,hw:1.6},{u:0,hw:2},{u:26,hw:1.6}],bare:true,
      k:{wall:STONE,wallE:STE,floor:FL,floorE:0x161208,ceil:0x8a7a5c,ceilE:0x14100a},
      rooms:[{u:0,s:14,w:84,d:37,h:38,door:[{at:-20,hw:3,h:7},{at:0,hw:4,h:8},{at:20,hw:3,h:7}],bare:true,k:{ceil:0x3f5e53,ceilE:0}}],
      build(A){const {bx,pl,mesh,block}=A,Q=[],Q2=[];
        for(let u=-42,i=0;u<42;u+=4,i++)for(let s=14,j=0;s<51;s+=4,j++)if((i+j)&1)Q.push([[u,.04,s],[u+4,.04,s],[u+4,.04,Math.min(51,s+4)],[u,.04,Math.min(51,s+4)]]);   // 대리석 바닥 바둑판
        for(let u=-30,i=0;u<32;u+=4,i++)for(let s=0,j=0;s<14;s+=4,j++)if((i+j)&1)Q2.push([[u,.04,s],[u+4,.04,s],[u+4,.04,Math.min(14,s+4)],[u,.04,Math.min(14,s+4)]]);
        pl(wiQuads(Q),0x716652,0x161208);pl(wiQuads(Q2),0x716652,0x161208);
        // 둥근 초록 천장(동서로 긴 반원통) — 벽 꼭대기 24m에서 37.6m까지
        const N=18,VP=a=>[SC-Math.cos(a)*HW,VY+Math.sin(a)*VH],col=new THREE.Color();
        for(let k=0;k<N;k++){const a0=Math.PI*k/N,a1=Math.PI*(k+1)/N,[s0,y0]=VP(a0),[s1,y1]=VP(a1);col.setHex(0x4f7466).multiplyScalar(.85+.15*Math.sin((a0+a1)/2));pl(wiQuads([[[-42,y0,s0],[42,y0,s0],[42,y1,s1],[-42,y1,s1]]]),col.getHex(),0x0a120f)}
        bx(0,VY-.3,14.5,84,.6,1,0xc2ad88,STE);bx(0,VY-.3,50.5,84,.6,1,0xc2ad88,STE);   // 천장 받침 띠
        // 금색 별(작은 마름모) + 별자리 선
        const SQ=[];let sd=7;const r=()=>(sd=(sd*16807)%2147483647)/2147483647,on=(a,u,d)=>{const [s,y]=VP(a);return [u,y-d*Math.sin(a),s+d*Math.cos(a)]};   // d: 천장에서 안쪽으로
        for(let k=0;k<220;k++){const a=.25+r()*(Math.PI-.5),u=-40+r()*80,z=.28+r()*.22,p=on(a,u,.08);SQ.push([[p[0]-z,p[1],p[2]],[p[0],p[1]-z*Math.sin(a),p[2]+z*Math.cos(a)],[p[0]+z,p[1],p[2]],[p[0],p[1]+z*Math.sin(a),p[2]-z*Math.cos(a)]])}
        for(const L of [[[1.0,-30],[1.15,-26],[1.3,-29],[1.5,-22],[1.62,-18]],[[1.9,8],[2.05,13],[2.2,10],[2.3,16]],[[.7,20],[.85,25],[1.0,23],[1.1,30],[.95,34]]])
          for(let k=0;k<L.length-1;k++){const p=on(L[k][0],L[k][1],.1),q=on(L[k+1][0],L[k+1][1],.1);SQ.push([[p[0],p[1]-.07,p[2]],[q[0],q[1]-.07,q[2]],[q[0],q[1]+.07,q[2]],[p[0],p[1]+.07,p[2]]])}
        mesh(wiQuads(SQ),starM);
        // 동·서 끝 벽 큰 아치 창 3개씩(창살) + 서쪽 대리석 계단 + 성조기
        const arch=new THREE.Shape();arch.moveTo(-3.6,10);arch.lineTo(3.6,10);arch.lineTo(3.6,25);arch.absarc(0,25,3.6,0,Math.PI,false);arch.lineTo(-3.6,10);
        for(const sg of [-1,1])for(const so of [-10,0,10]){const g=new THREE.ShapeGeometry(arch,10).rotateY(-sg*Math.PI/2).translate(sg*41.94,0,-(SC+so));mesh(g,winM);
          for(let k=-2;k<=2;k++)bx(sg*41.9,18.8,SC+so+k*1.4,.1,17.6,.12,0x4a3c26);for(let y=13;y<27;y+=3)bx(sg*41.9,y,SC+so,.1,.12,7.2,0x4a3c26)}
        for(const so of [-30,-10,10,30])for(const [s,f] of [[14.06,1],[50.94,-1]]){mesh(new THREE.PlaneGeometry(10,8).rotateY(f>0?Math.PI:0).translate(so,17.5,-s),winM);   // 긴 벽 위쪽 창
          for(let k=-2;k<=2;k++)bx(so+k*2.5,17.5,s+f*.04,.12,8,.08,0x4a3c26);bx(so,13.4,s+f*.4,10.6,.25,.8,0xc2ad88,STE)}
        for(const [s,f] of [[14,1],[51,-1]])bx(0,9.25,s+f*.6,84,.5,1.2,0xc2ad88,STE);for(const sg of [-1,1])bx(sg*41.4,9.25,SC,1.2,.5,37,0xc2ad88,STE);   // 발코니 띠
        for(const so of [-30,-10,10,30])pl(new THREE.PlaneGeometry(5,4.6).translate(so,2.3,-50.95),0x6a5638,0x0a0804);   // 북쪽 벽 매표 창구 자리(어두운 아치 문)
        for(let k=0;k<8;k++){const L=11-k*1.3;bx(-42+L/2,(k+.5)*.45,SC,L,.45,16,0xe6dcc8,0x1c1a16)}bx(-41,3.9,SC,2,.6,16.4,0xd8ccb4,0x1a1712);for(const sg of [-1,1])bx(-37,1.9,SC+sg*8.2,10,.9,.4,0xd8ccb4);block(-42,-30.6,SC-8.4,SC+8.4);
        mesh(new THREE.PlaneGeometry(10,6.6).rotateY(Math.PI/2).translate(-41.5,16.5,-SC),new THREE.MeshLambertMaterial({side:THREE.DoubleSide,emissive:0x303030,map:wiTex(190,100,(x,W,H)=>{for(let k=0;k<13;k++){x.fillStyle=k%2?'#f2f2f2':'#b22234';x.fillRect(0,k*H/13,W,H/13+1)}x.fillStyle='#3c3b6e';x.fillRect(0,0,W*.4,H*7/13);x.fillStyle='#fff';for(let a=0;a<5;a++)for(let b=0;b<6;b++)x.fillRect(6+b*12,5+a*10,3,3)})}));
        // 가운데 안내 부스 + 4면 금시계
        pl(new THREE.CylinderGeometry(2.6,2.6,2.4,8).translate(0,1.2,-SC),0xb89f72,0x1a140c);pl(new THREE.CylinderGeometry(2.63,2.63,.9,8).translate(0,1.55,-SC),0x3a3428,0x0c0a06);
        pl(new THREE.CylinderGeometry(2.8,2.8,.22,8).translate(0,2.5,-SC),GOLD,0x3a2a08);pl(new THREE.CylinderGeometry(.18,.22,1.5,8).translate(0,3.35,-SC),GOLD,0x3a2a08);
        pl(new THREE.SphereGeometry(.75,14,10).translate(0,4.5,-SC),GOLD,0x4a3410);pl(new THREE.SphereGeometry(.2,8,6).translate(0,5.4,-SC),GOLD,0x4a3410);block(-2.9,2.9,SC-2.9,SC+2.9);
        const cf=new THREE.CircleGeometry(.52,20);for(let k=0;k<4;k++)mesh(cf.clone().translate(0,0,.7).rotateY(k*Math.PI/2).translate(0,4.5,-SC),clockM);
        // 남쪽 벽 전광판(검은 판 + 주황 줄)
        const bt=new THREE.MeshBasicMaterial({map:wiTex(512,112,(x,W,H)=>{x.fillStyle='#111';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.font='bold 16px Arial';x.fillText('TRACK   DESTINATION         DEPARTS',12,18);x.fillStyle='#ffb42a';
          const D=['NEW HAVEN','STAMFORD','POUGHKEEPSIE','CROTON-HARMON','WASSAIC','NEW CANAAN'];for(let k=0;k<5;k++){x.fillRect(12,30+k*16,30,10);x.fillRect(80,30+k*16,90+((k*37)%60),10);x.fillRect(420,30+k*16,60,10)}})});
        for(const so of [-30,-10,10,30])mesh(new THREE.PlaneGeometry(12,2.6).rotateY(Math.PI).translate(so,6.5,-14.08),bt);
        // 벽등(금색 공) + 앞 홀 샹들리에
        for(const so of [-25,0,25])for(const s of [15.3,49.7])pl(new THREE.SphereGeometry(.55,10,8).translate(so,10.6,-s),0xe6c46a,0xa07a28);
        for(const so of [-18,0,18]){pl(new THREE.SphereGeometry(.9,12,8).translate(so,11,-7),0xe6c46a,0xa07a28);bx(so,13.5,7,.06,5,.06,0x4a3c26)}
        // 낮 빛줄기: 남쪽 위 창에서 북쪽 바닥으로
        const BQ=[];for(const so of [-10,10,30])BQ.push([[so-4,21.5,14.2],[so+4,21.5,14.2],[so+10,0.1,40],[so+2,0.1,40]]);WIN.beam=mesh(wiQuads(BQ),beamM,1)}});
    for(const so of [-25,0,25])for(const s of [15.3,49.7]){const [x,z]=wiLW(e,so,s);glow(X,0xffd890,5,.6,x,10.6,z,1)}{const [x,z]=wiLW(e,0,SC);glow(X,0xffe08a,6,.7,x,4.5,z,1)}
    // 오가는 사람 40명: 대합실 안 아무 점 사이를 걷거나 잠깐 서서 전광판을 봄(계단·부스는 피함)
    WIN.gcMk=()=>{const P=wiCrowd(X,40,23);if(P){const pick=()=>[-28+P.rnd()*66,16+P.rnd()*33],far=(a,b)=>{const du=b[0]-a[0],ds=b[1]-a[1],L=du*du+ds*ds||1,t=Math.max(0,Math.min(1,((0-a[0])*du+(SC-a[1])*ds)/L));return Math.hypot(a[0]+du*t,a[1]+ds*t-SC)>3.8};
      const pickOk=a=>{for(let k=0;k<12;k++){const b=pick();if(far(a,b))return b}return [a[0],a[1]]},W=[];
      for(let i=0;i<40;i++){let p=pick();while(!far(p,p))p=pick();W.push({p,t:pickOk(p),sp:1+P.rnd()*.5,ph:P.rnd()*6,wait:P.rnd()<.25?P.rnd()*6:0,h:0})}WIN.gcW=W;WIN.gcP=P}}}}
}}
{const E0=CX.env;CX.env=k=>{E0&&E0(k);const M=WIN.gcM;if(!M)return;const w=k.win||0;   // 밤: 창은 어둡게, 별·시계는 더 밝은 금빛, 빛줄기 끔
  M.winM.color.setRGB(.74-.65*w,.82-.7*w,.86-.66*w);M.winM.emissive.setRGB(.56*(1-w),.64*(1-w),.68*(1-w));M.starM.color.setRGB(.85+.15*w,.76+.15*w,.48+.12*w);M.beamM.opacity=.14*(1-w);M.clockM.emissive.setRGB(.54+.4*w,.52+.36*w,.44+.1*w)}}
{const T0=CX.tick;CX.tick=(dt,T)=>{T0&&T0(dt,T);const X=WIN.X;if(!X||!X.camera)return;const cp=X.camera.position;
  for(const k of ['riMk','gcMk'])if(WIN[k]){const f=WIN[k];WIN[k]=null;try{f()}catch(err){console.warn('walkIn crowd',err)}}
  if(WIN.riP){const e=WIN.ri;WIN.riP.show(Math.hypot(cp.x-e.x+10,cp.z-e.z)<160)}
  if(WIN.gcP){const e=WIN.gc,[cx,cz]=wiLW(e,0,32.5),near=Math.hypot(cp.x-cx,cp.z-cz)<200;WIN.gcP.show(near);if(!near)return;dt=Math.min(dt||.016,.1);const P=WIN.gcP;
    WIN.gcW.forEach((q,i)=>{let sw=0;if(q.wait>0)q.wait-=dt;else{const du=q.t[0]-q.p[0],ds=q.t[1]-q.p[1],L=Math.hypot(du,ds);
        if(L<.3){q.p=[q.t[0],q.t[1]];const b=[q.p[0],q.p[1]];q.t=(()=>{for(let k=0;k<12;k++){const c=[-28+P.rnd()*66,16+P.rnd()*33];const dd=Math.max(0,Math.min(1,((0-b[0])*(c[0]-b[0])+(32.5-b[1])*(c[1]-b[1]))/(((c[0]-b[0])**2+(c[1]-b[1])**2)||1)));if(Math.hypot(b[0]+(c[0]-b[0])*dd,b[1]+(c[1]-b[1])*dd-32.5)>3.8)return c}return b})();if(P.rnd()<.2)q.wait=2+P.rnd()*5}
        else{const st=Math.min(L,q.sp*dt);q.p[0]+=du/L*st;q.p[1]+=ds/L*st;q.h=wiLH(e,du,ds);q.ph+=dt*q.sp*4.2;sw=Math.sin(q.ph)*.55}}
      const [x,z]=wiLW(e,q.p[0],q.p[1]);P.put(i,x,z,q.h,sw,0)});P.flush()}}}
/* 학교 실내 재질(2026-12-15 미고4, 사용자 "복도가 왜 이리 어둡나요"): 햇빛·하늘빛은 절반만 받고(낮에 하얗게 뜨지 않게), 형광등 빛(꼭짓점 빛색 emi)은 WIN.schL배.
   밤에는 해가 없어 벽·바닥이 꺼멓게 보였다 → 시각에 따라 schL을 낮 1.5 ~ 밤 2.1로(아래 학교 tick) */
const wiSchMat=m0=>{WIN.schL=WIN.schL||{value:1.5};const m=m0.clone();m.color.setScalar(.5);m.onBeforeCompile=s=>{m0.onBeforeCompile(s);s.uniforms.uSchL=WIN.schL;
  s.fragmentShader=s.fragmentShader.replace('varying vec3 vEmi;','varying vec3 vEmi;uniform float uSchL;').replace('vec3 totalEmissiveRadiance = vEmi;','vec3 totalEmissiveRadiance = vEmi*uSchL;')};m.customProgramCacheKey=()=>'school-emi';return m};
/* ---- 2026-12-15 엘리스 하트먼 고등학교 안 걷기(시안 A, 사용자 선택). 46번가 정면 빨간 문 → 0 로비(경비 책상·트로피장·WELCOME 현판·바닥 학교 문장)
   → 1 사물함 복도(양쪽 파란 사물함) → 2 교실 101(책상 줄·화이트보드·성조기·시계·창) / 3 카페테리아(긴 탁자·급식대·자판기) / 4 옆 통로(사물함·게시판) → 5 강당(빨간 의자 휘어진 줄·무대·커튼)
   좌표: u = -(x-21.25)(서쪽 +), s = z-372.03(안쪽). 가운데 뒤 빈 마당(u -8.65~1.05, s 16.9~29.9)은 비움. 기록 docs/HANDOFF.md '학교 작업' */
{const A8=CX.afterLandmarks;CX.afterLandmarks=X=>{A8&&A8(X);if(!X.walkIn)return;WIN.X=X;
  const lm=X.LANDMARKS.find(l=>l.jko&&l.b);if(!lm)return;const e={x:21.25,z:372.03,nx:0,nz:-1};WIN.sc=e;
  const NAVY=0x13306b,GOLD=0xc9a646,BLUE=0x1f5fbf,RED=0xa4161c;
  const sign=(txt,w,h,bg,fg,f2)=>new THREE.MeshBasicMaterial({map:wiTex(Math.min(1024,Math.round(128*w/h)),128,(x,W,H)=>{x.fillStyle=bg;x.fillRect(0,0,W,H);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font='bold '+Math.round(H*(f2||.5))+'px Arial,sans-serif';x.fillText(txt,W/2,H/2+2,W-16)})});
  const lockT=wiTex(64,256,(x,W,H)=>{x.fillStyle='#1f5fbf';x.fillRect(0,0,W,H);x.fillStyle='#163f80';x.fillRect(0,0,3,H);x.fillRect(W-3,0,3,H);x.fillRect(0,H/2-2,W,4);   // 사물함 두 칸(위·아래) 문: 줄눈·환기 틈·손잡이·번호판
    for(const y0 of [10,H/2+10]){for(let k=0;k<5;k++){x.fillStyle='#123a76';x.fillRect(14,y0+k*7,W-28,3)}x.fillStyle='#c9ccd2';x.fillRect(W-16,y0+50,6,22);x.fillStyle='#e8e8e8';x.fillRect(W/2-8,y0+42,16,6)}});
  lockT.wrapS=THREE.RepeatWrapping;
  const lockM=(n)=>{const t=lockT.clone();t.needsUpdate=true;t.repeat.set(n,1);return new THREE.MeshLambertMaterial({map:t,emissive:0x5a5a5a,emissiveMap:t})};
  const LOCK=WIN.scLock=[];   // 사물함 줄 목록(열기 버튼용): fl 층(0·1), ax 'u'·'s' 줄 방향, a0~a1, at 앞면 자리, f 앞면 방향, n 칸 수
  const mkLk=(A,fl)=>(u0,u1,s,f)=>{const {bx,mesh}=A,L=u1-u0,c=(u0+u1)/2,n=Math.max(1,Math.round(L/.4));bx(c,.98,s,L,1.95,.45,0x1a4f9f,0x0c2550,1);bx(c,1.98,s-f*.02,L+.02,.06,.49,0x123a76);bx(c,.05,s,L,.1,.47,0x222222);
    mesh(new THREE.PlaneGeometry(L,1.9).rotateY(f>0?Math.PI:0).translate(c,1,-(s+f*.227)),lockM(n));LOCK.push({fl,ax:'s',a0:u0,a1:u1,at:s+f*.227,f,n})};
  const SG=X.walkIn({name:'school',x:e.x,z:e.z,nx:0,nz:-1,w:8,d:6,gh:3.6,h:4.5,front:'doors',doorH:3.6,doors:[{u:0,hw:1.6}],counter:false,tables:false,
    k:{wall:0xd8d0bc,wallE:0x3a372e,floor:0xb4ab98,floorE:0x34322a,ceil:0xe8e4d8,ceilE:0x6a675e},
    rooms:[{u:0,s:6,w:36,d:4,h:3.4,door:'open',from:0,k:{wall:0xd6d0bc,wallE:0x38352c,floor:0xa49c88,floorE:0x302e26}},
      {u:12,s:10,w:12,d:12,h:3.4,from:1,door:{at:8,hw:.9,h:2.3},k:{wall:0xe0d8c0,wallE:0x3a372c,floor:0xa8875a,floorE:0x302414}},
      {u:-13.8,s:10,w:9.2,d:18,h:4,from:1,door:{at:-13.8,hw:1.6,h:2.6},k:{wall:0xe4d49a,wallE:0x3a3420,floor:0xd8d2c4,floorE:0x34322c}},
      {u:3.5,s:10,w:4,d:12,h:3.4,from:1,door:'open',k:{wall:0xd6d0bc,wallE:0x38352c,floor:0xa49c88,floorE:0x302e26}},
      {u:10,s:22,w:17,d:14,h:7,from:4,door:{at:3.5,hw:1.4,h:2.6},k:{wall:0x4a3633,wallE:0x1c1412,floor:0x6a2a2e,floorE:0x200c0e,ceil:0x2a2424,ceilE:0x2a2622}},
      {u:-4,s:10,w:10,d:6.6,h:4.6,from:1,door:{at:-.2,hw:1.1,h:2.6},nc:true,bare:true,k:{wall:0xd6d0bc,wallE:0x38352c,floor:0xa49c88,floorE:0x302e26}},
      {u:-11,s:0,w:10,d:6,h:3.2,from:1,door:{at:-10,hw:.9,h:2.3},tables:false,counter:false,k:{wall:0xe2dcc8,wallE:0x3a372e,floor:0x8a8f96,floorE:0x2a2c30}}],   // 7 교무실(2026-12-15 ET2, 사용자 선택 시안 B 따로 된 방): 복도 앞벽 문(u -10) → 긴 카운터·게시판·성조기·대기 의자
    build(A){const {bx,pl,mesh,block}=A,rot=(geo,a,u,y,s)=>geo.rotateY(a).translate(u,y,-s);
      /* --- 0 로비 --- */
      pl(new THREE.CircleGeometry(1.5,40).rotateX(-Math.PI/2).translate(0,.035,-3),GOLD,0x3a2a08);pl(new THREE.CircleGeometry(1.32,40).rotateX(-Math.PI/2).translate(0,.04,-3),NAVY,0x0a1430);   // 바닥 학교 문장
      mesh(new THREE.PlaneGeometry(2.3,2.3).rotateX(-Math.PI/2).translate(0,.045,-3),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:wiTex(256,256,(x,W,H)=>{x.fillStyle='#e8c45a';x.textAlign='center';x.textBaseline='middle';x.font='bold 64px Georgia,serif';x.fillText('EH',W/2,H/2-4);x.font='bold 20px Arial';x.fillText('EST. 1890',W/2,H/2+48)})}),-.79);
      bx(2.75,.55,3.2,.7,1.1,2,0x5a3a24,0x20140a,1);bx(2.75,1.13,3.2,.84,.06,2.1,0x2a2a2a);bx(2.6,1.32,2.6,.4,.32,.05,0x222222);bx(2.62,1.32,2.6,.36,.26,.01,0x4a8ad0,0x2a5a90);   // 경비 책상 + 모니터
      mesh(new THREE.PlaneGeometry(1.6,.3).rotateY(-Math.PI/2).translate(2.39,.8,-3.2),sign('SECURITY',1.6,.3,'#13306b','#fff'));
      bx(-3.7,.45,3,.55,.9,3.4,0x5a3a24,0x20140a,1);bx(-3.7,2.95,3,.55,.1,3.4,0x5a3a24,0x20140a);bx(-3.96,1.9,3,.04,2,3.4,0x2a3a5a,0x101830);   // 트로피장(나무 받침·지붕·짙은 뒤판)
      for(const y of [1.3,2.05])bx(-3.7,y,3,.5,.04,3.3,0xd8d8d8,0x303030);
      for(const [y,ss] of [[1.32,[1.7,2.4,3.1,3.8,4.4]],[2.07,[1.9,2.7,3.5,4.2]]])for(const s of ss){pl(new THREE.CylinderGeometry(.07,.11,.1,8).translate(-3.72,y+.07,-s),0x3a2a1a);pl(new THREE.CylinderGeometry(.05,.03,.22,8).translate(-3.72,y+.23,-s),GOLD,0x5a4210);pl(new THREE.SphereGeometry(.12,10,6,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI).translate(-3.72,y+.46,-s),GOLD,0x5a4210)}
      mesh(new THREE.PlaneGeometry(3.4,1.6).rotateY(Math.PI/2).translate(-3.42,1.9,-3),new THREE.MeshLambertMaterial({color:0xcfe0e6,transparent:true,opacity:.18,depthWrite:false,side:THREE.DoubleSide}),-.75);
      mesh(new THREE.PlaneGeometry(6.6,.8).translate(0,3.95,-5.97),new THREE.MeshBasicMaterial({map:wiTex(1024,124,(x,W,H)=>{x.fillStyle='#13306b';x.fillRect(0,0,W,H);x.strokeStyle='#e8c45a';x.lineWidth=6;x.strokeRect(6,6,W-12,H-12);
        x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='bold 44px Georgia,serif';x.fillText('WELCOME TO ELLIS HARTMAN',W/2,H/2-14);x.fillStyle='#e8c45a';x.font='bold 26px Arial';x.fillText('HIGH SCHOOL · NEW YORK CITY',W/2,H/2+30)})}));
      for(const u of [-2.6,2.6]){bx(u,2.6,.3,.04,1.4,.6,0x111111);mesh(new THREE.PlaneGeometry(.55,1.3).rotateY(u<0?Math.PI/2:-Math.PI/2).translate(u+(u<0?.03:-.03),2.6,-.3),new THREE.MeshLambertMaterial({color:u<0?0xa4161c:0x13306b,emissive:0x202020}))}
      /* --- 1 복도: 파란 사물함(앞벽·뒷벽, 문 자리 비움) --- */
      const lk=mkLk(A,0);
      for(const [a,b] of [[-17.9,-11.1],[-8.9,-4.3],[4.3,17.9]])lk(a,b,6.25,1);   // 앞벽 u -10은 교무실 문 자리(2026-12-15 ET2)
      for(const [a,b] of [[-17.9,-15.7],[-11.9,-1.6],[5.8,7],[9,17.9]])lk(a,b,9.75,-1);
      for(const [u,t,w] of [[8,'101',1],[-13.8,'CAFETERIA',2.4],[3.5,'AUDITORIUM →',2.6],[-.2,'STAIRS ↑ 2F',2.2]]){const g=new THREE.PlaneGeometry(w,.36);mesh(g.translate(u,u===3.5?3.05:2.75,u===3.5?-10.02:-9.96),sign(t,w,.36,'#13306b','#fff'))}
      for(const u of [-12,-7,12])bx(u,2.95,6.3,.9,.6,.05,0x13306b),mesh(new THREE.PlaneGeometry(.84,.54).rotateY(Math.PI).translate(u,2.95,-6.33),sign(u<0?'GO HAWKS!':'SPIRIT WEEK',.84,.54,'#a4161c','#fff',.3));
      /* --- 7 교무실(2026-12-15 ET2): 방 u -16~-6, s 0~6. 문 위 간판, 카운터(s 2.6~3.3, 뒤에 직원 K), 카운터 앞 FRONT OFFICE 판, 게시판·성조기·창·시계·대기 의자 --- */
      mesh(new THREE.PlaneGeometry(2.2,.36).rotateY(Math.PI).translate(-10,2.6,-6.3),sign('FRONT OFFICE',2.2,.36,'#13306b','#fff'));
      bx(-11.6,.55,2.95,7.6,1.1,.6,0x5a3a24,0x20140a,1);bx(-11.6,1.13,2.95,7.8,.06,.72,0x2a2a2a);   // 카운터(u -15.4~-7.8, 오른쪽 끝 u -7.8~-6은 직원 드나드는 틈)
      mesh(new THREE.PlaneGeometry(2.4,.36).rotateY(Math.PI).translate(-11,.78,-3.27),sign('FRONT OFFICE',2.4,.36,'#13306b','#fff'));
      bx(-13.4,1.32,2.85,.42,.3,.05,0x222222);bx(-13.4,1.32,2.88,.38,.24,.01,0x4a8ad0,0x2a5a90);bx(-13.4,1.17,2.8,.12,.06,.12,0x333333);   // 모니터
      bx(-9.6,1.17,3.05,.34,.02,.26,0xf6f6f0);bx(-9.2,1.2,3.0,.1,.08,.1,0xc9a646);   // 서류·종
      mesh(new THREE.PlaneGeometry(2,1.2).rotateY(Math.PI).translate(-12,1.9,-.06),new THREE.MeshLambertMaterial({color:0xa8d0ec,emissive:0x7aa0c0}));bx(-12,1.9,.08,2.1,.06,.06,0xf0f0f0);bx(-12,1.9,.08,.06,1.3,.06,0xf0f0f0);   // 정면 창(46번가 쪽)
      mesh(new THREE.PlaneGeometry(1.6,1).rotateY(Math.PI/2).translate(-15.95,1.8,-1.8),new THREE.MeshLambertMaterial({emissive:0x4a3a20,map:wiTex(256,160,(x,W,H)=>{x.fillStyle='#c8a777';x.fillRect(0,0,W,H);x.strokeStyle='#7a5a3a';x.lineWidth=12;x.strokeRect(0,0,W,H);
        for(const [a,b,c] of [[30,30,'#fff8b0'],[110,50,'#ffd0d8'],[170,24,'#cfe8ff'],[60,96,'#fff'],[150,100,'#fff8b0']]){x.fillStyle=c;x.fillRect(a,b,52,40)}x.fillStyle='#13306b';x.font='bold 16px Arial';x.fillText('NEWS',100,148)})}));   // 게시판
      mesh(new THREE.PlaneGeometry(.9,.5).rotateY(Math.PI).translate(-7.6,2.4,-.06),new THREE.MeshLambertMaterial({emissive:0x606060,map:wiTex(190,100,(x,W,H)=>{for(let k=0;k<13;k++){x.fillStyle=k%2?'#f2f2f2':'#b22234';x.fillRect(0,k*H/13,W,H/13+1)}x.fillStyle='#3c3b6e';x.fillRect(0,0,W*.4,H*7/13)})}));   // 성조기
      pl(new THREE.CircleGeometry(.22,24).translate(-9.6,2.55,-.07),0xffffff,0x9a9a9a);pl(new THREE.RingGeometry(.22,.26,24).translate(-9.6,2.55,-.065),0x222222);   // 시계
      for(const u of [-15.4,-14.8,-14.2])bx(u,.43,5.4,.5,.06,.46,0x13306b,0x0a1430,1),bx(u,.7,5.62,.5,.5,.05,0x13306b,0x0a1430),bx(u,.2,5.4,.05,.4,.05,0x666666);   // 대기 의자
      /* --- 2 교실 101 --- */
      {const bd=(x,W,H,b)=>{x.fillStyle='#fbfbf8';x.fillRect(0,0,W,H);x.strokeStyle='#9a9a9a';x.lineWidth=12;x.strokeRect(0,0,W,H);const F='"Comic Sans MS",Arial';   // 칠판 글: 수업마다 school/missions.js의 board(제목·부제·낱말)로 바꿔 그림(2026-12-16 ET3, 시안 A)
          if(!b){x.fillStyle='#1b4fa0';x.font='bold 44px '+F;x.fillText('Welcome to U.S. History!',40,68);x.fillStyle='#c0282e';x.font='36px '+F;x.fillText('Unit 1: The Thirteen Colonies',40,128);x.fillStyle='#333';x.fillText('HW: read p.12-20',40,184);x.fillText('Quiz on Friday!',600,184);return}
          const X=944,MW=150;x.textAlign='right';   // 선생님(칠판 오른쪽 끝 앞) 바로 왼쪽에 짧은 줄로(세로 화면에서 함께 보이게)
          b.forEach((t,k)=>{let f=k?34:42;do{x.font=(k<1?'bold ':'')+f+'px '+F;f-=2}while(x.measureText(t).width>MW&&f>16);x.fillStyle=k?'#333':'#1b4fa0';x.fillText(t,X,38+k*37)});
          x.strokeStyle='#c0282e';x.lineWidth=3;x.beginPath();x.moveTo(X-MW,50);x.lineTo(X,50);x.stroke();x.textAlign='left'};
        const tex=wiTex(1024,266,(x,W,H)=>bd(x,W,H,null));mesh(new THREE.PlaneGeometry(5,1.3).translate(12,1.65,-21.95),new THREE.MeshLambertMaterial({emissive:0x3a3a3a,map:tex}));
        window.setBoard101=b=>{const c=tex.image;bd(c.getContext('2d'),c.width,c.height,b);tex.needsUpdate=true}}
      bx(12,.92,21.9,5.1,.05,.12,0x9a9a9a);bx(12,.4,19.8,1.7,.8,.8,0x6a4a2a,0x22160a,1);bx(12,.82,19.8,1.76,.04,.86,0x3a2a1a);bx(12.5,.9,19.8,.4,.12,.3,0x222222);   // 교사 책상
      pl(new THREE.CircleGeometry(.26,24).translate(12,2.75,-21.96),0xffffff,0x9a9a9a);pl(new THREE.RingGeometry(.26,.3,24).translate(12,2.75,-21.955),0x222222);bx(12,2.78,21.94,.02,.18,.01,0x111111);bx(12.06,2.75,21.94,.13,.02,.01,0x111111);   // 시계
      mesh(new THREE.PlaneGeometry(1.1,.6).translate(16.3,2.55,-21.95),new THREE.MeshLambertMaterial({emissive:0x606060,map:wiTex(190,100,(x,W,H)=>{for(let k=0;k<13;k++){x.fillStyle=k%2?'#f2f2f2':'#b22234';x.fillRect(0,k*H/13,W,H/13+1)}x.fillStyle='#3c3b6e';x.fillRect(0,0,W*.4,H*7/13)})}));bx(15.72,2.5,21.93,.03,.9,.03,GOLD);   // 성조기
      for(const s of [12.5,15.5,18.5]){mesh(new THREE.PlaneGeometry(1.8,1.6).rotateY(-Math.PI/2).translate(17.97,1.85,-s),new THREE.MeshLambertMaterial({color:0xa8d0ec,emissive:0x7aa0c0}));bx(17.95,1.85,s,.05,1.6,.06,0xf0f0f0);bx(17.95,1.85,s,.05,.06,1.8,0xf0f0f0);bx(17.9,1.02,s,.15,.06,1.9,0xe0e0e0)}
      for(const s of [11.7,13.3,14.9,16.5])for(const u of [10,11.5,13,14.5,16]){bx(u,.72,s,.62,.04,.46,0xd8c49a,0x2a2214,1);bx(u,.36,s,.06,.7,.06,0x666666);bx(u,.43,s-.55,.42,.04,.4,0x2a5aa0,0x0c1a30,1);bx(u,.66,s-.76,.42,.4,.04,0x2a5aa0,0x0c1a30);bx(u,.21,s-.55,.05,.42,.05,0x666666)}
      bx(11.5,.85,14.9,.2,.24,.04,0x8a3a3a);bx(14,.8,13.3,.3,.03,.22,0xf0f0f0);   // 책·공책 조금
      /* --- 3 카페테리아 --- */
      const Q=[];for(let u=-18.4,i=0;u<-9.2;u+=.92,i++)for(let s=10,j=0;s<28;s+=.92,j++)if((i+j)&1)Q.push([[u,.04,s],[Math.min(-9.2,u+.92),.04,s],[Math.min(-9.2,u+.92),.04,Math.min(28,s+.92)],[u,.04,Math.min(28,s+.92)]]);pl(wiQuads(Q),0x8a2a30,0x2a0a0c);
      for(const u of [-15.9,-11.7])for(const [s0,s1] of [[12.6,18.4],[19.6,24.4]]){const L=s1-s0,c=(s0+s1)/2;bx(u,.74,c,.95,.05,L,0xe8e2d4,0x3a3830,1);bx(u,.37,c,.5,.72,.1,0x888888);for(const d of [-.75,.75])bx(u+d,.42,c,.32,.06,L,0x13306b,0x08142c,1)}
      for(const [u,s,c] of [[-15.9,14,0xe04a3a],[-15.9,16.2,0xf0c040],[-11.7,21,0x4aa04a],[-11.7,13.2,0xe04a3a]]){bx(u,.78,s,.42,.03,.32,0xd8d8d8);pl(new THREE.CylinderGeometry(.1,.1,.04,10).translate(u,.81,-s),c)}   // 쟁반
      bx(-14.8,.5,27.2,5.6,1,.8,0xb8bcc0,0x303234,1);bx(-14.8,1.03,27.2,5.7,.06,.9,0x9aa0a6);bx(-14.8,1.45,27,5.6,.04,.6,0xd8e8f0,0x405058);for(let u=-17.2;u<-12.4;u+=.8)bx(u,1.08,27.3,.6,.06,.4,0xc0c4c8,0x202020);   // 급식대 + 재채기 가림판
      mesh(new THREE.PlaneGeometry(4.6,.9).translate(-14.8,2.6,-27.95),new THREE.MeshBasicMaterial({map:wiTex(512,100,(x,W,H)=>{x.fillStyle='#222';x.fillRect(0,0,W,H);x.fillStyle='#f0c040';x.font='bold 30px Arial';x.textAlign='center';x.fillText("TODAY'S LUNCH",W/2,36);x.fillStyle='#fff';x.font='22px Arial';x.fillText('PIZZA · TACOS · SALAD BAR · MILK',W/2,76)})}));
      for(const [u,c] of [[-10.9,0xc8102e],[-9.9,0x1f5fbf]]){bx(u,.95,27.4,.9,1.9,.8,c,0x200808,1);bx(u-.12,1.2,27.0,.5,1.2,.02,0x223040,0x40607a);bx(u+.3,1.1,27.0,.12,.3,.02,0x111111)}   // 자판기 2
      /* --- 4 옆 통로 --- */
      for(const [s0,s1] of [[11,15.5],[16.5,21.2]]){const L=s1-s0,c=(s0+s1)/2;bx(5.27,.98,c,.45,1.95,L,0x1a4f9f,0x0c2550,1);mesh(new THREE.PlaneGeometry(L,1.9).rotateY(-Math.PI/2).translate(5.04,1,-c),lockM(Math.round(L/.4)));LOCK.push({fl:0,ax:'u',a0:s0,a1:s1,at:5.04,f:-1,n:Math.round(L/.4)})}
      mesh(new THREE.PlaneGeometry(3,1.2).rotateY(Math.PI/2).translate(1.53,1.6,-15),new THREE.MeshLambertMaterial({emissive:0x383838,map:wiTex(300,120,(x,W,H)=>{x.fillStyle='#b07a44';x.fillRect(0,0,W,H);const C=['#fff7a8','#ffd0e0','#cfe8ff','#fff','#d8ffd0'];for(let k=0;k<9;k++){x.fillStyle=C[k%5];x.fillRect(10+(k%5)*58,10+Math.floor(k/5)*56+(k%2)*6,44,42)}x.fillStyle='#c0282e';x.font='bold 13px Arial';x.fillText('PROM',22,40);x.fillText('CLUBS',140,98)})}));
      /* --- 6 계단(1층 → 2층 4.6m) + 위 층계참·난간 --- */
      {const N=16,U0=-.4,U1=-6.5,FH=4.6;   /* 아래 끝을 0.8→-0.4로: 문으로 들어와 디딜 자리(1.4m)를 둠(2026-12-17 미고PO6, 계단 못 올라가던 것) */for(let k=0;k<N;k++){const ua=U0+(U1-U0)*k/N,ub=U0+(U1-U0)*(k+1)/N,y=FH*(k+1)/N;bx((ua+ub)/2,y/2,14.4,Math.abs(ub-ua),y,2.4,0x9a948a,0x2a2826);bx((ua+ub)/2,y-.02,14.4,Math.abs(ub-ua)+.02,.04,2.42,0x5a5650)}
        bx(-7.75,FH-.1,13.3,2.5,.2,6.6,0x9a948a,0x2a2826);const ang=Math.atan2(FH,U0-U1),RL=Math.hypot(FH,U0-U1);
        for(const s of [13.2,15.6]){pl(new THREE.BoxGeometry(RL,.06,.06).rotateZ(-ang).translate((U0+U1)/2,FH/2+.95,-s),0x3a3a3a);for(let k=0;k<=6;k++)bx(U0+(U1-U0)*k/6,FH*k/6+.48,s,.05,.95,.05,0x3a3a3a)}
        for(const [s0,s1] of [[12.95,13.2],[15.6,16.6]])bx(-6.5,FH+.5,(s0+s1)/2,.05,1,s1-s0,0x3a3a3a);   // s 10~12.95는 3층 계단 입구(2026-12-17 PD4)

        mesh(new THREE.PlaneGeometry(1.8,.5).rotateY(Math.PI/2).translate(-8.96,2.2,-13.3),sign('2F ↑',1.8,.5,'#a4161c','#fff',.6))}
      /* --- 5 강당 --- */
      bx(10,.5,33.5,17,1,5,0x5a3a24,0x1a1008,1);bx(10,1.01,33.5,17,.02,5,0x8a5a34,0x2a1a0a);bx(10,.5,31.02,17,1,.04,0x2a1a10);   // 무대
      for(let u=1.6;u<18.4;u+=.5){const d=Math.floor(u*2)%2;bx(u+.25,3.85,35.8,.5,5.7,.15+d*.12,d?0x8a0f16:0xa4161c,d?0x200406:0x2a0608)}   // 뒤 막
      for(const sg of [-1,1])for(let k=0;k<6;k++){const u=10+sg*(6.2+k*.45),d=k%2;bx(u,3.85,31.4+d*.1,.45,5.7,.2,d?0x8a0f16:0xb0181e,0x2a0608)}   // 양옆 커튼
      bx(10,6.5,31.3,17,1,.3,0x8a0f16,0x200406);for(let u=2;u<18.5;u+=1)bx(u,6.0,31.15,.9,.2,.04,GOLD,0x3a2a08);   // 윗 막 + 금술
      bx(10,1.5,32.6,.5,1,.5,0x5a3a24,0x1a1008,1);bx(10,2.0,32.6,.7,.06,.5,0x6a4a2a);   // 연설대
      for(let u=3;u<18;u+=3)pl(new THREE.SphereGeometry(.18,8,6).translate(u,6.75,-26),0xfff0c0,0xfff0c0);
      const sc=new THREE.Color(),seat=(u,s,a)=>{pl(rot(new THREE.BoxGeometry(.48,.08,.44),a,u,.45,s),RED,0x2a0606);pl(rot(new THREE.BoxGeometry(.48,.6,.06).translate(0,.3,.22),a,u,.45,s),RED,0x2a0606);pl(rot(new THREE.BoxGeometry(.04,.45,.04),a,u,.22,s),0x222222);block(u-.25,u+.25,s-.25,s+.25)};
      for(let r=10.6,row=0;r<17;r+=1.05,row++){const n=Math.floor(r*1.1/.58);for(let i=-n;i<=n;i++){const t=i*.58/r,u=11.5+r*Math.sin(t),s=40-r*Math.cos(t);if(u<5.4||u>18||Math.abs(u-11.5)<.7||s<22.6)continue;seat(u,s,-t)}}
    }});
  /* ---- 2층(엔진 walkIn y 4.6) + 계단. 계단 길(u -6.5~-0.4, s 13.25~15.55)은 CX.groundY가 비탈 높이를 주고, 위·아래 끝에서 층(SCH.fl)을 바꾼다 ---- */
  for(const me of SG.children)if(me.material&&me.material.vertexColors&&me.geometry.attributes.emi)me.material=wiSchMat(me.material)   // 실내라 햇빛·하늘빛을 절반만(낮에 바닥·벽이 하얗게 뜨지 않게), 빛색(emi)은 그대로
  const HALL={wall:0xd6d0bc,wallE:0x38352c,floor:0xa49c88,floorE:0x302e26},CLS={wall:0xdcd6c2,wallE:0x3a372c,floor:0xa8875a,floorE:0x302414},LAB={wall:0xd8e0dc,wallE:0x343a38,floor:0xb8bcb8,floorE:0x303432},ART={wall:0xf0ecdc,wallE:0x3c3a32,floor:0xa49a88,floorE:0x302c26};
  const books=wiTex(256,128,(x,W,H)=>{x.fillStyle='#4a3018';x.fillRect(0,0,W,H);const C=['#a4161c','#1f5fbf','#2a7a3a','#d8a020','#5a2a7a','#e8e0d0','#222','#c05a20'];for(let r=0;r<3;r++){x.fillStyle='#2a1a0a';x.fillRect(0,r*H/3+H/3-4,W,4);for(let u=2;u<W-6;){const bw=5+((u*7+r*13)%7);x.fillStyle=C[(u+r*3)%8];x.fillRect(u,r*H/3+6+((u*3)%7),bw,H/3-12-((u*3)%7));u+=bw+1}}});
  const desks=(A,sg,cs)=>{const {bx}=A;for(const s of [1.3,2.7,4.1])for(const d of [1.6,3.2,4.8,6.4,8]){const u=sg*(6+d);bx(u,.72,s,.46,.04,.62,0xd8c49a,0x2a2214,1);bx(u,.36,s,.06,.7,.06,0x666666);bx(u-sg*.55,.43,s,.4,.04,.42,cs,0x0c1a30,1);bx(u-sg*.76,.66,s,.04,.4,.42,cs,0x0c1a30);bx(u-sg*.55,.21,s,.05,.42,.05,0x666666)}};
  const winF=(A,u0,u1)=>{for(let u=u0+1.2;u<u1-.8;u+=2.4)A.mesh(new THREE.PlaneGeometry(1.6,1.5).rotateY(Math.PI).translate(u,1.85,-.24),new THREE.MeshLambertMaterial({color:0xa8d0ec,emissive:0x7aa0c0}))};   // 46번가 쪽 창
  const SG2=X.walkIn({name:'school2',y:4.6,x:e.x,z:e.z,nx:0,nz:-1,w:12,d:6,h:3.4,front:'doors',doors:[],counter:false,tables:false,k:{wall:0xd8ccb0,wallE:0x3a3428,floor:0x8a6a44,floorE:0x2a1e10,ceil:0xe8e4d8,ceilE:0x6a675e},
    rooms:[{u:0,s:6,w:36,d:4,from:0,door:{at:0,hw:1.1,h:2.4},k:HALL},{u:12,s:0,w:12,d:6,from:1,door:{at:12,hw:.9,h:2.3},k:CLS},{u:-12,s:0,w:12,d:6,from:1,door:{at:-12,hw:.9,h:2.3},k:CLS},
      {u:12,s:10,w:12,d:12,from:1,door:{at:8,hw:.9,h:2.3},k:LAB},{u:-4,s:10,w:10,d:6.6,h:4.6,from:1,door:{at:-7.75,hw:1.1,h:2.6},nf:true,nc:true,k:HALL},{u:-13.8,s:10,w:9.2,d:10,from:1,door:{at:-13.8,hw:.9,h:2.3},k:ART}],
    build(A){const {bx,pl,mesh,block}=A,lk=mkLk(A,1);
      /* 도서관(0) */
      for(const sg of [-1,1]){bx(sg*5.72,1.1,3,.5,2.2,4.6,0x5a3a20,0x1a1008,1);mesh(new THREE.PlaneGeometry(4.4,2).rotateY(-sg*Math.PI/2).translate(sg*5.46,1.1,-3),new THREE.MeshLambertMaterial({map:books,emissive:0x303030}))}
      for(const u of [-2.4,2.4]){bx(u,.74,3,1.4,.05,2.4,0x8a6a44,0x221608,1);bx(u,.36,3,.1,.7,.1,0x3a2a1a);for(const ds of [-.75,0,.75])for(const sg of [-1,1])bx(u+sg*1,.44,3+ds,.38,.04,.38,0x2a5a3a,0x0a1a10,1)}
      bx(-2.4,.8,2.6,.3,.06,.22,0xa4161c);bx(2.6,.8,3.3,.32,.06,.24,0x1f5fbf);winF(A,-6,6);
      mesh(new THREE.PlaneGeometry(1.8,.36).rotateY(Math.PI).translate(0,2.75,-6.04),sign('LIBRARY',1.8,.36,'#13306b','#fff'));
      /* 교실 201·202 */
      for(const sg of [1,-1]){desks(A,sg,sg>0?0x2a5aa0:0xa4161c);mesh(new THREE.PlaneGeometry(4,1.2).rotateY(-sg*Math.PI/2).translate(sg*17.95,1.65,-3),new THREE.MeshLambertMaterial({emissive:0x3a3a3a,map:wiTex(400,120,(x,W,H)=>{x.fillStyle=sg>0?'#fbfbf8':'#1e3a2a';x.fillRect(0,0,W,H);x.strokeStyle='#8a6a44';x.lineWidth=8;x.strokeRect(0,0,W,H);
          x.fillStyle=sg>0?'#1b4fa0':'#f0f0e8';x.font='bold 24px "Comic Sans MS",Arial';x.fillText(sg>0?'English Lit.':'Algebra II',18,38);x.font='20px "Comic Sans MS",Arial';x.fillText(sg>0?'"The Great Gatsby" ch.3':'y = 2x² - 3x + 1',18,72);x.fillText(sg>0?'Essay due Mon.':'p.48  #1-15',18,100)})}));
        bx(sg*16.6,.4,3,.8,.8,1.6,0x6a4a2a,0x22160a,1);winF(A,sg>0?6:-18,sg>0?18:-6);
        mesh(new THREE.PlaneGeometry(.9,.36).rotateY(Math.PI).translate(sg*12,2.75,-6.04),sign(sg>0?'201':'202',.9,.36,'#13306b','#fff'))}
      /* 2층 복도 사물함 */
      for(const [a,b] of [[-17.9,-12.9],[-11.1,-1.4],[1.4,11.1],[12.9,17.9]])lk(a,b,6.25,1);
      for(const [a,b] of [[-17.9,-15],[-12.6,-9.1],[-6.4,6.8],[9.2,17.9]])lk(a,b,9.75,-1);
      for(const [u,t,w] of [[8,'SCIENCE LAB',2.4],[-13.8,'ART ROOM',2],[-7.75,'STAIRS 1F↓ 3F↑',2.8]])mesh(new THREE.PlaneGeometry(w,.36).translate(u,2.75,-9.96),sign(t,w,.36,'#13306b','#fff'));
      mesh(new THREE.PlaneGeometry(1.2,.6).rotateY(Math.PI).translate(-3,2.7,-6.04),sign('2F',1.2,.6,'#a4161c','#fff',.7));
      /* 과학실(3) */
      for(const s of [13.2,16.4,19.6]){bx(12.4,.45,s,8,.9,1.1,0xdedede,0x303030,1);bx(12.4,.92,s,8.1,.05,1.2,0x1a1a1a);for(const u of [9.6,12.4,15.2]){bx(u,1.05,s,.4,.2,.3,0x9aa0a6,0x202020);bx(u,1.3,s+.1,.04,.3,.04,0x9aa0a6)}
        for(const u of [9,10.6,12.4,14.2,15.8])bx(u,.35,s-.85,.32,.7,.32,0x2a2a2a,0,1);pl(new THREE.CylinderGeometry(.06,.08,.22,10).translate(11,1.06,-s),0x8ad0e8,0x204050);pl(new THREE.SphereGeometry(.09,10,8).translate(13.6,1.04,-s),0x8ae89a,0x205030)}
      bx(17.5,1.2,15,.9,2.4,2.2,0xcfd4d8,0x303436,1);bx(17.1,1.5,15,.04,1,2,0x223040,0x203040);   // 흄 후드
      mesh(new THREE.PlaneGeometry(3.6,1.8).translate(12,1.9,-21.95),new THREE.MeshLambertMaterial({emissive:0x404040,map:wiTex(360,180,(x,W,H)=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#222';x.font='bold 16px Arial';x.fillText('PERIODIC TABLE OF THE ELEMENTS',60,18);const C=['#f4a6a6','#f4d06a','#a6d8f4','#b8f4a6','#d8b8f4','#f4c8a6'];
        for(let r=0;r<7;r++)for(let c=0;c<18;c++){if(r===0&&c>0&&c<17)continue;if((r===1||r===2)&&c>1&&c<12)continue;x.fillStyle=C[(c<2?0:c>11?3:1)+(r>4?2:0)];x.fillRect(6+c*19.6,26+r*21,18,19)}})}));
      /* 미술실(5) */
      bx(-13.8,.74,15,2.4,.05,3.4,0xc8b890,0x2a2418,1);bx(-13.8,.36,15,.1,.7,.1,0x555555);
      for(const [d,c] of [[0,'#e8603a'],[1,'#3a8ae8'],[2,'#f0c040'],[3,'#5ab05a']]){const u=-17.6+d*2.3,s=18.6;bx(u,.9,s,.05,1.8,.05,0x8a6a44);bx(u,1.3,s-.1,.9,.06,.06,0x8a6a44);
        mesh(new THREE.PlaneGeometry(.8,.65).translate(u,1.7,-(s-.14)),new THREE.MeshLambertMaterial({emissive:0x404040,map:wiTex(80,64,(x,W,H)=>{x.fillStyle='#fffdf4';x.fillRect(0,0,W,H);x.fillStyle=c;x.beginPath();x.arc(30+d*5,30,16+d*2,0,7);x.fill();x.fillStyle='#222';x.fillRect(10,48,60,4)})}))}
      for(const [s,c] of [[12,'#e04a6a'],[15,'#4ab0e0'],[18,'#f0b030']])mesh(new THREE.PlaneGeometry(1.6,1.1).rotateY(Math.PI/2).translate(-18.35,1.9,-s),new THREE.MeshLambertMaterial({emissive:0x404040,map:wiTex(128,88,(x,W,H)=>{x.fillStyle='#fff8e8';x.fillRect(0,0,W,H);for(let k=0;k<6;k++){x.fillStyle=['#e04a6a','#4ab0e0','#f0b030','#5ab05a','#8a4ae0','#222'][(k+s)%6];x.fillRect(8+k*18,10+(k*17)%50,20+k*3,26)}x.strokeStyle=c;x.lineWidth=6;x.strokeRect(0,0,W,H)})}));
      /* 계단 위(4): 비탈이 아닌 빈 곳은 막음 */
      block(-6.5,1.2,12.95,13.2);block(-6.5,1.2,15.6,16.6);block(-.4,1.2,13.2,15.6);block(-.4,1.2,9.9,12.95);   // 두 계단 사이 칸막이, 2층 높이의 허공
      /* 2층 → 3층 계단(2026-12-17 PD4): s 10.05~12.9, u -6.5(2층 층계참)에서 -0.4(3층 9.2m)로 올라감. 1층 계단과 꺾여 이어짐 */
      {const N=16,U0=-6.5,U1=-.4,FH=4.6;for(let k=0;k<N;k++){const ua=U0+(U1-U0)*k/N,ub=U0+(U1-U0)*(k+1)/N,y=FH*(k+1)/N;bx((ua+ub)/2,y/2,11.475,Math.abs(ub-ua),y,2.85,0x9a948a,0x2a2826);bx((ua+ub)/2,y-.02,11.475,Math.abs(ub-ua)+.02,.04,2.87,0x5a5650)}
        const ang=Math.atan2(FH,U1-U0),RL=Math.hypot(FH,U1-U0);pl(new THREE.BoxGeometry(RL,.06,.06).rotateZ(ang).translate((U0+U1)/2,FH/2+.95,-12.95),0x3a3a3a);for(let k=0;k<=6;k++)bx(U0+(U1-U0)*k/6,FH*k/6+.48,12.95,.05,.95,.05,0x3a3a3a);
        mesh(new THREE.PlaneGeometry(1.4,.45).rotateY(Math.PI/2).translate(-8.96,2.2,-11.4),sign('3F ↑',1.4,.45,'#a4161c','#fff',.6));mesh(new THREE.PlaneGeometry(1.4,.45).rotateY(Math.PI/2).translate(-8.96,2.2,-14.6),sign('1F ↓',1.4,.45,'#13306b','#fff',.6))}   // 2층에서 1층 계단 아래 디딤 자리 위 허공도 막음
    }});
  for(const me of SG2.children)if(me.material&&me.material.vertexColors&&me.geometry.attributes.emi)me.material=wiSchMat(me.material)
  /* ---- 3층(엔진 walkIn y 9.2, 2026-12-17 PD4, 사용자 선택 '교실 중심'): 0 담임 교실 305(도서관 자리) · 1 3층 복도 · 2 교실 301 · 3 교실 302 · 4 교실 303 · 5 계단(층계참 u -0.4~6).
     계단 길 2(u -6.5~-0.4, s 10.3~12.95)는 CX.groundY가 4.6→9.2 비탈을 줌. 사물함은 장식만(열기 없음) ---- */
  const board=(A,u,s,ry,w,bg,ink,l1,l2,l3)=>A.mesh(new THREE.PlaneGeometry(w,1.2).rotateY(ry).translate(u,1.65,-s),new THREE.MeshLambertMaterial({emissive:0x3a3a3a,map:wiTex(Math.round(100*w),120,(x,W,H)=>{x.fillStyle=bg;x.fillRect(0,0,W,H);x.strokeStyle='#8a6a44';x.lineWidth=8;x.strokeRect(0,0,W,H);
    x.fillStyle=ink;x.font='bold 24px "Comic Sans MS",Arial';x.fillText(l1,18,38);x.font='20px "Comic Sans MS",Arial';x.fillText(l2,18,72);x.fillText(l3,18,100)})}));
  const SG3=X.walkIn({name:'school3',y:9.2,x:e.x,z:e.z,nx:0,nz:-1,w:12,d:6,h:3.4,front:'doors',doors:[],counter:false,tables:false,k:Object.assign({ceil:0xe8e4d8,ceilE:0x6a675e},CLS),
    rooms:[{u:0,s:6,w:36,d:4,from:0,door:{at:0,hw:.9,h:2.3},k:HALL},{u:12,s:0,w:12,d:6,from:1,door:{at:12,hw:.9,h:2.3},k:CLS},{u:-12,s:0,w:12,d:6,from:1,door:{at:-12,hw:.9,h:2.3},k:CLS},
      {u:12,s:10,w:12,d:8,from:1,door:{at:8,hw:.9,h:2.3},k:CLS},{u:-1.5,s:10,w:15,d:6.6,from:1,door:{at:3.5,hw:1.1,h:2.6},nf:true,k:HALL}],
    build(A){const {bx,pl,mesh,block}=A,lk=mkLk(A,2);
      /* 담임 교실 305(0): 칠판은 오른쪽 벽(u +6), 책상은 칠판을 봄 */
      for(const s of [1.3,2.7,4.1])for(const u of [-4.4,-2.8,-1.2,1.2,2.8]){   /* u 0 문 앞 통로는 비움 */bx(u,.72,s,.46,.04,.62,0xd8c49a,0x2a2214,1);bx(u,.36,s,.06,.7,.06,0x666666);bx(u-.55,.43,s,.4,.04,.42,0x13306b,0x0a1430,1);bx(u-.76,.66,s,.04,.4,.42,0x13306b,0x0a1430);bx(u-.55,.21,s,.05,.42,.05,0x666666)}
      board(A,5.95,3,-Math.PI/2,4,'#1e3a2a','#f0f0e8','Homeroom 305 · Ms. Parker','Welcome, new students!','Phones off. Be on time.');
      bx(4.6,.4,2.2,.8,.8,1.6,0x6a4a2a,0x22160a,1);bx(4.6,.82,2.6,.3,.04,.22,0xe8e0d0);winF(A,-6,6);
      mesh(new THREE.PlaneGeometry(1.2,.9).rotateY(Math.PI/2).translate(-5.95,1.7,-3),new THREE.MeshLambertMaterial({emissive:0x404040,map:wiTex(120,90,(x,W,H)=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#b22234';for(let k=0;k<7;k++)x.fillRect(0,k*H/6.5,W,H/13);x.fillStyle='#3c3b6e';x.fillRect(0,0,W*.42,H*.54)})}));   // 성조기
      /* 교실 301·302(2·3) */
      for(const sg of [1,-1]){desks(A,sg,sg>0?0x2a7a3a:0xd8a020);board(A,sg*17.95,3,-sg*Math.PI/2,4,sg>0?'#fbfbf8':'#1e3a2a',sg>0?'#1b4fa0':'#f0f0e8',sg>0?'U.S. History':'Biology',sg>0?'1776 · Declaration':'Cell = basic unit of life',sg>0?'Quiz on Friday':'Lab report due Wed.');
        bx(sg*16.6,.4,3,.8,.8,1.6,0x6a4a2a,0x22160a,1);winF(A,sg>0?6:-18,sg>0?18:-6)}
      /* 교실 303(4): 칠판은 안쪽 벽(s 18) */
      for(const s of [12.1,13.7,15.3])for(const u of [9.6,11.1,12.6,14.1,15.6]){bx(u,.72,s,.62,.04,.46,0xd8c49a,0x2a2214,1);bx(u,.36,s,.06,.7,.06,0x666666);bx(u,.43,s-.55,.42,.04,.4,0xa4161c,0x2a0606,1);bx(u,.66,s-.76,.42,.4,.04,0xa4161c,0x2a0606);bx(u,.21,s-.55,.05,.42,.05,0x666666)}
      board(A,12,17.95,0,4,'#fbfbf8','#a4161c','Spanish I','¡Hola! ¿Cómo estás?','Vocab test Thursday');bx(16.2,.4,16.9,1.6,.8,.8,0x6a4a2a,0x22160a,1);
      /* 3층 복도 사물함(장식) + 표지판 */
      for(const [a,b] of [[-17.9,-13.1],[-10.9,-1.1],[1.1,10.9],[13.1,17.9]])lk(a,b,6.25,1);
      for(const [a,b] of [[-17.9,-9.4],[-7.6,2.1],[4.9,6.9],[9.1,17.9]])lk(a,b,9.75,-1);
      for(const [u,t,w] of [[0,'305 HOMEROOM',2.2],[12,'301',.9],[-12,'302',.9]])mesh(new THREE.PlaneGeometry(w,.36).rotateY(Math.PI).translate(u,2.75,-6.04),sign(t,w,.36,'#13306b','#fff'));
      for(const [u,t,w] of [[8,'303',.9],[3.5,'STAIRS ↓ 2F',2.4]])mesh(new THREE.PlaneGeometry(w,.36).translate(u,2.75,-9.96),sign(t,w,.36,'#13306b','#fff'));
      mesh(new THREE.PlaneGeometry(1.2,.6).rotateY(Math.PI).translate(-3.5,2.7,-6.04),sign('3F',1.2,.6,'#a4161c','#fff',.7));
      mesh(new THREE.PlaneGeometry(1.2,.6).translate(-8.5,2.7,-9.96),sign('3F',1.2,.6,'#a4161c','#fff',.7));
      /* 계단(5): 층계참 바닥(u -0.4~6) + 트인 곳 난간, 나머지 허공은 막음 */
      bx(2.8,-.1,13.3,6.4,.2,6.6,0xa49c88,0x302e26);
      bx(-.4,.5,14.775,.05,1,3.65,0x3a3a3a);pl(new THREE.BoxGeometry(.06,.06,3.65).translate(-.4,1,-14.775),0x3a3a3a);for(const s of [13.1,14.3,15.5])bx(-.4,.5,s,.05,1,.05,0x3a3a3a);
      mesh(new THREE.PlaneGeometry(1.4,.45).rotateY(-Math.PI/2).translate(5.96,2.2,-13.3),sign('2F ↓',1.4,.45,'#13306b','#fff',.6));
      block(-9.2,-.4,12.95,16.8);block(-9.2,-6.5,9.9,12.95);
    }});
  for(const me of SG3.children)if(me.material&&me.material.vertexColors&&me.geometry.attributes.emi)me.material=wiSchMat(me.material)
  WIN.sc1=window.__wi.find(q=>q.name==='school');WIN.sc2=window.__wi.find(q=>q.name==='school2');WIN.sc3=window.__wi.find(q=>q.name==='school3');WIN.scF=[WIN.sc1,WIN.sc2,WIN.sc3];
  WIN.scMk=()=>{const P=wiStu(X,20,31);if(!P)return;WIN.scP=P;const H=(du,ds)=>wiLH(e,du,ds);
    WIN.scStand=[];for(const [i,u,s,h,sit] of [[0,3.4,3.2,H(-1,0),0],[1,-8,6.95,H(0,-1),0],[2,-7.3,7.4,H(-1,0),0],[3,13,9.1,H(0,1),0],[4,-16.55,14.3,H(1,0),1],[5,-15.25,15.6,H(-1,0),1],[6,-11.05,21.2,H(-1,0),1],[7,10.4,14.35,H(0,1),1],[8,14,12.75,H(0,1),1],[9,12.2,16.0,H(0,1),1]]){const [x,z]=wiLW(e,u,s);P.put(i,x,z,h,0,sit);if(i>=1&&i<=3&&P.S)WIN.scStand.push({i,u,s,h,st:0})}P.flush();   // 복도에 서 있는 1~3번은 모델을 받으면 교실 문에서 걸어 나와 자리에 섬(아래 걷는 학생 tick)
    WIN.scW=[];for(let i=10;i<20;i++){const ln=7.1+P.rnd()*1.9;WIN.scW.push({i,u:-15+P.rnd()*30,s:ln,ln,ls:ln,t:-16+P.rnd()*32,sp:.75+P.rnd()*.7,v:0,wait:P.rnd()*2,h:wiLH(e,P.rnd()<.5?1:-1,0),lh:null,blk:0,nx:2+P.rnd()*6})}   // 복도를 걷는 학생 최대 10(각자 속도·줄이 다름). 몇 명이 나와 있을지는 아래 WIN.scDen
    const P2=wiStu(X,5,47);if(P2){WIN.scP2=P2;for(const [i,u,s,h,sit] of [[0,-3.4,2.25,H(1,0),1],[1,1.4,3.75,H(1,0),1],[2,10.6,12.3,H(0,1),0],[3,14.2,15.5,H(0,1),0],[4,-15.3,18.0,H(0,1),0]]){const [x,z]=wiLW(e,u,s);P2.put(i,x,z,h,0,sit,4.6)}P2.flush()}
    WIN.scH=[];for(const [fl,sd,doors] of [[2,71,[[0,6],[12,6],[-12,6],[8,10],[-13.8,10]]],[3,83,[[0,6],[12,6],[-12,6],[8,10]]]]){const Q=wiStu(X,3,sd);if(!Q)continue;   // 2·3층 복도 걷는 학생 1~3명(2026-12-17 PD4)
      const F={fl,P:Q,y0:(fl-1)*4.6,doors,t:0,n:0,q:[0,1,2].map(i=>({i,st:0,u:0,s:8,sp:.8+Q.rnd()*.5,ln:7.2+Q.rnd()*1.6,h:0,wait:0}))};for(const q of F.q){const [x,z]=wiLW(e,0,8);Q.put(q.i,x,z,0,0,0,-60)}Q.flush();WIN.scH.push(F)}
    const P3=wiStu(X,4,59);if(P3){WIN.scP3=P3;for(const [i,u,s,h] of [[0,-1.75,2.7,H(1,0)],[1,2.25,4.1,H(1,0)],[2,8.65,2.7,H(1,0)],[3,12.6,13.15,H(0,1)]]){const [x,z]=wiLW(e,u,s);P3.put(i,x,z,h,0,1,9.2)}P3.flush()}/* 3층(PD4): 305 2·301 1·303 1(앉음) */};   // 2층: 도서관 2(앉음)·과학실 2·미술실 1
}}
{const T1=CX.tick;CX.tick=(dt,T)=>{T1&&T1(dt,T);const X=WIN.X;if(!X||!X.camera)return;if(WIN.scMk){const f=WIN.scMk;WIN.scMk=null;try{f()}catch(err){console.warn('school crowd',err)}}
  if(WIN.schL&&X.localHour){const h=X.localHour(),d=Math.min(1,Math.max(0,Math.min(h-5.5,19.5-h)/1.5));WIN.schL.value=(WIN.schMul||1)*(2.1-.6*d)}   // 밤일수록 형광등을 세게. WIN.schMul 배율(미고5: 3배로 올렸다가, 어두운 건 복도가 아니라 학생이었어서 1로 되돌림)
  if(WIN.scP){const e=WIN.sc,cp=X.camera.position,w=window.__walker,u=e.x-w.x,ss=w.z-e.z,nr=WIN.scP.S?!!(T&&T.onFoot)&&u>-20&&u<20&&ss>-.6&&ss<37:Math.hypot(cp.x-e.x,cp.z-e.z-18)<140;WIN.scP.show(nr);WIN.scP2&&WIN.scP2.show(nr);WIN.scP3&&WIN.scP3.show(nr);if(WIN.scH)for(const F of WIN.scH)F.P.show(nr)}}}
/* ---- 학교 안 표시창(층·방 이름 + 수업 남은 시간)·사물함 열기·복도를 걷는 학생 (2026-12-15, 시안 A) ---- */
{const SCH=WIN.sch={fl:1,door:null};window.__school={SCH,get walk(){return WIN.scW},get den(){return WIN.scDen},get stand(){return WIN.scStand},get hall(){return WIN.scH},set mul(v){WIN.schMul=v},get cam(){return WIN.X&&WIN.X.camera.position},get T(){return WIN.T},get stu(){return WIN.scStu},get e(){return WIN.sc}};const lane=(u,s)=>SCH.fl<3&&s>13.25&&s<15.55&&u<-.4&&u>-6.5,lane2=(u,s)=>SCH.fl>1&&s>10.3&&s<12.95&&u<-.4&&u>-6.5;   // lane 1↔2층, lane2 2↔3층(2026-12-17 PD4)
  {const G0=CX.groundY;CX.groundY=(x,z)=>{const g=G0?G0(x,z):0,u=21.25-x,s=z-372.03;if(u<-20||u>20||s<-.6||s>37)return g;if(lane(u,s))return 4.6*Math.min(1,Math.max(0,(-.4-u)/6.1));if(lane2(u,s))return 4.6+4.6*Math.min(1,Math.max(0,(u+6.5)/6.1));return SCH.fl>1?(SCH.fl-1)*4.6:g}}
  /* 게임 시작·첫 화면을 3D 학교 1층 사물함 복도에서(2026-12-15 사용자 선택: HALL 별도 복도 대신) */
  CX.cityWait=()=>{const w=window.__walker;if(!w)return false;const u=21.25-w.x,s=w.z-372.03;return u>-19&&u<19&&s>2.5&&s<36};   // 학교 안 깊숙이(정문 2.5m 안쪽)면 도시를 아직 다 안 만들어도 된다(2026-12-16)
  CX.footStart=w=>{if(!WIN.sc1)return false;w.x=21.25+10;w.z=372.03+8;w.y=0;w.h=w.camYaw=-Math.PI/2;SCH.fl=1;return true};
  CX.titleCam=(t,cam)=>{const u=-14+(1-Math.cos(t*.07))*14,x=21.25-u,z=372.03+8+Math.sin(t*.23)*.35;cam.position.set(x,1.75,z);cam.lookAt(x-10,1.5+Math.sin(t*.31)*.1,z+Math.sin(t*.17)*1.2)};
  let wasIn=false;
  const NM=[['로비','사물함 복도','교실 101','카페테리아','옆 통로','강당','계단','교무실'],['도서관','2층 복도','교실 201','교실 202','과학실','계단','미술실'],['교실 305','3층 복도','교실 301','교실 302','교실 303','계단']];
  const ITEMS=['📕 미국 역사 교과서','📗 대수 II 문제집','📓 공책 세 권','🗓️ 시간표','🖼️ 문에 붙인 사진','👟 체육복과 운동화','🍎 사과 하나','🎧 이어폰','✏️ 필통','🔑 자물쇠 번호 쪽지','🧥 후드티','🏀 농구공'];
  let hud=null,btn=null,card=null,cur=null,lastT='';
  const mk=()=>{if(hud)return;const css=document.createElement('style');css.textContent='#schHud{position:fixed;top:96px;left:50%;max-width:calc(100% - 200px);box-sizing:border-box;transform:translateX(-50%);z-index:40;pointer-events:none;background:rgba(14,26,60,.82);color:#fff;border:1.5px solid #e8c45a;border-radius:14px;padding:5px 12px;font:600 12px/1.35 system-ui,sans-serif;text-align:center;display:none;white-space:normal}#schHud b{color:#e8c45a;font-size:13px}'+
      '#schBtn{position:fixed;left:50%;bottom:210px;transform:translateX(-50%);z-index:60;display:none;background:#1f5fbf;color:#fff;border:2px solid #fff;border-radius:24px;padding:10px 20px;font:800 15px system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.35)}'+
      '#schCard{position:fixed;left:50%;top:242px;transform:translateX(-50%);z-index:70;display:none;width:min(290px,84vw);background:#fffdf6;border-radius:18px;border:3px solid #1f5fbf;box-shadow:0 10px 30px rgba(0,0,0,.45);font:500 14px/1.5 system-ui,sans-serif;color:#222;padding:14px 16px}#schCard h3{margin:0 0 2px;font-size:17px;color:#13306b}#schCard .sub{color:#777;font-size:12px;margin-bottom:8px}#schCard li{list-style:none;padding:3px 0;border-bottom:1px dashed #ddd}#schCard ul{margin:0;padding:0}#schCard button{margin-top:10px;width:100%;padding:9px;border:0;border-radius:12px;background:#13306b;color:#fff;font:700 14px system-ui,sans-serif}';
    document.head.appendChild(css);hud=document.createElement('div');hud.id='schHud';btn=document.createElement('button');btn.id='schBtn';btn.textContent=TX('🔓 사물함 열기');addEventListener('ns-lang',()=>{btn.textContent=TX('🔓 사물함 열기');lastT=''});card=document.createElement('div');card.id='schCard';document.body.append(hud,btn,card);
    for(const ev of ['pointerdown','touchstart','mousedown'])for(const el of [btn,card])el.addEventListener(ev,q=>q.stopPropagation());
    btn.addEventListener('click',()=>{if(cur)openL(cur)});card.addEventListener('click',q=>{if(q.target.tagName==='BUTTON')closeL()})};
  const doorTex=n=>wiTex(64,128,(x,W,H)=>{x.fillStyle='#1f5fbf';x.fillRect(0,0,W,H);x.fillStyle='#163f80';x.fillRect(0,0,W,3);x.fillRect(0,0,3,H);x.fillRect(W-3,0,3,H);for(let k=0;k<5;k++){x.fillStyle='#123a76';x.fillRect(14,12+k*7,W-28,3)}x.fillStyle='#c9ccd2';x.fillRect(W-16,62,6,22);x.fillStyle='#e8e8e8';x.fillRect(W/2-14,50,28,10);x.fillStyle='#222';x.font='bold 9px Arial';x.textAlign='center';x.fillText(n,W/2,58)});
  const inTex=wiTex(64,128,(x,W,H)=>{x.fillStyle='#16181c';x.fillRect(0,0,W,H);x.fillStyle='#3a3e44';x.fillRect(0,H*.45,W,3);const C=['#a4161c','#1f5fbf','#2a7a3a','#d8a020'];for(let k=0;k<4;k++){x.fillStyle=C[k];x.fillRect(6+k*12,H*.45-34+k*2,10,32-k*2)}x.fillStyle='#e8e0d0';x.fillRect(10,12,26,20);x.fillStyle='#8ab0d8';x.fillRect(12,14,22,16);x.fillStyle='#7a6a5a';x.fillRect(8,H*.55,46,H*.35)});
  const openL=c=>{if(SCH.door)return;const X=WIN.X,e=WIN.sc,hold=new THREE.Group();hold.position.set(e.x,c.fl*4.6,e.z);hold.rotation.y=Math.PI;X.scene.add(hold);
    const L=c.L,cw=(L.a1-L.a0)/L.n,ac=L.a0+(c.i+.5)*cw,fr=new THREE.Group();if(L.ax==='s'){fr.position.set(ac,1.47,-L.at);fr.rotation.y=L.f>0?Math.PI:0}else{fr.position.set(L.at,1.47,-ac);fr.rotation.y=L.f>0?Math.PI/2:-Math.PI/2}hold.add(fr);
    const ins=new THREE.Mesh(new THREE.PlaneGeometry(cw-.02,.88),new THREE.MeshLambertMaterial({map:inTex,emissive:0x404040,emissiveMap:inTex}));ins.position.z=.004;fr.add(ins);
    const piv=new THREE.Group();piv.position.set(-cw/2,0,.012);fr.add(piv);const dm=new THREE.MeshLambertMaterial({map:doorTex(c.no),emissive:0x5a5a5a});const dr=new THREE.Mesh(new THREE.BoxGeometry(cw-.01,.9,.02),[dm,dm,dm,dm,dm,dm]);dr.position.x=cw/2;piv.add(dr);
    SCH.door={hold,piv,a:0,to:-1.9,c};let sd=c.no;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,pick=ITEMS.slice().sort(()=>rnd()-.5).slice(0,4);
    card.innerHTML='<h3>'+TX('🔐 사물함 #{0}',c.no)+'</h3><div class="sub">'+c.where+'</div><ul>'+pick.map(t=>'<li>'+TX(t)+'</li>').join('')+'</ul><button>'+TX('닫기')+'</button>';card.style.display='block';btn.style.display='none';try{WIN.T&&WIN.T.sfx('pick')}catch(err){}};
  const closeL=()=>{card.style.display='none';if(SCH.door)SCH.door.to=0};
  const clockTxt=()=>{let h=0,m=0,s=0;try{const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour12:false,hour:'2-digit',minute:'2-digit',second:'2-digit'}).formatToParts((window.GNOW?GNOW():new Date())),g=t=>+p.find(q=>q.type===t).value;h=g('hour')%24;m=g('minute');s=g('second')}catch(err){}
    const t=h*3600+m*60+s,P=[];for(let k=0;k<8;k++)P.push(8*3600+k*50*60);const f=v=>{v=Math.max(0,v);const mm=Math.floor(v/60),ss=v%60;return (mm>=60?TX('{0}시간 {1}분',Math.floor(mm/60),mm%60):String(mm).padStart(2,'0')+':'+String(ss).padStart(2,'0'))};
    if(t<P[0])return TX('{0}교시 시작까지 {1}',1,f(P[0]-t));for(let k=0;k<8;k++){if(t<P[k]+45*60)return TX('{0}교시 수업 중 · 끝까지 {1}',k+1,f(P[k]+45*60-t));if(k<7&&t<P[k+1])return TX('{0}교시 시작까지 {1}',k+2,f(P[k+1]-t))}return TX('방과 후 · 내일 1교시는 08:00')};
  const T1=CX.tick;CX.tick=(dt,T)=>{T1&&T1(dt,T);const X=WIN.X;if(!X||!WIN.sc1)return;WIN.T=T;mk();const w=window.__walker,u=21.25-w.x,s=w.z-372.03,on=T&&T.onFoot;
    if(!on||u<-20||u>20||s<-.6||s>37)SCH.fl=1;else if(lane(u,s))SCH.fl=u<-3.45?2:1;else if(lane2(u,s))SCH.fl=u>-3.45?3:2;   // 층은 계단 위치로(위 절반 2층). 높이(w.y)로 정하면 발이 늦게 따라와 끝에서 층이 안 바뀌어 막혔음
    const D=SCH.door;if(D){D.a+=(D.to-D.a)*Math.min(1,dt*7);D.piv.rotation.y=D.a;if(D.to===0&&Math.abs(D.a)<.02){D.hold.parent.remove(D.hold);SCH.door=null}else if(Math.hypot(w.x-D.c.x,w.z-D.c.z)>2.6&&D.to!==0)closeL()}
    // 복도를 걷는 학생(1층 6명)
    /* 복도를 걷는 학생(1층 6명). 2026-12-16 미고PO5 사용자 요청: 뚫고 지나가지 않고 피하기, 속도 각자 다르게, 가끔 멈춰 다른 곳 보기, 최대한 자연스럽게.
       앞 1.8m 안(옆 0.65m 폭)에 사람(플레이어·다른 학생·서 있는 학생·이름 있는 학생·미션 인물)이 있으면 넓은 쪽으로 비켜 지나가고, 양쪽 다 막히면 속도를 줄여 섰다 감.
       속도는 천천히 오르내리고, 걷다가 가끔(또는 목적지에서) 서서 사물함·지나가는 사람·반대쪽을 1.5~5초 봄 */
    /* 2·3층 복도 학생(PD4): 70~160초마다 1~3명으로 다시 정함. 나올 땐 교실 문에서 나와 복도를 오가고, 줄면 가까운 문으로 들어가 숨음. 앞 1.2m에 플레이어가 있으면 섬 */
    if(WIN.scH&&WIN.sc){const e=WIN.sc,ddt=Math.min(dt||.016,.1);for(const F of WIN.scH){const Q=F.P,R=Q.rnd;if((F.t-=ddt)<=0){F.t=70+R()*90;F.n=1+Math.floor(R()*3)}
      const near=(a,b)=>{let best=F.doors[0];for(const d of F.doors)if(Math.hypot(d[0]-a,d[1]-b)<Math.hypot(best[0]-a,best[1]-b))best=d;return best};
      F.q.forEach((q,k)=>{const want=k<F.n;
        if(q.st===0){if(!want)return;const d=F.doors[Math.floor(R()*F.doors.length)];q.u=d[0];q.s=d[1]+(d[1]<8?-.6:.6);q.path=[[d[0],q.ln],[-16+R()*32,q.ln]];q.st=1}
        else if(q.st===1&&!want){const d=near(q.u,q.s);q.path=[[d[0],q.ln],[d[0],d[1]+(d[1]<8?-.6:.6)]];q.st=2}
        const hold=()=>{const [x,z]=wiLW(e,q.u,q.s);Q.put(q.i,x,z,q.h,0,0,F.y0)};   // 선 자리에서도 넣어 줘야 걷는 동작이 멈춤
        if(q.wait>0){q.wait-=ddt;hold();return}
        const [tu,ts]=q.path[0],a=tu-q.u,c=ts-q.s,dd=Math.hypot(a,c);
        if(dd<.08){q.path.shift();if(!q.path.length){if(q.st===2){q.st=0;const [x,z]=wiLW(e,q.u,q.s);Q.put(q.i,x,z,q.h,0,0,-60);return}q.path=[[-16+R()*32,q.ln]];if(R()<.35)q.wait=1.5+R()*3.5}hold();return}
        const pu=21.25-w.x,ps=w.z-372.03,md=Math.hypot(pu-q.u,ps-q.s);if(on&&SCH.fl===F.fl&&md<1.2&&((pu-q.u)*a+(ps-q.s)*c)>0){q.wait=.4;hold();return}   // 플레이어가 앞에 있으면 잠깐 섬
        const m=Math.min(1,q.sp*ddt/dd);q.u+=a*m;q.s+=c*m;q.h=wiLH(e,a,c);const [x,z]=wiLW(e,q.u,q.s);Q.put(q.i,x,z,q.h,0,0,F.y0)});Q.flush()}}
    const P=WIN.scP,e=WIN.sc;if(P&&WIN.scW){dt=Math.min(dt||.016,.1);const R=P.rnd,W=WIN.scW,toU=(x,z)=>{const dx=x-e.x,dz=z-e.z;return [dx*e.nz-dz*e.nx,-dx*e.nx-dz*e.nz]};
      const ob=[];for(const q of W)ob.push([q.u,q.s,q]);
      for(const k of [1,2,3]){const q=P.S&&P.S[k];if(q&&q.set){const [a,c]=toU(q.x,q.z);ob.push([a,c,null])}}
      if(WIN.scStu)for(const q of WIN.scStu)ob.push([q.u,q.s,null]);
      if(on&&w.y<1.2)ob.push([u,s,'me']);
      const MS=window.__miss&&window.__miss.M;if(MS)for(const N of MS.npcs.concat(MS.keep))if(N&&N.x!=null){const [a,c]=toU(N.x,N.z);ob.push([a,c,null])}
      const wr=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a},S0=6.75,S1=9.25;
      const dU=u0=>{let b=8;for(const d of [8,-13.8])if(Math.abs(d-u0)<Math.abs(b-u0))b=d;return b};   // 가까운 교실 문(1층 복도 북쪽)
      /* 복도 사람 수는 그때그때 다름(2026-12-16 미고PO5 사용자 요청: 항상 많지 않고 랜덤으로 없거나 많거나). 70~160초마다 다시 정함:
         없음 20%(걷는 0·서 있는 0) / 조금 30%(2~3·1) / 보통 30%(5~6·3) / 많음 20%(9~10·3). 줄면 교실 문으로 들어가고, 늘면 문에서 나옴 */
      const D=WIN.scDen||(WIN.scDen={t:0,n:0,st:0});if((D.t-=dt)<=0){const r=R();D.t=70+R()*90;
        const tot=1+Math.floor(r*3);D.st=Math.floor(R()*(tot+1));D.n=tot-D.st}   // 2026-12-17 PD4 사용자 선택: 복도 익명 학생은 걷는·서 있는 학생 합쳐 1~3명(무작위)
      const hideAt=(i,du)=>{const [x,z]=wiLW(e,du,10.5);P.put(i,x,z,wiLH(e,0,-1),0,0,-60)};
      // 서 있는 학생 1~3: 모델 받기 전엔 문 안에 숨어 있다가, 받으면 문→복도→자리로 걸어 나옴
      if(WIN.scStand)WIN.scStand.forEach((g,k)=>{const R=P.S[g.i];if(!R)return;g.du=g.du??dU(g.u);const want=k<D.st;   // st 0 문 안·1 나오는 중·2 자리에 섬·3 들어가는 중·4 들어감(숨김)
        if(!R.I){const [x,z]=wiLW(e,g.du,10.5);P.put(g.i,x,z,wiLH(e,0,-1),0,0);return}
        if(g.st===2){if(want)return;g.st=3;g.pu=g.u;g.ps=g.s;g.path=[[g.du,8.2],[g.du,10.5]]}
        if(g.st===4||(!g.st&&!want)){g.st=4;if(want)g.st=0;else{hideAt(g.i,g.du);return}}
        if(!g.st){g.st=1;g.pu=g.du;g.ps=10.5;g.path=[[g.du,8.2],[g.u,g.s]]}
        const [tu,ts]=g.path[0],a=tu-g.pu,c=ts-g.ps,d=Math.hypot(a,c);if(d<.06){g.path.shift();if(!g.path.length){if(g.st===3){g.st=4;hideAt(g.i,g.du);return}g.st=2;const [x,z]=wiLW(e,g.u,g.s);P.put(g.i,x,z,g.h,0,0);return}}
        else{const k=Math.min(1,1.05*dt/d);g.pu+=a*k;g.ps+=c*k;g.hh=wiLH(e,a,c)}const [x,z]=wiLW(e,g.pu,g.ps);P.put(g.i,x,z,g.hh??g.h,0,0)});
      W.forEach((q,k)=>{q.on=k<D.n});
      for(const q of W){let want=0;const du=q.t-q.u,dir=Math.sign(du)||1;
        {const R=P.S&&P.S[q.i];if(R&&!R.I){q.u=dU(q.u);q.s=q.ls=10.5;q.v=0;q.wait=0;q.ex=1;q.h=wiLH(e,0,-1);const [x,z]=wiLW(e,q.u,q.s);P.put(q.i,x,z,q.h,0,0);continue}   // 모델 받기 전: 문 안(안 보임)
         if(q.hid){if(!q.on){hideAt(q.i,q.u);continue}q.hid=0;q.u=P.rnd()<.5?8:-13.8;q.s=q.ls=10.5;q.v=0;q.wait=0;q.ex=1}   // 숨어 있다가 다시 나옴
         if(R&&R.I&&q.ex&&!q.on&&q.s>=10.4){q.hid=1;q.ex=0;hideAt(q.i,q.u);continue}   // 받았지만 지금은 나올 차례가 아님
         if(q.lv){if(q.on&&q.s<10){q.lv=0}else if(Math.abs(q.u-q.lvU)<.3){q.s+=1.05*dt;q.h=wiLH(e,0,1);const [x,z]=wiLW(e,q.u,q.s);P.put(q.i,x,z,q.h,0,0);if(q.s>=10.5){q.lv=0;q.hid=1;hideAt(q.i,q.u)}continue}else{q.t=q.lvU;q.wait=0;q.ln=8.7}}   // 교실로 들어가기
         else if(!q.on&&!q.ex){q.lv=1;q.lvU=dU(q.u);q.t=q.lvU;q.wait=0}
         if(q.ex){q.s-=1.05*dt;q.ls=q.s;q.h=wiLH(e,0,-1);if(q.s<=q.ln){q.ex=0;q.ls=q.s}const [x,z]=wiLW(e,q.u,q.s);P.put(q.i,x,z,q.h,0,0);continue}}   // 받으면 문에서 복도로 걸어 나옴
        if(q.wait>0){q.wait-=dt;if(q.wait<=0)q.lh=null}
        else if(Math.abs(du)<.3&&!q.lv){q.t=-16+R()*32;if(R()<.55){q.wait=1.5+R()*3.5;q.lh=null}q.ln=7.1+R()*1.9}
        else{want=q.sp;q.nx-=dt;if(q.nx<=0){q.nx=4+R()*8;if(R()<.35){q.wait=1.5+R()*3;q.lh=null}else q.sp=Math.max(.6,Math.min(1.55,q.sp+(R()-.5)*.3))}}
        // 앞 살피기
        let blkC=0,best=null;for(const [ou,os,oq] of ob){if(oq===q)continue;const fu=(ou-q.u)*dir,ds=os-q.s;if(fu<-.4||fu>1.8||Math.abs(ds)>.75)continue;if(!best||fu<best[0])best=[fu,ds,oq]}
        let ls=q.ln;if(best&&want>0){const [fu,ds]=best,os=q.s+ds,sd=ds>0?-1:1,cand=[os+sd*.9,os-sd*.9];
          const free=c=>c>S0&&c<S1&&!ob.some(([ou,o2,oq])=>oq!==q&&Math.abs(o2-c)<.62&&(ou-q.u)*dir>-.4&&(ou-q.u)*dir<1.8);
          const c=cand.find(free);if(c!=null){ls=c;if(fu<.75&&Math.abs(ds)<.6)want*=fu<.45?0:.4}else{want*=fu<.9?0:.35;if(fu<.9){q.blk+=dt;if(q.blk>2.5){q.t=q.u-dir*(3+R()*6);q.blk=0}}}}else q.blk=Math.max(0,q.blk-dt);
        q.ls+=(ls-q.ls)*Math.min(1,dt*1.6);
        // 서로 너무 붙으면 살짝 밀어냄
        for(const [ou,os,oq] of ob){if(oq===q)continue;const a=q.u-ou,c=q.s-os,d=Math.hypot(a,c);if(d<.62&&d>.001){const k=(.62-d)*Math.min(1,dt*6);q.u+=a/d*k*.5;q.s+=c/d*k;q.ls+=c/d*k}}
        q.ls=Math.max(S0,Math.min(S1,q.ls));
        q.v+=(want-q.v)*Math.min(1,dt*(want>q.v?1.8:3.2));const ou0=q.u,os0=q.s;q.u+=dir*q.v*dt;q.s+=(q.ls-q.s)*Math.min(1,dt*2.2);
        // 몸 방향: 걸을 땐 가는 쪽(옆걸음 섞음), 서 있을 땐 둘러볼 곳
        let th;if(q.v>.12)th=wiLH(e,q.u-ou0,(q.s-os0)*.8);
        else{if(q.lh==null){const r=R();if(r<.4)q.lh=wiLH(e,(R()-.5)*.6,q.s>8?1:-1);else if(r<.7){let nb=null,nd=6;for(const [ou,os,oq] of ob){if(oq===q)continue;const d=Math.hypot(ou-q.u,os-q.s);if(d<nd){nd=d;nb=[ou,os]}}q.lh=nb?wiLH(e,nb[0]-q.u,nb[1]-q.s):wiLH(e,-dir,0)}else q.lh=wiLH(e,-dir,(R()-.5))}th=q.lh}
        q.h+=wr(th-q.h)*Math.min(1,dt*(q.v>.12?5:2.2));
        const [x,z]=wiLW(e,q.u,q.s);P.put(q.i,x,z,q.h,0,0)}P.flush()}
    const E=WIN.scF[SCH.fl-1];let ri=-1;if(on&&E&&s>.25)ri=E.rooms.findIndex(r=>u>r.u0&&u<r.u1&&s>r.s0&&s<r.s1);
    if(ri>=0)wasIn=true;else if(wasIn&&on&&s<-.4&&Math.abs(u)<4){wasIn=false;try{T.toast('W 46th Street','You stepped out of school')}catch(err){}}else if(!on||s<-2)wasIn=false;
    if(ri<0){hud.style.display=btn.style.display='none';cur=null;return}
    {const key=SCH.fl+'|'+ri;if(key!==lastT){lastT=key;hud.innerHTML='<b>🏫 '+TX(NM[SCH.fl-1][ri])+'</b>';hud.style.display='block';clearTimeout(hud.tm);hud.tm=setTimeout(()=>{hud.style.display='none'},1000)}}   // 새 방에 들어설 때만 방 이름을 1초 보여 줌(층은 빼고, 2초→1초 사용자 요청), 수업 남은 시간 줄은 뺌(2026-12-16 미고PO5 사용자 선택 1·'1층 빼고')
    cur=null;if(Math.abs(w.y-(SCH.fl-1)*4.6)<.3)for(let j=0;j<WIN.scLock.length;j++){const L=WIN.scLock[j];if(L.fl!==SCH.fl-1)continue;const a=L.ax==='s'?u:s,b=L.ax==='s'?s:u,dd=(b-L.at)*L.f;if(a<L.a0+.05||a>L.a1-.05||dd<0||dd>1.1)continue;
      const i=Math.min(L.n-1,Math.floor((a-L.a0)/((L.a1-L.a0)/L.n)));cur={L,i,fl:SCH.fl-1,no:(SCH.fl*1000)+j*40+i+101,where:TX('{0}층 · {1}',SCH.fl,NM[SCH.fl-1][ri]),x:w.x,z:w.z};break}
    btn.style.display='none';   // 사물함 열기 없앰(2026-12-17 사용자 선택). 버튼·카드 코드는 남겨 둠(cur 계산도 그대로)
}}

/* 교실 들어가기(2026-12-15 사용자 선택 1: 카지노 VIP룸 방식, 버튼 없음). 교실 문에 파란 두짝 문 — 다가가면 열림, 문 앞 1.6m 안에서 문 쪽으로 걸으면 문 폭으로 끌어 줌,
   복도에서 문 3.5m 안이면 카메라가 문 쪽으로 조금 돎, 교실 안에서는 카메라가 칠판 쪽을 봄. 조이스틱 방향은 손을 뗐을 때만 카메라를 따라감. 시험 훅 window.__cls */
{const CL=[{fl:0,u:8,s:10,i:1,no:'101',ri:2,vy:0},{fl:1,u:12,s:6,i:-1,no:'201',ri:2,vy:-Math.PI/2},{fl:1,u:-12,s:6,i:-1,no:'202',ri:3,vy:Math.PI/2},{fl:1,u:8,s:10,i:1,no:'LAB',ri:4,vy:0},{fl:1,u:-13.8,s:10,i:1,no:'ART',ri:6,vy:0},
  {fl:2,u:0,s:6,i:-1,no:'305',ri:0,vy:-Math.PI/2},{fl:2,u:12,s:6,i:-1,no:'301',ri:2,vy:-Math.PI/2},{fl:2,u:-12,s:6,i:-1,no:'302',ri:3,vy:Math.PI/2},{fl:2,u:8,s:10,i:1,no:'303',ri:4,vy:0}];   // fl:2 = 3층(2026-12-17 PD4)
  const wr=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
  const S=window.__cls={CL,cy:null,room:null,near:null};let built=false;
  const build=()=>{const X=WIN.X,e=WIN.sc;if(!X||!e)return;built=true;
    const tex=wiTex(64,160,(x,W,H)=>{x.fillStyle='#1f5fbf';x.fillRect(0,0,W,H);x.fillStyle='#163f80';x.fillRect(0,0,W,4);x.fillRect(0,0,4,H);x.fillRect(W-4,0,4,H);x.fillRect(0,H-4,W,4);
      x.fillStyle='#0d2f66';x.fillRect(20,18,24,46);x.fillStyle='#bcd4ee';x.fillRect(23,21,18,40);x.fillStyle='rgba(255,255,255,.55)';x.fillRect(25,23,4,30);x.fillStyle='#c9ccd2';x.fillRect(8,84,48,6);x.fillStyle='#8a8f96';x.fillRect(8,90,48,2);x.fillStyle='#123a76';x.fillRect(8,150,48,4)});
    const dm=new THREE.MeshLambertMaterial({map:tex,emissive:0x3a3a3a,emissiveMap:tex}),fm=new THREE.MeshLambertMaterial({color:0x5a4a36,emissive:0x1a140c});
    for(const c of CL){const hold=new THREE.Group();hold.position.set(e.x,c.fl*4.6,e.z);hold.rotation.y=Math.PI;X.scene.add(hold);const z=-c.s;
      for(const sg of [-1,1]){const f=new THREE.Mesh(new THREE.BoxGeometry(.1,2.36,.34),fm);f.position.set(c.u+sg*.93,1.18,z);hold.add(f)}
      const t=new THREE.Mesh(new THREE.BoxGeometry(1.96,.1,.34),fm);t.position.set(c.u,2.33,z);hold.add(t);
      c.L=[];for(const sg of [-1,1]){const pv=new THREE.Group();pv.position.set(c.u+sg*.88,0,z);const d=new THREE.Mesh(new THREE.BoxGeometry(.87,2.2,.05),dm);d.position.set(-sg*.44,1.12,0);if(sg>0)d.scale.x=-1;pv.add(d);hold.add(pv);c.L.push({pv,sg})}
      c.a=0}};
  const T0=CX.tick;CX.tick=(dt,T)=>{T0&&T0(dt,T);if(!WIN.sc1||!WIN.X)return;if(!built)build();if(!built)return;dt=Math.min(dt||.016,.1);
    const w=window.__walker,on=T&&T.onFoot,u=21.25-w.x,s=w.z-372.03,fl=(WIN.sch&&WIN.sch.fl||1)-1,lv=Math.abs(w.y-fl*4.6)<.4,E=WIN.scF[fl];
    let room=null,near=null,nd=1e9;
    for(const c of CL){const d=Math.hypot(u-c.u,s-c.s),open=on&&lv&&c.fl===fl&&d<2.4;c.a+=((open?1.45:0)-c.a)*Math.min(1,dt*6);for(const L of c.L)L.pv.rotation.y=L.sg<0?c.i*c.a:-c.i*c.a;
      if(!on||!lv||c.fl!==fl)continue;const r=E&&E.rooms[c.ri];if(r&&u>r.u0&&u<r.u1&&s>r.s0&&s<r.s1)room=c;else if(d<nd){nd=d;near=c}}
    S.room=room;S.near=nd<3.5?near:null;
    if(S.lx!=null&&Math.hypot(w.x-S.lx,w.z-S.lz)>3)S.cy=null;S.lx=w.x;S.lz=w.z;   // 순간 이동(시작·나가기)하면 카메라 방향 기억을 버림
    // 문 앞 1.6m 안에서 문 쪽으로 걸으면 문 폭 안으로 끌어 줌
    if(on&&lv&&w.speed>.1){for(const c of CL){if(c.fl!==fl)continue;const ds=s-c.s,du=c.u-u;if(Math.abs(ds)>1.6||Math.abs(du)>1.6||Math.abs(du)<.08)continue;const vs=Math.cos(w.h);if(vs*ds>=0||Math.abs(vs)<.3)continue;
      const nu=u+Math.sign(du)*Math.min(Math.abs(du),dt*2.4*Math.abs(vs)),nx=21.25-nu;if(window.__wiBlock&&window.__wiBlock(nx,w.z,w.y)===true)continue;w.x=nx;break}}
    // 카메라 방향
    const lk=window.__look&&performance.now()-window.__look.t<4000;   // 손가락으로 시선을 끄는 중·끈 뒤 4초는 카메라를 돌리지 않음
    if(lk)S.cy=null;
    let tg=null;if(on&&!lk&&!(window.__fpWalk&&window.__fpWalk())){if(room)tg=room.vy;else if(S.near){const c=S.near,dy=c.i>0?0:Math.PI,k=.45*Math.max(0,(3.5-nd)/3.5);tg=w.camYaw+wr(dy-w.camYaw)*k}}
    if(tg==null){if(S.cy!=null){S.cy+=wr(w.camYaw-S.cy)*Math.min(1,dt*3);if(Math.abs(wr(w.camYaw-S.cy))<.02)S.cy=null}}
    else{if(S.cy==null)S.cy=w.camYaw;S.cy=wr(S.cy+wr(tg-S.cy)*Math.min(1,dt*(room?2.2:3)))}
    if(S.cy!=null&&w.speed<.05&&!(window.TALK&&TALK.on))w.camYaw=S.cy;   // 손을 뗐을 때만 조작 방향이 카메라를 따라감
  };
  const Y0=CX.camYaw;CX.camYaw=w=>{const v=Y0&&Y0(w);return v!=null?v:S.cy}}
/* ---- 학생 4명(제이미·레이첼·크리스·케이트, docs/WORLD.md) 1층 사물함 복도 정해진 자리(2026-12-15 미고4, 사용자 선택).
   모습은 아직 보류라 행인 몸에 교복 색(네이비 블레이저·버건디 넥타이, 남 회색 바지·여 버건디 치마)과 머리색만 정하고 머리 위 이름표를 붙임. 제이미·크리스(절친)는 동쪽, 레이첼·케이트(앙숙 친구)는 로비 앞 ---- */
{const A9=CX.afterLandmarks;CX.afterLandmarks=X=>{A9&&A9(X);const mk=WIN.scMk;if(!mk||!WIN.sc)return;WIN.scMk=()=>{mk();
  const e=WIN.sc,NV=0x1c2a5e,BG=0x6e1a2a,WH=0xf4f2ee;
  const ST=WIN.scStu=[   // n 이름, g 여학생, hr 머리색, sk 피부, u·s 자리, f 보는 쪽(du,ds)
    {id:'jamie',n:'Jamie',g:0,hr:0xc8a060,sk:0xeec6a6,u:4.4,s:9.15,f:[-1,-.7]},
    {id:'chris',n:'Chris',g:0,hr:0x2a1a10,sk:0xe6bc98,u:3.5,s:8.6,f:[1,.6]},
    {id:'rachel',n:'Rachel',g:1,hr:0xe2c272,sk:0xf2cdb0,u:-2.5,s:6.85,f:[.5,1]},
    {id:'kate',n:'Kate',g:1,hr:0x3a2010,sk:0xf0c8a8,u:-1.6,s:7.35,f:[-1,-.3]}];
  const P=wiCrowd(X,4,77,(i,L,B)=>{const q=ST[i],m=L.mk;m[0]=m[1]=m[2]=0;const on=p=>{m[(p/22)|0]|=1<<(p%22)};
    for(const k of ['HS','LSLV','TIE','COLLAR','SL','SR'])on(B[k]);if(q.g){on(B.HL);on(B.SKIRT)}else on(B.SHIRTV);
    L.mk0=m.slice();L.cols=[q.sk,q.hr,0x2a2a2a,0];L.col2=[q.g?BG:WH,BG,0x2a1a10,0];L.top=NV;L.pants=q.g?q.sk:0x3a3e48;L.arm=0;L.lh=L.rh=0});
  if(!P)return;WIN.scSP=P;
  const tag=t=>{const c=document.createElement('canvas');c.width=256;c.height=80;const x=c.getContext('2d');x.fillStyle='rgba(19,48,107,.88)';x.beginPath();x.roundRect(8,10,240,60,30);x.fill();
    x.strokeStyle='#c9a646';x.lineWidth=4;x.stroke();x.fillStyle='#fff';x.font='bold 40px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,128,42);
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true}));s.scale.set(.75,.235,1);return s};
  WIN.scTag=[];const me=X.hero&&X.hero();ST.forEach((q,i)=>{const [x,z]=wiLW(e,q.u,q.s);q.h0=wiLH(e,q.f[0],q.f[1]);if(q.id===me){q.me=1;P.put(i,x,z,0,0,0,-60);return}   // 플레이어가 고른 학생은 복도에 세우지 않음
  const s=tag(q.n);s.position.set(x,2.05+(i%2)*.27,z);X.scene.add(s);WIN.scTag.push(s);if(X.npcChar){q.wait=1;s.visible=false;P.put(i,x,z,0,0,0,-60)}else P.put(i,x,z,wiLH(e,q.f[0],q.f[1]),0,0)});P.flush();   // 모델을 받기 전에는 블록·이름표를 숨김(2026-12-16 미고PO5)
  // 게임 모델이 있는 학생(chars/<id>/<id>_game.json, 다른 세션에서 만든 것)은 그 모델로 바꿔 세운다. 없으면 교복 색 행인 몸 그대로
  WIN.scNpc=[];WIN.scPend=0;if(X.npcChar)ST.forEach((q,i)=>!q.me&&++WIN.scPend&&fetch('chars/'+q.id+'/'+q.id+'_game.json',{method:'HEAD'}).then(r=>{if(!r.ok)throw new Error('no model');return X.npcChar(q.id).then(({root,K})=>{q.root=root;q.K=K;const [x,z]=wiLW(e,q.u,q.s);root.position.set(x,0,z);root.rotation.y=wiLH(e,q.f[0],q.f[1]);X.scene.add(root);WIN.scNpc.push(root);
    P.put(i,x,z,0,0,0,-60);P.flush();q.wait=0;q.enter=1})}).catch(err=>{q.wait=0;console.warn('student model',q.id,err)}).finally(()=>WIN.scPend--))}}}
/* 교실 문에서 걸어 나오기(2026-12-16 미고PO5 사용자 요청: 로딩되기 전까지는 화면에 안 나타나고, 받으면 교실 안에서 걸어 나옴). 1층 복도 북쪽 문 u 8(교실 101)·-13.8·3.5(옆 통로), 문 안 s 10.5에서 나와 복도 s 8.2를 거쳐 자리로.
   플레이어가 멀리 있어 안 보이면 그냥 자리에 선다 */
const SC_DOOR=[8,-13.8,3.5];WIN.scEnter=(u,s,near)=>{if(!near)return null;let du=SC_DOOR[0];for(const d of SC_DOOR)if(Math.abs(d-u)<Math.abs(du-u))du=d;return [[du,10.5],[du,8.2],[u,s]]};
/* 학생 대사(2026-12-15 미고4, 미고5 다듬음): 2.6m 안으로 다가가면 그 학생이 플레이어 쪽으로 돌아보고 화면 아래 말풍선에 한 줄(영어 + 한국어)과 목소리(sfx/<id>/hi_<번호>.mp3, 번호는 아래 줄 순서 0부터,
   만들기 tools/voice/school_hi.py). 같은 학생은 9초 뒤에 다시. 셋째 값: 그 학생 이야기라 그 학생으로 플레이할 땐 빼는 줄. 말투: 제이미 담담·자조, 크리스 거들먹·장난, 레이첼 밝고 짧게(제이미 이름은 안 부름), 케이트 도도한 셀럽 */
const SC_LINES={jamie:[["Hey. Bell's not for a while.","어이. 종 치려면 아직 멀었어."],["Don't tell anyone I was early.","나 일찍 온 거 아무한테도 말하지 마."],["Lunch is on you. Kidding. Mostly.","점심은 네가 사. 농담이야. 거의."],["Same blazer as last year. Still works.","작년이랑 같은 블레이저. 아직 멀쩡해."],["Chris owes me twenty bucks.","Chris가 나한테 20달러 빚졌어.",'chris'],["Is Rachel here yet? Just asking.","Rachel 왔어? 그냥 물어보는 거야.",'rachel']],
  chris:[["Skip first period with me.","1교시 나랑 땡땡이 치자."],["Relax. My dad donates.","진정해. 우리 아빠가 기부하거든."],["Detention? Been there. Twice today.","방과 후 남기? 오늘만 벌써 두 번째야."],["Nice shoes. Mine cost more.","신발 예쁘네. 내 건 더 비싸."],["Jamie's broke again. Classic.","Jamie 또 빈털터리야. 늘 그렇지.",'jamie'],["Rachel smiled at me. Twice.","Rachel이 나 보고 웃었어. 두 번이나.",'rachel'],["Kate looks good today. Don't tell her.","Kate 오늘 예쁘네. 말하지 마.",'kate']],
  rachel:[["Morning! You look half asleep.","좋은 아침! 반쯤 자는 얼굴이네."],["Walk me to class?","교실까지 같이 갈래?"],["Hair's fine. Mostly. Right?","머리 괜찮지? 거의. 그렇지?"],["Smile first. Panic later.","일단 웃고, 당황은 나중에."],["Kate's late again. Shocking.","Kate 또 늦는대. 놀랍지도 않다.",'kate'],["Chris keeps texting me. Ugh.","Chris가 자꾸 문자 해. 으.",'chris'],["Is he here yet? Never mind.","걔 왔어? 아냐, 됐어.",'jamie']],
  kate:[["Don't block my light. I'm filming.","내 조명 가리지 마. 찍는 중이야."],["Shopping after school. Obviously.","방과 후엔 쇼핑. 당연하지."],["Homework? Never heard of it.","숙제? 처음 듣는데."],["Smile. You're in my story.","웃어. 너 내 스토리에 나와."],["This bag? Paris. Last week.","이 가방? 파리. 지난주."],["Rachel copied my bag. Again.","Rachel이 또 내 가방 따라 샀어.",'rachel']]};
/* 2층으로 옮겨 가기(2026-12-15 미고5): 친구끼리 짝(제이미·크리스 → 2층 복도, 레이첼·케이트 → 도서관)으로 45~110초마다 반반 확률로 층을 바꾼다.
   플레이어가 두 자리 어느 쪽에서든 12m 안이면 옮기지 않는다(눈앞에서 사라지지 않게). 자리: u·s·보는 쪽 */
const SC_ALT={jamie:[9.6,8.45,[1,-.4]],chris:[10.45,7.85,[-1,.5]],rachel:[3.1,4.9,[.7,-.8]],kate:[3.9,4.3,[-1,.5]]},SC_PAIR=[['jamie','chris'],['rachel','kate']];
/* 미고6: 셋째 자리(fl 2) — 제이미·크리스 → 과학실 앞쪽, 레이첼·케이트 → 미술실 이젤 앞. 층을 바꿀 때 지금 자리 말고 남은 두 곳 중 하나로 */
const SC_ALT2={jamie:[11.1,11.3,[1,.25]],chris:[12.15,11.15,[-1,.3]],rachel:[-13.0,17.75,[0,1]],kate:[-11.9,17.35,[-1,.45]]};
const scSpot=(q,fl)=>fl===2?SC_ALT2[q.id]:fl?SC_ALT[q.id]:[q.u,q.s,q.f];
{let box=null,boxT=0,tt=0,vSrc=null,vN=0;
  const voice=(id,n)=>{const A=WIN.T&&WIN.T.audio;if(!A)return;const {AC,master}=A;if(AC.state==='suspended')AC.resume();try{vSrc&&vSrc.stop()}catch(err){}vSrc=null;const k=++vN;
    fetch('sfx/'+id+'/hi_'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status)).then(x=>AC.decodeAudioData(x)).then(b=>{if(k!==vN)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=.95;s.connect(g);g.connect(master);s.start();vSrc=s;WIN.X&&WIN.X.npcSay&&WIN.X.npcSay(id,b)}).catch(()=>{})};
  const say=(q,me)=>{const all=SC_LINES[q.id],L=all.map((l,n)=>[l,n]).filter(([l])=>l[2]!==me);q.k=((q.k??Math.floor(Math.random()*L.length))+1)%L.length;const [l,n]=L[q.k];
    if(!box){box=document.createElement('div');box.id='scSay';box.style.cssText='position:fixed;left:50%;top:242px;transform:translateX(-50%);width:min(330px,calc(100vw - 32px));background:rgba(19,48,107,.93);border:2px solid #c9a646;border-radius:14px;padding:9px 13px;color:#fff;font:15px/1.35 sans-serif;z-index:30;pointer-events:auto;box-shadow:0 4px 14px rgba(0,0,0,.35)';document.body.appendChild(box);const st=document.createElement('style');st.textContent='#scSay .ko{display:none;margin-top:4px;opacity:.85;font-size:13px}#scSay.tro .ko{display:block}#scSay .tr{display:block;margin-top:5px;text-align:right;font-size:12px;color:#e8c96a;text-decoration:underline;cursor:pointer}';document.head.appendChild(st)}
    box.classList.remove('tro');box.innerHTML='<b style="color:#e8c96a">'+TX(q.n)+'</b><br>'+l[0]+'<span class="ko"></span>';box.style.display='block';boxT=3.8;voice(q.id,n);
    const tl=window.TALK&&TALK.trLink&&TALK.trLink(box,l[0],l[1],'tro');   // 영어만 보이고, 기기 언어가 영어가 아니면 '번역보기'를 눌러야 번역(2026-12-15 사용자 요청)
    if(tl){tl.addEventListener('click',()=>{boxT=Math.max(boxT,9)});box.append(tl)}};
  const spot=q=>scSpot(q,q.fl);
  const place=q=>{const e=WIN.sc,X=WIN.X,[u,s0,f]=spot(q),[x,z]=wiLW(e,u,s0),y=q.fl?4.6:0;q.x=x;q.z=z;q.y=y;q.h0=q.hh=wiLH(e,f[0],f[1]);
    if(q.root){q.root.position.set(x,y,z);q.root.rotation.y=q.h0;WIN.scSP.put(q.i,x,z,0,0,0,-60)}else WIN.scSP.put(q.i,x,z,q.h0,0,0,y);WIN.scSP.flush();if(q.tag)q.tag.position.set(x,y+2.05+(q.i%2)*.27,z)};
  const move=(pr,fl)=>{for(const id of pr){const q=WIN.scStu.find(o=>o.id===id);if(q&&!q.me){q.fl=fl;place(q)}}};
  window.__school&&(window.__school.stuMove=(a,fl)=>move(SC_PAIR[a],fl));
  const pt=SC_PAIR.map(()=>45+Math.random()*65);
  const T2=CX.tick;CX.tick=(dt,T)=>{T2&&T2(dt,T);const X=WIN.X,P=WIN.scSP;if(!P||!X.camera)return;dt=Math.min(dt||.016,.1);tt+=dt;const e=WIN.sc,cp=X.camera.position,nr=Math.hypot(cp.x-e.x,cp.z-e.z-18)<140;P.show(nr);for(const s of WIN.scTag)s.visible=nr;for(const r of WIN.scNpc)r.visible=nr;
    {const cu=21.25-cp.x,cs=cp.z-372.03;X.litIn&&X.litIn(cu>-20&&cu<20&&cs>-.4&&cs<37&&cp.y<9.5?1:0)}   // 카메라가 학교 안이면 사람도 실내 불빛만큼 밝게
    if(boxT>0&&(boxT-=dt)<=0&&box)box.style.display='none';if(!nr)return;
    const w=window.__walker,me=X.hero&&X.hero();let near=null,nd=2.6;
    if(!WIN.scStu[0].tag){WIN.scStu.forEach((q,i)=>{q.i=i;q.fl=0});let k=0;WIN.scStu.forEach(q=>{if(!q.me)q.tag=WIN.scTag[k++]})}
    SC_PAIR.forEach((pr,a)=>{if((pt[a]-=dt)>0)return;pt[a]=45+Math.random()*65;if(Math.random()<.5)return;const Q=pr.map(id=>WIN.scStu.find(o=>o.id===id));
      const far=Q.every(q=>[0,1,2].every(f=>{const p=scSpot(q,f),[x0,z0]=wiLW(e,p[0],p[1]);return Math.hypot(w.x-x0,w.z-z0)>12}));if(far)move(pr,((Q.find(q=>!q.me)||Q[0]).fl+1+(Math.random()<.5?1:0))%3)});
    WIN.scStu.forEach((q,i)=>{if(q.me)return;if(q.wait){if(q.tag)q.tag.visible=false;return}if(q.x===undefined||(q.root&&!q.rp&&(q.rp=1)))place(q);   // 모델이 늦게 도착하면 지금 층 자리로 다시
      if(q.enter===1){q.enter=0;const cu=21.25-cp.x,cs=cp.z-372.03,[u0,s0]=scSpot(q,q.fl);q.path=!q.fl&&Math.abs(w.y||0)<1&&cu>-20&&cu<20&&cs>-.6&&cs<37&&Math.hypot(cu-u0,cs-s0)<24?WIN.scEnter(u0,s0,1):null;if(q.path){const [a,b]=q.path[0];q.pu=a;q.ps=b}}
      if(q.path&&q.root){const [tu,ts]=q.path[0],du=tu-q.pu,ds=ts-q.ps,d=Math.hypot(du,ds),sp=1.15;if(d<.06){q.path.shift();if(!q.path.length){q.path=null;place(q)}}
        if(q.path){const k=Math.min(1,sp*dt/Math.max(d,.001));q.pu+=du*k;q.ps+=ds*k;const [x2,z2]=wiLW(e,q.pu,q.ps);q.root.position.set(x2,0,z2);let dh=wiLH(e,du,ds)-q.root.rotation.y;dh=Math.atan2(Math.sin(dh),Math.cos(dh));q.root.rotation.y+=dh*Math.min(1,dt*6);
          if(q.tag)q.tag.position.set(x2,2.05+(q.i%2)*.27,z2);X.npcPose(q.id,q.K,dt,sp);return}}
      const x=q.x,z=q.z;q.cd=Math.max(0,(q.cd||0)-dt);const d=w&&Math.abs((w.y||0)-q.y)<.5?Math.hypot(w.x-x,w.z-z):99;if(d<nd){nd=d;near=q}
      const look=d<3.5?Math.atan2(w.x-x,w.z-z):q.h0;   // 가까이 오면 몸을 플레이어 쪽으로
      if(q.root){const yd=X.stuYield&&X.stuYield(q,x,z,q.y,dt),yw=q.yv>.3;if(yd||q.ox){q.root.position.set(x+q.ox,q.y,z+q.oz);if(q.tag)q.tag.position.set(x+q.ox,q.y+2.05+(q.i%2)*.27,z+q.oz)}   /* 학생들5: 플레이어 앞길이면 옆으로 비킴(index.html stuYield) */
        let dh=(yw?q.yh:look)-q.root.rotation.y;dh=Math.atan2(Math.sin(dh),Math.cos(dh));q.root.rotation.y+=dh*Math.min(1,dt*(yw?8:3));X.npcPose(q.id,q.K,dt,yw?Math.min(2,q.yv*1.4):0)}
      else{const h0=q.hh??q.h0;q.hh=h0+Math.atan2(Math.sin(look-h0),Math.cos(look-h0))*Math.min(1,dt*3);P.put(i,x,z,q.hh,Math.sin(tt*1.3+i)*.035,0,q.y)}});   // 모델 없는 학생: 팔 살짝 흔들며 숨쉬기
    P.flush();if(near&&!near.cd&&boxT<=0){say(near,me);near.cd=9}}}

return CX})();
