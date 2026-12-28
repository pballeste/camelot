const fs=require('fs'),assert=require('assert'),html=fs.readFileSync('index.html','utf8')
const nodes={}
function obj(){return {innerHTML:'',dataset:{},add(){},insertAdjacentHTML(){},setAttribute(){},focus(){},querySelectorAll(){return []},showModal(){this.open=true},close(){this.open=false},getAttribute(){return '#abcdef'}}}
const elt=x=>nodes[x]??=obj()
const chart=Array.from(html.matchAll(/<figure>(<svg.*?<\/svg>)/gs),m=>({...obj(),outerHTML:m[1]}))
assert.equal(chart.length,4)
const sectors=Array.from(html.matchAll(/<g data-note="(\w+)"/g),m=>({...obj(),dataset:{note:m[1]}}))
assert.equal(sectors.length,24)
let document={querySelector:x=>elt(x.replace(/^#/,'')),getElementById:elt,querySelectorAll:x=>x==='figure svg'?chart:x==='[data-note]'?sectors:[]}
function Option(){}
elt('intro .dial svg').outerHTML=html.match(/<div class="dial">(<svg.*?<\/svg>)/s)[1]
const code=html.split('<script>')[1].split('const labSound=')[0]
new Function('document','Option','assert','nodes','sectors',code+`
for(let g of sectors){
 g.onclick()
 const k=g.dataset.note
 assert.equal(home.value,k)
 for(let i=0;i<4;i++){
 openCard(i)
 assert.equal(panel.open,true)
 assert(!areas.innerHTML.includes('undefined'))
 if(!i)assert.equal((areas.innerHTML.match(/<b style/g)||[]).length,4)
 if(i===1)assert.equal((areas.innerHTML.match(/class="match"/g)||[]).length,6)
 if(i===2)assert.equal((areas.innerHTML.match(/data-load/g)||[]).length,12)
 if(i===3)assert(areas.innerHTML.includes('Quinta justa'))
 nodes.backStudy.onclick()
 assert(!panel.open)
 }
}
choose('8A');openCard(1);assert(areas.innerHTML.includes('>3A</strong>'));assert(areas.innerHTML.includes('>10A</strong>'))
choose('12B');assert(nodes.result.textContent.includes('1B'))
console.log("96 consultas verificadas, inclusive abertura e fechamento")
`)(document,Option,assert,nodes,sectors)
