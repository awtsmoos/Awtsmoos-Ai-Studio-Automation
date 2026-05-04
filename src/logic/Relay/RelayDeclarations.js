
/**
 * B"H
 * 
 * CHAPTER: THE BLUEPRINTS OF THE VESSELS (KELIM)
 * 
 * Before the Infinite Light (Or Ein Sof) can manifest within the worlds,
 * it requires Vessels (Kelim) to contain it. In the realm of AI Studio, 
 * the model is the source of the Light (the intent), but it is blind to 
 * the physical world until we provide it with the exact names and parameters 
 * of the gateways we have opened.
 * 
 * This file contains the sacred JSON Schemas—the exact structural definitions 
 * of the Sefirot of action (`read_file`, `write_file`, etc.). By copying these 
 * definitions into the "Function declarations" UI of AI Studio, we give the 
 * model the 'Daas' (Knowledge) to speak the ten utterances of creation, 
 * thereby bridging the Heavens (AI) and the Earth (Local File System).
 * 
 * @constant {Array<Object>} RelayDeclarations
 */
window.RelayDeclarations = [
    {
        "name": "read_file",
        "description": "Reads the exact content of a specific file from the physical workspace.",
        "parameters": {
            "type": "object",
            "properties": {
                "path": {
                    "type": "string",
                    "description": "The relative path to the file. Example: 'src/main.js'"
                }
            },
            "required": ["path"]
        }
    },
    {
        "name": "write_file",
        "description": "Writes or overwrites data into a file. Creates the file if it does not exist.",
        "parameters": {
            "type": "object",
            "properties": {
                "path": {
                    "type": "string",
                    "description": "The relative path to the file to write to. Example: 'src/main.js'"
                },
                "content": {
                    "type": "string",
                    "description": "The raw string content or code to write into the file."
                }
            },
            "required": ["path", "content"]
        }
    },
    {
        "name": "delete_file",
        "description": "Deletes a file or directory entirely from existence.",
        "parameters": {
            "type": "object",
            "properties": {
                "path": {
                    "type": "string",
                    "description": "The relative path to the file or directory to delete."
                }
            },
            "required": ["path"]
        }
    },
    {
        "name": "create_dir",
        "description": "Creates an empty directory. The space (Makom) for future files.",
        "parameters": {
            "type": "object",
            "properties": {
                "path": {
                    "type": "string",
                    "description": "The relative path of the new directory to create."
                }
            },
            "required": ["path"]
        }
    },
    {
        "name": "list_files",
        "description": "Returns a flat list of files and folders immediately inside a directory.",
        "parameters": {
            "type": "object",
            "properties": {
                "path": {
                    "type": "string",
                    "description": "The directory path to list. Use '.' for root."
                }
            },
            "required": ["path"]
        }
    },
    {
        "name": "read_files_bulk_md",
        "description": "Downloads the contents of multiple files (or an entire directory) combined into a single Markdown string.",
        "parameters": {
            "type": "object",
            "properties": {
                "path": {
                    "type": "string",
                    "description": "The base directory path to read from."
                },
                "files": {
                    "type": "array",
                    "items": { "type": "string" },
                    "description": "Optional. Specific filenames to read. If omitted, reads all non-binary files in the path."
                }
            },
            "required": ["path"]
        }
    },
    {
        "name": "get_tree",
        "description": "Returns a deeply nested JSON representation of the entire directory structure.",
        "parameters": {
            "type": "object",
            "properties": {
                "path": {
                    "type": "string",
                    "description": "The root path to generate the tree from."
                }
            },
            "required": ["path"]
        }
    }
];
