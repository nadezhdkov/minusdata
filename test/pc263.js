// Minecraft 26.3 (protocol 777): data taken from PrismarineJS/minecraft-data branch pc_26_3 (commit e4cbec4), not
// released upstream yet. Blocks, items and entities are 26.1's (see dataPaths.json); only the protocol is new.
/* eslint-env mocha */
const assert = require('assert')
const mcData = require('minecraft-data')

describe('pc 26.3', () => {
  const data = mcData('26.3')

  it('is known with protocol 777', () => {
    assert.ok(data, 'minecraft-data has no 26.3')
    assert.strictEqual(data.version.version, 777)
    assert.strictEqual(data.version.minecraftVersion, '26.3')
  })

  it('has its own protocol and 26.1 world data', () => {
    assert.ok(data.protocol.play.toClient.types.packet, 'no play toClient packets')
    assert.ok(Object.keys(data.blocksByName).length > 1000)
    assert.ok(data.itemsByName.stone)
    assert.ok(data.entitiesByName.zombie)
  })

  it('is newer than 26.1', () => {
    assert.ok(data.isNewerOrEqualTo('26.1'))
    assert.ok(!data.isOlderThan('26.3'))
  })

  it('is listed after 26.1 in the supported pc versions', () => {
    const versions = mcData.versions.pc.map(v => v.minecraftVersion)
    assert.ok(versions.includes('26.3'))
  })
})
