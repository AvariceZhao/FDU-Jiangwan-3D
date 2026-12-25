// The world owns the camera and renderer. These source fragments share one
// lexical scope so geometry and controls can operate without browser globals.
const fs = require('node:fs')
const {buildSync} = require('esbuild')
const read = name => fs.readFileSync('src/' + name + '.js', 'utf8')
function inject(source, slot, body) {
  const key = '/*' + slot + '*/'
  if (source.split(key).length !== 2) throw new Error('Invalid slot ' + key)
  return source.replace(key, () => '\n' + body + '\n')
}
const ui = inject(read('interface'), 'WALK', read('walk') + '\n' + read('interiors'))
const program = inject(inject(read('world'), 'FINISH', read('finishes')), 'UI', ui)
if (/base64,|photos15|file:\/\/|[A-Z]:[\\/]Users[\\/]/i.test(program)) throw new Error('Unexpected local or embedded resource')
for (const [, file] of program.matchAll(/['"](\.\/assets\/[^'"]+)['"]/g)) {
  if (!fs.existsSync('docs/' + file)) throw new Error('Missing ' + file)
}
const result = buildSync({
  stdin:{contents:program,resolveDir:__dirname}, bundle:true, format:'iife',
  target:'es2020', minify:true, write:false, legalComments:'inline',
})
const app = result.outputFiles[0].text
const license = fs.readFileSync('LICENSE', 'utf8').replace(/\r\n/g, '\n')
if (!license.includes('LicenseRef-MITNC-1.1') || license.includes('*/')) throw Error('Invalid project license')
fs.writeFileSync('docs/LICENSE.txt', license)
fs.writeFileSync('docs/campus.js', '/*!\n' + license + '*/\n/*! Three.js · MIT · see THREE-LICENSE.txt */\n' + app)
console.log('Built docs/campus.js', Buffer.byteLength(app), 'bytes')
