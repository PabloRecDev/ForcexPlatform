# ForceX Formación — Arquitectura de seguridad

Estado: DISEÑO APROBADO / IMPLEMENTACIÓN PENDIENTE POR FASES

## Objetivo

Proteger:
1. cuentas;
2. área administrativa;
3. datos de alumnos;
4. banco de preguntas;
5. material editorial;
6. suscripciones;
7. trazabilidad de accesos.

## Modelo inicial de usuario

### student
Puede:
- estudiar;
- hacer tests;
- guardar progreso;
- ver sus resultados;
- utilizar sus dispositivos autorizados.

No puede:
- entrar en admin;
- leer datos de otros alumnos;
- editar contenido;
- consultar respuestas fuera del flujo permitido;
- cambiar roles.

### admin
Puede:
- gestionar alumnos;
- gestionar contenido;
- gestionar preguntas;
- revisar dispositivos;
- revocar sesiones;
- aprobar dispositivos;
- consultar eventos de seguridad.

El rol admin debe verificarse en servidor, no solo en interfaz.

## Política de dispositivos

Configuración inicial objetivo:
- máximo 2 dispositivos autorizados por cuenta;
- máximo 1 sesión activa simultánea;
- tercer dispositivo: bloqueado y pendiente de autorización;
- excepción configurable por usuario.

No basar la seguridad únicamente en fingerprinting.

Señales:
- token persistente de dispositivo;
- cookie segura;
- sesión;
- user agent;
- IP;
- zona geográfica aproximada;
- historial;
- actividad simultánea.

## Registro de accesos

Guardar:
- user_id;
- timestamp;
- IP;
- país aproximado;
- ciudad aproximada cuando sea posible;
- user agent;
- navegador;
- sistema operativo;
- device_id;
- resultado del login;
- motivo de bloqueo si lo hay.

No afirmar que una ubicación derivada de IP es exacta.

## Detección de uso sospechoso

Señales posibles:
- demasiados dispositivos;
- accesos simultáneos;
- cambios geográficos incompatibles en poco tiempo;
- rotación excesiva de dispositivos;
- intentos fallidos repetidos;
- frecuencia anormal de peticiones;
- scraping;
- extracción masiva de preguntas.

La detección debe generar señales de riesgo, no acusaciones automáticas.

## Protección del material

Medidas previstas:
- autenticación obligatoria;
- autorización server-side;
- no PDFs descargables por defecto;
- bloqueo de selección;
- bloqueo de copy/cut;
- bloqueo contextual;
- bloqueo de drag;
- impresión anulada por CSS;
- atajos comunes interceptados;
- watermark personalizado;
- carga por secciones;
- control de scraping;
- rate limiting.

Límite técnico:
no existe forma de impedir al 100 % que una persona fotografíe o extraiga contenido mostrado en su pantalla.

## Datos y RLS

Toda tabla con información de usuario debe aplicar RLS.

Regla base:
- student solo puede leer/escribir filas propias;
- admin accede mediante políticas explícitas;
- service role nunca se expone al navegador.

## Secretos

Nunca:
- claves privadas en GitHub;
- service role key en cliente;
- contraseñas en código;
- secretos dentro de NEXT_PUBLIC_*.

Usar variables de entorno del servidor.

## Rutas

Objetivo:
- /login: pública.
- /app/*: usuario autenticado.
- /admin/*: admin autenticado.
- APIs privadas: validación server-side.

Middleware ayuda a cortar acceso temprano, pero no sustituye autorización en servidor.

## Sesiones

Objetivo:
- cookies seguras;
- rotación de sesión;
- cierre remoto;
- revocación;
- caducidad razonable;
- una sesión concurrente inicial por cuenta.

## Pagos

Stripe debe gestionar tarjeta y cobro.
ForceX solo conserva:
- customer id;
- subscription id;
- estado;
- plan;
- fechas relevantes.

## Auditoría

Registrar acciones administrativas de alto valor:
- cambio de rol;
- alta/baja de acceso;
- publicación de contenidos;
- cambio de preguntas;
- autorización de dispositivos;
- revocación de sesión;
- cambios de configuración de seguridad.

## Backups

La existencia de un backup no basta.
Debe existir:
- periodicidad;
- retención;
- procedimiento de restauración;
- prueba real de restauración.

## Definición de “listo para alumnos reales”

No abrir producción comercial hasta tener como mínimo:
- Auth;
- roles;
- protección de /admin;
- RLS;
- persistencia de usuario;
- políticas de sesión;
- backups definidos;
- secretos bien gestionados;
- pruebas básicas de seguridad.
