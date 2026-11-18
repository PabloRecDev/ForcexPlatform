# ForceX Formación — Roadmap maestro

Estado del documento: ACTIVO
Objetivo: que ninguna decisión importante se pierda y que el desarrollo avance por fases pequeñas, verificables y reversibles.

## Principios de trabajo

1. No introducir cambios grandes sin dividirlos en entregas pequeñas.
2. Un cambio funcional importante = un commit claro.
3. Antes de tocar seguridad, datos o pagos, documentar primero la arquitectura.
4. Nunca mezclar en un mismo cambio:
   - autenticación;
   - base de datos;
   - pagos;
   - protección de contenidos;
   - rediseños visuales grandes.
5. Tras cada fase:
   - revisar código;
   - comprobar build;
   - probar rutas afectadas;
   - comprobar que no se rompe Tema 1, Tests ni Admin;
   - solo después pasar a la siguiente.
6. No publicar métricas ficticias.
7. No mostrar referencias a otras academias en contenido visible al alumno.
8. No copiar materiales de terceros.
9. El temario ForceX debe seguir el Prompt Maestro y la normativa oficial aplicable.
10. Si una fase falla, volver al último commit estable antes de continuar.

## Estado actual resumido

### Ya existe
- Next.js + TypeScript.
- Repositorio privado.
- Despliegue desde main hacia Hostinger.
- Área alumno /app.
- Área admin /admin.
- Tema 1 estructurado en 13 bloques.
- Auditorías normativas ya incorporadas en distintos bloques.
- Sistema de tests del Tema 1.
- Selección de varios bloques.
- Dificultad fácil / media / difícil.
- Respuestas en blanco.
- Bolsa de fallos local.
- Favoritos locales.
- Retroalimentación por pregunta.
- Enlace desde pregunta al punto correspondiente del temario.
- Arquitectura inicial de Test Factory / Sentinel QA.

### Todavía no está listo para producción real con alumnos
- Autenticación real.
- Sesiones seguras.
- Roles.
- Middleware de protección.
- Base de datos persistente.
- RLS.
- Control real de dispositivos.
- Control de sesiones simultáneas.
- Panel de accesos.
- Protección avanzada de contenidos.
- Watermark por alumno.
- Rate limiting.
- Logs de seguridad.
- Backups definidos.
- Stripe.
- Banco de 1.500 preguntas realmente generado y auditado.

---

# Orden de implementación

## FASE 0 — Congelar base estable
Objetivo: tener una base conocida antes de introducir seguridad.

Checklist:
- [ ] Ejecutar build limpio.
- [ ] Revisar que /app carga.
- [ ] Revisar que /app/temario/tema-1 carga.
- [ ] Revisar los 13 bloques.
- [ ] Revisar /app/tests.
- [ ] Revisar /admin.
- [ ] Confirmar despliegue correcto en Hostinger.
- [ ] Etiquetar commit estable.

No avanzar si esta fase no queda estable.

## FASE 1 — Autenticación
Objetivo: saber quién es cada usuario.

Implementar:
- [ ] Supabase project.
- [ ] Supabase Auth.
- [ ] Login.
- [ ] Logout.
- [ ] Recuperación de contraseña.
- [ ] Verificación de email.
- [ ] Persistencia de sesión.
- [ ] Página de acceso.
- [ ] Estados de error claros.

No incluir todavía control de dispositivos ni pagos.

## FASE 2 — Perfiles y roles
Objetivo: separar alumno y administración.

Roles iniciales:
- student
- admin

Implementar:
- [ ] Tabla profiles.
- [ ] user_id vinculado a auth.
- [ ] role.
- [ ] estado de cuenta.
- [ ] middleware.
- [ ] bloquear /admin a student.
- [ ] bloquear /app a usuarios no autenticados.
- [ ] validación de rol también en servidor.

## FASE 3 — RLS y datos de alumno
Objetivo: que cada alumno solo pueda acceder a sus datos.

Implementar:
- [ ] Row Level Security.
- [ ] test_attempts.
- [ ] test_answers.
- [ ] favorites.
- [ ] failed_questions.
- [ ] progress.
- [ ] policies por user_id.
- [ ] pruebas con dos usuarios distintos.

Migrar después:
- [ ] favoritos desde localStorage.
- [ ] bolsa de fallos desde localStorage.

## FASE 4 — Seguridad de dispositivos y sesiones
Objetivo: reducir compartición de cuentas.

Política inicial recomendada:
- 2 dispositivos autorizados.
- 1 sesión simultánea.
- tercer dispositivo bloqueado hasta autorización.

