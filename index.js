const define = require("./core/define")
const createInterface = require("./core/interface")
const {addRule} = require("./core/rules")

const validator = {}

validator.rules = {}
validator.interfaces = {}

validator.define = (config) => define(validator, config)

validator.interface = (name, structure) =>
  createInterface(validator, name, structure)

validator.rule = addRule

module.exports = validator