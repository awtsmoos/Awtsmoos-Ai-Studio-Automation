
/**
 * B"H
 * 
 * CHAPTER: THE DWELLING OF THE RADIANT CHARIOT
 */
class SidebarManifest {
    static id = 'vibe-sidebar-chariot-v9';

    static async manifest() {
        const parent = await this.findDwellingPlace();
        this.render(parent);

        new MutationObserver(() => {
            if (!document.getElementById(this.id)) this.render(parent);
        }).observe(parent, { childList: true });
    }

    static findDwellingPlace() {
        return new Promise((resolve) => {
            const scan = () => {
                const target = document.querySelector('ms-prompt-run-settings') || 
                               document.querySelector('.scrollable-area .settings-content') ||
                               document.querySelector('.scrollable-area');
                if (target) resolve(target);
                else setTimeout(scan, 500);
            };
            scan();
        });
    }

    static render(parent) {
        if (document.getElementById(this.id)) return;

        const count = Object.keys(window.VibeState.data.mocks).length;
        const blueprint = {
            tag: 'div',
            props: { id: this.id, className: 'vibe-sidebar-root' },
            children: [
                { tag: 'div', props: { className: 'vibe-header-text' }, children: '₪ AWTSMOOS BRIDGE ₪' },
                {
                    tag: 'div',
                    props: { className: 'vibe-status-line' },
                    children: [
                        { tag: 'span', children: 'Decrees Loaded: ' },
                        { tag: 'strong', props: { id: 'vibe-count-reveal', className: 'vibe-status-revealed' }, children: count.toString() }
                    ]
                },
                {
                    tag: 'div',
                    props: { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
                    children: [
                        {
                            tag: 'button',
                            props: { className: 'vibe-btn-primary' },
                            children: 'Open Mock Control',
                            on: { click: () => window.SidebarEvents.triggerOverlay() }
                        },
                        {
                            tag: 'div',
                            props: { style: { display: 'flex', gap: '8px' } },
                            children: [
                                {
                                    tag: 'button',
                                    props: { className: 'vibe-btn-secondary', style: { flex: '1' } },
                                    children: 'Download Relay JS',
                                    on: { click: () => window.SidebarEvents.triggerRelayDownload() }
                                },
                                {
                                    tag: 'button',
                                    props: { className: 'vibe-btn-secondary', style: { width: '40px', fontWeight: 'bold' } },
                                    children: 'ℹ',
                                    on: { click: () => window.SidebarEvents.triggerRelayInfo() }
                                }
                            ]
                        },
                        {
                            tag: 'button',
                            props: { className: 'vibe-btn-secondary' },
                            children: 'Copy Function Schemas',
                            on: { click: () => window.ClipboardMalakh.copy(JSON.stringify(window.RelayDeclarations, null, 2)) }
                        },
                        {
                            tag: 'button',
                            props: { className: 'vibe-btn-secondary' },
                            children: 'Prune conversations',
                            on: { click: () => window.TurnPruner.heal() }
                        }
                    ]
                },
                { tag: 'div', props: { id: 'vibe-logs', className: 'vibe-mini-console' } }
            ]
        };

        parent.prepend(window.SpeechOfCreation.manifest(blueprint));
    }

    static updateStatus() {
        const el = document.getElementById('vibe-count-reveal');
        if (el) {
            const count = Object.keys(window.VibeState.data.mocks).length;
            el.innerText = count.toString();
        }
    }
}

window.SidebarManifest = SidebarManifest;
