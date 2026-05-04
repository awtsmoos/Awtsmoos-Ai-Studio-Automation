
/**
 * B"H
 * 
 * CHAPTER: THE HARVEST OF INTENT
 * 
 * When it is time to save, we must harvest the seeds 
 * sown by the user. If we look only at the 'children' 
 * or 'attributes', we miss the actual 'value' entered 
 * into the vessel.
 * 
 * @class OverlayGrid
 */
class OverlayGrid {
    /**
     * B"H
     * Populates the grid using the current state.
     */
    static populate() {
        const grid = document.getElementById('vibe-mock-grid');
        if (!grid) return;
        
        grid.innerHTML = ""; // Clear the space for new creation
        
        const mocks = window.VibeState.data.mocks || {};
        Object.entries(mocks).forEach(([key, val]) => {
            this.addRow(key, val);
        });
    }

    /**
     * B"H
     * Adds a row vessel for mock editing.
     */
    static addRow(key, val) {
        const grid = document.getElementById('vibe-mock-grid');
        if (!grid) return;

        const rowBlueprint = {
            tag: 'div',
            props: { className: 'vibe-mock-row' },
            children: [
                { 
                    tag: 'input', 
                    props: { 
                        className: 'vibe-input-field mock-key', 
                        placeholder: 'Function Name', 
                        value: key 
                    } 
                },
                { 
                    tag: 'textarea', 
                    props: { 
                        className: 'vibe-input-field mock-val', 
                        placeholder: 'The Divine Response...', 
                        value: val 
                    } 
                },
                { 
                    tag: 'button', 
                    props: { className: 'vibe-delete-btn' }, 
                    children: '✕', 
                    on: { click: (e) => e.target.closest('.vibe-mock-row').remove() } 
                }
            ]
        };

        grid.appendChild(window.SpeechOfCreation.manifest(rowBlueprint));
    }

    /**
     * B"H
     * Scrapes the current values from the physical vessels.
     * 
     * @returns {Object} The harvested mocks.
     */
    static scavenge() {
        const result = {};
        const rows = document.querySelectorAll('.vibe-mock-row');
        
        rows.forEach(row => {
            const keyInput = row.querySelector('.mock-key');
            const valInput = row.querySelector('.mock-val');
            
            if (keyInput && valInput) {
                const k = keyInput.value.trim();
                const v = valInput.value;
                if (k) result[k] = v;
            }
        });

        return result;
    }
}

window.OverlayGrid = OverlayGrid;
