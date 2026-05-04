
/**
 * B"H
 * 
 * CHAPTER: THE WORD BECOMES FACT
 * 
 * MalchusBridge takes the call and looks into the book of 
 * Mocks. If a decree is found, it is returned. If not, it 
 * informs the model that the vessel for that function 
 * has not yet been defined in the Inner Chamber.
 * 
 * @class MalchusBridge
 */
class MalchusBridge {
    /**
     * B"H
     * Resolves the model's request using internal mocks.
     * 
     * @param {string} funcName 
     * @param {Object} args 
     * @returns {string}
     */
    static async bridgeToPhysical(funcName, args) {
        const mockResponse = window.VibeState.data.mocks[funcName];
        
        if (mockResponse) {
            this.logToUi(`B"H Manifesting Mock for ${funcName}`);
            return mockResponse;
        }

        this.logToUi(`B"H Warning: No Mock for ${funcName}`);
        return `B"H Error: No manual mock defined for function "${funcName}" in the Awtsmoos Overlay.`;
    }

    /**
     * B"H
     * Logs events into the sidebar for the user to witness.
     */
    static logToUi(message) {
        const list = document.getElementById('vibe-logs');
        if (list) {
            const item = document.createElement('div');
            item.className = 'vibe-log-item';
            item.innerText = `₪ ${message}`;
            list.prepend(item);
        }
    }
}

window.MalchusBridge = MalchusBridge;
