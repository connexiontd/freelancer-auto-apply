# ❓ Preguntas Frecuentes (FAQ)

## 🔧 Instalación y Configuración

### ¿Cómo instalo la extensión?

1. Ve a `chrome://extensions/`
2. Activa "Modo de desarrollador"
3. Clic en "Cargar extensión sin empaquetar"
4. Selecciona la carpeta `freelancer-auto-apply`

### ¿Funciona en otros navegadores además de Chrome?

Sí, funciona en cualquier navegador basado en Chromium:
- ✅ Google Chrome
- ✅ Microsoft Edge
- ✅ Brave
- ✅ Opera
- ✅ Vivaldi
- ❌ Firefox (requiere adaptación)
- ❌ Safari (no compatible)

### ¿Dónde obtengo la API Key de DeepSeek?

1. Ve a https://platform.deepseek.com
2. Crea una cuenta (es gratis)
3. Ve a la sección "API Keys"
4. Crea una nueva key
5. Cópiala y pégala en la extensión

### ¿Necesito tarjeta de crédito para DeepSeek?

Sí, pero DeepSeek ofrece créditos gratuitos iniciales y es muy económico (~$0.001 por propuesta).

## 💰 Costos y Facturación

### ¿Cuánto cuesta usar la extensión?

La extensión es **100% gratis**. Solo pagas por el uso de DeepSeek API.

### ¿Cuánto cuesta DeepSeek?

- **Modelo deepseek-chat**: ~$0.001-0.003 por propuesta
- Con $5 USD puedes generar ~2000 propuestas
- Es uno de los LLMs más baratos del mercado

### ¿Hay límites de uso?

DeepSeek tiene rate limits:
- ~50 requests por minuto
- ~10,000 requests por día
(Más que suficiente para uso normal)

## 🔒 Seguridad y Privacidad

### ¿Es seguro guardar mi API Key en la extensión?

Sí, tu API Key se guarda **localmente** en tu navegador usando `chrome.storage.local`. Nunca sale de tu computadora excepto para llamar a DeepSeek API.

### ¿Quién puede ver mi CV?

Solo tú. El CV se guarda localmente en tu navegador. Solo se envía a DeepSeek para generar propuestas (DeepSeek no lo almacena permanentemente).

### ¿La extensión envía mis datos a servidores externos?

No. Solo se comunica con:
- DeepSeek API (para generar propuestas)
- Freelancer.com (para llenar formularios)

## 🚀 Uso y Funcionalidad

### ¿La extensión envía automáticamente las aplicaciones?

**No**. La extensión solo:
1. Lee el proyecto
2. Genera la propuesta
3. Llena el formulario

**TÚ** debes revisar y hacer clic en "Submit" o "Enviar".

### ¿Funciona en todas las páginas de Freelancer?

La extensión está diseñada para:
- ✅ Páginas individuales de proyectos (`freelancer.com/projects/...`)
- ❌ No funciona en la página de búsqueda
- ❌ No funciona en tu perfil o dashboard

### ¿Puedo personalizar las propuestas generadas?

¡Sí! De hecho, **debes** hacerlo. La extensión llena el formulario pero no lo envía, para que puedas revisar y ajustar antes de enviar.

### ¿En qué idioma genera las propuestas?

La IA detecta automáticamente el idioma del proyecto:
- Proyecto en español → Propuesta en español
- Proyecto en inglés → Propuesta en inglés

También se adapta al idioma de tu CV.

### ¿Puedo usar la extensión para otros sitios de freelancing?

Actualmente solo funciona en Freelancer.com. Para otros sitios (Upwork, Fiverr, etc.) requeriría adaptación del código.

## 🐛 Solución de Problemas

### La extensión no aparece en Chrome

**Soluciones:**
1. Verifica que esté instalada en `chrome://extensions/`
2. Asegúrate de que esté "Activada"
3. Recarga Chrome
4. Reinstala la extensión

### Error: "No se pudo leer la información del proyecto"

**Causas comunes:**
- No estás en una página de proyecto específica
- La página no ha cargado completamente
- Freelancer cambió el diseño de su sitio

**Soluciones:**
1. Recarga la página
2. Espera a que cargue completamente
3. Verifica que estés en una URL como `freelancer.com/projects/[nombre-proyecto]`

### Error de API: "Invalid API Key"

**Soluciones:**
1. Verifica que copiaste la key completa
2. Asegúrate de que no haya espacios al inicio/final
3. Genera una nueva key en DeepSeek
4. Verifica que tu cuenta de DeepSeek esté activa

### Error de API: "Rate limit exceeded"

