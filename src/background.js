
/**
 * B"H
 * 
 * CHAPTER: THE HOLY RELAY
 * 
 * Just as the soul connects the mind to the body, the background 
 * script connects AI Studio to the Editor. It sits in the hidden 
 * realm (the browser's memory) and watches for messages.
 */

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    // 1. A Call from AI Studio
    if (message.type === 'AWTSMOOS_FUNCTION_CALL') {
        relayToEditor(message, sendResponse);
        return true; // Keep the channel open for async response
    }
});

/**
 * B"H
 * Finds the editor tab and passes the call.
 */
async function relayToEditor(callData, callback) {
    const { editorUrl, function: funcName, arguments: args } = callData;

    try {
        const tabs = await chrome.tabs.query({});
        // Filter tabs by the configured Editor URL
        const targetTab = tabs.find(t => t.url && t.url.startsWith(editorUrl));

        if (!targetTab) {
            callback({ error: `B"H Error: No tab found matching ${editorUrl}. Is the editor open?` });
            return;
        }

        console.log(`B"H Relaying ${funcName} to tab: ${targetTab.id}`);

        // Sending to the content script running on the editor page
        chrome.tabs.sendMessage(targetTab.id, {
            type: 'EDITOR_DIVINE_CALL',
            function: funcName,
            arguments: args
        }, (response) => {
            if (chrome.runtime.lastError) {
                callback({ error: "B\"H Error: Could not talk to the editor tab." });
            } else {
                callback(response);
            }
        });

    } catch (e) {
        callback({ error: e.message });
    }
}
