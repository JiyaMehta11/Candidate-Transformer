const { parsePhoneNumberFromString } =
    require("libphonenumber-js");

function normalizePhone(phone, defaultCountry = "IN") {

    if (!phone) return null;

    try {

        const parsed =
            parsePhoneNumberFromString(
                phone.toString(),
                defaultCountry
            );

        if (parsed && parsed.isValid()) {
            return parsed.number; // E164 format
        }

        return null;

    } catch (error) {
        return null;
    }
}

module.exports = normalizePhone;