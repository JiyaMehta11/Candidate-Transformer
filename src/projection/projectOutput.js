const _ = require("lodash");

function projectOutput(profile, config) {

    // If no config provided, return canonical profile
    if (!config || !config.fields) {
        return profile;
    }

    const output = {};

    for (const field of config.fields) {

        const sourcePath = field.from || field.path;

        let value = _.get(profile, sourcePath);

        // Missing value handling
        if (
            value === undefined ||
            value === null ||
            value === ""
        ) {

            switch (config.on_missing) {

                case "null":
                    value = null;
                    break;

                case "omit":
                    continue;

                case "error":
                    throw new Error(
                        `Missing required field: ${field.path}`
                    );

                default:
                    value = null;
            }
        }

        // Apply normalization if requested
        if (field.normalize) {

            switch (field.normalize) {

                case "E164":

                    if (Array.isArray(value)) {
                        value = value[0] || null;
                    }

                    break;

                case "canonical":
                    // already normalized internally
                    break;

                default:
                    break;
            }
        }

        _.set(output, field.path, value);
    }


    if (config.include_confidence) {

        output.overall_confidence =
            profile.overall_confidence;
    }

    return output;
}

module.exports = projectOutput;