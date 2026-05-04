
/**
 * B"H
 * 
 * CHAPTER: THE CONDUIT OF ACTION
 */
class SidebarEvents {
    /**
     * B"H
     * Opens the higher sanctuary (Overlay).
     */
    static triggerOverlay() {
        if (window.OverlayManifest) {
            window.OverlayManifest.reveal();
        }
    }

    /**
     * B"H
     * Triggers the healing of the DOM.
     */
    static triggerHeal() {
        if (window.TurnPruner) {
            window.TurnPruner.heal();
        }
    }

    /**
     * B"H
     * Reveals the Relay Server documentation.
     */
    static triggerRelayInfo() {
        if (window.RelayInfoOverlay) {
            window.RelayInfoOverlay.reveal();
        }
    }

    /**
     * B"H
     * The Ritual of Materialization:
     * Takes the stringified server blueprint and turns it into a real file.
     */
    static triggerRelayDownload() {
        const code = window.RelayServerBlueprint;
        if (!code) {
            this.updateMiniLog('B"H Error: Blueprint missing.');
            return;
        }

        const blob = new Blob([code], { type: 'text/javascript' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        
        a.href = url;
        a.download = 'relay-server.js';
        document.body.appendChild(a);
        a.click();
        
        setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 100);

        this.updateMiniLog('B"H Relay Server code downloaded.');
    }

    /**
     * B"H
     * Logs a message to the mini console.
     */
    static updateMiniLog(msg) {
        const logBox = document.getElementById('vibe-logs');
        if (logBox) {
            const entry = document.createElement('div');
            entry.className = 'vibe-log-item';
            const time = new Date().toLocaleTimeString();
            entry.innerText = `[${time}] ₪ ${msg}`;
            logBox.prepend(entry);
            if (logBox.children.length > 50) logBox.lastChild.remove();
        }
    }
}

window.SidebarEvents = SidebarEvents;
