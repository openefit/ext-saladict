const { spawnSync } = require('child_process')

const major = Number(process.versions.node.split('.')[0])
const options = (process.env.NODE_OPTIONS || '').trim()

if (
  major >= 17 &&
  !options.split(/\s+/).includes('--openssl-legacy-provider')
) {
  process.env.NODE_OPTIONS = `${options} --openssl-legacy-provider`.trim()
}

const webpackBin = require.resolve('webpack/bin/webpack.js')
const args = process.argv.slice(2)

const result = spawnSync(process.execPath, [webpackBin, ...args], {
  stdio: 'inherit',
  env: process.env
})

if (result.error) {
  console.error(result.error)
  process.exit(1)
}

process.exit(typeof result.status === 'number' ? result.status : 1)
