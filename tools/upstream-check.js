#!/usr/bin/env node
// Lists the upstream commits we do not have yet and keeps ONE open issue up to date with them. It never merges, never
// pushes and never touches branches: it only reads git history and calls `gh issue` (create / edit / close).
//
//   node tools/upstream-check.js [--dry-run] [--no-fetch] [--upstream-remote upstream] [--upstream-branch master]
//        [--base HEAD] [--label upstream-sync] [--repo owner/name] [--upstream-repo owner/name] [--limit 100]
//        [--submodule path]
//
// --dry-run prints the issue instead of calling `gh`. Used by `make upstream-check` and the monthly workflow.
const { execFileSync } = require('child_process')
const fs = require('fs')

const args = process.argv.slice(2)
const flag = (name) => args.includes(`--${name}`)
const option = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i === -1 ? fallback : args[i + 1]
}

const dryRun = flag('dry-run')
const remote = option('upstream-remote', 'upstream')
const branch = option('upstream-branch', 'master')
const base = option('base', 'HEAD')
const label = option('label', 'upstream-sync')
const limit = parseInt(option('limit', '100'), 10)
const submodule = option('submodule', null)
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'))
const upstreamRepo = option('upstream-repo', (packageJson.upstream?.project ?? '').replace('https://github.com/', ''))
const ref = `${remote}/${branch}`
const title = 'Upstream has new commits to review'

function git (...gitArgs) {
  return execFileSync('git', gitArgs, { encoding: 'utf8' }).trim()
}
function gh (...ghArgs) {
  return execFileSync('gh', ghArgs, { encoding: 'utf8' }).trim()
}
const repo = option('repo', null)
const ghRepo = repo ? ['--repo', repo] : []
const slug = repo ?? process.env.GITHUB_REPOSITORY
const link = (file) => slug ? `[\`${file}\`](https://github.com/${slug}/blob/HEAD/${file})` : `\`${file}\``

if (!flag('no-fetch')) git('fetch', '--quiet', '--tags', remote)

const newCommits = git('log', '--format=%H %s', `${base}..${ref}`).split('\n').filter(Boolean)
const total = newCommits.length
const upstreamHead = git('rev-parse', '--short', ref)
let upstreamTag = ''
try { upstreamTag = git('describe', '--tags', '--abbrev=0', ref) } catch { /* no tag reachable */ }

function buildBody () {
  const lines = []
  lines.push(`\`${ref}\` (\`${upstreamHead}\`${upstreamTag ? `, latest tag \`${upstreamTag}\`` : ''}) has **${total}** commit${total === 1 ? '' : 's'} that \`${base}\` does not.`)
  lines.push('')
  lines.push('This issue is opened and refreshed by `tools/upstream-check.js` (the monthly *Upstream check* workflow). It never merges anything.')
  lines.push('')
  const shown = newCommits.slice(0, limit)
  for (const line of shown) {
    const sha = line.slice(0, 40)
    const subject = line.slice(41)
    lines.push(upstreamRepo
      ? `- [\`${sha.slice(0, 8)}\`](https://github.com/${upstreamRepo}/commit/${sha}) ${subject}`
      : `- \`${sha.slice(0, 8)}\` ${subject}`)
  }
  if (total > shown.length) lines.push(`- ... and ${total - shown.length} more (\`git log --oneline ${base}..${ref}\`)`)
  if (submodule) {
    let pointer = ''
    try { pointer = git('ls-tree', ref, submodule).split(/\s+/)[2] ?? '' } catch { /* no such path */ }
    if (pointer) {
      const ours = packageJson.upstream?.dataCommit
      lines.push('')
      lines.push(`Upstream's \`${submodule}\` submodule points at \`${pointer.slice(0, 8)}\`${ours ? `; our vendored data is based on \`${ours}\` (\`package.json\` \`upstream.dataCommit\`)` : ''}.`)
    }
  }
  lines.push('')
  lines.push(`Next: follow the ${link('.agents/skills/sync-upstream/SKILL.md')} skill and ${link('docs/development/upstream-sync.md')} on a \`chore/upstream-sync-<YYYY-MM>\` branch.`)
  return lines.join('\n')
}

function openIssue () {
  const out = gh('issue', 'list', ...ghRepo, '--label', label, '--state', 'open', '--json', 'number,body', '--limit', '1')
  return JSON.parse(out)[0]
}

if (dryRun) {
  console.log(total === 0 ? `Up to date with ${ref}: nothing to report.` : `# ${title}\n\n${buildBody()}`)
  console.log(`\n(dry run: ${total} commit(s), no issue created or changed)`)
  process.exit(0)
}

const existing = openIssue()
if (total === 0) {
  if (existing) {
    gh('issue', 'close', String(existing.number), ...ghRepo, '--comment', `Up to date with \`${ref}\` (\`${upstreamHead}\`): nothing left to sync.`)
    console.log(`Closed #${existing.number}: up to date.`)
  } else {
    console.log(`Up to date with ${ref}: nothing to report.`)
  }
} else {
  const body = buildBody()
  if (existing) {
    if (existing.body !== body) gh('issue', 'edit', String(existing.number), ...ghRepo, '--title', title, '--body', body)
    console.log(`Updated #${existing.number}: ${total} new commit(s).`)
  } else {
    try { gh('label', 'create', label, ...ghRepo, '--color', 'a78bfa', '--description', 'New commits upstream to review') } catch { /* already exists */ }
    console.log(gh('issue', 'create', ...ghRepo, '--title', title, '--body', body, '--label', label))
  }
}
