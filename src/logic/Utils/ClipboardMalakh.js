
/**
 * B"H
 * 
 * CHAPTER: THE ANGEL OF MEMORY
 * 
 * The mind cannot hold everything at once. To move the blueprints (the JSON Schemas)
 * from the hidden structure of this extension into the visual Editor of AI Studio,
 * we must etch them onto the Tablets of the System Clipboard.
 * 
 * This utility acts as the Malakh (Angel/Messenger) that transports the 
 * black fire of our JSON string into the user's operational reality, 
 * ready to be pasted (imparted) into the AI's "Function declarations" field.
 * 
 * @class ClipboardMalakh
 */
class ClipboardMalakh {
    /**
     * B"H
     * Writes the given text to the System Clipboard.
     * 
     * @param {string} text - The words of truth to be copied.
     * @param {string} successMessage - What to announce upon completion.
     */
    static async copy(text, successMessage = 'B"H Copied to clipboard') {
        try {
            await navigator.clipboard.writeText(text);
            window.SidebarEvents.updateMiniLog(successMessage);
        } catch (err) {
            window.SidebarEvents.updateMiniLog(`B"H Failed to copy: ${err.message}`);
            
            // Fallback for older dimensions (deprecated but functional if permissions are strict)
            try {
                const textarea = document.createElement('textarea');
                textarea.value = text;
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                window.SidebarEvents.updateMiniLog(successMessage + " (via fallback)");
            } catch (fallbackErr) {
                window.SidebarEvents.updateMiniLog(`B"H Utterly failed to copy: ${fallbackErr.message}`);
            }
        }
    }
}

window.ClipboardMalakh = ClipboardMalakh;
