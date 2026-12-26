import * as T from './three.js'
import {OrbitControls} from './orbit.js'
import {Software} from './Software.js'
let renderer,gpu=true
try{renderer=new T.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap}
catch{renderer=new Software();gpu=false}
const scene=new T.Scene(),camera=new T.OrthographicCamera(-10,10,8,-8,.1,150),el=renderer.domElement
$('#stage').prepend(el);el.style.cursor='grab';el.setAttribute('aria-label','בית הליוואן בתלת־ממד')
const controls=new OrbitControls(camera,el)
controls.enablePan=controls.enableZoom=false;controls.maxPolarAngle=Math.PI/2-.015
home3=()=>{camera.position.set(12,12,23);controls.target.set(0,1.65,.65);controls.update()};home3()
const render=()=>renderer.render(scene,camera)
controls.addEventListener('change',render)
const sun=new T.DirectionalLight(0xfff1df,2.25);sun.position.set(-7,12,9);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.022
scene.add(sun,new T.HemisphereLight(0xfff9ed,0xffdfc9,1.65))
const group=new T.Group();scene.add(group)
function mesh(geo,x,y,z,color){const m=new T.Mesh(geo,new T.MeshLambertMaterial({color}));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;group.add(m);return m}
const box=(x,y,z,l,h,d,color)=>mesh(new T.BoxGeometry(l,h,d),x,y,z,color)
const wall=0xe3c39e,trim=0xf3dec3,wood=0x613829,rust=0xac4c30
draw3=({w,d,h,t,roof,arch,W,H,zoom,show})=>{
 el.style.display=show?'block':'none';if(!show)return
 for(const m of group.children){m.geometry.dispose();m.material.dispose()}group.clear()
 const a=w/2,b=a+2*t+3.6,f=d/2+t,scale=Math.max((2*b+7)*H/W,d+7.6)/zoom
 Object.assign(camera,{left:-scale*W/H/2,right:scale*W/H/2,top:scale/2,bottom:-scale/2});camera.updateProjectionMatrix();renderer.setSize(W,H)
 box(0,-.23,0,2*b+.8,.46,2*f+.4,0xc19b78)
 for(let i=0;i<3;i++)box(0,-.18-i*.14,f+.41+i*.415,w+1.6,.16,.42,trim)
 box(0,h/2,-f+t/2,b*2,h,t,wall)
 box(0,.02,0,w,.04,d,trim)
 box(0,.052,0,w*.58,.03,d*.59,rust)
 box(0,.078,0,w*.53,.025,d*.55,0xe3b688)
 box(0,.098,0,w*.47,.02,d*.51,0x983c2c)
 for(let s of [-1,1]){
 let x=s*(a+t+1.8),q=s*(a+t/2)
 box(s*(b-t/2),h/2,t/2,t,h,d+t,wall)
 box(q,h/2,-d*.215,t,h,d*.57,wall)
 box(q,h/2,(d*.07+1.05+f)/2,t,h,f-d*.07-1.05,wall)
 box(q,(h+2.35)/2,d*.07+.525,t,h-2.35,1.05,wall)
 box(x,h/2,f-t/2,3.6,h,t,wall)
 box(x,1.85,f+.025,1.26,1.88,.12,wood)
 for(let i=-3;i<=3;i++)box(x+i*.17,1.85,f+.1,.035,1.8,.04,0x996644)
 for(let y of [.89,2.81])box(x,y,f+.08,1.53,.12,.32,trim)
 box(s*(a-.36),.26,-d*.26,.72,.42,d*.43,wood)
 box(s*(a-.36),.55,-d*.26,.72,.19,d*.43,rust)
 box(s*(a-.12),.82,-d*.26,.2,.5,d*.43,0x8b3426)
 for(let i=0;i<3;i++)box(s*(a-.24),.82,-d*(.12+.135*i),.24,.37,.46,i%2?trim:0xc88752)
 box(x,h+.05,f-.04,3.6+t*2,.13,.27,trim)
 for(let j=-1;j<=1;j++)box(x+j*.38,h-.47,f+.02,.19,.26,.06,wood)
 }
 box(0,1.15,-d/2+.035,1.32,2.3,.1,wood)
 for(let i=-3;i<=3;i++)box(i*.17,1.15,-d/2+.098,.018,2.28,.04,0x956243)
 const shape=new T.Shape();shape.moveTo(-a,h);shape.lineTo(-a,h-(arch?1.65:.35))
 if(arch)shape.absellipse(0,h-1.65,a,1.3,Math.PI,0,true)
 else shape.lineTo(a,h-.35)
 shape.lineTo(a,h);shape.closePath()
 mesh(new T.ExtrudeGeometry(shape,{depth:t,bevelEnabled:false}),0,0,d/2,wall)
 if(arch)for(let i=0;i<19;i++){
 let p=i*Math.PI/19+.003,e=(i+1)*Math.PI/19-.003,S=new T.Shape()
 S.moveTo(a*Math.cos(p),h-1.65+1.3*Math.sin(p));for(let [angle,r] of [[e,0],[e,.23],[p,.23]])S.lineTo((a+r)*Math.cos(angle),h-1.65+(1.3+r)*Math.sin(angle))
 S.closePath();mesh(new T.ExtrudeGeometry(S,{depth:.085,bevelEnabled:false}),0,0,f,i%2?trim:0xd5ac85)}
 if(roof){box(0,h+.13,0,2*b+.24,.26,2*f+.24,0xb86b49)
 for(let s of [-1,1]){box(0,h+.39,s*f,2*b,.28,.15,wall);box(s*b,h+.39,0,.15,.28,2*f,wall)}
 mesh(new T.SphereGeometry(1,32,12,0,Math.PI*2,0,Math.PI/2),0,h+.25,0,0xd6a378).scale.set(a,1.55,Math.min(a,d/2))}
 render()
}
update()
