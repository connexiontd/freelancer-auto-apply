// content.js - Script que se ejecuta en páginas de Freelancer.com

// Prevenir múltiples inyecciones
if (window.freelancerAutoApplyLoaded) {
  console.log('Freelancer Auto Apply: Ya está cargado, evitando duplicado');
  // Terminar ejecución si ya está cargado
  throw new Error('Script already loaded');
}

window.freelancerAutoApplyLoaded = true;
console.log('Freelancer Auto Apply: Content script cargado');

// Escuchar mensajes del popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'applyToProject') {
    handleApplyToProject(request.settings)
      .then(result => sendResponse(result))
      .catch(error => sendResponse({ success: false, message: error.message }));
    return true; // Mantener el canal abierto para respuesta asíncrona
  }
});

async function handleApplyToProject(settings) {
  try {
    // 1. Extraer información del proyecto
    const projectData = extractProjectData();

    if (!projectData.title) {
      return { success: false, message: 'No se pudo leer la información del proyecto' };
    }

    console.log('Datos del proyecto extraídos:', projectData);

    // 2. Generar propuesta usando DeepSeek AI
    const proposal = await generateProposal(projectData, settings);

    console.log('Propuesta generada:', proposal);

    // 3. Llenar el formulario
    const result = await fillApplicationForm(proposal, settings);

    if (result && result.filled && result.filled.length > 0) {
      return {
        success: true,
        message: `✓ Completado: ${result.filled.join(', ')}. Revisa y envía.`
      };
    } else if (result && result.filled) {
      return {
        success: false,
        message: 'No se encontraron campos para llenar. Verifica que estés en el formulario de aplicación.'
      };
    } else {
      return {
        success: false,
        message: 'No se pudo llenar el formulario. Asegúrate de estar en la página correcta.'
      };
    }

  } catch (error) {
    console.error('Error en handleApplyToProject:', error);
    return { success: false, message: error.message };
  }
}

function extractProjectData() {
  const data = {
    title: '',
    description: '',
    skills: [],
    budget: '',
    type: '',
    url: window.location.href
  };

  // Extraer título del proyecto
  const titleSelectors = [
    'h1.PageProjectViewLogout-header-title',
    'h1[class*="title"]',
    '.project-title',
    'h1'
  ];

  for (const selector of titleSelectors) {
    const titleEl = document.querySelector(selector);
    if (titleEl && titleEl.textContent.trim()) {
      data.title = titleEl.textContent.trim();
      break;
    }
  }

  // Extraer descripción
  const descriptionSelectors = [
    '.PageProjectViewLogout-detail-description',
    '[class*="description"]',
    '.project-description',
    'article p'
  ];

  for (const selector of descriptionSelectors) {
    const descEl = document.querySelector(selector);
    if (descEl && descEl.textContent.trim().length > 50) {
      data.description = descEl.textContent.trim();
      break;
    }
  }

  // Si no encontramos descripción, intentar obtener todo el texto del artículo
  if (!data.description) {
    const article = document.querySelector('article') || document.querySelector('main');
    if (article) {
      data.description = article.textContent.trim().substring(0, 2000);
    }
  }

  // Extraer skills
  const skillElements = document.querySelectorAll('[class*="skill"], .tag, [class*="tag"]');
  skillElements.forEach(el => {
    const skill = el.textContent.trim();
    if (skill && skill.length < 30) {
      data.skills.push(skill);
    }
  });

  // Extraer presupuesto
  const budgetSelectors = [
    '[class*="budget"]',
    '[class*="price"]',
    '.amount'
  ];

  for (const selector of budgetSelectors) {
    const budgetEl = document.querySelector(selector);
    if (budgetEl && budgetEl.textContent.includes('$')) {
      data.budget = budgetEl.textContent.trim();
      break;
    }
  }

  // Tipo de proyecto (Fixed/Hourly)
  const typeEl = document.querySelector('[class*="project-type"]');
  if (typeEl) {
    data.type = typeEl.textContent.trim();
  }

  return data;
}

