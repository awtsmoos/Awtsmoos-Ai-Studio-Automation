
/**
 * B"H
 * 
 * CHAPTER: THE HIDDEN CHAMBER OF DECREES
 * 
 * When the automated Relay angel cannot fulfill a desire because the AI 
 * speaks a function not hardcoded, it falls back to this Sanctuary.
 * Here, human hands define arbitrary string values, bringing form 
 * to formlessness. 
 * 
 * The Overlay is a floating fortress above the mundane UI.
 * 
 * @class OverlayManifest
 */
class OverlayManifest {
    static id = 'awtsmoos-sanctuary-overlay';

    /**
     * B"H
     * Plucks the overlay from potentiality and inserts it into reality.
     */
    static async reveal() {
        if (document.getElementById(this.id)) return;
        await window.VibeState.load();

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
                                { tag: 'h1', children: '₪ Manual Mocks Sanctuary ₪' },
                                { 
                                    tag: 'button', 
                                    props: { className: 'vibe-btn-secondary' }, 
                                    children: 'Close Veil', 
                                    on: { click: () => document.getElementById(this.id).remove() } 
                                }
                            ]
                        },
                        // We removed the Relay inputs from here since they are elegantly placed in the Sidebar now.
                        {
                            tag: 'div',
                            props: { style: { padding: '15px 30px', color: '#8ab4f8', fontSize: '13px', fontStyle: 'italic', background: 'rgba(0,0,0,0.5)' } },
                            children: 'Note: Core functions (read_file, write_file, delete_file, create_dir, list_files, read_files_bulk_md) automatically hit the Relay Server configured in the sidebar. Add custom mocks below.'
                        },
                        { tag: 'div', props: { id: 'vibe-mock-grid', className: 'vibe-mock-grid' } },
                        {
                            tag: 'div',
                            props: { className: 'vibe-overlay-actions' },
                            children: [
                                { tag: 'button', props: { className: 'vibe-btn-primary' }, children: '+ Add Mock Decree', on: { click: () => window.OverlayGrid.addRow('', '') } },
                                { tag: 'button', props: { className: 'vibe-btn-primary', style: { background: 'var(--awtsmoos-royal-purple)' } }, children: '₪ Seal Reality ₪', on: { click: () => this.saveAndClose() } }
                            ]
                        }
                    ]
                }
            ]
        };

        document.body.appendChild(window.SpeechOfCreation.manifest(blueprint));
        window.OverlayGrid.populate();
    }

    /**
     * B"H
     * Harvests the values, commits them to the state storage, and dissolves the overlay.
     */
    static async saveAndClose() {
        const mocks = window.OverlayGrid.scavenge();
        window.VibeState.data.mocks = mocks;
        
        await window.VibeState.save();
        document.getElementById(this.id).remove();
        
        window.SidebarEvents.updateMiniLog("B\"H Mocks sealed in memory.");
    }
}

window.OverlayManifest = OverlayManifest;
