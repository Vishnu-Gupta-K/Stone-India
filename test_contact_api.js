// Using global fetch (available in Node 18+)

const testData = {
    name: "Test User",
    email: "test@example.com",
    company: "Test Corp",
    phone: "+91 00000 00000",
    application: "Electric Passenger Car",
    volume: "Prototype / Sample (1–10 units)",
    message: "This is a test message to verify the new contact form functionality."
};


async function runTest() {
    console.log("Testing /api/contact endpoint...");
    try {
        const response = await fetch('http://localhost:5002/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(testData)
        });
        const result = await response.json();
        console.log("Response Status:", response.status);
        console.log("Response Body:", result);
    } catch (error) {
        console.error("Test failed:", error.message);
    }
}

runTest();
