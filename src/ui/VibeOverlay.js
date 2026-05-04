
/**
 * B"H
 * 
 * CHAPTER: THE ARCHITECT'S VISION
 * 
 * The Overlay is the interface where mocks are born.
 * It uses the SpeechOfCreation to build a reactive table 
 * where function names meet their destined responses.
 * 
 * @class VibeOverlay
 */
class VibeOverlay {
    /**
     * B"H
     * Spawns the overlay into existence.
     */
    static reveal() {
        if (document.getElementById('awtsmoos-sanctuary')) return;

        const ui = window.SpeechOfCreation.manifest({
            tag: 'div',
            props: { id: 'awtsmoos-sanctuary', className: 'vibe-overlay' },
            children: [
                {
                    tag: 'div',
                    props: { className: 'vibe-overlay-content' },
                    children: [
                        { tag: 'h1', props: { className: 'vibe-header-text' }, children: '₪ Awtsmoos Mock Chamber ₪' },
                        {
                            tag: 'div',
                            props: { className: 'vibe-field' },
                            children: [
                                { tag: 'label', children: 'Performance: Max Chat Turns in DOM' },
                                { 
                                    tag: 'input', 
                                    props: { 
                                        type: 'number', 
                                        className: 'vibe-input-field',
                                        value: window.VibeState.data.turnLimit,
                                        id: 'turns-limit-field'
                                    } 
                                }
                            ]
                        },
                        { tag: 'div', props: { className: 'vibe-mock-grid', id: 'mock-grid' } },
                        {
                            tag: 'div',
                            props: { style: { display: 'flex', gap: '10px', justifyContent: 'center' } },
                            children: [
                                {
                                    tag: 'button',
                                    props: { className: 'vibe-btn-primary' },
                                    children: '+ Add Holy Decree',
                                    on: { click: () => this.addRow('', '') }
                                },
                                {
                                    tag: 'button',
                                    props: { className: 'vibe-btn-primary', style: { background: 'var(--awtsmoos-glow)' } },
                                    children: '₪ Save & Manifest ₪',
                                    on: { click: () => this.finalize() }
                                }
                            ]
                        }
                    ]
                }
            ]
        });

        document.body.appendChild(ui);
        this.populate();
    }

    static populate() {
        Object.entries(window.VibeState.data.mocks).forEach(([k, v]) => this.addRow(k, v));
    }

    static addRow(key, val) {
        const row = window.SpeechOfCreation.manifest({
            tag: 'div',
            props: { className: 'vibe-mock-row' },
            children: [
                { tag: 'input', props: { className: 'vibe-input-field mock-key', value: key, placeholder: 'function_name' } },
                { tag: 'textarea', props: { className: 'vibe-input-field mock-val', children: val, placeholder: 'Response Content...' } },
                { 
                    tag: 'button', 
                    props: { style: { color: 'red', background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' } },
                    children: '✕',
                    on: { click: (e) => e.target.closest('.vibe-mock-row').remove() }
                }
            ]
        });
        document.getElementById('mock-grid').appendChild(row);
    }

    static async finalize() {
        const rows = document.querySelectorAll('.vibe-mock-row');
        const nextMocks = {};
        rows.forEach(r => {
            const k = r.querySelector('.mock-key').value.trim();
            const v = r.querySelector('.mock-val').value;
            if (k) nextMocks[k] = v;
        });
        
        window.VibeState.data.mocks = nextMocks;
        window.VibeState.data.turnLimit = parseInt(document.getElementById('turns-limit-field').value);
        await window.VibeState.save();
        document.getElementById('awtsmoos-sanctuary').remove();
    }
}

window.VibeOverlay = VibeOverlay;
