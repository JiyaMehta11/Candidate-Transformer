const { createEmptyProfile } =
    require("../utils/helpers");

const confidenceScores =
    require("../confidence/confidenceScores");

function chooseHighest(values) {

    if (!values.length)
        return null;

    values.sort(
        (a, b) => b.confidence - a.confidence
    );

    return values[0].value;
}

function mergeProfiles(profiles) {

    const merged = createEmptyProfile();

    if (!profiles.length)
        return merged;

    merged.emails = [
        ...new Set(
            profiles.flatMap(p => p.emails || [])
        )
    ];

    merged.phones = [
        ...new Set(
            profiles.flatMap(p => p.phones || [])
        )
    ];

    merged.skills = [
        ...new Set(
            profiles.flatMap(p => p.skills || [])
        )
    ];

    merged.experience =
        profiles.flatMap(p => p.experience || []);

    merged.education =
        profiles.flatMap(p => p.education || []);

    const names = profiles
        .filter(p => p.full_name)
        .map(p => ({
            value: p.full_name,
            confidence:
                confidenceScores[p.source] || 0
        }));

    merged.full_name =
        chooseHighest(names);

    const headlines = profiles
        .filter(p => p.headline)
        .map(p => ({
            value: p.headline,
            confidence:
                confidenceScores[p.source] || 0
        }));

    merged.headline =
        chooseHighest(headlines);

    merged.location =
        profiles.find(p => p.location)
            ?.location || merged.location;

    merged.links.linkedin =
        profiles.find(p =>
            p.links?.linkedin
        )?.links.linkedin || null;

    merged.links.github =
        profiles.find(p =>
            p.links?.github
        )?.links.github || null;

    merged.overall_confidence =
        profiles.reduce((sum, p) =>
            sum + (confidenceScores[p.source] || 0),
            0
        ) / profiles.length;

    return merged;
}

module.exports = mergeProfiles;