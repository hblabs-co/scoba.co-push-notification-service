/*require('dotenv').config();

const config = {
    dev: process.env.NODE_ENV !== 'production',
    port: process.env.PORT || 3000
}

module.exports = { config }*/

export { default as PNSConfig } from './PNSConfig';
export { default as PNSLogger } from './PNSLogger'

