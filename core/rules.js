const customRules = {}

function addRule(name, fn){
  customRules[name] = fn
}

function getRules(){
  return customRules
}

module.exports = {
  addRule,
  getRules
}