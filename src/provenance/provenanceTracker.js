function addProvenance(
    profile,
    field,
    source,
    method
) {

    profile.provenance.push({
        field,
        source,
        method
    });
}

module.exports = addProvenance;