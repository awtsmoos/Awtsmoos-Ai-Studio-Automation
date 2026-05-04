
/**
 * B"H
 * 
 * CHAPTER: THE PRUNING OF THE GARDEN
 * 
 * In the realm of AI Studio, the conversation can grow infinitely, 
 * weighing down the physical vessel (the browser). PerformanceHealer 
 * acts as the 'Biur'—the removal of the unnecessary.
 * 
 * It counts the 'ms-chat-turn' elements, and if they exceed the 
 * limit defined in the VibeState, it deletes the oldest ones, 
 * freeing the DOM from the weight of the past.
 * 
 * @class PerformanceHealer
 */
class PerformanceHealer {
    /**
     * B"H
     * Heals the DOM by removing old turns.
     */
    static heal() {
        const turns = document.querySelectorAll('ms-chat-turn');
        const limit = window.VibeState.data.turnLimit || 10;

        if (turns.length > limit) {
            const diff = turns.length - limit;
            console.log(`%c[Healer] Removing ${diff} old turns for performance.`, 'color: #ffaa00;');
            
            for (let i = 0; i < diff; i++) {
                // Return the letter to its source
                turns[i].remove();
            }
            
            window.MalchusBridge.logToUi(`B"H Healed DOM: Removed ${diff} turns.`);
        }
    }
}

window.PerformanceHealer = PerformanceHealer;
