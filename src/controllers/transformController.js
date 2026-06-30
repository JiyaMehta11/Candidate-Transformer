const atsParser = require("../parsers/atsParser");
const recruiterCsvParser = require("../parsers/recruiterCsvParser");
const resumeParser = require("../parsers/resumeParser");
const notesParser = require("../parsers/notesParser");

const mergeProfiles = require("../merger/mergeProfiles");
const projectOutput = require("../projection/projectOutput");
const validateProfile = require("../validator/validateProfile");
const saveOutput = require("../utils/saveOutput");

exports.transformCandidate = async (req, res) => {
    try {

        console.log("\n========== NEW REQUEST ==========");
        console.log("FILES RECEIVED:", req.files);

        const files = req.files || [];

        let config = null;

        // Parse config if provided
        if (req.body.config) {
            try {
                config = JSON.parse(req.body.config);
            } catch (err) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid config JSON"
                });
            }
        }

        const extractedProfiles = [];

        // Process uploaded files
        for (const file of files) {

            console.log(`\nProcessing file: ${file.originalname}`);
            console.log(`Stored at: ${file.path}`);

            let profile = null;

            const filename = file.originalname.toLowerCase();

            try {

                if (filename.endsWith(".json")) {

                    console.log("Calling ATS Parser...");
                    profile = await atsParser(file.path);
                }

                else if (filename.endsWith(".csv")) {

                    console.log("Calling CSV Parser...");
                    profile = await recruiterCsvParser(file.path);
                }

                else if (filename.endsWith(".pdf")) {

                    console.log("Calling Resume Parser...");
                    profile = await resumeParser(file.path);
                }

                else if (filename.endsWith(".txt")) {

                    console.log("Calling Notes Parser...");
                    profile = await notesParser(file.path);
                }

                else {

                    console.log(`Unsupported file type: ${filename}`);
                }

            } catch (err) {

                console.log(
                    `Error while parsing ${filename}:`,
                    err.message
                );
            }

            console.log("Extracted Profile:");
            console.log(profile);

            if (profile) {
                extractedProfiles.push(profile);
            }
        }

        console.log(
            "\nTotal Profiles Extracted:",
            extractedProfiles.length
        );

        // No valid profiles found
        if (extractedProfiles.length === 0) {

            return res.status(400).json({
                success: false,
                message: "No valid candidate data found."
            });
        }

        // Merge all profiles
        console.log("\nMerging profiles...");
        const mergedProfile =
            mergeProfiles(extractedProfiles);

        console.log("Merged Profile:");
        console.log(mergedProfile);

        // Validate the canonical profile
        console.log("\nValidating canonical profile...");
        const validation =
            validateProfile(mergedProfile);

        console.log("Validation Result:");
        console.log(validation);

        // Apply projection (optional)
        console.log("\nApplying projection...");
        const finalProfile =
            projectOutput(mergedProfile, config);

        console.log("Projected Profile:");
        console.log(finalProfile);

        // Save final output
        console.log("\nSaving output...");
        const outputPath =
            saveOutput(finalProfile);

        console.log(`Saved at: ${outputPath}`);

        return res.status(200).json({
            success: true,
            validation,
            outputPath,
            data: finalProfile
        });

    } catch (error) {

        console.error(
            "\nTRANSFORMATION ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Error transforming candidate data",
            error: error.message
        });
    }
};