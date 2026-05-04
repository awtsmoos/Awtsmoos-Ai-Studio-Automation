
/**
 * B"H
 * 
 * CHAPTER: THE LISTENING VESSEL
 * 
 * This script is the chariot's manifestation within your editor.
 * It catches the "Divine Call" from AI Studio and brings it 
 * into the local reality of your editor's console.
 */

console.log("%c[Awtsmoos Editor Bridge] B\"H - Listening for Divine Calls...", "color: #6200ea; font-weight: bold; font-size: 14px;");

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'EDITOR_DIVINE_CALL') {
        const { function: funcName, arguments: args } = message;

        console.log(`%c[Divine Call Received] B"H`, "background: #000; color: #4285f4; font-weight: bold;");
        console.log(`Function: %c${funcName}`, "color: #00ffaa;");
        console.log("Arguments:", args);

        // Notify the window so your editor app (React/Vue/etc) can see it via postMessage
        window.postMessage({
            type: 'AWTSMOOS_EDITOR_INPUT',
            function: funcName,
            arguments: args
        }, "*");

        // FOR NOW: Let's auto-respond with a confirmation, or wait for a window event
        // To make it fully manual, we could hook into a global function
        window.respondToGemini = (content) => {
            sendResponse({ data: content });
        };

        // If no response is sent within 30 seconds, send a timeout
        // But for testing, let's just send a "Received" ack.
        // Replace this with your actual editor logic!
        
        // Example: If it's a 'read_file', maybe you want to respond with code.
        // sendResponse({ data: "// B\"H - This is the file content from the editor tab." });
        
        return true; // Keep open
    }
});
