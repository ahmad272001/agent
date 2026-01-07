const AGENT_ID = 'agent_1801k6mprs28e59vt6rg1z6hq7e7';
const OPEN_IN_NEW_TAB = true;
const WIDGET_POSITION = 'bottom-right';
const BASE_URL = 'https://signage.com/'; // Must end with slash or be sanitized below

function navigateToUrl(url) {
  console.log('🔗 Redirect called with:', url);

  let fullUrl = url;
  if (!url.startsWith('http')) {
    const baseUrl = BASE_URL.replace(/\/+$/, '');
    fullUrl = `${baseUrl}/${url.replace(/^\/+/, '')}`;
  }

  console.log('🌍 Navigating to:', fullUrl);

  if (OPEN_IN_NEW_TAB) {
    window.open(fullUrl, '_blank', 'noopener,noreferrer');
  } else {
    window.location.href = fullUrl;
  }
}

function injectElevenLabsWidget() {
  const ID = 'elevenlabs-convai-widget';
  if (document.getElementById(ID)) return;

  // Load ElevenLabs widget script
  const script = document.createElement('script');
  script.src = 'https://unpkg.com/@elevenlabs/convai-widget-embed';
  script.async = true;
  script.type = 'text/javascript';
  document.head.appendChild(script);

  // Create wrapper and widget element
  const wrapper = document.createElement('div');
  wrapper.className = `convai-widget ${WIDGET_POSITION}`;

  const widget = document.createElement('elevenlabs-convai');
  widget.id = ID;
  widget.setAttribute('agent-id', AGENT_ID);
  widget.setAttribute('variant', 'full');

  // Define custom tools
  widget.addEventListener('elevenlabs-convai:call', (event) => {
    event.detail.config.clientTools = {
      Mockup_Quote: ({ url }) => navigateToUrl(url),

      Indoorsign: ({ url }) => navigateToUrl(url),

      outdoorsign: ({ url }) => navigateToUrl(url),
    };
  });

  wrapper.appendChild(widget);
  document.body.appendChild(wrapper);
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectElevenLabsWidget);
} else {
  injectElevenLabsWidget();
}
