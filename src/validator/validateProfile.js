const Ajv = require("ajv");

const schema = require("./schema");

const ajv = new Ajv();

const validate = ajv.compile(schema);

module.exports = (profile) => {

    const valid = validate(profile);

    return {
        valid,
        errors: validate.errors || []
    };
};