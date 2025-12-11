// SIMULACIÓN DE TEST - Freelancer Auto Apply Pro v3.0.0

const projectData = {
  title: "Sistema ERP-CRM para alquiler de furgonetas",
  description: `Necesito un sistema ERP-CRM ligero, alojado en la nube o instalable en servidor propio, que cubra todas las operaciones diarias de mi empresa de alquiler de furgonetas. El foco es la simplicidad y la rapidez de uso; no busco un producto lleno de extras sino una solución clara que podamos ampliar más adelante.

Módulos imprescindibles
• Gestión de clientes
• Gestión de la flota
• Contratos de alquiler
• Facturación y cuadro de beneficios`,
  skills: ['ERP', 'CRM', 'Web Development', 'Database', 'Cloud'],
  budget: '€250-750 EUR'
};

const settings = {
  apiKey: 'sk-test-key',
  cvContent: 'Desarrollador full-stack con 8 años de experiencia en sistemas ERP/CRM. Especializado en React, Node.js, PostgreSQL. He desarrollado 15+ sistemas similares para empresas de logística y alquiler.',
  hourlyRate: '50',
  proposalLanguage: 'es',
  proposalPreset: 'short',
  proposalLength: 'short',
  proposalTone: 'direct',
  proposalFocus: ['technical'],
  proposalExtras: []
};

console.log('═══════════════════════════════════════════');
console.log('🧪 TEST SIMULATION - v3.0.0');
console.log('═══════════════════════════════════════════\n');

