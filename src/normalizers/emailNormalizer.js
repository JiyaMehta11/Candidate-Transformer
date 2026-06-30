function normalizeEmail(email) {

    if (!email) return null;

    email = email.trim().toLowerCase();

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email)
        ? email
        : null;
}

module.exports = normalizeEmail;