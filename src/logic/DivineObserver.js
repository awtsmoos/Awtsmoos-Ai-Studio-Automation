
/**
 * B"H
 * 
 * CHAPTER: THE UNIFIED VISION
 * 
 * The DivineObserver now performs dual functions: 
 * 1. Watching for function calls (and checking if a mock exists).
 * 2. Triggering the Healer when new turns arrive.
 */
class DivineObserver {
    static beginWatch() {
        this.observer = new MutationObserver((mutations) => {
            // Heal the world as it grows
            if (mutations.some(m => m.addedNodes.length > 0)) {
                window.PerformanceHealer.heal();
            }
            this.scanForRevelations();
        });

        this.observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    static async scanForRevelations() {
        const chunks = document.querySelectorAll('ms-function-call-chunk:not([data-vibe-handled])');
        for (const chunk of chunks) {
            chunk.setAttribute('data-vibe-handled', 'true');
            await this.processChunk(chunk);
        }
    }

    static async processChunk(chunk) {
        const nameEl = chunk.querySelector('.title-text');
        const argsEl = chunk.querySelector('code');
        if (!nameEl || !argsEl) return;

        const funcName = nameEl.innerText.trim();
        const args = JSON.parse(argsEl.innerText || '{}');

        // PRIORITY 1: Check the Mock Decrees (Hardcoded in Overlay)
        let result = window.VibeState.data.mocks[funcName];

        // PRIORITY 2: If no mock, try the physical server
        if (!result) {
            result = await window.MalchusBridge.bridgeToPhysical(funcName, args);
        } else {
            window.MalchusBridge.logToUi(`B"H Mock Triggered: ${funcName}`);
        }

        this.injectResponse(chunk, result);
    }

    static injectResponse(chunk, content) {
        setTimeout(() => {
            const input = chunk.querySelector('input');
            const submitBtn = chunk.querySelector('button[type="submit"]');

            if (input) {
                input.focus();
                document.execCommand('insertText', false, content);
                input.dispatchEvent(new Event('input', { bubbles: true }));
                if (submitBtn && window.VibeState.data.autoRespond) {
                    setTimeout(() => submitBtn.click(), 500);
                }
            }
        }, 800);
    }
}

window.DivineObserver = DivineObserver;
