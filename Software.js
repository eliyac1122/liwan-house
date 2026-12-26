import * as T from './three.js'
export class Software{
 domElement=document.createElement('canvas')
 setSize(w,h){
 const ratio=Math.min(1.5,1300/w)
 this.domElement.width=w*ratio;this.domElement.height=h*ratio
 }
 render(scene,camera){
 const {width:W,height:H}=this.domElement,ctx=this.domElement.getContext('2d')
 if(!W||!H)return
 let im=ctx.createImageData(W,H),buf=new Uint32Array(im.data.buffer),z=new Float32Array(W*H).fill(Infinity)
 scene.updateMatrixWorld();camera.updateMatrixWorld()
 const vp=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
 const sun=new T.Vector3(-.6,1,.7).normalize()
 scene.traverse(m=>{
 if(!m.isMesh)return
 let g=m.geometry,p=g.attributes.position,idx=g.index?.array,pts=[],world=[]
 for(let i=0;i<p.count;i++){
 let v=new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);world.push(v)
 let q=v.clone().applyMatrix4(vp);pts.push([(q.x+1)*W/2,(1-q.y)*H/2,q.z])}
 const color=m.material.color.clone().convertLinearToSRGB()
 for(let i=0;i<(idx?.length||p.count);i+=3){
 let a=idx?idx[i]:i,b=idx?idx[i+1]:i+1,c=idx?idx[i+2]:i+2
 let [ax,ay,az]=pts[a],[bx,by,bz]=pts[b],[cx,cy,cz]=pts[c]
 let dx=bx-ax,dy=by-ay,ex=cx-ax,ey=cy-ay,D=dx*ey-dy*ex
 if(D>=-1e-7)continue
 let n=T.Triangle.getNormal(world[a],world[b],world[c],new T.Vector3())
 let l=.63+.45*Math.max(0,n.dot(sun))+.04*n.y
 if(m.position.z<0&&m.position.y<3)l*=.8
 let rgb=255<<24|Math.min(255,color.b*l*255)<<16|Math.min(255,color.g*l*255)<<8|Math.min(255,color.r*l*255)|0
 let x0=Math.max(0,Math.floor(Math.min(ax,bx,cx))),x1=Math.min(W-1,Math.ceil(Math.max(ax,bx,cx))),y0=Math.max(0,Math.floor(Math.min(ay,by,cy))),y1=Math.min(H-1,Math.ceil(Math.max(ay,by,cy)))
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
 let u=((x-ax)*ey-(y-ay)*ex)/D,v=((y-ay)*dx-(x-ax)*dy)/D
 if(u<0||v<0||u+v>1)continue
 let k=y*W+x,depth=az+(bz-az)*u+(cz-az)*v
 if(depth<z[k]){z[k]=depth;buf[k]=rgb}
 }
 }
 })
 ctx.putImageData(im,0,0)
 }
}
