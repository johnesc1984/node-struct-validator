const {getRules} = require("./rules")

module.exports = function (validator, config) {

  const customRules = getRules()

  for (const field in config) {

    const rules = config[field]

    validator.rules[field] = rules

    validator[field] = function (value) {

      const errors = []

      for (const rule of rules) {

        // TYPE STRING
        if (rule.type === "string") {

          if (typeof value !== "string")
            errors.push(rule.message)

        }

        // TYPE NUMBER
        if (rule.type === "number") {

          if (isNaN(value))
            errors.push(rule.message)

        }

        // MIN LENGTH
        if (rule.minLength !== undefined) {

          if (typeof value === "string" && value.length < rule.minLength)
            errors.push(rule.message)

        }

        // MAX LENGTH
        if (rule.maxLength !== undefined) {

          if (typeof value === "string" && value.length > rule.maxLength)
            errors.push(rule.message)

        }

        // MIN NUMBER
        if (rule.min !== undefined) {

          const v = Number(value)

          if (!isNaN(v) && v < rule.min)
            errors.push(rule.message)

        }

        // MAX NUMBER
        if (rule.max !== undefined) {

          const v = Number(value)

          if (!isNaN(v) && v > rule.max)
            errors.push(rule.message)

        }

        // REGEX
        if (rule.regex) {

          if (!rule.regex.test(value))
            errors.push(rule.message)

        }

        // CUSTOM RULES
        for (const key in rule) {

          if (customRules[key]) {

            const valid = customRules[key](value, rule[key])

            if (!valid)
              errors.push(rule.message)

          }

        }

      }

      return {
        valid: errors.length === 0,
        errors
      }

    }

  }

}