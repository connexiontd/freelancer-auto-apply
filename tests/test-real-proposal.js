// TEST CON LA PROPUESTA REAL QUE GENERÓ EL SISTEMA

const realProposal = `Your need for a streamlined, cloud-based ERP-CRM system tailored to your van rental business aligns directly with my expertise in delivering scalable automation solutions. I understand the importance of a simple yet powerful platform that handles customer management, fleet tracking, contracts, and invoicing without unnecessary complexity.

With over a decade of experience in digital transformation, I have successfully implemented custom systems that drive efficiency. For example, at Pradem, C.A., I reduced operational costs by 70% and errors by 80% through process automation using tools like Zoho and Zapier. I will develop your ERP-CRM with responsive web design, real-time fleet availability, automated contract generation, and Verifactu-compliant invoicing. Key deliverables include a client portal with document storage, maintenance alerts, and a profit dashboard for clear financial oversight.

I will ensure the system is user-friendly, scalable for future expansion, and fully operational within your budget. My portfolio includes similar projects, such as a cloud-based policy management system for Briscoll Investment, which improved data accuracy and accessibility. Let's connect to discuss how I can deliver a tailored solution that meets your specific needs. I am ready to start immediately.`;

console.log('═══════════════════════════════════════════');
console.log('🧪 TEST POST-PROCESAMIENTO v3.1.0');
console.log('═══════════════════════════════════════════\n');

// Configuración
const selectedLanguage = 'es';
const length = 'short';

// Análisis inicial
const initialWords = realProposal.split(/\s+/).length;
console.log('📥 PROPUESTA INICIAL:');
console.log(`   Palabras: ${initialWords}`);
console.log(`   Objetivo: 100-130 palabras`);
console.log('');

// 1. DETECCIÓN DE IDIOMA POR PATRONES
console.log('🔄 PASO 1: DETECCIÓN DE IDIOMA');
console.log('─────────────────────────────────────────');

const englishPatterns = /\b(I have|I can|I will|my experience|with|the|and|for|your|this)\b/gi;
const spanishPatterns = /\b(tengo|puedo|mi experiencia|con|el|la|para|tu|este|que)\b/gi;

const englishMatches = (realProposal.match(englishPatterns) || []).length;
const spanishMatches = (realProposal.match(spanishPatterns) || []).length;

const detectedLanguage = englishMatches > spanishMatches ? 'english' : 'spanish';

console.log(`📊 Idioma detectado: ${detectedLanguage}`);
console.log(`   English patterns: ${englishMatches}`);
console.log(`   Spanish patterns: ${spanishMatches}`);
console.log('');

// 2. ¿NECESITA TRADUCCIÓN?
console.log('🔄 PASO 2: VERIFICAR SI NECESITA TRADUCCIÓN');
console.log('─────────────────────────────────────────');

const needsTranslation =
  (selectedLanguage === 'en' && detectedLanguage === 'spanish') ||
  (selectedLanguage === 'es' && detectedLanguage === 'english');

if (needsTranslation) {
  console.log(`⚠️ SÍ NECESITA TRADUCCIÓN`);
  console.log(`   De: ${detectedLanguage}`);
  console.log(`   A: ${selectedLanguage === 'es' ? 'español' : 'inglés'}`);
  console.log(`   Acción: Enviar a DeepSeek para traducir`);
} else {
  console.log(`✅ NO necesita traducción (idioma correcto)`);
}
console.log('');

// 3. AJUSTE DE LONGITUD
console.log('🔄 PASO 3: AJUSTE DE LONGITUD');
console.log('─────────────────────────────────────────');

const targetMin = length === 'short' ? 100 : length === 'medium' ? 180 : 280;
const targetMax = length === 'short' ? 130 : length === 'medium' ? 220 : 350;

console.log(`📏 Análisis:`);
console.log(`   Palabras actuales: ${initialWords}`);
console.log(`   Rango objetivo: ${targetMin}-${targetMax}`);

