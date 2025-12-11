# 🚀 Freelancer Auto Apply - Extensión de Chrome

Extensión de Chrome que automatiza las aplicaciones en Freelancer.com usando **DeepSeek AI** para generar propuestas personalizadas basadas en tu CV.

## ✨ Características

- 🤖 **IA Powered**: Usa DeepSeek AI para generar propuestas personalizadas
- ⚡ **Auto-completado**: Llena automáticamente el formulario de aplicación
- 🎯 **Personalizado**: Adapta cada propuesta al proyecto y tus habilidades
- 🔒 **Privado y Seguro**: Tu API key y CV se guardan localmente en tu navegador
- 💰 **Cálculo inteligente**: Estima automáticamente el presupuesto y tiempo de entrega
- 🌐 **Multiidioma**: Detecta el idioma del proyecto y responde en consecuencia

## 📋 Requisitos

1. Google Chrome o navegador basado en Chromium (Brave, Edge, Opera, etc.)
2. Una cuenta en [DeepSeek](https://platform.deepseek.com) con API key
3. Tu CV o descripción profesional

## 🔧 Instalación

### Paso 1: Clonar o descargar la extensión

Ya tienes los archivos en la carpeta `freelancer-auto-apply`.

### Paso 2: Cargar la extensión en Chrome

1. Abre Google Chrome
2. Escribe en la barra de direcciones: `chrome://extensions/`
3. Activa el **"Modo de desarrollador"** (toggle en la esquina superior derecha)
4. Haz clic en **"Cargar extensión sin empaquetar"**
5. Selecciona la carpeta `freelancer-auto-apply`
6. ¡Listo! Verás el ícono de la extensión en tu barra de herramientas

### Paso 3: Obtener tu API Key de DeepSeek

1. Ve a [platform.deepseek.com](https://platform.deepseek.com)
2. Crea una cuenta o inicia sesión
3. Ve a la sección de API Keys
4. Crea una nueva API key y cópiala

### Paso 4: Configurar la extensión

1. Haz clic en el ícono de la extensión en Chrome
2. Pega tu API Key de DeepSeek
3. Ingresa o pega tu CV/descripción profesional
4. Opcionalmente, configura tu tarifa por hora
5. Haz clic en **"Guardar Configuración"**

## 🎯 Cómo usar

### Método 1: Botón manual (Recomendado)

1. Navega a [Freelancer.com/projects](https://www.freelancer.com/projects/)
2. Encuentra un proyecto que te interese
3. Haz clic en el ícono de la extensión
4. Presiona **"Aplicar Ahora"**
5. La extensión leerá el proyecto, generará una propuesta y llenará el formulario
6. **Revisa la propuesta** y haz los ajustes necesarios
7. Envía tu aplicación

### Método 2: Auto-detección

La extensión mostrará un indicador visual cuando estés en una página de proyecto de Freelancer, indicando que está lista para usar.

## 📁 Estructura de archivos

```
freelancer-auto-apply/
├── manifest.json          # Configuración de la extensión
├── popup.html            # Interfaz de usuario
├── popup.js              # Lógica del popup
├── content.js            # Script que interactúa con Freelancer.com
├── background.js         # Service worker de la extensión
├── welcome.html          # Página de bienvenida
├── icons/                # Iconos de la extensión
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md            # Este archivo
```

## 🔍 Cómo funciona

1. **Extracción de datos**: El script lee automáticamente:
   - Título del proyecto
   - Descripción completa
   - Skills requeridos
   - Presupuesto (si está disponible)
   - Tipo de proyecto (Fixed/Hourly)

2. **Generación con IA**: Envía los datos del proyecto junto con tu CV a DeepSeek AI para generar una propuesta personalizada que:
   - Demuestra comprensión del proyecto
   - Resalta tu experiencia relevante
   - Es profesional y concisa (150-250 palabras)
   - Se adapta al idioma del proyecto

3. **Auto-completado**: Llena automáticamente:
   - Cover letter / Propuesta
   - Monto del bid (calculado inteligentemente)
   - Tiempo de entrega estimado

4. **Validación visual**: Resalta los campos llenados en verde para que puedas verificar fácilmente

## ⚙️ Configuración avanzada

### Ajustar tu tarifa por hora

Por defecto, la extensión usa tu tarifa configurada para calcular el monto del bid. Puedes ajustarla en cualquier momento desde el popup.

### Formato del CV

Tu CV puede incluir:
- Experiencia profesional
- Habilidades técnicas
- Proyectos previos
- Educación
- Certificaciones

**Tip**: Cuanto más detallado sea tu CV, mejores serán las propuestas generadas.

## 🛡️ Privacidad y Seguridad

- ✅ Tu API key se guarda **localmente** en tu navegador
- ✅ Tu CV se guarda **localmente** en tu navegador
- ✅ Solo se envían datos a DeepSeek API (no a terceros)
- ✅ La extensión solo funciona en freelancer.com
- ✅ No recopilamos ningún dato personal

## ⚠️ Notas importantes

1. **Siempre revisa las propuestas**: La IA es muy buena, pero no perfecta. Revisa y ajusta las propuestas antes de enviar.

2. **Límites de API**: DeepSeek tiene límites de rate. Si ves errores, espera unos momentos antes de intentar de nuevo.

3. **Costo de la API**: DeepSeek cobra por uso. Revisa sus precios en [platform.deepseek.com/pricing](https://platform.deepseek.com/pricing). Es muy económico (~$0.001 por propuesta).

4. **No es 100% automático**: La extensión llena el formulario, pero **TÚ** debes revisar y enviar la aplicación.

5. **Políticas de Freelancer**: Asegúrate de cumplir con los términos de servicio de Freelancer.com.

## 🐛 Solución de problemas

### La extensión no lee el proyecto

- Asegúrate de estar en una página de proyecto específica (URL: `freelancer.com/projects/...`)
- Recarga la página
- Verifica que la extensión esté habilitada

### Error de API

- Verifica que tu API key sea correcta
- Comprueba que tengas créditos en tu cuenta de DeepSeek
- Revisa tu conexión a internet

### El formulario no se llena

- Freelancer.com puede haber cambiado su diseño
- Intenta hacer clic en "Place a Bid" primero manualmente
- Abre la consola del navegador (F12) y busca errores

### La propuesta está en inglés pero el proyecto en español

- Asegúrate de que tu CV esté en español
- La IA debería detectar automáticamente el idioma del proyecto

## 🔄 Actualizaciones

Para actualizar la extensión:

1. Descarga la nueva versión
2. Ve a `chrome://extensions/`
3. Haz clic en el botón de refrescar de la extensión
4. O desinstala y vuelve a instalar

## 📞 Soporte

Si encuentras problemas o tienes sugerencias:

1. Revisa la consola del navegador (F12) para ver mensajes de error
2. Verifica que todos los archivos estén presentes
3. Asegúrate de tener la última versión de Chrome

## 📝 Changelog

### v1.0.0 (2024-11-25)
- ✨ Lanzamiento inicial
- 🤖 Integración con DeepSeek AI
- ⚡ Auto-completado de formularios
- 🎨 Interfaz de usuario moderna
- 🔒 Almacenamiento local seguro
- 🌐 Soporte multiidioma

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal.

## 🙏 Agradecimientos

- [DeepSeek AI](https://deepseek.com) por su excelente API
- La comunidad de freelancers

---

**Disclaimer**: Esta extensión es una herramienta de asistencia para freelancers. El usuario es responsable del contenido de las aplicaciones enviadas. Usa esta herramienta de manera ética y profesional.

¡Feliz freelancing! 🎉
