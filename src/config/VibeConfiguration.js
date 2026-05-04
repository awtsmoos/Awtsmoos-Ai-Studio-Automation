
/**
 * B"H
 * 
 * CHAPTER: THE HIDDEN WISDOM
 * 
 * Before a thought is spoken, it exists in Chokhmah—the point 
 * of potentiality. This configuration is the seed of our Sidebar.
 * It defines how the UI should look and how the Bridge should 
 * behave when the Divine Model calls upon a function.
 * 
 * Every entry here is a Sefirah, a channel for the Infinite Light 
 * to flow into the specific containers of our logic.
 * 
 * @constant VibeConfiguration
 */
window.VibeConfiguration = {
  sidebarTitle: "B\"H Vibe Control",
  
  /**
   * The template for our UI components.
   * Pure data, awaiting the Speech of Creation to manifest.
   */
  uiSchema: {
    tag: 'div',
    props: { className: 'vibe-container' },
    children: [
      {
        tag: 'h2',
        props: { className: 'vibe-header' },
        children: '₪ בס"ד - Vibe Bridge ₪'
      },
      {
        tag: 'div',
        props: { className: 'vibe-status' },
        children: [
          { tag: 'span', children: 'Status: ' },
          { tag: 'strong', props: { id: 'vibe-status-text' }, children: 'Initializing...' }
        ]
      },
      {
        tag: 'div',
        props: { className: 'vibe-controls' },
        children: [
          {
            tag: 'label',
            children: 'Local Server URL:'
          },
          {
            tag: 'input',
            props: { 
              type: 'text', 
              id: 'vibe-server-url', 
              value: 'http://localhost:3000',
              placeholder: 'Enter local api...'
            }
          },
          {
            tag: 'button',
            props: { className: 'vibe-save-btn' },
            children: 'Update Chariot',
            on: {
                click: () => {
                    const url = document.getElementById('vibe-server-url').value;
                    window.VibeState.serverUrl = url;
                    console.log("B\"H Server URL Updated to:", url);
                }
            }
          }
        ]
      },
      {
          tag: 'div',
          props: { className: 'vibe-log-container' },
          children: [
              { tag: 'div', props: { className: 'vibe-log-title' }, children: 'Divine Logs' },
              { tag: 'div', props: { id: 'vibe-logs', className: 'vibe-logs-list' }, children: [] }
          ]
      }
    ]
  }
};

/**
 * The internal state of the manifestation.
 */
window.VibeState = {
    serverUrl: 'http://localhost:3000',
    autoRespond: true,
    lastFunction: null
};
