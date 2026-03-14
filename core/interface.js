module.exports = function (validator, name, structure) {

  validator.interfaces[name] = structure

  validator[name] = function (data) {

    const resultErrors = []

    for (const field in structure) {

      const ruleName = structure[field]

      const value = data[field]

      if (!validator[ruleName]) {
        throw new Error("validator not found: " + ruleName)
      }

      const result = validator[ruleName](value)

      if (!result.valid) {

        resultErrors.push({
          field,
          errors: result.errors
        })

      }

    }

    return {
      valid: resultErrors.length === 0,
      errors: resultErrors
    }

  }

}