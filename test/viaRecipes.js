// Real `declare_recipes` packets sent by ViaBackwards 5.12.2 on Paper 26.3 (MinusVersion issue #8). They must be read
// completely with this package's data: a definition that does not match the wire stops short or throws.
/* eslint-env mocha */
const assert = require('assert')
const fs = require('fs')
const path = require('path')
const { createDeserializer } = require('minecraft-protocol/src/transforms/serializer')

const fixtures = [
  { version: '1.21.1', file: 'declare_recipes_1.21.1_viabackwards.bin', fix: 'recipe type table without crafting_special_banneraddpattern' },
  { version: '1.21.3', file: 'declare_recipes_1.21.3_viabackwards.bin', fix: 'custom_model_data is a varint' }
]

describe('ViaBackwards declare_recipes packets', () => {
  for (const { version, file, fix } of fixtures) {
    it(`${version} is read completely (${fix})`, () => {
      const buffer = fs.readFileSync(path.join(__dirname, 'fixtures', file))
      const deserializer = createDeserializer({ state: 'play', isServer: false, version, noErrorLogging: true })
      const parsed = deserializer.parsePacketBuffer(buffer)
      assert.strictEqual(parsed.data.name, 'declare_recipes')
      assert.strictEqual(parsed.metadata.size, buffer.length)
    })
  }

  it('uses this package, not an upstream copy', () => {
    const resolved = require.resolve('minecraft-data', { paths: [require.resolve('minecraft-protocol')] })
    assert.strictEqual(fs.realpathSync(resolved), fs.realpathSync(require.resolve('minecraft-data')))
  })
})
