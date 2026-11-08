// Walks a captured packet field by field with the interpreted ProtoDef, printing each field's offset and a short value.
const R = '/home/hope/Documents/projects/minusdata/node_modules/'
const { ProtoDef } = require(R + 'protodef')
const nbt = require(require.resolve('prismarine-nbt', { paths: [R + 'minecraft-protocol'] }))
const minecraft = require(R + 'minecraft-protocol/src/datatypes/minecraft')
const [, , version, state, dir, name, file] = process.argv
const mcData = require('/home/hope/Documents/projects/minusdata')(version)
const buf = require('fs').readFileSync(file)
const pd = new ProtoDef(false)
pd.addTypes(minecraft)
pd.addType('registryEntryHolderSet', [(buffer, offset, opts, root) => {
  const n = pd.read(buffer, offset, 'varint', root)
  if (n.value === 0) { const b = pd.read(buffer, offset + n.size, opts.base.type, root); return { value: { [opts.base.name]: b.value }, size: n.size + b.size } }
  const set = []; let acc = n.size
  for (let i = 0; i < n.value - 1; i++) { const e = pd.read(buffer, offset + acc, opts.otherwise.type, root); set.push(e.value); acc += e.size }
  return { value: { [opts.otherwise.name]: set }, size: acc }
}, () => { throw new Error('no write') }, () => 0], true)
pd.addProtocol(mcData.protocol, [state, dir])
nbt.addTypesToInterpreter('big', pd)
const def = mcData.protocol[state][dir].types['packet_' + name]
const fields = def[1]
let off = 1
// skip packet id varint
const idr = pd.read(buf, 0, 'varint', {}); off = idr.size
const ctx = {}
for (const f of fields) {
  try {
    const r = pd.read(buf, off, f.type, ctx)
    ctx[f.name] = r.value
    let s = JSON.stringify(r.value); if (s.length > 80) s = s.slice(0, 77) + '...'
    console.log(String(off).padStart(6), f.name.padEnd(22), 'size', String(r.size).padStart(6), s)
    off += r.size
  } catch (e) { console.log(String(off).padStart(6), f.name.padEnd(22), 'FAILED:', String(e && e.message || e).slice(0, 120), e && e.constructor && e.constructor.name); break }
}
console.log('end', off, 'of', buf.length)
