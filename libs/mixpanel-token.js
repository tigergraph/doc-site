'use strict'

const fs = require('fs')
const path = require('path')

function tokenFromEnvFile () {
  let text
  try {
    text = fs.readFileSync(path.join(__dirname, '../.env'), 'utf8')
  } catch (err) {
    return ''
  }
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith('MIXPANEL_TOKEN='))
  if (!line) return ''
  return line.slice('MIXPANEL_TOKEN='.length).trim().replace(/^['"]|['"]$/g, '')
}

module.exports.register = function () {
  this.once('playbookBuilt', ({ playbook }) => {
    const token = process.env.MIXPANEL_TOKEN || tokenFromEnvFile()
    if (!token) return
    const site = playbook.site || (playbook.site = {})
    site.keys = Object.assign({}, site.keys, { mixpanelToken: token })
  })
}
