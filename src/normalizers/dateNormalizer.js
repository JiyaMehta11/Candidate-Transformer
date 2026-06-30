function normalizeDate(dateString) {

    if (!dateString) return null;

    const date = new Date(dateString);

    if (isNaN(date.getTime()))
        return null;

    return date.toISOString().split("T")[0];
}

module.exports = normalizeDate;