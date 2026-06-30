module.exports = {
    type: "object",

    properties: {

        candidate_id: {
            type: "string"
        },

        full_name: {
            type: ["string", "null"]
        },

        emails: {
            type: "array",
            items: { type: "string" }
        },

        phones: {
            type: "array",
            items: { type: "string" }
        },

        location: {
            type: "object",

            properties: {
                city: { type: ["string", "null"] },
                region: { type: ["string", "null"] },
                country: { type: ["string", "null"] }
            }
        },

        links: {
            type: "object"
        },

        headline: {
            type: ["string", "null"]
        },

        years_experience: {
            type: ["number", "null"]
        },

        skills: {
            type: "array"
        },

        experience: {
            type: "array"
        },

        education: {
            type: "array"
        },

        provenance: {
            type: "array"
        },

        overall_confidence: {
            type: "number"
        }
    },

    required: [
        "candidate_id",
        "emails",
        "phones",
        "skills"
    ]
};