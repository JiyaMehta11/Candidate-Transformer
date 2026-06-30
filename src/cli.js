const fs = require("fs");

const atsParser =
    require("./parsers/atsParser");

const mergeProfiles =
    require("./merger/mergeProfiles");

const validateProfile =
    require("./validator/validateProfile");

async function run() {

    const filePath = process.argv[2];

    if (!filePath) {
        console.log(
            "Usage: node src/cli.js <path>"
        );
        return;
    }

    const profile =
        await atsParser(filePath);

    const merged =
        mergeProfiles([profile]);

    const validation =
        validateProfile(merged);

    console.log(
        JSON.stringify(
            {
                validation,
                profile: merged
            },
            null,
            2
        )
    );
}

run();