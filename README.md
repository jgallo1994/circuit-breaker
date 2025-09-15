# 🎯 Patrón Circuit Breaker

Este proyecto muestra una implementación completa del patrón Circuit Breaker utilizando **Domain-Driven Design (DDD)**, **Clean Architecture** y **principios SOLID**. Demuestra cómo construir microservicios resilientes que manejan elegantemente las fallas de servicios externos.

## 🏗️ Aspectos Destacados de la Arquitectura

### **Clean Architecture & DDD**
- **Capa de Dominio**: Lógica de negocio central y entidades
- **Capa de Aplicación**: Casos de uso y servicios de aplicación  
- **Capa de Infraestructura**: Adaptadores externos e implementaciones
- **Capa de Presentación**: Controladores REST API y middleware

### **Implementación de Principios SOLID**
- **Responsabilidad Única**: Cada clase tiene una razón para cambiar
- **Abierto/Cerrado**: Extensible mediante interfaces y abstracciones
- **Sustitución de Liskov**: Jerarquías de herencia apropiadas
- **Segregación de Interfaces**: Interfaces enfocadas y cohesivas
- **Inversión de Dependencias**: Los módulos de alto nivel no dependen de los de bajo nivel

## 🚀 Características Principales

### **Implementación del Circuit Breaker**
- ✅ **Tres Estados**: CLOSED, OPEN, HALF-OPEN
- ✅ **Umbral Configurable**: Conteo de fallas antes de abrir
- ✅ **Gestión de Timeout**: Intentos automáticos de recuperación
- ✅ **Soporte de Fallback**: Múltiples operaciones de respaldo
- ✅ **Monitoreo de Estado**: Seguimiento de estado en tiempo real

### **Características Profesionales**
- 🔧 **Configuración de Entorno**: Configuraciones externalizadas vía `.env`
- 📊 **Logging Estructurado**: Observabilidad comprensiva
- 🛡️ **Manejo de Errores**: Tipos de error específicos del dominio
- 🔄 **Inyección de Dependencias**: Contenedor IoC limpio
- ✅ **Validación de Entrada**: Validación de esquemas con Zod
- 🌐 **Soporte CORS**: Compartir recursos entre orígenes
- 📚 **Documentación de API**: Endpoints auto-documentados

## 🛠️ Stack Tecnológico

- **Runtime**: Node.js con TypeScript
- **Framework**: Express.js
- **Arquitectura**: DDD + Clean Architecture
- **Validación**: Zod
- **Logging**: Logger estructurado personalizado
- **DI**: Contenedor IoC personalizado
- **Calidad de Código**: ESLint + Prettier

## 📁 Estructura del Proyecto

```
src/
├── domain/                # Lógica de negocio y entidades
│   ├── entities/          # Entidades de dominio (DogImage, CatImage)
│   ├── errors/            # Errores específicos del dominio
│   └── value-objects/     # Objetos de valor (ApiUrl)
├── application/           # Casos de uso y servicios de aplicación
│   ├── use-cases/         # Operaciones de negocio
│   ├── interfaces/        # Contratos de aplicación
│   └── dtos/              # Objetos de transferencia de datos
├── infrastructure/        # Preocupaciones externas
│   ├── circuit-breaker/   # Implementación del circuit breaker
│   ├── adapters/          # Adaptadores de servicios externos
│   └── http/              # Cliente HTTP
├── presentation/          # Capa de API
│   ├── controllers/       # Manejadores de peticiones
│   ├── routes/            # Definiciones de rutas
│   └── middleware/        # Preocupaciones transversales
└── shared/                # Utilidades compartidas
    ├── logging/           # Infraestructura de logging
    ├── validation/        # Validación de entrada
    └── factories/         # Factorías de objetos
```

## 🚀 Comenzar

### Prerrequisitos
- Node.js 18+
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone git@github.com:jgallo1994/circuit-breaker.git
cd circuit-breaker

# Instalar dependencias
npm install

# Crear archivo de entorno
cp .env.example .env

# Iniciar servidor de desarrollo
npm run start-dev
```

### Configuración de Entorno

Crear un archivo `.env` con las siguientes variables:

```env
# Configuración del Servidor
NODE_ENV=development
PORT=3000

# Configuración del Circuit Breaker
CIRCUIT_BREAKER_THRESHOLD=3
CIRCUIT_BREAKER_TIMEOUT=5000

# Configuración de la API de Perros
DOG_API_BASE_URL=https://dog.ceo/api
DOG_API_FALLBACK_URL=https://dog.ceo/api

# Configuración de la API de Gatos
CAT_API_BASE_URL=https://api.thecatapi.com/v1
CAT_API_FALLBACK_URL=https://cataas.com/cat

# Configuración de Logging
LOG_LEVEL=info
```

## 📚 Endpoints de la API

### **API de Perros**
```http
GET /api/dogs/random     # Obtener imagen aleatoria de perro
GET /api/dogs/breeds     # Obtener lista de razas de perros
```

### **API de Gatos**
```http
GET /api/cats/random     # Obtener imagen aleatoria de gato
GET /api/cats/breeds     # Obtener lista de razas de gatos
```

### **API del Circuit Breaker**
```http
GET /api/circuit-breaker/status  # Obtener estado del circuit breaker
```

### **Health Check**
```http
GET /health              # Estado de salud de la API
```

## 🔧 Scripts Disponibles

```bash
npm run build          # Compilar TypeScript
npm run start          # Iniciar servidor de producción
npm run start-dev      # Iniciar servidor de desarrollo
npm run dev            # Iniciar con auto-recarga
npm run prod           # Compilar e iniciar producción
```

## 🧪 Probando el Circuit Breaker

### **Escenario 1: Operación Normal**
```bash
curl http://localhost:3000/api/dogs/random
# Respuesta: 200 OK con imagen de perro
```

### **Escenario 2: Fallo del Servicio**
```bash
# Simular fallo del servicio modificando URL de fallback
curl http://localhost:3000/api/dogs/random
# Respuesta: El circuit breaker activa el fallback
```

### **Escenario 3: Estado del Circuit Breaker**
```bash
curl http://localhost:3000/api/circuit-breaker/status
# Respuesta: Estado actual, conteo de fallas, última hora de falla
```

## 🏆 Patrones de Diseño Demostrados

### **Patrón Circuit Breaker**
- Previene fallas en cascada
- Proporciona respuestas rápidas de falla
- Habilita recuperación automática

### **Patrón Adapter**
- Interfaz unificada para servicios externos
- Fácil reemplazo de servicios
- Manejo consistente de errores

### **Patrón Factory**
- Abstracción de creación de objetos
- Gestión de configuración
- Resolución de dependencias

### **Patrón Strategy**
- Algoritmos conectables
- Selección de comportamiento en tiempo de ejecución
- Diseño extensible

## 📈 Estados del Circuit Breaker

### **CLOSED** (Operación Normal)
- Todas las peticiones pasan
- Monitoreando tasa de fallas
- Tiempos de respuesta rápidos

### **OPEN** (Servicio No Disponible)
- Las peticiones fallan inmediatamente
- Mecanismos de fallback activos
- Timer de recuperación ejecutándose

### **HALF-OPEN** (Probando Recuperación)
- Peticiones limitadas permitidas
- Probando salud del servicio
- Transición a CLOSED o OPEN