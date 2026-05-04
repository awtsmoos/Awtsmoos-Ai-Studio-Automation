
/**
 * B"H
 * 
 * CHAPTER: THE ALL-SEEING EYE
 * 
 * The observer watches the DOM as it fluctuates. As the Awtsmoos speaks, 
 * new creations appear. The observer witnesses `ms-function-call-chunk` 
 * arising from the depths and catches it, feeding it into the Bridge.
 * 
 * It also triggers the Gevurah (TurnPruner) on every addition to ensure 
 * the temple is not overrun.
 * 
 * @class DivineObserver
 */
class DivineObserver {
    /**
     * B"H
     * Initiates the eternal watch over the document body.
     */
    static beginWatch() {
        this.observer = new MutationObserver((mutations) => {
            // If any form of existence was added to the realm
            if (mutations.some(m => m.addedNodes.length > 0)) {
                // Immediately apply the measure of limitation
                if (window.TurnPruner) {
                    window.TurnPruner.heal();
                }
            }
            this.scanForCalls();
        });
        
        this.observer.observe(document.body, { childList: true, subtree: true });
    }

    /**
     * B"H
     * Seeks out unanswered function calls awaiting resolution.
     */
    static async scanForCalls() {
        const chunks = document.querySelectorAll('ms-function-call-chunk:not([data-vibe-handled])');
        for (const chunk of chunks) {
            // Mark the vessel so it is not processed twice
            chunk.setAttribute('data-vibe-handled', 'true');
            await this.process(chunk);
        }
    }

    /**
     * B"H
     * Takes an individual chunk, extracts its soul (function and arguments),
     * and sends it to be resolved.
     * 
     * @param {Element} chunk 
     */
    static async process(chunk) {
        const nameEl = chunk.querySelector('.title-text');
        const argsEl = chunk.querySelector('code');
        if (!nameEl) return;

        const funcName = nameEl.innerText.trim();
        const args = argsEl ? JSON.parse(argsEl.innerText || '{}') : {};

        window.SidebarEvents.updateMiniLog(`B"H Processing: ${funcName}`);

        // Resolve via the Infinite Bridge
        const response = await window.MockResolver.resolve(funcName, args);

        this.inject(chunk, response);
    }

    /**
     * B"H
     * Injects the resulting revelation back into the host UI.
     * 
     * @param {Element} chunk 
     * @param {string} text 
     */
    static inject(chunk, text) {
        setTimeout(() => {
            const input = chunk.querySelector('input');
            const btn = chunk.querySelector('button[type="submit"]');

            if (input) {
                input.focus();
                document.execCommand('insertText', false, text);
                input.dispatchEvent(new Event('input', { bubbles: true }));
                
                if (btn && window.VibeState.data.autoRespond) {
                    setTimeout(() => btn.click(), 500);
                }
            }
        }, 500);
    }
}

window.DivineObserver = DivineObserver;
