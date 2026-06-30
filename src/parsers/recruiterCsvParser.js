const fs = require("fs");
const csv = require("csv-parser");

const normalizeEmail =
    require("../normalizers/emailNormalizer");

const normalizePhone =
    require("../normalizers/phoneNormalizer");

module.exports = function recruiterCsvParser(filePath) {

    return new Promise((resolve, reject) => {

        const profiles = [];

        fs.createReadStream(filePath)
            .pipe(csv())

            .on("data", row => {

                profiles.push({

                    source: "recruiter_csv",

                    full_name: row.name || null,

                    emails: row.email
                        ? [normalizeEmail(row.email)].filter(Boolean)
                        : [],

                    phones: row.phone
                        ? [normalizePhone(row.phone)].filter(Boolean)
                        : [],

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

                    headline: row.title || null,

                    years_experience: null,

                    skills: [],

                    experience: row.current_company
                        ? [{
                            company: row.current_company,
                            title: row.title || "",
                            start: null,
                            end: null,
                            summary: ""
                        }]
                        : [],

                    education: []
                });

            })

            .on("end", () => {


                resolve(profiles[0] || null);
            })

            .on("error", error => {
                reject(error);
            });

    });
};