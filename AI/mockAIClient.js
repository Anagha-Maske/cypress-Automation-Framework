async function askAI(prompt) {

    console.log("\nPrompt sent to AI:");
    console.log(prompt);

    let response;

    if (prompt.includes("Generate test scenarios")) {

        response = {
            positive: [
                "Login with valid username and valid password",
                "Login with valid credentials and verify successful navigation"
            ],

            negative: [
                "Login with invalid username",
                "Login with invalid password",
                "Login with both username and password invalid"
            ],

            validation: [
                "Login with empty username",
                "Login with empty password",
                "Login with both fields empty"
            ],

            boundary: [
                "Username at maximum allowed length",
                "Password at maximum allowed length",
                "Username exceeding maximum length",
                "Password exceeding maximum length"
            ],

            security: [
                "Verify password is masked",
                "Verify SQL injection input is rejected",
                "Verify unauthorized access is prevented"
            ]
        };

    } else {

        response = {
            rootCause: "Element was not found using the provided locator.",

            possibleReasons: [
                "Locator may have changed",
                "Element may not have loaded",
                "Element may be inside an iframe"
            ],

            recommendedFix:
                "Verify the locator and wait for the page element to become available.",

            confidence: "High"
        };
    }

    return response;
}

module.exports = { askAI };