const { askAI } = require("./mockAIClient");
const { validateTestCaseResponse } = require("./responseValidator");

async function generateTestCases(requirement) {

    const prompt = `
    You are a Senior QA Automation Engineer.

    Analyze the following requirement:

    ${requirement}

    Generate test scenarios covering:
    1. Positive scenarios
    2. Negative scenarios
    3. Validation scenarios
    4. Boundary scenarios
    5. Security scenarios

    Return the result as structured JSON.
    `;

    const response = await askAI(prompt);

    validateTestCaseResponse(response);

    return response;
}

module.exports = { generateTestCases };