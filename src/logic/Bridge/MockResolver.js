
/**
 * B"H
 * 
 * CHAPTER: THE PATH OF SELECTION AND RESOLUTION
 * 
 * Like a wise judge distinguishing between different decrees, the Resolver 
 * assesses the incoming name of the function. Is it a command meant for the 
 * physical Relay Server (like reading a file)? Or is it a command for an 
 * external editor, or perhaps a custom mock fashioned in the UI?
 * 
 * The Awtsmoos gives life to all these concepts equally. Even the 'Mock' 
 * is filled with the Truth of existence at the moment of its calling.
 * 
 * @class MockResolver
 */
class MockResolver {
    /**
     * B"H
     * Resolves the function call across all dimensions (Relay, Editor, Mocks).
     * 
     * @param {string} funcName - The utterance of the AI.
     * @param {Object} args - The dimensions and conditions of the command.
     * @returns {Promise<string>} The manifested response.
     */
    static async resolve(funcName, args) {
        
        // 1. Check if the function is a hard-coded Relay action
        const relayAction = window.RelayActions[funcName];
        if (relayAction) {
            window.SidebarEvents.updateMiniLog(`B"H Triggering Relay Action: ${funcName}`);
            return await relayAction(args);
        }

        // 2. Check if the Bridge is enabled for external Editor interactions
        if (window.VibeState.data.useEditorBridge) {
            window.SidebarEvents.updateMiniLog(`B"H Attempting Editor Bridge for ${funcName}...`);
            return await this.callEditor(funcName, args);
        }

        // 3. Fallback to Manual Mocks defined in the Sanctuary Overlay
        const mock = window.VibeState.data.mocks[funcName];
        if (mock) {
            window.SidebarEvents.updateMiniLog(`B"H Divine Mock utilized for ${funcName}`);
            return mock;
        }

        // 4. The Void (No resolution found)
        window.SidebarEvents.updateMiniLog(`B"H Void encountered for ${funcName}`);
        return `B"H Error: No Mock, Relay Action, or Editor response defined for "${funcName}".`;
    }

    /**
     * B"H
     * Sends the call to the background script relay for external tab communication.
     * 
     * @param {string} funcName 
     * @param {Object} args 
     * @returns {Promise<string>}
     */
    static callEditor(funcName, args) {
        return new Promise((resolve) => {
            chrome.runtime.sendMessage({
                type: 'AWTSMOOS_FUNCTION_CALL',
                editorUrl: window.VibeState.data.editorUrl,
                function: funcName,
                arguments: args
            }, (response) => {
                if (response && response.data) {
                    resolve(response.data);
                } else if (response && response.error) {
                    resolve(response.error);
                } else {
                    resolve(`B"H Error: No response from editor tab at ${window.VibeState.data.editorUrl}`);
                }
            });
        });
    }
}

window.MockResolver = MockResolver;