async function generateProposal(projectData, settings) {
  try {
    // Obtener configuración del panel
    const lang = settings.proposalLanguage || 'en';
    const preset = settings.proposalPreset || 'standard';
    const length = settings.proposalLength || 'short';
    const tone = settings.proposalTone || 'direct';

    console.log('⚙️ Config:', { lang, preset, length, tone });

    // Límites de caracteres según length (Freelancer max = 1500)
    const charLimits = { short: 400, medium: 800, long: 1200 };
    const maxChars = charLimits[length] || 400;

    console.log(`📏 Límite: ${maxChars} chars`);

    // Construir prompt simple
    const prompt = buildPrompt(projectData, settings.cvContent, lang, maxChars, tone);

    // Llamar API
    const response = await chrome.runtime.sendMessage({
      action: 'callDeepSeekAPI',
      apiKey: settings.apiKey,
      messages: [
        { role: 'system', content: prompt.system },
        { role: 'user', content: prompt.user }
      ],
      config: { model: 'deepseek-chat', temperature: 0.7, max_tokens: 300 }
    });

    if (!response.success) throw new Error(response.error);

    let text = response.data.choices[0].message.content.trim();
    text = cleanProposal(text);
    text = enforceCharLimit(text, 1450); // Dejar margen

    console.log(`✅ Final: ${text.length} chars`);

    return {
      coverLetter: text,
      bidAmount: calculateBidAmount(projectData, settings.hourlyRate),
      deliveryTime: estimateDeliveryTime(projectData)
    };

  } catch (error) {
    console.error('Error:', error);
    throw new Error('Error generando propuesta: ' + error.message);
  }
}

function buildPrompt(project, cv, lang, maxChars, tone) {
  const toneMap = {
    professional: lang === 'es' ? 'formal y profesional' : 'formal and professional',
    friendly: lang === 'es' ? 'amigable pero profesional' : 'friendly but professional',
    direct: lang === 'es' ? 'directo y conciso' : 'direct and concise'
  };

  if (lang === 'es') {
    return {
      system: `Escribe propuestas para Freelancer.com. MAX ${maxChars} caracteres. Tono: ${toneMap[tone]}.
Sin saludos. Sin relleno. Empieza mostrando que entiendes el proyecto. 2-3 frases de experiencia. Call to action.
Solo el texto, nada más.`,
      user: `Propuesta (max ${maxChars} chars):
Proyecto: ${project.title}
Desc: ${project.description.substring(0, 300)}
Mi exp: ${cv.substring(0, 150)}`
    };
  }

  return {
    system: `Write Freelancer.com proposals. MAX ${maxChars} characters. Tone: ${toneMap[tone]}.
No greetings. No fluff. Start showing you understand the project. 2-3 sentences of experience. Call to action.
Just the text, nothing else.`,
    user: `Proposal (max ${maxChars} chars):
Project: ${project.title}
Desc: ${project.description.substring(0, 300)}
My exp: ${cv.substring(0, 150)}`
  };
}

