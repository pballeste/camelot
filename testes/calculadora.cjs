const fs = require('node:fs')
const assert = require('node:assert/strict')
const read = path => fs.readFileSync(path,'utf8')
const csv = read('impressao/calculadora/conferencia.csv').trim().split(/\r?\n/).slice(1)
const js = read('calculadora/index.html').split('<script>')[1].split('</script>')[0]
new Function(js)
const core = js.split('const $=')[0]
const { wheel, reveal } = new Function(core+';return {wheel,reveal}')()
assert.equal(csv.length,24)
assert.equal(new Set(wheel).size,24)
for (const [i,key] of wheel.entries()) {
  const n = parseInt(key), mode = key.slice(-1)
  const shift = delta => ((n-1+delta+12)%12+1)+mode
  const expected = [key,shift(-1),shift(1),n+(mode==='A'?'B':'A'),shift(2),shift(7)]
  assert.deepEqual(csv[i].split(','),expected)
  assert.deepEqual(reveal(i),expected)
}
console.log('24 tons e 144 posições conferidos na calculadora móvel e na tabela de montagem.')

const elements = {}
const node = () => ({style:{setProperty(){}},setAttribute(){},toggleAttribute(){},add(){},append(){},
  setPointerCapture(){},getBoundingClientRect(){return {left:0,top:0,width:320,height:320}}})
const doc={getElementById:id=>elements[id]??=node(),createElement:node}
const mock={document:doc,Option:function(){},location:{search:'?tom=11A'},history:{replaceState(){}},
  cancelAnimationFrame(){},matchMedia:()=>({matches:true})}
new Function(...Object.keys(mock),js)(...Object.values(mock))
const {disc,current,undo}=elements
function event(a,type='pointerup'){
  return {type,pointerId:1,button:0,clientX:160+92*Math.sin(a*Math.PI/180),clientY:160-92*Math.cos(a*Math.PI/180)}
}
assert.equal(current.textContent,'11A')
disc.onpointerdown(event(170))
disc.onpointermove(event(-160))
assert.equal(current.textContent,'10A')
disc.onpointermove(event(-130))
disc.onpointerup(event(-130))
assert.equal(current.textContent,'9A')
undo.onclick()
assert.equal(current.textContent,'11A')
disc.onpointerdown(event(30))
disc.onpointerup(event(30))
assert.equal(current.textContent,'12A')
disc.onpointerdown(event(0))
disc.onpointermove(event(-30))
assert.equal(current.textContent,'1A')
disc.onpointercancel(event(-30,'pointercancel'))
assert.equal(current.textContent,'12A')
console.log('Giro, toque, desfazer e cancelamento conferidos.')
assert.equal((elements.ring.innerHTML.match(/<text /g)||[]).length,24)
for (const [i,k] of wheel.entries()){
 const radius=i<12?92:136
 const a=(parseInt(k)-parseInt(current.textContent))*Math.PI/6
 const touch={...event(0),clientX:160+radius*Math.sin(a),clientY:160-radius*Math.cos(a)}
 disc.onpointerdown(touch)
 disc.onpointerup(touch)
 assert.equal(current.textContent,k)
 elements.windows.onclick()
 assert.equal(current.textContent,k)
 for(const dest of reveal(i))assert(elements.slots.innerHTML.includes('>'+dest+'</text>'))
 elements.all.onclick()
 assert.equal(current.textContent,k)
}
console.log('24 setores e seis janelas validados com troca de visualização.')
