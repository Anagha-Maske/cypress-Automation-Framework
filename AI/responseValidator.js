function validateTestCaseResponse(response) {

    const requiredFields = [
        "positive",
        "negative",
        "validation",
        "boundary",
        "security"
    ];

    for (const field of requiredFields) {

        if (!response[field]) {
            throw new Error(
                `AI response missing required field: ${field}`
            );
        }

        if (!Array.isArray(response[field])) {
            throw new Error(
                `AI response field '${field}' must be an array`
            );
        }
    }

    return true;
}

module.exports = { validateTestCaseResponse };