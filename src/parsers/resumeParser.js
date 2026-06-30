const fs = require("fs");
const pdf = require("pdf-parse");

const normalizeEmail =
    require("../normalizers/emailNormalizer");

const normalizePhone =
    require("../normalizers/phoneNormalizer");

const normalizeSkills =
    require("../normalizers/skillNormalizer");

module.exports = async function resumeParser(filePath) {

    try {

        const dataBuffer =
            fs.readFileSync(filePath);

        const pdfData =
            await pdf(dataBuffer);

        const text = pdfData.text;

        const emailMatch =
            text.match(
                /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi
            );

        const phoneMatch =
            text.match(
                /(\+?\d[\d\s\-]{8,15})/g
            );

        const skillKeywords = [
            "JavaScript",
            "React",
            "Node",
            "MongoDB",
            "Express",
            "Java",
            "Python",
            "AWS",
            "Docker",
            "SQL"
        ];

        const detectedSkills =
            skillKeywords.filter(skill =>
                text.toLowerCase()
                    .includes(skill.toLowerCase())
            );

        const lines =
            text.split("\n")
                .map(line => line.trim())
                .filter(Boolean);

        return {

            source: "resume",

            full_name: lines[0] || null,

            emails:
                (emailMatch || [])
                    .map(normalizeEmail)
                    .filter(Boolean),

            phones:
                (phoneMatch || [])
                    .map(normalizePhone)
                    .filter(Boolean),

            location: {
                city: null,
                region: null,
                country: null
            },

            links: {
                linkedin:
                    text.match(/linkedin\.com\/\S+/i)?.[0] || null,

                github:
                    text.match(/github\.com\/\S+/i)?.[0] || null,

                portfolio: null,

                other: []
            },

            headline: null,

            years_experience: null,

            skills:
                normalizeSkills(detectedSkills),

            experience: [],

            education: []
        };

    } catch (error) {

        console.log(
            "Resume parser error:",
            error.message
        );

        return null;
    }
};