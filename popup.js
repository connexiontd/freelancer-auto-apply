// popup.js - Maneja la interfaz de configuración

document.addEventListener('DOMContentLoaded', async () => {
  // Cargar configuración guardada
  const settings = await chrome.storage.local.get([
    'apiKey', 'cvContent', 'hourlyRate', 'proposalLanguage',
    'proposalPreset', 'proposalLength', 'proposalTone', 'proposalFocus', 'proposalExtras'
  ]);

  if (settings.apiKey) {
    document.getElementById('apiKey').value = settings.apiKey;
  }
  if (settings.cvContent) {
    document.getElementById('cvContent').value = settings.cvContent;
  }
  if (settings.hourlyRate) {
    document.getElementById('hourlyRate').value = settings.hourlyRate;
  }
  if (settings.proposalLanguage) {
    document.getElementById('proposalLanguage').value = settings.proposalLanguage;
  } else {
    document.getElementById('proposalLanguage').value = 'en';
  }

  // Cargar preset y configuraciones personalizadas
  if (settings.proposalPreset) {
    document.getElementById('proposalPreset').value = settings.proposalPreset;
    if (settings.proposalPreset === 'custom') {
      document.getElementById('customSettings').style.display = 'block';
    }
  } else {
    document.getElementById('proposalPreset').value = 'standard';
  }

  if (settings.proposalLength) {
    document.querySelector(`input[name="length"][value="${settings.proposalLength}"]`).checked = true;
  }
  if (settings.proposalTone) {
    document.querySelector(`input[name="tone"][value="${settings.proposalTone}"]`).checked = true;
  }
  if (settings.proposalFocus) {
    settings.proposalFocus.forEach(focus => {
      const checkbox = document.querySelector(`input[name="focus"][value="${focus}"]`);
      if (checkbox) checkbox.checked = true;
    });
  }
  if (settings.proposalExtras) {
    settings.proposalExtras.forEach(extra => {
      const checkbox = document.querySelector(`input[name="extras"][value="${extra}"]`);
      if (checkbox) checkbox.checked = true;
    });
  }

  // Toggle custom settings visibility
  document.getElementById('proposalPreset').addEventListener('change', (e) => {
    const customSettings = document.getElementById('customSettings');
    if (e.target.value === 'custom') {
      customSettings.style.display = 'block';
    } else {
      customSettings.style.display = 'none';
    }
  });

  // Manejar subida de archivo CV
  document.getElementById('cvFile').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    document.getElementById('fileName').textContent = `✓ ${file.name}`;

    try {
      const text = await readFileAsText(file);
      document.getElementById('cvContent').value = text;
      showStatus('CV loaded successfully', 'success');
    } catch (error) {
      showStatus('Error loading file: ' + error.message, 'error');
    }
  });

  // Guardar configuración
  document.getElementById('saveSettings').addEventListener('click', async () => {
    const apiKey = document.getElementById('apiKey').value.trim();
    const cvContent = document.getElementById('cvContent').value.trim();
    const hourlyRate = document.getElementById('hourlyRate').value.trim();
    const proposalLanguage = document.getElementById('proposalLanguage').value;
    const proposalPreset = document.getElementById('proposalPreset').value;

    if (!apiKey) {
      showStatus('API Key required', 'error');
      return;
    }

    if (!cvContent) {
      showStatus('CV/Profile required', 'error');
      return;
    }

    // Recopilar configuraciones personalizadas
    const proposalLength = document.querySelector('input[name="length"]:checked')?.value || 'medium';
    const proposalTone = document.querySelector('input[name="tone"]:checked')?.value || 'professional';

    const proposalFocus = Array.from(document.querySelectorAll('input[name="focus"]:checked'))
      .map(cb => cb.value);

    const proposalExtras = Array.from(document.querySelectorAll('input[name="extras"]:checked'))
      .map(cb => cb.value);

    await chrome.storage.local.set({
      apiKey,
      cvContent,
      hourlyRate: hourlyRate || '25',
      proposalLanguage: proposalLanguage || 'en',
      proposalPreset: proposalPreset || 'standard',
      proposalLength,
      proposalTone,
      proposalFocus,
      proposalExtras
    });

    document.getElementById('settingsSaved').style.display = 'block';
    setTimeout(() => {
      document.getElementById('settingsSaved').style.display = 'none';
    }, 3000);

    showStatus('Configuration saved', 'success');
  });

  // Aplicar ahora
  document.getElementById('applyNow').addEventListener('click', async () => {
    // Obtener TODAS las configuraciones incluyendo preset y opciones
    const settings = await chrome.storage.local.get([
      'apiKey', 'cvContent', 'hourlyRate',
      'proposalLanguage', 'proposalPreset',
      'proposalLength', 'proposalTone', 'proposalFocus', 'proposalExtras'
    ]);

    if (!settings.apiKey || !settings.cvContent) {
      showStatus('Please configure API Key and CV first', 'error');
      return;
    }

    console.log('Settings enviados:', settings);

    // Verificar que estamos en una página de proyecto
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab.url.includes('freelancer.com')) {
      showStatus('Navigate to Freelancer.com project page', 'error');
      return;
    }

    showStatus('Analyzing project and generating proposal...', 'info');

    try {
      // Primero intentar inyectar el content script si no está cargado
      try {
        await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ['content.js']
        });
        console.log('Content script inyectado');
        // Esperar un momento para que se inicialice
        await sleep(500);
      } catch (injectError) {
        console.log('Content script ya está cargado o error al inyectar:', injectError);
      }

      // Enviar mensaje al content script
      const response = await chrome.tabs.sendMessage(tab.id, {
        action: 'applyToProject',
        settings
      });

      if (response.success) {
        showStatus('✓ ' + response.message, 'success');
      } else {
        showStatus('✗ ' + response.message, 'error');
      }
    } catch (error) {
      console.error('Error completo:', error);
      showStatus('Error: ' + error.message + ' - Try reloading the page', 'error');
    }
  });
});

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function showStatus(message, type) {
  const statusEl = document.getElementById('status');
  statusEl.textContent = message;
  statusEl.className = 'status ' + type;
  statusEl.style.display = 'block';

  if (type === 'success') {
    setTimeout(() => {
      statusEl.style.display = 'none';
    }, 5000);
  }
}

async function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      resolve(e.target.result);
    };

    reader.onerror = (e) => {
      reject(new Error('Error al leer el archivo'));
    };

    if (file.type === 'application/pdf') {
      // Para PDFs, informar al usuario que debe copiar/pegar el contenido
      reject(new Error('For PDF files, please copy and paste content into text field'));
    } else {
      reader.readAsText(file);
    }
  });
}
