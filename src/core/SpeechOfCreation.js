
/**
 * B"H
 * 
 * CHAPTER: THE SEATING OF THE SOUL
 * 
 * "And He breathed into his nostrils the breath of life."
 * In the digital world, some vessels (Inputs/Textareas) 
 * do not take their essence from their children, but 
 * from their 'Value' property. 
 * 
 * If we do not explicitly set the .value, the vessel 
 * remains empty even if it has the potential for speech.
 * 
 * @class SpeechOfCreation
 */
class SpeechOfCreation {
    /**
     * B"H
     * Manifests a blueprint into a physical DOM node.
     * 
     * @param {Object|string} schema - The plan of creation.
     * @returns {Node}
     */
    static manifest(schema) {
        if (typeof schema === 'string') {
            return document.createTextNode(schema);
        }

        if (!schema || !schema.tag) {
            return document.createTextNode("");
        }

        const vessel = document.createElement(schema.tag);

        // Infusing properties (Atzilus)
        const props = schema.props || {};
        for (const [key, val] of Object.entries(props)) {
            if (key === 'className') {
                vessel.className = val;
            } else if (key === 'id') {
                vessel.id = val;
            } else if (key === 'style' && typeof val === 'object') {
                Object.assign(vessel.style, val);
            } else if (key === 'value' || key === 'placeholder') {
                // Critical fix for input/textarea persistent identity
                vessel[key] = val;
            } else {
                vessel.setAttribute(key, val);
            }
        }

        // Recursive creation of nested souls (Beriah/Yetzirah)
        const children = Array.isArray(schema.children) 
            ? schema.children 
            : (schema.children ? [schema.children] : []);

        children.forEach(child => {
            if (child) {
                vessel.appendChild(this.manifest(child));
            }
        });

        // Binding the destiny of the vessel (Karma/Events)
        const events = schema.on || {};
        for (const [evt, handler] of Object.entries(events)) {
            vessel.addEventListener(evt, handler);
        }

        return vessel;
    }
}

window.SpeechOfCreation = SpeechOfCreation;
