const fs = require("fs");
const path = require("path");

function saveOutput(profile) {

    const outputDir =
        path.join(process.cwd(), "output");

    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir);
    }

    const filePath =
        path.join(
            outputDir,
            `candidate-${Date.now()}.json`
        );

    fs.writeFileSync(
        filePath,
        JSON.stringify(profile, null, 2)
    );

    return filePath;
}

module.exports = saveOutput;