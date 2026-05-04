
/**
 * B"H
 * 
 * CHAPTER: THE TEACHING OF THE SEDER
 * 
 * "And thou shalt explain to thy son..."
 * The Bridge is complex, but its laws are simple. This overlay
 * provides the documentation for the Relay API, revealing the 
 * exact endpoints (Actions) required for the AI to interact 
 * with the physical world.
 * 
 * @class RelayInfoOverlay
 */
class RelayInfoOverlay {
    static id = 'relay-info-sanctuary';

    /**
     * B"H
     * Manifests the information overlay.
     */
    static reveal() {
        if (document.getElementById(this.id)) return;

        const blueprint = {
            tag: 'div',
            props: { id: this.id, className: 'vibe-overlay' },
            children: [
                {
                    tag: 'div',
                    props: { className: 'vibe-overlay-content' },
                    children: [
                        {
                            tag: 'div',
                            props: { className: 'vibe-overlay-header' },
                            children: [
                                { tag: 'h1', children: '₪ Relay Server Blueprint ₪' },
                                { 
                                    tag: 'button', 
                                    props: { className: 'vibe-btn-secondary' }, 
                                    children: 'Close Veil', 
                                    on: { click: () => document.getElementById(this.id).remove() } 
                                }
                            ]
                        },
                        {
                            tag: 'div',
                            props: { className: 'vibe-mock-grid', style: { padding: '30px', color: '#ccc', fontSize: '14px', lineHeight: '1.6' } },
                            children: [
                                { tag: 'h3', props: { style: { color: 'var(--awtsmoos-glow)' } }, children: 'B"H - The Law of the Relay' },
                                { tag: 'p', children: 'The Relay Server is a Node.js process that grants the Divine AI access to your physical disk. It must be running on your local machine to fulfill the model’s decrees.' },
                                { tag: 'h4', children: 'Required Endpoints (POST):' },
                                {
                                    tag: 'ul',
                                    children: [
                                        { tag: 'li', children: 'action="read" & filepath=... - Opens a vessel to read essence.' },
                                        { tag: 'li', children: 'action="write" & filepath=... & content=... - Inscribes essence into a vessel.' },
                                        { tag: 'li', children: 'action="list" & filepath=... - Returns a JSON array of children.' },
                                        { tag: 'li', children: 'action="tree" & filepath=... - Returns a deep JSON map of existence.' },
                                        { tag: 'li', children: 'action="download-md" & filepath=... - Generates a scroll of context.' }
                                    ]
                                },
                                { tag: 'h4', children: 'CORS Mandate:' },
                                { tag: 'p', props: { style: { fontStyle: 'italic' } }, children: 'Your server MUST return Access-Control-Allow-Origin: * to allow the Bridge to connect from the AI Studio heavens.' },
                                {
                                    tag: 'button',
                                    props: { className: 'vibe-btn-primary', style: { marginTop: '20px' } },
                                    children: 'Download JS Boilerplate',
                                    on: { click: () => window.SidebarEvents.triggerRelayDownload() }
                                }
                            ]
                        }
                    ]
                }
            ]
        };

        document.body.appendChild(window.SpeechOfCreation.manifest(blueprint));
    }
}

window.RelayInfoOverlay = RelayInfoOverlay;
