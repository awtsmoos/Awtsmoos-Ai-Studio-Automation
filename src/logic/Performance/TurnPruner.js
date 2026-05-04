
/**
 * B"H
 * 
 * CHAPTER: THE PRESERVATION OF THE FIRST THOUGHT
 * 
 * "In the beginning..." (Bereishis 1:1).
 * The first word spoken contains the blueprint for all that follows.
 * In the realm of AI Studio, the first user prompt is the "Keter" (Crown)
 * of the session. If it is pruned, the context loses its anchor.
 * 
 * This TurnPruner now performs a more discerning "Biur" (Cleaning).
 * It observes the "max messages" limit (Gevurah), but it honors 
 * the first turn as a permanent resident of the Sanctuary. 
 * It will skip the first element and remove the oldest of the 
 * subsequent turns until the measure is balanced.
 * 
 * @class TurnPruner
 */
class TurnPruner {
    /**
     * B"H
     * Removes older chat turns, strictly preserving the first one.
     */
    static heal() {
        const turns = document.querySelectorAll('ms-chat-turn');
        const limit = parseInt(window.VibeState.data.turnLimit) || 10;

        // If the world has grown too heavy...
        if (turns.length > limit) {
            const excessAmount = turns.length - limit;
            
            /**
             * B"H
             * The Ritual of Skipping the Foundation.
             * 
             * We start the pruning from index 1.
             * By removing the turn immediately following the first one,
             * we allow the "First User Prompt" (turns[0]) to remain 
             * etched into the physical screen.
             */
            let removedCount = 0;
            for (let i = 0; i < excessAmount; i++) {
                // We always target index 1, because after removing index 1,
                // the previous index 2 shifts down to become the new index 1.
                // Index 0 stays untouched, standing like a pillar.
                const target = turns[removedCount + 1]; 
                if (target) {
                    target.remove();
                    removedCount++;
                }
            }
            
            this.log(`B"H Sanctuary Healed: Preserved the Root, pruned ${removedCount} descendants.`);
        }
    }

    /**
     * B"H
     * Records the cleaning into the Sidebar's ledger.
     */
    static log(msg) {
        if (window.SidebarEvents && window.SidebarEvents.updateMiniLog) {
            window.SidebarEvents.updateMiniLog(msg);
        }
    }
}

window.TurnPruner = TurnPruner;
