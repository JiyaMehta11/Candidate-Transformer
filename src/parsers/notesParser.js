const fs = require("fs").promises;

const normalizeEmail =
    require("../normalizers/emailNormalizer");

const normalizeSkills =
    require("../normalizers/skillNormalizer");

module.exports = async function notesParser(filePath) {

    try {

        const text =
            await fs.readFile(filePath, "utf-8");

        const emailMatch =
            text.match(
                /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi
            );

        const skillKeywords = [
            "React",
            "Node",
            "JavaScript",
            "Java",
            "Python",
            "MongoDB",
            "AWS"
        ];

        const skills =
            skillKeywords.filter(skill =>
                text.toLowerCase()
                    .includes(skill.toLowerCase())
            );

        return {

            source: "notes",

            full_name: null,

            emails:
                (emailMatch || [])
                    .map(normalizeEmail)
                    .filter(Boolean),

            phones: [],

            location: {
                city: null,
                region: null,
                country: null
            },

            links: {
                linkedin: null,
                github: null,
                portfolio: null,
                other: []
            },

            headline: null,

            years_experience: null,

            skills:
                normalizeSkills(skills),

            experience: [],

            education: []
        };

    } catch (error) {

        console.log(error.message);

        return null;
    }
};