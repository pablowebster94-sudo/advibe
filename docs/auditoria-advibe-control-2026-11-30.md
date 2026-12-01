# Auditoría técnica — ADvibe Control / repositorio advibe

Fecha: 2026-11-30/2026-12-01 (America/Guayaquil)
Repositorio inspeccionado: https://github.com/pablowebster94-sudo/advibe
Rama de trabajo: audit/advibe-control-completion
Proyecto Vercel inspeccionado: advibe-control-qrx1m
Proyecto ID: prj_pfg6HXvPKCW4Ld5ON4CPkKozFUQT

## Resumen ejecutivo

La implementación publicada está en estado READY y la ruta web principal devuelve HTTP 200. Sin embargo, el inicio de sesión no funciona: GET /api/auth devuelve HTTP 500.

El proyecto Vercel de la captura NO despliega el Next.js principal del repositorio. Despliega la salida generada por apps-script/advibe-control (18 archivos desplegados, con endpoints api/auth, api/data, api/claude, api/icon y api/selftest). El código fuente correspondiente de la app Apps Script está en apps-script/advibe-control/Backend.gs e Index.html; el artefacto Vercel específico no está representado por el árbol normal de app/api en la raíz.

## Hallazgos confirmados

1. La home https://advibe-control-qrx1m.vercel.app responde HTTP 200 y muestra el frontend de ADvibe Clientes con pantalla de PIN.
2. GET https://advibe-control-qrx1m.vercel.app/api/auth devuelve HTTP 500.
3. El runtime error de Vercel confirma que la función api/auth.js falla al acceder a Blob:
   - Antes del cambio: "No blob credentials found" (falta BLOB_READ_WRITE_TOKEN / token o configuración OIDC con storeId).
   - Se identificó un Blob privado preexistente, advibe-control-datos, store ID store_6yKqi8xOVOGvO8Np, disponible, 4 objetos, cuota no excedida.
   - Se añadió BLOB_STORE_ID=store_6yKqi8xOVOGvO8Np al proyecto nuevo (solo Production) y se redeployó el artefacto.
   - Nuevo deployment dpl_7XKSqdEo8NmY1m4f7Hy16YwVN5NE quedó READY.
   - Después del redeploy la función ya resuelve un proveedor Blob pero recibe HTTP 403 Forbidden al leer. Por tanto, el store ID solo no ha concedido permisos. Es necesario conectar el store con el proyecto mediante la conexión oficial de almacenamiento de Vercel / aprovisionar el token Blob de lectura-escritura apropiado, no hacer público el store ni copiar secretos de otro proyecto.
4. El proyecto nuevo contiene SESSION_SECRET y SELFTEST_KEY como variables sensibles sin valor (target production), junto con DATA_PREFIX=prod/. La ruta api/auth se bloquea antes de la lógica de PIN debido a Blob 403; revisar después del acceso al store si SESSION_SECRET se usa para firmar tokens.
5. Existen otros proyectos Vercel llamados advibe-control y advibe-ai conectados al repo main; no deben confundirse con advibe-control-qrx1m.
6. El proyecto anterior advibe-control posee variables de Supabase y Meta para el otro Next app, pero no se copiaron al proyecto nuevo pues el frontend actual no es esa app Next.js y no se demostró que las necesite.
7. El repositorio es mucho más amplio que la aplicación capturada: incluye Next.js (AdVibe web/Enfoque Visual/Studio, etc.), Apps Script, datos y herramientas.

## Verificación local de main

En una copia aislada del repositorio:
- npm ci completado.
- Antes de actualizar: TypeScript aprobado; 137 pruebas aprobadas; ESLint sin errores (6 advertencias); build Next.js 16.2.10 aprobado; npm audit reportó 17 vulnerabilidades (incluida 1 crítica).
- Se actualizó Next.js a 16.4.6 y package-lock.json en el árbol de trabajo:
  - TypeScript aprobado.
  - 137/137 pruebas aprobadas.
  - ESLint: 0 errores, 6 advertencias.
  - Build: compilación correcta, 48 páginas generadas.
  - npm audit: 0 vulnerabilidades.
- Advertencias restantes en Next 16.4.6: middleware convention deprecated / migrar a proxy; Edge Runtime deprecated; una página usa Edge Runtime y no puede generarse estáticamente; seis advertencias de lint (uso de img y dos símbolos no usados en DigitalAudit, además de config default export).
- No se migró middleware a proxy automáticamente porque hay múltiples reglas rewrite y headers de host y se requiere una prueba funcional separada.

## Estado de repositorio y cambios

Se creó rama remota audit/advibe-control-completion desde main. La copia local está preparada desde main. Solo se modificaron:
- package.json: Next.js 16.2.10 -> 16.4.6
- package-lock.json: lock actualizado, incluyendo dependencias transitivas vulnerables.

No se modificó main ni se fusionaron ramas de rediseño divergidas. No se desplegó esta actualización Next.js a producción, ya que el proyecto qrx1m no es el Next app de la raíz.

## Lo pendiente para completar el proyecto publicado

P0:
1. Conectar oficialmente el Blob privado advibe-control-datos al proyecto advibe-control-qrx1m para que Vercel cree y adjunte BLOB_READ_WRITE_TOKEN (o equivalente OIDC soportado) al proyecto Production.
2. Confirmar acceso a Blob mediante GET /api/auth y runtime logs; comprobar que pueda leer el estado de auth sin devolver datos privados.
3. Verificar presencia/valor de SESSION_SECRET y SELFTEST_KEY en Production sin exponer sus valores. Generar valores aleatorios fuertes si están vacíos, pero revisar el formato esperado en api/_lib.js antes de sobrescribir.
4. Validar login, PIN, lectura y escritura de datos con usuario autenticado y verificar que no se devuelvan credenciales en errores.

P1:
5. Añadir pruebas de integración para auth/data, rate limiting y lectura/escritura Blob.
6. Revisar protección de rutas API, CORS, cookies/tokens, límites y validación de entradas.
7. Corregir advertencias de lint y evaluar migración middleware -> proxy con pruebas de rewrite de subdominios enfoque/latin-eagle.

## Recomendación de arquitectura
Separar formalmente:
- advibe-control-qrx1m: aplicación operativa de clientes y finanzas basada en Vercel Functions + Blob privado.
- advibe-control (main/Next): web AdVibe + Enfoque Visual + módulos complementarios.
No compartir variables sensibles entre estos proyectos por conveniencia. Cada proyecto debe tener sus propias variables mínimas y sus conexiones de almacenamiento explícitas.

## Límites de esta intervención
Se corrigió y validó la vulnerabilidad de dependencias en la rama de auditoría, pero no se liberó a producción. Se vinculó BLOB_STORE_ID y se redeployó el artefacto, pero el endpoint sigue fallando con 403 porque el store no está autorizado al proyecto. No se abrió el Blob privado ni se hizo público. Por tanto, la app sigue sin poder autenticarse hasta resolver ese permiso.
