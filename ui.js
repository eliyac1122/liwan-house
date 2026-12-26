const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
let inside=false
$('#about').onclick=()=>$('dialog').showModal()
all('figcaption button').forEach(b=>b.onclick=()=>{
 inside=!inside;$('#photo').src=inside?'inside.png':'house.png'
 $('#photo').alt=$('#caption').textContent=inside?'מבט אל החצר':'מבט מהחצר'
 $('#counter').textContent=inside?'02 / 02':'01 / 02'
})
function nav(){let active=all('nav a').filter(a=>$(a.hash).getBoundingClientRect().top<130).pop()
if(innerHeight+scrollY>=document.body.offsetHeight-2)active=$('nav a:last-child')
all('nav a').forEach(a=>a.classList.toggle('on',active===a))}
window.addEventListener('scroll',nav);nav()
const fields=[['רוחב',3,6,.1,4.8],['עומק',4,9,.1,6.4],['גובה',3.6,6,.1,4.4],['עובי קיר',.3,.8,.05,.55]]
fields.forEach(([name,min,max,step,value],i)=>$('#sliders').insertAdjacentHTML('beforeend','<label for="p'+i+'">'+name+'<output></output></label><input id="p'+i+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'">'))
let mode=0,zoom=1,draw3=null,home3=null
function update(){
 const [w,d,h,t]=all('input[type=range]').map((el,i)=>{let v=Number(el.value);all('output')[i].textContent=v.toFixed(2)+' מ׳';return v})
 const roof=$('#roof').checked,arch=$('#arch').checked
 $('#area').textContent=(w*d).toFixed(2)+' מ״ר'
 const flat=$('#flat'),stage=$('#stage'),W=stage.clientWidth,H=stage.clientHeight
 flat.hidden=mode===0&&!!draw3
 $('#help').textContent=flat.hidden?'גררו לסיבוב המודל':mode===1?'תוכנית קומת קרקע':'חזית החצר'
 if(draw3)draw3({w,d,h,t,roof,arch,W,H,zoom,show:!mode})
 if(flat.hidden)return
 flat.width=W*2;flat.height=H*2
 const c=flat.getContext('2d'),a=w/2,b=a+t+3.6+t,r=mode===1?d+t*2:h+2.4,k=Math.min(W/(2*b+2), (H-68)/(r+2))*zoom
 c.scale(2,2);c.translate(W/2,H/2-17);c.scale(k,k);c.translate(0,-r/2)
 const ink='#5e392c',clay='#ac5033',stone='#e0c09d'
 function rect(x,y,l,m,f=ink){c.fillStyle=f;c.fillRect(x,y,l,m)}
 function label(s,x,y){c.fillStyle=ink;c.font=15/k+'px assistant,Arial';c.textAlign='center';c.fillText(s,x,y)}
 if(mode===1){
 rect(-b,0,2*b,r);rect(-a,t,w,d+t,'#efc3a8')
 for(let s of [-1,1]){let x=s*(a+t+1.8);rect(x-1.8,t,3.6,d,'#fff8ec');rect(x-.6,r-t,1.2,t,stone)
 rect(s*a-(s<0?t:0),t+d*.57,t,1.05,'#efc3a8')
 rect(s*a-(s>0?.65:0),t+.15,.65,d*.42,clay)
 label('חדר',x,t+d/2)}
 label('ליוואן',0,t+d/2);label('חצר',0,r+.6)
 }else{
 c.translate(0,1.6);if(roof){c.fillStyle='#cc8e65';c.beginPath();c.ellipse(0,.1,a,1.55,0,Math.PI,Math.PI*2);c.fill()};rect(-b,.35,2*b,h,stone);rect(-b,.35+h,2*b,.24,ink)
 if(roof)rect(-b-.1,0,2*b+.2,.35,clay)
 c.fillStyle=ink;c.beginPath();c.moveTo(-a,h+.35);if(arch){c.lineTo(-a,2);c.ellipse(0,2,a,1.3,0,Math.PI,Math.PI*2)}else{c.lineTo(-a,.7);c.lineTo(a,.7)}c.lineTo(a,h+.35);c.fill()
 for(let s of [-1,1]){let x=s*(a+t+1.8);rect(x-.6,h-2.4,1.2,1.8,ink);for(let i=1;i<6;i++)rect(x-.6+i*.2,h-2.4,.02,1.8,stone);rect(x-.72,h-.6,1.44,.09,clay)}
 label(w.toFixed(2)+' m',0,h+1.15)
 }
}
all('.tabs button').forEach((b,i)=>b.onclick=()=>{mode=i;zoom=1;all('.tabs button').forEach(x=>x.classList.toggle('active',x===b));update()})
all('aside input').forEach(el=>el.oninput=update)
$('#reset').onclick=()=>{all('aside input').forEach((e,i)=>{if(i<4)e.value=fields[i][4];else e.checked=true});zoom=1;home3?.();update()}
all('#zoom button').forEach((b,i)=>b.onclick=()=>{zoom=Math.max(.55,Math.min(2.6,zoom*(i?1/1.2:1.2)));update()})
new ResizeObserver(update).observe($('#stage'));update()
