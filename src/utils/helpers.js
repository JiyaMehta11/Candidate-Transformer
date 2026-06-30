const { v4: uuidv4 } = require("uuid");

exports.createEmptyProfile = () => ({

    candidate_id: uuidv4(),

    full_name: null,

    emails: [],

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

    skills: [],

    experience: [],

    education: [],

    provenance: [],

    overall_confidence: 0
});