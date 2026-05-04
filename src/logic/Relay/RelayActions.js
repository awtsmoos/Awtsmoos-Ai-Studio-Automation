
/**
 * B"H
 * 
 * CHAPTER: THE HARMONIZED UTTERANCES (ENLIGHTENED)
 * 
 * "Counsel in the heart of man is like deep water; but a man of 
 * understanding will draw it out." (Proverbs 20:5).
 * 
 * This action registry now possesses the attribute of Binah (Understanding).
 * If the AI model, in its quest for knowledge, attempts to `read_file` 
 * on a path that is actually a collective vessel (a directory), the 
 * system intercepts the resulting error from the physical world. 
 * Instead of returning a failure, it recognizes the model's true intent—
 * to perceive the totality of the folder—and automatically triggers 
 * a recursive bulk markdown extraction.
 * 
 * Thus, the branch and the leaves are delivered as one unified scroll 
 * of light, fulfilling the model's hunger for context.
 * 
 * @constant {Object} RelayActions
 */
window.RelayActions = {
    
    /**
     * B"H
     * Opens a vessel to reveal its inner light. 
     * Now with automatic directory-to-markdown redirection.
     */
    "read_file": async (args) => {
        const targetPath = args.path || args.filepath || args.file || '';
        const result = await window.RelayClient.sendCommand('read', targetPath);

        /**
         * B"H - THE INTERCEPTION RITUAL
         * 
         * If the physical server returns an EISDIR error (Error: Illegal 
         * operation on a directory), we know the model has gripped a branch.
         * We then shift our perspective and fetch the entire directory's
         * content as Markdown.
         */
        const isDirError = result.includes("EISDIR") || 
                           result.includes("illegal operation on a directory") ||
                           result.includes("is a directory");

        if (isDirError) {
            window.SidebarEvents.updateMiniLog(`B"H Intercepted Directory Read at ${targetPath}. Projecting Bulk Context...`);
            // We re-route to the bulk markdown action
            return await window.RelayActions["read_files_bulk_md"]({ path: targetPath });
        }

        return result;
    },

    "write_file": async (args) => {
        const targetPath = args.path || args.filepath || args.file || '';
        const data = args.content || args.data || args.text || '';
        return await window.RelayClient.sendCommand('write', targetPath, data);
    },

    "delete_file": async (args) => {
        const targetPath = args.path || args.filepath || args.file || '';
        return await window.RelayClient.sendCommand('delete', targetPath);
    },

    "create_dir": async (args) => {
        const targetPath = args.path || args.directory || args.dir || '';
        return await window.RelayClient.sendCommand('mkdir', targetPath);
    },

    "list_files": async (args) => {
        const targetPath = args.path || args.directory || args.dir || '.';
        return await window.RelayClient.sendCommand('list', targetPath);
    },

    /**
     * B"H
     * Downloads a recursive manuscript of all non-binary files in a domain.
     */
    "read_files_bulk_md": async (args) => {
        const targetPath = args.path || args.directory || args.dir || '.';
        const finalPath = window.RelayClient.buildPhysicalPath(targetPath);
        
        // If the model requested specific children of the path
        if (args.files && Array.isArray(args.files)) {
            const filesStr = JSON.stringify(args.files);
            const url = window.VibeState.data.relayServerUrl || 'http://localhost:3000';
            
            const payload = new URLSearchParams();
            payload.append('action', 'download-md');
            payload.append('filepath', finalPath);
            payload.append('files', filesStr);
            
            window.SidebarEvents.updateMiniLog(`B"H Bulk Selective: ${finalPath} (${args.files.length} items)`);

            try {
                const response = await fetch(url, { method: 'POST', body: payload });
                return await response.text();
            } catch (err) {
                return `B"H Error in Selective Manifestation: ${err.message}`;
            }
        }

        // If no files specified, the relay server defaults to full recursion
        window.SidebarEvents.updateMiniLog(`B"H Bulk Recursive: ${finalPath}`);
        return await window.RelayClient.sendCommand('download-md', targetPath);
    },

    "get_tree": async (args) => {
        const targetPath = args.path || args.directory || args.dir || '.';
        return await window.RelayClient.sendCommand('tree', targetPath);
    }
};