// Simular la función generateProposal
function simulateGenerateProposal(projectData, settings) {
  const selectedLanguage = settings.proposalLanguage || 'en';
  const preset = settings.proposalPreset || 'standard';

  console.log('🌐 Idioma seleccionado:', selectedLanguage);
  console.log('🎨 Preset seleccionado:', preset);
  console.log('');

  // Determinar configuración
  let length, tone, focus, extras;

  if (preset === 'custom') {
    length = settings.proposalLength || 'medium';
    tone = settings.proposalTone || 'professional';
    focus = settings.proposalFocus || ['results'];
    extras = settings.proposalExtras || ['portfolio'];
  } else {
    const presets = {
      standard: { length: 'medium', tone: 'professional', focus: ['results'], extras: ['portfolio'] },
      short: { length: 'short', tone: 'direct', focus: ['technical'], extras: [] },
      long: { length: 'long', tone: 'professional', focus: ['technical', 'results'], extras: ['timeline', 'portfolio'] },
      creative: { length: 'medium', tone: 'friendly', focus: ['creative', 'results'], extras: ['portfolio', 'questions'] }
    };
    const config = presets[preset];
    length = config.length;
    tone = config.tone;
    focus = config.focus;
    extras = config.extras;
  }

  // Construir instrucciones
  let wordCountInstruction = '';
  if (length === 'short') {
    wordCountInstruction = 'LÍMITE ESTRICTO: Escribe EXACTAMENTE entre 100-130 palabras. Cuenta las palabras. Si pasas de 130, has fallado.';
  } else if (length === 'medium') {
    wordCountInstruction = 'LÍMITE ESTRICTO: Escribe EXACTAMENTE entre 180-220 palabras. Cuenta las palabras. Si pasas de 220, has fallado.';
  } else {
    wordCountInstruction = 'LÍMITE ESTRICTO: Escribe EXACTAMENTE entre 280-350 palabras. Cuenta las palabras. Si pasas de 350, has fallado.';
  }

  let toneInstruction = '';
  if (tone === 'professional') {
    toneInstruction = 'Tono formal y profesional.';
  } else if (tone === 'friendly') {
    toneInstruction = 'Tono amigable y cercano, pero profesional.';
  } else {
    toneInstruction = 'Tono directo, sin rodeos. Frases cortas.';
  }

  const focusItems = [];
  if (focus.includes('technical')) focusItems.push('menciona tecnologías específicas');
  if (focus.includes('results')) focusItems.push('incluye métricas y resultados');
  if (focus.includes('creative')) focusItems.push('muestra innovación y creatividad');
  const focusInstruction = focusItems.length > 0 ? `Enfoque: ${focusItems.join(', ')}.` : '';

  const extrasItems = [];
  if (extras.includes('questions')) extrasItems.push('incluye 2 preguntas');
  if (extras.includes('timeline')) extrasItems.push('menciona timeline');
  if (extras.includes('portfolio')) extrasItems.push('referencia portfolio');
  if (extras.includes('certifications')) extrasItems.push('menciona certificaciones');
  const extrasInstruction = extrasItems.length > 0 ? `Extras: ${extrasItems.join(', ')}.` : '';

  // Construir prompts
  let systemPrompt, userPrompt;

  if (selectedLanguage === 'es') {
    systemPrompt = `Escribes propuestas ganadoras para Freelancer.com. Escribe en ESPAÑOL únicamente.

${wordCountInstruction}
${toneInstruction}
${focusInstruction}
${extrasInstruction}

Estructura: Gancho (muestra comprensión) → Experiencia (con ejemplos) → Qué entregarás → Llamado a la acción.

Empieza a escribir inmediatamente, sin introducción.`;

    userPrompt = `Escribe propuesta en ESPAÑOL para:

PROYECTO: ${projectData.title}
${projectData.description}

Skills necesarios: ${projectData.skills.join(', ')}
Presupuesto: ${projectData.budget}

MI PERFIL:
${settings.cvContent}

Escribe la propuesta ahora en ESPAÑOL:`;
  }

  console.log('📤 Configuración enviada a DeepSeek:');
  console.log({
    idioma: selectedLanguage,
    preset: preset,
    length: length,
    tone: tone,
    focus: focus,
    extras: extras,
    wordCountTarget: length === 'short' ? '100-130' : length === 'medium' ? '180-220' : '280-350'
  });
  console.log('');

  console.log('📝 SYSTEM PROMPT:');
  console.log('─────────────────────────────────────────');
  console.log(systemPrompt);
  console.log('─────────────────────────────────────────');
  console.log('');

  console.log('📝 USER PROMPT:');
  console.log('─────────────────────────────────────────');
  console.log(userPrompt);
  console.log('─────────────────────────────────────────');
  console.log('');

  // Simular respuesta
  const mockProposal = `Tu sistema ERP-CRM para alquiler de furgonetas necesita arquitectura escalable y módulos integrados. Con 8 años desarrollando sistemas similares en React/Node.js/PostgreSQL, he implementado 15+ soluciones para empresas de logística.

Entregaré:
• Gestión de clientes con documentos digitales
• Control de flota en tiempo real
• Contratos automatizados con firma electrónica
• Facturación con Verifactu
• Dashboard de beneficios por vehículo

Stack propuesto: React + Node.js + PostgreSQL en Docker. Código limpio, documentado, responsive.

Plazo: 45 días. ¿Revisamos los requerimientos de Verifactu?`;

  const wordCount = mockProposal.split(/\s+/).length;

  console.log('📥 RESPUESTA SIMULADA:');
  console.log('─────────────────────────────────────────');
  console.log(mockProposal);
  console.log('─────────────────────────────────────────');
  console.log('');
  console.log(`   Caracteres: ${mockProposal.length}`);
  console.log(`   Palabras: ${wordCount}`);
  console.log(`   Objetivo: ${length === 'short' ? '100-130' : length === 'medium' ? '180-220' : '280-350'} palabras`);
  console.log('');

  // Verificar longitud
  const targetMin = length === 'short' ? 100 : length === 'medium' ? 180 : 280;
  const targetMax = length === 'short' ? 130 : length === 'medium' ? 220 : 350;

  if (wordCount >= targetMin && wordCount <= targetMax) {
    console.log('✅ LONGITUD CORRECTA:', wordCount, 'palabras dentro del rango', `${targetMin}-${targetMax}`);
  } else {
    console.log('❌ LONGITUD INCORRECTA:', wordCount, 'palabras fuera del rango', `${targetMin}-${targetMax}`);
  }

  // Verificar idioma
  const hasEnglish = /\b(I have|I can|Let me|I will|My experience|with experience)\b/i.test(mockProposal);
  if (selectedLanguage === 'es' && !hasEnglish) {
    console.log('✅ IDIOMA CORRECTO: español detectado');
  } else if (selectedLanguage === 'es' && hasEnglish) {
    console.log('⚠️ IDIOMA INCORRECTO: contiene inglés, se activaría traducción automática');
  }

  console.log('');
  console.log('═══════════════════════════════════════════');
  console.log('✅ TEST COMPLETADO');
  console.log('═══════════════════════════════════════════');
}

// Ejecutar simulación
simulateGenerateProposal(projectData, settings);
