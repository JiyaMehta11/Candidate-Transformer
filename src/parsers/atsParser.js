const fs = require("fs").promises;

const normalizeEmail =
    require("../normalizers/emailNormalizer");

const normalizePhone =
    require("../normalizers/phoneNormalizer");

const normalizeSkills =
    require("../normalizers/skillNormalizer");

module.exports = async function atsParser(filePath) {

    try {

        const rawData = await fs.readFile(
            filePath,
            "utf-8"
        );

        const data = JSON.parse(rawData);

        return {

            source: "ats",

            full_name: data.name || null,

            emails: data.email
                ? [normalizeEmail(data.email)].filter(Boolean)
                : [],

            phones: data.phone
                ? [normalizePhone(data.phone)].filter(Boolean)
                : [],

            location: {
                city: data.location?.city || null,
                region: data.location?.region || null,
                country: data.location?.country || null
            },

            links: {
                linkedin: data.linkedin || null,
                github: data.github || null,
                portfolio: data.portfolio || null,
                other: []
            },

            headline: data.headline || null,

            years_experience:
                data.years_experience || null,

            skills:
                normalizeSkills(data.skills || []),

            experience:
                data.experience || [],

            education:
                data.education || []
        };

    } catch (error) {

        console.log("ATS Parser Error:", error.message);

        return null;
    }
};