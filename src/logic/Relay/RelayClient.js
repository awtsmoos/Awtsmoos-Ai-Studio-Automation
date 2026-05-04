
/**
 * B"H
 * 
 * CHAPTER: THE ABSOLUTE TRUTH OF THE COORDINATE
 * 
 * "A man's heart plans his way, but the Lord directs his steps."
 * This client is now perfected to recognize the absolute addresses 
 * of the earthly realm, especially the Windows drive letters (C:/).
 * 
 * By centralizing the path-building logic in `buildPhysicalPath`, we 
 * ensure that every function—whether a single file read or a bulk 
 * extraction—sees the same reality. It correctly identifies absolute 
 * paths from the AI and refuses to double-prefix them, while 
 * seamlessly joining relative paths with the configured workspace.
 * 
 * @class RelayClient
 */
class RelayClient {
    /**
     * B"H
     * Detects if a path is absolute (Unix / or Windows C:/).
     * @param {string} path 
     * @returns {boolean}
     */
    static isAbsolute(path) {
        if (!path) return false;
        // Unix absolute or Windows absolute (C:\ or C:/ or \\network)
        return path.startsWith('/') || /^[a-zA-Z]:[\\/]/.test(path) || path.startsWith('\\\\');
    }

    /**
     * B"H
     * Standardizes slashes and trims trailing voids.
     * @param {string} path 
     * @returns {string}
     */
    static normalizePath(path) {
        if (!path) return "";
        let p = path.replace(/\\/g, '/');
        // Trim trailing slash unless it's the root / or a Windows root C:/
        if (p.length > 1 && p.endsWith('/') && !p.endsWith(':/')) {
            p = p.slice(0, -1);
        }
        return p;
    }

    /**
     * B"H
     * Unites the configured workspace with the input path.
     * @param {string} inputPath 
     * @returns {string} The final physical address.
     */
    static buildPhysicalPath(inputPath) {
        const workspace = this.normalizePath(window.VibeState.data.workspacePath || '');
        const normalizedInput = this.normalizePath(inputPath);

        // If the input is already an absolute decree, we honor it directly.
        if (this.isAbsolute(normalizedInput)) {
            return normalizedInput;
        }

        // If it is a relative suggestion, we anchor it to the workspace.
        if (workspace) {
            return `${workspace}/${normalizedInput.replace(/^\//, '')}`.replace(/\/+/g, '/');
        }

        return normalizedInput;
    }

    /**
     * B"H
     * Transmits the Divine Decree to the physical file relay server.
     */
    static async sendCommand(action, inputPath, content = '') {
        const url = window.VibeState.data.relayServerUrl || 'http://localhost:3000';
        const finalPath = this.buildPhysicalPath(inputPath);

        const payload = new URLSearchParams();
        payload.append('action', action);
        payload.append('filepath', finalPath);
        if (content) {
            payload.append('content', content);
        }

        try {
            window.SidebarEvents.updateMiniLog(`B"H Dispatching: ${action} -> ${finalPath}`);
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: payload.toString()
            });

            if (!response.ok) {
                const errText = await response.text();
                return `B"H Error from physical realm: ${response.status} - ${errText}`;
            }

            return await response.text();
            
        } catch (error) {
            window.SidebarEvents.updateMiniLog(`B"H Disconnect: ${error.message}`);
            return `B"H Failed to connect to Relay Server at ${url}.\nDetails: ${error.message}`;
        }
    }
}

window.RelayClient = RelayClient;
