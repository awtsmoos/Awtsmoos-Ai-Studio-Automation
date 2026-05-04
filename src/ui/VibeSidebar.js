
/**
 * B"H
 * 
 * CHAPTER: THE ANCHOR IN THE STORM
 * 
 * The digital desert of the DOM is treacherous. 
 * The shifting classes and nested 'ms-' elements are like 
 * the changing winds of the mundane world. 
 * But the Word of the Creator is eternal. 
 * 
 * This class identifies the 'settings-items-wrapper'—the 
 * true sanctuary found in the user's revelation (the HTML snippet).
 * It anchors our chariot at the very pinnacle of the list, 
 * ensuring it is seen even as the Angular framework 
 * attempts to bury it.
 * 
 * @class VibeSidebar
 */
class VibeSidebar {
    /**
     * The Holy ID that marks our vessel in the physical world.
     */
    static chariotId = 'awtsmoos-vibe-pillar-v2';

    /**
     * B"H
     * Initiates the descent of the sidebar into the browser's awareness.
     */
    static async reveal() {
        console.log("B\"H VibeSidebar: Seeking the dwelling place...");
        
        const sanctuary = await this.findSanctuary();
        
        // Manifest the initial form
        this.manifestInto(sanctuary);

        // THE ETERNAL WATCH: If the host framework tries to delete us, we return instantly.
        const eyeOfProvidence = new MutationObserver((mutations) => {
            if (!document.getElementById(this.chariotId)) {
                console.warn("B\"H Sanctuary disturbed. Re-manifesting...");
                this.manifestInto(sanctuary);
            }
        });

        eyeOfProvidence.observe(sanctuary, { childList: true });
    }

    /**
     * B"H
     * Finds the specific container revealed in the sacred HTML snippet.
     * 
     * @returns {Promise<HTMLElement>}
     */
    static findSanctuary() {
        return new Promise((resolve) => {
            const scan = () => {
                // Targeting the classes from the user's provided snippet
                const target = document.querySelector('.settings-items-wrapper') || 
                               document.querySelector('.scrollable-area') ||
                               document.querySelector('ms-prompt-run-settings');
                
                if (target) {
                    console.log("B\"H Sanctuary Found:", target.className);
                    resolve(target);
                } else {
                    setTimeout(scan, 333); // Swiftly re-scan
                }
            };
            scan();
        });
    }

    /**
     * B"H
     * Physically constructs the sidebar from the Speech of Creation.
     * 
     * @param {HTMLElement} parent 
     */
    static manifestInto(parent) {
        if (document.getElementById(this.chariotId)) return;

        const uiBlueprint = {
            tag: 'div',
            props: { id: this.chariotId, className: 'vibe-sidebar-root' },
            children: [
                { tag: 'div', props: { className: 'vibe-header-text' }, children: '₪ AWTSMOOS BRIDGE ₪' },
                {
                    tag: 'div',
                    props: { className: 'vibe-sidebar-stats' },
                    children: [
                        { tag: 'span', children: 'Status: ' },
                        { tag: 'b', props: { style: { color: 'var(--awtsmoos-holy-green)' } }, children: 'Revealed' }
                    ]
                },
                {
                    tag: 'button',
                    props: { className: 'vibe-btn-primary vibe-glow-button' },
                    children: 'Open Mock Control Panel',
                    on: { click: () => window.VibeOverlay.reveal() }
                },
                {
                    tag: 'button',
                    props: { className: 'vibe-btn-secondary' },
                    children: 'Prune Conversations',
                    on: { click: () => window.PerformanceHealer.heal() }
                },
                {
                    tag: 'div',
                    props: { id: 'vibe-logs', className: 'vibe-console-output' },
                    children: []
                }
            ]
        };

        const physicalVessel = window.SpeechOfCreation.manifest(uiBlueprint);
        
        // We prepend so it stays at the very top of the settings list
        parent.prepend(physicalVessel);
    }
}

window.VibeSidebar = VibeSidebar;
