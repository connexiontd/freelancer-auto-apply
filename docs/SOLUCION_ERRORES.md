# 🔧 Solución de Errores Comunes

## Error: "Failed to execute 'querySelector'... is not a valid selector"

Este error ocurría con selectores CSS inválidos en versiones anteriores. Ya está **arreglado** en la versión actual.

### ✅ Solución:

1. Ve a `chrome://extensions/`
2. Busca "Freelancer Auto Apply"
3. Haz clic en el botón **REFRESCAR** (↻)
4. Recarga la página de Freelancer (F5)
5. Prueba de nuevo

Este error ya no debería aparecer después de refrescar la extensión.

---

## Error: "Could not establish connection. Receiving end does not exist"

Este es el error más común y significa que el content script no puede comunicarse con la página.

### ✅ Solución (probada y funcional):

**Método 1: Recargar la página** (Más fácil)

1. Ve a la página del proyecto en Freelancer.com
2. Presiona `F5` o `Ctrl+R` para recargar la página
3. Espera a que cargue completamente
4. Ahora haz clic en la extensión y prueba "Aplicar Ahora"

**Método 2: Recargar la extensión** (Si el método 1 no funciona)

1. Ve a `chrome://extensions/`
2. Encuentra "Freelancer Auto Apply con DeepSeek AI"
3. Haz clic en el botón de **refrescar** (ícono circular ↻)
4. Vuelve a la página de Freelancer
5. Recarga la página (`F5`)
6. Prueba de nuevo

**Método 3: Verificar permisos** (Si los métodos anteriores no funcionan)

1. Ve a `chrome://extensions/`
2. Haz clic en "Detalles" de la extensión
3. Verifica que tenga estos permisos:
   - ✅ Leer y cambiar todos tus datos en los sitios web que visitas
   - ✅ freelancer.com
4. Si falta alguno, desinstalay reinstala la extensión

---

## Error: "No se pudo leer la información del proyecto"

Esto significa que la extensión no puede extraer los datos del proyecto.

### ✅ Solución:

1. **Asegúrate de estar en una página de proyecto específica**
   - ✅ URL correcta: `https://www.freelancer.com/projects/[nombre-del-proyecto]`
   - ❌ URL incorrecta: `https://www.freelancer.com/projects/` (lista)

2. **Espera a que la página cargue completamente**
   - Espera a ver el título del proyecto
   - Espera a ver la descripción
   - Espera a ver los skills requeridos

3. **Verifica tu conexión a internet**
   - Freelancer debe cargar correctamente

4. **Prueba con otro proyecto**
   - Algunos proyectos tienen formato diferente
   - Busca uno con descripción clara y visible

---

## Error: "Invalid API Key" o error 401

Tu API key de DeepSeek no es válida o no tiene permisos.

### ✅ Solución:

1. **Verifica tu API key:**
   - Ve a https://platform.deepseek.com
   - Ve a "API Keys"
   - Copia la key completa (empieza con `sk-`)
   - Pégala en la extensión sin espacios extras

2. **Asegúrate de tener método de pago configurado:**
   - DeepSeek requiere tarjeta de crédito aunque tenga créditos gratis
   - Ve a "Billing" en DeepSeek
   - Agrega un método de pago

3. **Genera una nueva API key:**
   - A veces las keys expiran
   - Elimina la vieja
   - Crea una nueva
   - Actualiza en la extensión

4. **Verifica tu saldo:**
   - Ve a "Usage" en DeepSeek
   - Asegúrate de tener créditos disponibles

---

## Error: "Rate limit exceeded"

Has excedido el límite de requests de DeepSeek.

### ✅ Solución:

1. **Espera 1-2 minutos**
   - DeepSeek tiene límite de ~50 requests/minuto
   - Espera y vuelve a intentar

2. **Reduce frecuencia:**
   - No hagas múltiples aplicaciones muy rápido
   - Espera 5-10 segundos entre aplicaciones

3. **Considera plan de pago:**
   - Si aplicas mucho, considera plan de pago de DeepSeek
   - Límites más altos

---

## Error: Formulario no se llena

La extensión extrae datos pero no llena los campos.

### ✅ Solución:

1. **Haz clic en "Place a Bid" manualmente primero:**
   - Abre el formulario de aplicación manualmente
   - Luego usa la extensión
   - Debería llenar los campos visibles

2. **Freelancer cambió su diseño:**
   - Esto puede pasar ocasionalmente
   - Copia la propuesta generada manualmente
   - Reporta el issue

3. **Verifica la consola:**
   - Presiona `F12`
   - Ve a la pestaña "Console"
   - Busca mensajes de la extensión
   - Manda screenshot si hay errores

---

## Error: Propuesta muy corta o genérica