function cleanProposal(text) {
  return text
    .replace(/^(Here'?s?|Proposal:|Here is|La propuesta:|Sure|Okay|Of course)[:\s]*/i, '')
    .replace(/^["']|["']$/g, '')
    .trim();
}

function enforceCharLimit(text, limit) {
  if (text.length <= limit) return text;

  let truncated = text.substring(0, limit);
  const lastPeriod = truncated.lastIndexOf('.');
  if (lastPeriod > limit * 0.7) {
    truncated = truncated.substring(0, lastPeriod + 1);
  }
  return truncated;
}

function calculateBidAmount(projectData, hourlyRate) {
  // Extraer números del presupuesto
  const budgetMatch = projectData.budget.match(/\$?(\d+)/);
  if (budgetMatch) {
    return budgetMatch[1];
  }

  // Si no hay presupuesto, estimar basado en la complejidad
  const descLength = projectData.description.length;
  if (descLength < 200) return String(parseInt(hourlyRate) * 10);
  if (descLength < 500) return String(parseInt(hourlyRate) * 20);
  return String(parseInt(hourlyRate) * 40);
}

function estimateDeliveryTime(projectData) {
  // Estimar días basado en la descripción
  const descLength = projectData.description.length;
  if (descLength < 200) return '3';
  if (descLength < 500) return '7';
  return '14';
}

async function fillApplicationForm(proposal, settings) {
  // Esperar un momento para que la página cargue completamente
  // Delay más largo y variable para parecer humano
  await sleep(1500 + Math.random() * 1000); // 1.5-2.5 segundos

  // Cerrar popup de IA de Freelancer si aparece
  await closeFreelancerAIPopup();

  // Buscar el botón de "Bid on this Project" o "Place Bid"
  let bidButton = null;

  // Primero intentar con selectores CSS válidos
  const bidButtonSelectors = [
    'button[class*="bid"]',
    'button[class*="place-bid"]',
    'a[class*="bid"]',
    'a[class*="place-bid"]',
    'button[data-action*="bid"]'
  ];

  for (const selector of bidButtonSelectors) {
    bidButton = document.querySelector(selector);
    if (bidButton) break;
  }

  // Si no encontramos, buscar por texto del botón
  if (!bidButton) {
    const buttons = document.querySelectorAll('button, a');
    for (const btn of buttons) {
      const text = btn.textContent.toLowerCase();
      if (text.includes('bid') || text.includes('place a bid') || text.includes('submit proposal')) {
        bidButton = btn;
        break;
      }
    }
  }

  // Si no estamos en el formulario, hacer clic en el botón de bid
  if (bidButton && !document.querySelector('textarea[name*="description"], textarea[placeholder*="describe"]')) {
    console.log('Haciendo clic en botón de bid...');
    bidButton.click();
    await sleep(2000); // Esperar a que aparezca el formulario
  }

  // Llenar el campo de propuesta/cover letter (LO MÁS IMPORTANTE)
  console.log('Buscando campo de descripción/propuesta...');

  const coverLetterSelectors = [
    'textarea[name*="description"]',
    'textarea[name*="cover"]',
    'textarea[placeholder*="describe"]',
    'textarea[placeholder*="proposal"]',
    'textarea[placeholder*="cover"]',
    '#descr',
    'textarea[class*="description"]',
    'textarea[class*="proposal"]',
    'textarea[class*="cover"]',
    'textarea[rows]', // Cualquier textarea grande
    'textarea'  // Último recurso: cualquier textarea
  ];

  let coverLetterField = null;
  for (const selector of coverLetterSelectors) {
    const fields = document.querySelectorAll(selector);
    for (const field of fields) {
      // Buscar el textarea más grande (probablemente es el de descripción)
      if (field.offsetParent !== null && (!coverLetterField || field.offsetHeight > 100)) {
        coverLetterField = field;
        break;
      }
    }
    if (coverLetterField) break;
  }

  if (coverLetterField) {
    console.log('Campo de descripción encontrado:', coverLetterField);

    // Cerrar popup antes de escribir
    await closeFreelancerAIPopup();

    // Hacer clic para enfocar
    coverLetterField.focus();
    coverLetterField.click();
    await sleep(500);

    // Cerrar popup de nuevo por si apareció al hacer clic
    await closeFreelancerAIPopup();

    // Simular escritura humana
    console.log('Escribiendo propuesta...');
    await simulateHumanTyping(coverLetterField, proposal.coverLetter);
    console.log('✓ Cover letter llenado');

    // Pausa después de escribir (como un humano)
    await sleep(800 + Math.random() * 400); // 0.8-1.2 segundos
  } else {
    console.warn('⚠️ No se encontró campo de descripción');
  }

  // Llenar el monto del bid
  const bidAmountSelectors = [
    'input[name*="amount"]',
    'input[name*="bid"]',
    'input[type="number"]',
    'input[placeholder*="amount"]',
    '#amount'
  ];

  let bidAmountField = null;
  for (const selector of bidAmountSelectors) {
    bidAmountField = document.querySelector(selector);
    if (bidAmountField && (bidAmountField.type === 'number' || (bidAmountField.name && bidAmountField.name.includes('amount')))) break;
  }

  if (bidAmountField) {
    // Click para enfocar el campo primero
    bidAmountField.focus();
    await sleep(300);

    // Simular escritura del monto
    await simulateHumanTyping(bidAmountField, proposal.bidAmount);
    console.log('✓ Bid amount llenado:', proposal.bidAmount);
  }

  // Llenar tiempo de entrega
  const deliveryTimeSelectors = [
    'input[name*="period"]',
    'input[name*="delivery"]',
    'input[name*="days"]',
    'select[name*="period"]'
  ];

  let deliveryField = null;
  for (const selector of deliveryTimeSelectors) {
    deliveryField = document.querySelector(selector);
    if (deliveryField) break;
  }

  if (deliveryField) {
    if (deliveryField.tagName === 'SELECT') {
      deliveryField.value = proposal.deliveryTime;
    } else {
      deliveryField.value = proposal.deliveryTime;
    }
    deliveryField.dispatchEvent(new Event('change', { bubbles: true }));
    console.log('✓ Delivery time llenado:', proposal.deliveryTime);
  }

  // Highlight de los campos llenados
  if (coverLetterField) {
    coverLetterField.style.border = '2px solid #4CAF50';
    coverLetterField.style.boxShadow = '0 0 10px rgba(76, 175, 80, 0.3)';
  }

  if (bidAmountField) {
    bidAmountField.style.border = '2px solid #4CAF50';
  }

  if (deliveryField) {
    deliveryField.style.border = '2px solid #4CAF50';
  }

  // Crear resumen de lo que se llenó
  const filled = [];
  if (coverLetterField) filled.push('Propuesta/Descripción');
  if (bidAmountField) filled.push('Monto ($' + proposal.bidAmount + ')');
  if (deliveryField) filled.push('Tiempo de entrega');

  console.log('Campos llenados:', filled.join(', '));

  // Cerrar cualquier popup residual
  await closeFreelancerAIPopup();

  return {
    success: !!(coverLetterField || bidAmountField),
    filled: filled
  };
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Cerrar popup de IA de Freelancer
async function closeFreelancerAIPopup() {
  // Esperar un poco por si el popup está apareciendo
  await sleep(500);

  // Buscar botones de cerrar el popup
  const closeButtonSelectors = [
    'button[aria-label*="close"]',
    'button[aria-label*="Close"]',
    'button[class*="close"]',
    'button[data-dismiss="modal"]',
    '[class*="modal"] button[class*="close"]',
    '[role="dialog"] button',
    'button:has(svg[class*="close"])',
    '.modal-close',
    '.close-button'
  ];

  for (const selector of closeButtonSelectors) {
    const closeBtn = document.querySelector(selector);
    if (closeBtn && closeBtn.offsetParent !== null) { // Verificar que sea visible
      console.log('Cerrando popup de IA de Freelancer...');
      closeBtn.click();
      await sleep(500);
      return true;
    }
  }

  // Si no encontramos botón de cerrar, buscar por texto
  const allButtons = document.querySelectorAll('button');
  for (const btn of allButtons) {
    const text = btn.textContent.toLowerCase().trim();
    if (text === 'close' || text === 'cerrar' || text === '×' || text === 'x' ||
        text === 'no thanks' || text === 'skip' || text === 'dismiss') {
      console.log('Cerrando popup por texto del botón...');
      btn.click();
      await sleep(500);
      return true;
    }
  }

  // Buscar overlay/backdrop y hacer clic para cerrar
  const overlay = document.querySelector('[class*="modal-backdrop"], [class*="overlay"]');
  if (overlay) {
    console.log('Cerrando popup por overlay...');
    overlay.click();
    await sleep(500);
    return true;
  }

  // Presionar ESC como último recurso
  try {
    document.dispatchEvent(new KeyboardEvent('keydown', {
      key: 'Escape',
      code: 'Escape',
      keyCode: 27,
      which: 27,
      bubbles: true,
      cancelable: true
    }));
    await sleep(500);
  } catch (e) {
    console.log('No se pudo presionar ESC:', e);
  }

  return false;
}

// Simular escritura humana para evitar detección
async function simulateHumanTyping(element, text) {
  element.focus();
  element.value = '';

  // Simular escritura caracter por caracter
  for (let i = 0; i < text.length; i++) {
    element.value += text[i];

    // Disparar eventos como si fuera un humano escribiendo
    const keydownEvent = new KeyboardEvent('keydown', {
      key: text[i],
      code: `Key${text[i].toUpperCase()}`,
      bubbles: true,
      cancelable: true
    });
    const keypressEvent = new KeyboardEvent('keypress', {
      key: text[i],
      code: `Key${text[i].toUpperCase()}`,
      bubbles: true,
      cancelable: true
    });
    const inputEvent = new InputEvent('input', {
      data: text[i],
      bubbles: true,
      cancelable: true
    });
    const keyupEvent = new KeyboardEvent('keyup', {
      key: text[i],
      code: `Key${text[i].toUpperCase()}`,
      bubbles: true,
      cancelable: true
    });

    element.dispatchEvent(keydownEvent);
    element.dispatchEvent(keypressEvent);
    element.dispatchEvent(inputEvent);
    element.dispatchEvent(keyupEvent);

    // Velocidad de escritura variable (más humano)
    // Rápido: 20-50ms, pero ocasionalmente más lento
    const baseDelay = Math.random() * 30 + 20; // 20-50ms
    const pauseChance = Math.random();

    if (pauseChance < 0.05) {
      // 5% de chance de pausa más larga (pensando)
      await sleep(baseDelay + Math.random() * 200 + 100);
    } else if (pauseChance < 0.15) {
      // 10% de chance de pausa media
      await sleep(baseDelay + Math.random() * 50);
    } else {
      // Escritura normal
      await sleep(baseDelay);
    }
  }

  // Disparar eventos finales
  element.dispatchEvent(new Event('change', { bubbles: true }));
  element.dispatchEvent(new Event('blur', { bubbles: true }));
}

// Agregar indicador visual cuando la extensión está activa
function showExtensionIndicator() {
  const indicator = document.createElement('div');
  indicator.id = 'freelancer-auto-apply-indicator';
  indicator.innerHTML = '🚀 Auto Apply Ready';
  indicator.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 10px 20px;
    border-radius: 25px;
    font-weight: bold;
    font-size: 14px;
    z-index: 10000;
    box-shadow: 0 5px 20px rgba(0,0,0,0.3);
    cursor: pointer;
    transition: transform 0.3s;
  `;

  indicator.addEventListener('mouseenter', () => {
    indicator.style.transform = 'scale(1.05)';
  });

  indicator.addEventListener('mouseleave', () => {
    indicator.style.transform = 'scale(1)';
  });

  document.body.appendChild(indicator);

  // Remover después de 5 segundos
  setTimeout(() => {
    indicator.style.opacity = '0';
    setTimeout(() => indicator.remove(), 500);
  }, 5000);
}

// Mostrar indicador cuando la página carga (deshabilitado para evitar detección)
// Si quieres activarlo, descomenta las siguientes líneas:
/*
if (document.readyState === 'complete') {
  showExtensionIndicator();
} else {
  window.addEventListener('load', showExtensionIndicator);
}
*/