Has excedido el límite de requests. **Soluciones:**
1. Espera 1 minuto
2. Reduce la frecuencia de aplicaciones
3. Considera usar un plan de pago de DeepSeek

### El formulario no se llena

**Causas comunes:**
- Freelancer cambió el diseño
- Hay un modal o popup bloqueando
- No has hecho clic en "Place a Bid"

**Soluciones:**
1. Intenta hacer clic manualmente en "Place a Bid" primero
2. Recarga la página
3. Abre la consola (F12) y busca errores

### La propuesta está vacía o genérica

**Causas:**
- Tu CV está vacío o muy corto
- El proyecto tiene poca información
- Error de comunicación con DeepSeek

**Soluciones:**
1. Actualiza tu CV con más detalles
2. Verifica tu API Key
3. Intenta de nuevo

### ¿Por qué la propuesta es muy corta?

La IA genera propuestas de 150-250 palabras intencionalmente. Estudios muestran que propuestas concisas tienen mejor tasa de respuesta.

Si quieres propuestas más largas, edítalas manualmente después de generarlas.

## 📊 Mejoras y Actualizaciones

### ¿Habrá nuevas versiones?

Esto depende del interés de la comunidad. Posibles mejoras futuras:
- Soporte para Upwork
- Múltiples perfiles/CVs
- Análisis de competencia
- Templates personalizables

### ¿Cómo reporto un bug?

1. Abre la consola del navegador (F12)
2. Reproduce el error
3. Captura los mensajes de error
4. Describe qué estabas haciendo

### ¿Puedo contribuir al código?

¡Por supuesto! El código es abierto. Mejoras bienvenidas:
- Mejor detección de formularios
- Soporte para más sitios
- Optimizaciones de UI
- Traducciones

## 💡 Tips y Trucos

### ¿Puedo tener múltiples configuraciones?

Actualmente solo se guarda una configuración. Workaround:
1. Guarda tus CVs en archivos de texto separados
2. Copia/pega el CV apropiado según el proyecto
3. Guarda la configuración

### ¿Cómo mejoro mi tasa de éxito?

1. **CV detallado**: Más detalles = Mejores propuestas
2. **Selectividad**: Solo aplica a proyectos que realmente encajas
3. **Personalización**: Siempre revisa y ajusta
4. **Timing**: Aplica dentro de las primeras horas del proyecto
5. **Seguimiento**: Responde rápido a mensajes del cliente

### ¿Debo usar siempre la misma tarifa?

No. Ajusta según:
- Complejidad del proyecto
- Urgencia
- Competencia
- Tu disponibilidad actual

### ¿Cuántas aplicaciones al día son recomendables?

**Calidad > Cantidad:**
- 5-10 aplicaciones bien hechas > 50 genéricas
- Freelancer puede penalizar spam
- Enfócate en proyectos que realmente quieres

## 🎯 Casos de Uso

### Soy nuevo en Freelancer, ¿me ayudará?

¡Sí! La extensión te ayuda a:
- Escribir propuestas profesionales
- Ahorrar tiempo
- Aprender qué funciona

Pero recuerda: necesitas habilidades reales para completar los proyectos.

### ¿Funciona para todos los tipos de proyectos?

La IA se adapta bien a:
- ✅ Desarrollo web/móvil
- ✅ Diseño gráfico
- ✅ Writing/copywriting
- ✅ Marketing digital
- ✅ Data science
- ✅ Traducción
- ⚠️ Proyectos muy técnicos/especializados (requieren más personalización)

### ¿Puedo usarla si no hablo inglés fluido?

¡Sí! La IA puede:
- Generar propuestas en tu idioma
- Traducir tu CV al inglés si es necesario
- Adaptar el tono profesional

## 📞 Soporte

### ¿Dónde puedo obtener más ayuda?

1. Lee el README.md completo
2. Revisa MEJORES_PRACTICAS.md
3. Consulta EJEMPLO_CV.md
4. Abre la consola del navegador para ver errores técnicos

### La extensión dejó de funcionar después de una actualización

Freelancer.com puede cambiar su diseño. Soluciones:
1. Reporta el issue con detalles
2. Espera actualización de la extensión
3. Mientras tanto, usa las propuestas generadas pero copia/pega manualmente

---

## 🎉 ¿Más preguntas?

Si tu pregunta no está aquí, probablemente la respuesta está en:
- **README.md**: Información general
- **INSTALACION_RAPIDA.md**: Guía rápida
- **MEJORES_PRACTICAS.md**: Estrategias avanzadas
- **EJEMPLO_CV.md**: Cómo optimizar tu CV

---

**Recuerda:** Esta herramienta es un asistente, no un reemplazo de tu trabajo y profesionalismo. Úsala éticamente y responsablemente.
