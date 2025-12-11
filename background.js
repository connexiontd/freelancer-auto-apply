// background.js - Service worker de la extensión

console.log('Freelancer Auto Apply: Background service worker iniciado');

// Escuchar instalación de la extensión
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('Extensión instalada por primera vez');
    chrome.tabs.create({ url: 'welcome.html' });
  } else if (details.reason === 'update') {
    console.log('Extensión actualizada');
  }
});

// Manejar mensajes de otras partes de la extensión
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getSettings') {
    chrome.storage.local.get(['apiKey', 'cvContent', 'hourlyRate'], (settings) => {
      sendResponse(settings);
    });
    return true;
  }

  // NUEVO: Manejar llamadas a la API de DeepSeek
  if (request.action === 'callDeepSeekAPI') {
    callDeepSeekAPI(request.apiKey, request.messages, request.config)
      .then(result => sendResponse({ success: true, data: result }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true; // Mantener canal abierto para respuesta asíncrona
  }
});

// Función para llamar a la API de DeepSeek desde el background
async function callDeepSeekAPI(apiKey, messages, config = {}) {
  const apiConfig = {
    model: config.model || 'deepseek-chat',
    messages: messages,
    temperature: config.temperature || 0.8,
    max_tokens: config.max_tokens || 1000,
    ...config
  };

  // Remover campos no válidos para la API
  delete apiConfig.model;
  apiConfig.model = config.model || 'deepseek-chat';

  console.log('Background: Llamando a DeepSeek API...');

  const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify(apiConfig)
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`API Error: ${errorData.error?.message || response.statusText}`);
  }

  const data = await response.json();
  console.log('Background: Respuesta recibida de DeepSeek');
  return data;
}

// Opcional: Agregar comandos de teclado
chrome.commands?.onCommand.addListener((command) => {
  if (command === 'apply-to-project') {
    chrome.tabs.query({ active: true, currentWindow: true }, async (tabs) => {
      if (tabs[0] && tabs[0].url.includes('freelancer.com/projects/')) {
        const settings = await chrome.storage.local.get(['apiKey', 'cvContent', 'hourlyRate']);
        if (!settings.apiKey || !settings.cvContent) {
          chrome.action.openPopup();
        } else {
          chrome.tabs.sendMessage(tabs[0].id, {
            action: 'applyToProject',
            settings
          });
        }
      }
    });
  }
});