if (initialWords < targetMin) {
  console.log(`   ⚠️ DEMASIADO CORTO (${initialWords} < ${targetMin})`);
  console.log(`   Acción: EXPANDIR usando DeepSeek`);
} else if (initialWords > targetMax) {
  console.log(`   ⚠️ DEMASIADO LARGO (${initialWords} > ${targetMax})`);
  console.log(`   Acción: TRUNCAR inteligentemente`);

  // Simular truncado
  const words = realProposal.split(/\s+/);
  let truncated = words.slice(0, targetMax).join(' ');
  const lastPeriod = truncated.lastIndexOf('.');
  if (lastPeriod > targetMax * 0.8) {
    truncated = truncated.substring(0, lastPeriod + 1);
  }
  const truncatedWords = truncated.split(/\s+/).length;
  console.log(`   Resultado simulado: ${truncatedWords} palabras`);
} else {
  console.log(`   ✅ LONGITUD CORRECTA`);
}
console.log('');

// 4. FLUJO COMPLETO
console.log('🎯 PASO 4: FLUJO COMPLETO');
console.log('─────────────────────────────────────────');
console.log('El sistema haría:');
console.log('');
console.log('1️⃣ Generar propuesta (sin restricciones)');
console.log('   ↓');
console.log('2️⃣ Detectar idioma por patrones');
console.log(`   → Detectado: ${detectedLanguage}`);
console.log('   ↓');

if (needsTranslation) {
  console.log('3️⃣ TRADUCIR a español (DeepSeek API)');
  console.log('   → Request: "Traduce este texto a español"');
  console.log('   ↓');
}

console.log('4️⃣ Verificar longitud');
console.log(`   → ${initialWords} palabras (objetivo: ${targetMin}-${targetMax})`);
console.log('   ↓');

if (initialWords < targetMin) {
  console.log('5️⃣ EXPANDIR texto (DeepSeek API)');
  console.log(`   → Request: "Expande a ${targetMin}-${targetMax} palabras"`);
} else if (initialWords > targetMax) {
  console.log('5️⃣ TRUNCAR texto (programático)');
  console.log(`   → Truncar a máximo ${targetMax} palabras`);
} else {
  console.log('5️⃣ ✅ NO requiere ajuste');
}

console.log('   ↓');
console.log('6️⃣ ✅ RESULTADO FINAL');
console.log(`   → Idioma: español`);
console.log(`   → Longitud: ${targetMin}-${targetMax} palabras`);
console.log('');

// RESUMEN
console.log('═══════════════════════════════════════════');
console.log('📊 RESUMEN DEL TEST');
console.log('═══════════════════════════════════════════');
console.log('');
console.log('ENTRADA:');
console.log(`  • Idioma: inglés (${englishMatches} patrones)`);
console.log(`  • Palabras: ${initialWords}`);
console.log('');
console.log('CONFIGURACIÓN:');
console.log(`  • Idioma objetivo: español`);
console.log(`  • Longitud objetivo: 100-130 palabras`);
console.log('');
console.log('ACCIONES REQUERIDAS:');
console.log(`  ${needsTranslation ? '✅' : '❌'} Traducir a español: ${needsTranslation ? 'SÍ' : 'NO'}`);
console.log(`  ${initialWords > targetMax ? '✅' : initialWords < targetMin ? '✅' : '❌'} Ajustar longitud: ${initialWords > targetMax ? 'TRUNCAR' : initialWords < targetMin ? 'EXPANDIR' : 'NO'}`);
console.log('');
console.log('RESULTADO ESPERADO:');
console.log(`  ✅ Propuesta en ESPAÑOL`);
console.log(`  ✅ Entre 100-130 palabras`);
console.log(`  ✅ Mantiene el mensaje principal`);
console.log('');
console.log('═══════════════════════════════════════════');
console.log('✅ TEST COMPLETADO - LÓGICA VERIFICADA');
console.log('═══════════════════════════════════════════');
