# 📋 Changelog - Historial de Cambios

Todos los cambios notables en este proyecto serán documentados aquí.

---

## [1.0.3] - 2024-11-25

### 🐛 Errores Corregidos

- **CRÍTICO**: Solucionado error "Cannot read properties of null (reading 'name')"
  - Mejor validación de campos antes de acceder a propiedades
  - Verificación de existencia de `.name` en elementos

### ✨ Nuevas Características

- **Manejo del popup de IA de Freelancer**
  - Detecta y cierra automáticamente el popup "Write your bid with AI"
  - Múltiples estrategias de cierre (botón, ESC, overlay)
  - No interfiere con el flujo de aplicación

### 🔧 Mejoras Técnicas

- Mejor manejo de elementos null/undefined
- Validación robusta de propiedades de elementos DOM
- Logging mejorado para debugging

---

## [1.0.2] - 2024-11-25

### 🛡️ Sistema Anti-Detección

- **Simulación de escritura humana**
  - Escritura carácter por carácter (20-50ms)
  - Velocidad variable con pausas aleatorias
  - Eventos de teclado completos (keydown, keypress, input, keyup)

- **Delays realistas**
  - Inicio: 1.5-2.5 segundos (variable)
  - Entre campos: 0.8-1.2 segundos
  - Pausas aleatorias simulando pensamiento

- **Indicador visual deshabilitado**
  - Banner "Auto Apply Ready" oculto por defecto
  - Menos visible para sistemas de detección

### 📚 Documentación

- Agregado `ANTI_DETECCION.md` - Guía completa de uso seguro
- Estrategias para evitar detección
- Niveles de riesgo y recomendaciones

---

## [1.0.1] - 2024-11-25

### 🐛 Errores Corregidos

- **CRÍTICO**: Solucionado error "Could not establish connection. Receiving end does not exist"
  - Agregada inyección manual del content script cuando es necesario
  - Prevención de múltiples inyecciones del script
  - Mejor manejo de errores con mensajes descriptivos

- **CRÍTICO**: Solucionado error "Failed to execute 'querySelector'... is not a valid selector"
  - Eliminados selectores CSS inválidos `:contains()`
  - Implementada búsqueda manual por texto de botones
  - Búsqueda más robusta de botones de aplicación

### ✨ Nuevas Características

- Búsqueda inteligente de botones por contenido de texto
- Logs más descriptivos en consola para debugging
- Mejor manejo de timeouts y esperas

### 📚 Documentación

- Agregado `SOLUCION_ERRORES.md` - Guía completa de errores
- Agregado `ARREGLA_ERROR_CONEXION.txt` - Guía rápida visual
- Actualizado README con referencias a solución de problemas
- Mejorados mensajes de error en la interfaz

### 🔧 Mejoras Técnicas

- Prevención de inyección duplicada de scripts
- Mejor detección de estado de carga de la página
- Manejo más robusto de errores asíncronos
- Optimización de selectores CSS

---

## [1.0.0] - 2024-11-25

### 🎉 Lanzamiento Inicial

#### ✨ Características Principales

- **Integración con DeepSeek AI**
  - Generación de propuestas personalizadas
  - Detección automática de idioma (ES/EN)
  - Adaptación al tipo y complejidad del proyecto

- **Automatización de Formularios**
  - Extracción automática de datos del proyecto
  - Auto-completado de cover letter
  - Cálculo inteligente de presupuesto
  - Estimación de tiempo de entrega

- **Interfaz de Usuario**
  - Popup moderno y atractivo con gradientes
  - Configuración simple de API key y CV
  - Indicadores visuales de estado
  - Mensajes de error claros

- **Privacidad y Seguridad**
  - Almacenamiento local de datos sensibles
  - Sin servidores externos propios
  - Solo comunicación con DeepSeek API
  - Código fuente abierto y auditable

#### 📚 Documentación Completa

- `README.md` - Documentación principal
- `LEEME_PRIMERO.txt` - Guía de inicio rápido
- `README_VISUAL.txt` - Guía visual completa
- `INICIO_RAPIDO.txt` - Instalación en 5 minutos
- `CHECKLIST_INSTALACION.txt` - Lista paso a paso
- `INSTALACION_RAPIDA.md` - Guía de instalación
- `FAQ.md` - Preguntas frecuentes
- `MEJORES_PRACTICAS.md` - Estrategias avanzadas
- `EJEMPLO_CV.md` - Cómo optimizar tu CV
- `EJEMPLOS_PROPUESTAS.md` - 5 ejemplos reales

#### 🛠️ Herramientas

- `test-extension.html` - Herramienta de verificación
- `welcome.html` - Página de bienvenida para nuevos usuarios

#### 🎨 Assets

- Iconos en múltiples tamaños (16px, 48px, 128px)
- Diseño moderno con gradientes púrpura/azul
- Interfaz responsive

---

## Convenciones de Versiones

Este proyecto sigue [Semantic Versioning](https://semver.org/):

- **MAJOR** (1.x.x): Cambios incompatibles con versiones anteriores
- **MINOR** (x.1.x): Nuevas funcionalidades compatibles
- **PATCH** (x.x.1): Correcciones de bugs

---

## Tipos de Cambios

- `✨ Nuevas Características` - Nueva funcionalidad añadida
- `🐛 Errores Corregidos` - Bugs solucionados
- `📚 Documentación` - Solo cambios en documentación
- `🔧 Mejoras Técnicas` - Refactoring, optimizaciones
- `⚠️ Deprecado` - Funcionalidades que serán removidas
- `🗑️ Eliminado` - Funcionalidades eliminadas
- `🔒 Seguridad` - Parches de seguridad

---

## Próximas Versiones Planificadas

### [1.1.0] - Futuro
- Soporte para múltiples perfiles/CVs
- Plantillas de propuestas personalizables
- Estadísticas de aplicaciones
- Historial de propuestas generadas

### [1.2.0] - Futuro
- Soporte para Upwork
- Análisis de competencia en proyectos
- Recomendaciones de proyectos basadas en skills
- Integración con portfolio online

### [2.0.0] - Futuro
- Dashboard completo de aplicaciones
- Seguimiento de respuestas de clientes
- Analytics avanzados
- Modo "aplicación automática" programada

---

## Cómo Reportar Bugs

Si encuentras un bug, por favor proporciona:

1. **Descripción clara** del problema
2. **Pasos para reproducir** el error
3. **Comportamiento esperado** vs realidad
4. **Screenshots** si es posible
5. **Mensajes de la consola** (F12 → Console)
6. **Versión de la extensión**
7. **Versión de Chrome**
8. **Sistema operativo**

---

## Cómo Sugerir Mejoras

Las sugerencias son bienvenidas! Incluye:

1. **Descripción de la funcionalidad** propuesta
2. **Caso de uso** - ¿Cómo te ayudaría?
3. **Alternativas consideradas**
4. **Mockups o ejemplos** si aplica

---

## Contribuciones

Este proyecto está abierto a contribuciones. Áreas donde puedes ayudar:

- 🐛 Reportar y arreglar bugs
- 📝 Mejorar documentación
- 🌐 Traducciones
- ✨ Nuevas características
- 🎨 Mejoras de UI/UX
- 🧪 Testing en diferentes escenarios

---

**Nota**: Este es un proyecto en desarrollo activo. Los cambios son frecuentes y pueden introducir bugs temporales. Siempre revisa el changelog antes de actualizar.

---

Última actualización: 2024-11-25
Versión actual: **1.0.1**