Implementar:
- [ ] trusted_devices.
- [ ] login_events.
- [ ] active_sessions.
- [ ] device_requests.
- [ ] security_events.
- [ ] dispositivo nuevo detectado.
- [ ] solicitar autorización.
- [ ] aprobar / rechazar desde admin.
- [ ] revocar dispositivo.
- [ ] cerrar una sesión concreta.
- [ ] cerrar todas las sesiones.
- [ ] aviso al usuario de nuevo acceso.
- [ ] ubicación aproximada por IP.
- [ ] navegador / SO / tipo de dispositivo.
- [ ] no tratar ubicación IP como ubicación exacta.

## FASE 5 — Protección del temario
Objetivo: dificultar copia, impresión y redistribución.

Implementar:
- [ ] bloquear selección de texto en páginas de temario.
- [ ] bloquear copy / cut.
- [ ] bloquear menú contextual.
- [ ] bloquear drag.
- [ ] interceptar atajos habituales de impresión.
- [ ] CSS @media print que oculte el material.
- [ ] no ofrecer descarga PDF.
- [ ] proteger rutas por sesión.
- [ ] watermark visible/discreto por alumno.
- [ ] watermark repetido con identificador no sensible.
- [ ] evitar cargar el tema completo si no es necesario.
- [ ] registrar patrones de scraping.

Nota: ninguna web puede impedir al 100 % fotografías, capturas o extracción técnica. El objetivo es elevar mucho la dificultad y mejorar trazabilidad.

## FASE 6 — Seguridad web
Implementar:
- [ ] CSP.
- [ ] HSTS cuando corresponda.
- [ ] frame-ancestors / anti-iframe.
- [ ] Referrer-Policy.
- [ ] Permissions-Policy.
- [ ] cookies seguras.
- [ ] validación server-side.
- [ ] rate limiting login.
- [ ] rate limiting APIs.
- [ ] límites de generación / consulta.

## FASE 7 — Admin de seguridad
Objetivo: que el administrador vea y controle accesos.

En ficha de alumno:
- [ ] dispositivos autorizados.
- [ ] último acceso.
- [ ] IP.
- [ ] país/ciudad aproximados.
- [ ] navegador.
- [ ] SO.
- [ ] sesiones activas.
- [ ] intentos bloqueados.
- [ ] riesgo de cuenta compartida.
- [ ] autorizar dispositivo.
- [ ] revocar dispositivo.
- [ ] cerrar sesiones.

Dashboard:
- [ ] accesos recientes.
- [ ] alertas.
- [ ] cuentas con actividad anómala.
- [ ] dispositivos pendientes.
- [ ] sesiones simultáneas sospechosas.

## FASE 8 — Banco de preguntas real
Objetivo: abandonar preguntas hardcoded progresivamente.

Implementar:
- [ ] tabla questions.
- [ ] sources.
- [ ] concepts.
- [ ] reviews.
- [ ] official_exam_meta.
- [ ] question_versions.
- [ ] importador.
- [ ] Question Factory.
- [ ] Sentinel QA real.
- [ ] deduplicación semántica.
- [ ] cobertura por artículo.
- [ ] distribución A/B/C/D.
- [ ] calibración de dificultad.

Objetivo Tema 1:
- 1.500 preguntas útiles, no 1.500 variaciones artificiales.

## FASE 9 — Pagos
Implementar después de auth y roles:
- [ ] Stripe.
- [ ] products / prices.
- [ ] subscriptions.
- [ ] webhook.
- [ ] entitlement de acceso.
- [ ] impago / cancelación.
- [ ] reactivación.
- [ ] no almacenar tarjetas.

## FASE 10 — Backups, observabilidad y operación
- [ ] política de backups.
- [ ] restauración probada.
- [ ] logs de aplicación.
- [ ] logs de seguridad.
- [ ] errores de producción.
- [ ] alertas.
- [ ] auditoría administrativa.
- [ ] documentación de recuperación.

---

# Regla de avance

Una fase no se considera terminada por “tener el código”.
Debe cumplir:

- funciona;
- está probada;
- no rompe rutas existentes;
- tiene documentación;
- tiene commit identificable;
- puede revertirse;
- no introduce datos falsos;
- no expone secretos;
- no debilita la seguridad previa.

# Política de cambios

Para cambios de riesgo alto:
1. documentar;
2. implementar en bloque pequeño;
3. revisar;
4. probar;
5. desplegar;
6. comprobar producción;
7. continuar.

Nunca hacer auth + pagos + migración DB + rediseño completo en una sola entrega.
