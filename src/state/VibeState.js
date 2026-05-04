
/**
 * B"H
 * 
 * CHAPTER: THE RESERVOIR OF RECTIFIED STATE
 * 
 * "And his heart was expanded..."
 * This state object holds the measurements of our world.
 * The turnLimit dictates how many vessels of speech are allowed 
 * to occupy the browser's memory. With the new TurnPruner logic, 
 * this limit now effectively counts "Turn[0] + the last (limit-1) turns".
 * 
 * @class VibeState
 */
class VibeState {
    static key = 'AWTSMOOS_VIBE_CORE_v7';

    static data = {
        turnLimit: 12, // The measure of containment
        autoRespond: true,
        useEditorBridge: false,
        editorUrl: 'http://localhost:3000',
        relayServerUrl: 'http://localhost:3000',
        workspacePath: '', // The physical location of the project
        mocks: {
            "testing": "B\"H! Internal Mock Test Successful."
        }
    };

    /**
     * B"H
     * Recovers the state from the Chrome storage void.
     */
    static async load() {
        return new Promise((resolve) => {
            chrome.storage.local.get([this.key], (result) => {
                if (result[this.key]) {
                    this.data = { ...this.data, ...result[this.key] };
                }
                resolve(this.data);
            });
        });
    }

    /**
     * B"H
     * Writing the names into the Book of Memory.
     */
    static async save() {
        return new Promise((resolve) => {
            chrome.storage.local.set({ [this.key]: this.data }, resolve);
        });
    }
}

window.VibeState = VibeState;
