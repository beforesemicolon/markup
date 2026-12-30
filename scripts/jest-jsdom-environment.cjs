// Use the repository's supported jsdom version instead of Jest's older bundled version.
const BaseEnvironment = require('@jest/environment-jsdom-abstract').default
const jsdom = require('jsdom')

module.exports = class JSDOMEnvironment extends BaseEnvironment {
    constructor(config, context) {
        super(config, context, jsdom)
    }
}
