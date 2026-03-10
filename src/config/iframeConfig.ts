export const iframeConfig = {
  style: {
    width: '100%',
    height: '100%',
    border: 'none',
    minHeight: '600px'
  } as React.CSSProperties,
  attributes: {
    frameBorder: '0',
    allow: 'microphone *; *',
    // Using sandbox with necessary permissions
    // Note: 'allow-same-origin' is needed for some integrations but be careful with untrusted content
    sandbox: 'allow-same-origin allow-scripts allow-forms allow-popups' 
  }
};
