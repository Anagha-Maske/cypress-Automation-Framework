const { generateTestCases } = require("./AI/testCaseGenerator");

async function main() {

    const requirement = `
    User should be able to login with a valid username
    and valid password.
    `;

    const testCases = await generateTestCases(requirement);

    console.log("\n========== AI TEST CASE REPORT ==========\n");

    console.log("Positive:", testCases.positive.length);
    console.log("Negative:", testCases.negative.length);
    console.log("Validation:", testCases.validation.length);
    console.log("Boundary:", testCases.boundary.length);
    console.log("Security:", testCases.security.length);

    const total =
        testCases.positive.length +
        testCases.negative.length +
        testCases.validation.length +
        testCases.boundary.length +
        testCases.security.length;

    console.log("\nTotal Test Scenarios:", total);

    console.log("\nSecurity Scenarios:");

    testCases.security.forEach((testCase, index) => {
        console.log(`${index + 1}. ${testCase}`);
    });
}

main();