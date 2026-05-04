
/**
 * B"H
 * 
 * CHAPTER: THE HARMONIZED UTTERANCES (REFINED)
 * 
 * Every action now relies on the `RelayClient.buildPhysicalPath` 
 * to ensure absolute coordinates (like Windows C:/ paths) 
 * are handled with 100% accuracy.
 * 
 * @constant {Object} RelayActions
 */
window.RelayActions = {
    
    "read_file": async (args) => {
        const targetPath = args.path || args.filepath || args.file || '';
        return await window.RelayClient.sendCommand('read', targetPath);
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

    "read_files_bulk_md": async (args) => {
        const targetPath = args.path || args.directory || args.dir || '.';
        const finalPath = window.RelayClient.buildPhysicalPath(targetPath);
        
        if (args.files && Array.isArray(args.files)) {
            const filesStr = JSON.stringify(args.files);
            const url = window.VibeState.data.relayServerUrl || 'http://localhost:3000';
            
            const payload = new URLSearchParams();
            payload.append('action', 'download-md');
            payload.append('filepath', finalPath);
            payload.append('files', filesStr);
            
            window.SidebarEvents.updateMiniLog(`B"H Bulk Request: ${finalPath} (${args.files.length} items)`);

            try {
                const response = await fetch(url, { method: 'POST', body: payload });
                return await response.text();
            } catch (err) {
                return `B"H Error in Bulk Manifestation: ${err.message}`;
            }
        }

        // Default to reading the entire directory if no specific files provided
        return await window.RelayClient.sendCommand('download-md', targetPath);
    },

    "get_tree": async (args) => {
        const targetPath = args.path || args.directory || args.dir || '.';
        return await window.RelayClient.sendCommand('tree', targetPath);
    }
};
