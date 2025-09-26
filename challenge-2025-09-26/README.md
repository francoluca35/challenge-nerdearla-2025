# 🧪 Gestor de Tareas de Laboratorio

Aplicación web automatizada para organizar y gestionar tareas de laboratorio con horarios programados y notificaciones automáticas.

## 🚀 Características Principales

- ✅ **Crear tareas** con pasos detallados
- ⏰ **Programar horarios** específicos para cada tarea
- 🔔 **Notificaciones automáticas** cuando llega la hora programada
- ✔️ **Marcar tareas como completadas**
- 🗑️ **Eliminar tareas** terminadas
- 📱 **Interfaz responsive** para cualquier dispositivo
- 🤖 **Sistema de automatización** básico
- 💾 **Persistencia de datos** en localStorage

## 📁 Estructura del Proyecto

```
challenge-2025-09-26/
├── index.html          # Interfaz principal de la aplicación
├── style.css           # Estilos CSS con diseño moderno
├── script.js           # Lógica completa de la aplicación
└── README.md           # Documentación del proyecto
```

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con gradientes y animaciones
- **JavaScript ES6**: Programación orientada a objetos
- **localStorage**: Persistencia de datos en el navegador

## 🔧 Instalación y Configuración

### Uso Simple
1. **Abrir directamente**
   - Simplemente abre `index.html` en tu navegador
   - No requiere servidor ni instalación

2. **Servidor local (opcional)**
```bash
# Con Python
python -m http.server 8000

# Con Node.js
npx serve .
```

## 🎯 Uso de la Aplicación

### 1. Agregar Nueva Tarea
- Completa el formulario con:
  - **Título**: Nombre descriptivo de la tarea
  - **Pasos**: Lista de procedimientos (uno por línea)
  - **Horario**: Hora específica para la notificación
- Presiona "Agregar Tarea"

### 2. Gestión de Tareas
- **Completar**: Marca la tarea como finalizada
- **Eliminar**: Remueve la tarea del sistema
- **Visualizar**: Ve todos los pasos y horarios programados

### 3. Sistema de Notificaciones
- Las notificaciones aparecen automáticamente a la hora programada
- Se muestran en la parte superior de la interfaz
- Desaparecen automáticamente después de 5 segundos

## 🤖 Sistema de Automatización

### Backend (Cron Job)
```javascript
// Verifica cada minuto si hay tareas programadas
cron.schedule('* * * * *', () => {
    // Compara hora actual con horarios programados
    // Crea notificaciones automáticamente
});
```

### Frontend (Verificación Periódica)
```javascript
// Verifica nuevas notificaciones cada 30 segundos
setInterval(() => this.checkNotifications(), 30000);
```

## 💾 Estructura de Datos

### Tarea (Task)
```json
{
  "id": 1640995200000,
  "title": "Análisis de muestras",
  "steps": [
    "Preparar el microscopio",
    "Colocar la muestra",
    "Ajustar el enfoque",
    "Registrar observaciones"
  ],
  "schedule": "14:30",
  "status": "pending",
  "createdAt": "2023-12-31T14:00:00.000Z"
}
```

### Notificación
```json
{
  "id": 1640995260000,
  "taskId": 1640995200000,
  "message": "Es hora de realizar: Análisis de muestras",
  "timestamp": "2023-12-31T14:30:00.000Z"
}
```

## 🎨 Características de Diseño

- **Gradiente de fondo**: Azul a púrpura
- **Cards con sombras**: Efecto de profundidad
- **Animaciones CSS**: Transiciones suaves
- **Responsive Design**: Adaptable a móviles y tablets
- **Tipografía moderna**: Segoe UI
- **Colores semánticos**: Verde para éxito, rojo para errores

## 🔍 Funcionalidades Avanzadas

### Persistencia de Datos
- Los datos se guardan automáticamente en `tasks.json`
- No se pierden al reiniciar el servidor
- Formato JSON legible y editable

### Validación de Formularios
- Campos obligatorios marcados
- Validación en tiempo real
- Mensajes de error descriptivos

### Gestión de Estados
- Estados de tareas: `pending`, `completed`
- Interfaz actualizada en tiempo real
- Sincronización entre frontend y backend

## 🚀 Posibles Mejoras Futuras

- 📧 Notificaciones por email
- 📊 Dashboard con estadísticas
- 👥 Sistema multiusuario
- 🔐 Autenticación y autorización
- 📱 Aplicación móvil nativa
- 🗄️ Base de datos SQL
- ☁️ Despliegue en la nube

## 📞 Soporte

Para reportar problemas o sugerir mejoras, crea un issue en el repositorio del proyecto.

---

**Desarrollado con ❤️ para la gestión eficiente de tareas de laboratorio**