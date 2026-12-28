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
