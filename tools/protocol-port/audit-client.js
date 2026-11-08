// Native 26.3 client against the local Paper: records every packet that fails to parse or leaves bytes unread.
const MD = '/home/hope/Documents/projects/minusdata'
const mc = require('/home/hope/Documents/projects/minusdata/node_modules/minecraft-protocol')
const fs = require('fs')
const seconds = parseInt(process.argv[2] || '15')
const c = mc.createClient({ host: 'localhost', port: 25570, username: 'aud263', version: '26.3', auth: 'offline', hideErrors: true, checkTimeoutInterval: 60000 })
const seen = {}
const dumpDir = process.env.WORK + '/dump263'
fs.mkdirSync(dumpDir, { recursive: true })
c.on('error', () => {})
c.on('state', (state) => {
  const d = c.deserializer
  const orig = d.parsePacketBuffer.bind(d)
  d.parsePacketBuffer = (buf) => {
    let r
    try { r = orig(buf) } catch (e) {
      const k = state + ' id=0x' + buf[0].toString(16) + ' FAIL ' + e.constructor.name
      if (!seen[k]) { seen[k] = 1; fs.writeFileSync(`${dumpDir}/${state}_${buf[0].toString(16)}_fail.bin`, buf) }
      seen[k] = (seen[k] || 0) + 1
      throw e
    }
    if (r.metadata.size !== buf.length) {
      const k = state + ' ' + r.data.name + ' (id 0x' + buf[0].toString(16) + ') PARTIAL ' + r.metadata.size + '/' + buf.length
      if (!seen[k]) fs.writeFileSync(`${dumpDir}/${state}_${r.data.name}_partial.bin`, buf)
      seen[k] = (seen[k] || 0) + 1
    }
    return r
  }
})
let got = new Set()
c.on('packet', (data, meta) => got.add(meta.state + '/' + meta.name))
setTimeout(() => {
  console.log('state', c.state, '| packets parsed ok:', got.size)
  for (const [k, n] of Object.entries(seen)) console.log(n + 'x', k)
  process.exit(0)
}, seconds * 1000)
