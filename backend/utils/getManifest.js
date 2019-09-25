import fs from 'fs'
import path from 'path'

const getManifest = () => {
  let manifest
  try {
    manifest = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../public/manifest.json'), 'utf8'))
  } catch (err) {
    console.log(err)
  }
  return manifest
}

export default getManifest