La IA genera una propuesta pero no es buena.

### ✅ Solución:

1. **Mejora tu CV:**
   - Debe tener mínimo 200 palabras
   - Incluye experiencia específica
   - Menciona tecnologías/habilidades concretas
   - Lee: `EJEMPLO_CV.md`

2. **El proyecto tiene poca información:**
   - Algunos proyectos tienen descripción muy corta
   - La IA trabaja con lo que hay
   - Personaliza manualmente después

3. **Ajusta el prompt del sistema:**
   - La extensión usa un prompt por defecto
   - Si eres desarrollador, puedes editarlo en `content.js`

---

## Error: La extensión no aparece

No ves el ícono de la extensión en Chrome.

### ✅ Solución:

1. **Verifica que esté instalada:**
   - Ve a `chrome://extensions/`
   - Busca "Freelancer Auto Apply"
   - Debe estar con toggle **ON** (azul)

2. **Pin la extensión:**
   - Haz clic en el ícono de puzzle (🧩) en Chrome
   - Busca "Freelancer Auto Apply"
   - Haz clic en el pin 📌
   - Ahora aparecerá siempre visible

3. **Reinstala:**
   - Elimina la extensión
   - Cierra y abre Chrome
   - Reinstala siguiendo `CHECKLIST_INSTALACION.txt`

---

## Error: CORS o "Blocked by CORS policy"

No puede conectar con DeepSeek API.

### ✅ Solución:

1. **Verifica permisos:**
   - `chrome://extensions/` → Detalles de la extensión
   - Debe tener permiso para `api.deepseek.com`

2. **Actualiza manifest.json:**
   - Ya debe estar configurado correctamente
   - Si editaste el archivo, verifica que tenga:
   ```json
   "host_permissions": [
     "https://api.deepseek.com/*"
   ]
   ```

3. **Desactiva otras extensiones:**
   - Algunas extensiones bloquean requests
   - Desactiva adblockers temporalmente
   - Desactiva VPN si usas

---

## Debug Avanzado

Si ninguna solución funciona:

### 1. Abre la consola del navegador:
```
1. Ve a la página de Freelancer
2. Presiona F12
3. Ve a la pestaña "Console"
4. Intenta usar la extensión
5. Copia los mensajes de error
```

### 2. Verifica que el script se cargue:
```
En la consola deberías ver:
"Freelancer Auto Apply: Content script cargado"
```

Si no aparece:
- El script no se está inyectando
- Recarga la página
- Recarga la extensión

### 3. Prueba manualmente la extracción:
```javascript
// Pega esto en la consola:
document.querySelector('h1')?.textContent
```

Si ves el título del proyecto → La página está bien
Si ves `null` → El selector cambió

### 4. Verifica configuración guardada:
```javascript
// Pega esto en la consola:
chrome.storage.local.get(['apiKey', 'cvContent'], console.log)
```

Deberías ver tu API key y CV guardados.

---

## Workflow para solucionar cualquier error:

```
1. ¿Qué error específico ves? → Busca arriba
2. Recarga la página (F5)
3. Recarga la extensión (chrome://extensions/ → refrescar)
4. Verifica configuración (API key + CV guardados)
5. Abre consola (F12) y busca errores
6. Prueba con otro proyecto de Freelancer
7. Reinstala la extensión si es necesario
```

---

## Prevención de errores:

✅ **Siempre recarga la página** antes de usar la extensión por primera vez
✅ **Espera a que Freelancer cargue completamente** antes de aplicar
✅ **Verifica tu API key** cada semana (pueden expirar)
✅ **Mantén la extensión actualizada** si hay nuevas versiones
✅ **No uses múltiples extensiones** de automatización simultáneamente

---

## Todavía necesitas ayuda?

1. Lee `FAQ.md` - Contiene más soluciones
2. Verifica `test-extension.html` - Herramienta de diagnóstico
3. Abre la consola (F12) y busca mensajes específicos
4. Describe exactamente:
   - Qué error ves
   - En qué paso ocurre
   - Qué muestra la consola

---

## Errores conocidos de Freelancer.com:

⚠️ **Freelancer a veces cambia su diseño**
- Los selectores CSS pueden cambiar
- La extensión necesitará actualización
- Mientras tanto, copia/pega manualmente

⚠️ **Algunos proyectos tienen formato especial**
- Proyectos privados
- Proyectos con NDA
- Proyectos destacados
→ Pueden tener HTML diferente

⚠️ **Freelancer puede detectar automatización**
- Usa la extensión moderadamente
- No apliques a 100 proyectos en 1 hora
- Mantén un patrón humano (5-10 al día)

---

**Recuerda:** La mayoría de errores se solucionan simplemente recargando la página o la extensión. ¡Inténtalo primero! 🚀
