# Operación de BMQ en Docker

## Alcance

Este documento describe la operación del sitio BMQ desplegado en el VPS mediante Docker Compose. No cubre el despliegue del CRM/HUB ni las aplicaciones Crediestética y Planmed.

Estado documentado: 27 de noviembre de 2026.

## Arquitectura desplegada

- Aplicación: frontend React/Vite compilado como archivos estáticos.
- Contenedor activo: `bmq-web-next`.
- Imagen de aplicación: `bmq-web:latest`.
- Servicio Compose: `bmq`, definido en `compose.yaml`.
- Runtime: `nginx:alpine`, sirviendo el contenido de `dist`.
- Puerto interno del contenedor: TCP 80. No publica un puerto del host.
- Red Docker externa: `npm_default`.
- Proxy público: Nginx Proxy Manager (NPM).
- Host público: `bmq.wellezyhub.com`.
- Destino configurado en NPM: `http://bmq-web-next:80`.
- API configurada en el build: `https://wellezyhub.com/api/bmq/v1`.

NPM conserva la terminación HTTPS y los certificados. El contenedor BMQ solo sirve HTTP dentro de la red Docker privada compartida.

## Archivos versionados

- `Dockerfile`: compila la aplicación en una etapa Node y copia `dist` a una imagen Nginx.
- `compose.yaml`: define el contenedor, healthcheck, política de reinicio y red externa.
- `nginx.conf`: reglas de rutas prerenderizadas, portal, sitemap, robots y respuestas 404.
- `.dockerignore`: excluye Git, dependencias locales, builds y archivos de entorno del contexto.
- `.gitignore`: excluye artefactos temporales, `dist-staging/`, archivos de prueba y respaldos locales.

No desplegar `dist-staging/`. La imagen se construye desde el código fuente y genera su propio `dist`.

## Operación habitual

Ejecutar en el VPS:

```bash
cd /var/www/bmq

# Validar la configuración Compose
docker compose config --quiet

# Consultar estado
docker compose ps

# Consultar logs
docker compose logs --tail=100 bmq

# Seguir logs en tiempo real
docker compose logs -f bmq

# Reconstruir y aplicar la versión del código local
docker compose up -d --build

# Comprobar estado del contenedor
docker inspect bmq-web-next --format '{{.State.Status}} / {{if .State.Health}}{{.State.Health.Status}}{{else}}sin healthcheck{{end}}'
```

Antes de desplegar una actualización:
1. Confirmar rama y commit que se van a desplegar.
2. Confirmar que el árbol de trabajo no contiene cambios inesperados.
3. Obtener los cambios remotos mediante fast-forward cuando corresponda.
4. Ejecutar pruebas y build aplicables.
5. Validar `docker compose config --quiet`.
6. Ejecutar `docker compose up -d --build`.
7. Verificar healthcheck, logs y rutas públicas afectadas.

No usar `docker compose down` como paso rutinario de despliegue. No modificar NPM ni DNS como parte de una actualización normal de la aplicación.

## Verificación posterior al despliegue

Comprobaciones realizadas durante la migración:
- `https://bmq.wellezyhub.com/` respondió HTTP 200.
- `/nosotros` respondió HTTP 200.
- `/portal/` respondió HTTP 200.
- `/robots.txt` respondió HTTP 200.
- Una ruta inexistente respondió HTTP 404.
- El usuario confirmó que el sitio cargaba y que el inicio de sesión funcionaba.
- El contenedor `bmq-web-next` quedó healthy.
- El archivo `nginx.conf` del repositorio coincidió con el archivo activo del contenedor en SHA-256: `b318692f8e5a73969adf74a53d82781c4d2c434bd8a652168cca24d616761f7b`.

Pendiente de validación funcional completa: flujos integrales contra la API y pagos. El login probado no sustituye estas pruebas.

## Rollback

Durante la migración se conservó el contenedor anterior:
- Contenedor antiguo: `bmq-web`.
- Imagen: `nginx:alpine`.
- Publicación antigua del host: TCP 3002 hacia el puerto 80 del contenedor.
- El contenedor antiguo quedó detenido, no eliminado.

El NPM actualmente apunta a `bmq-web-next:80`. Para volver atrás se requiere:
1. Confirmar que el contenedor anterior y su contenido siguen disponibles.
2. Iniciar el contenedor anterior.
3. Verificar localmente que responde en el puerto 3002.
4. Cambiar manualmente el upstream del Proxy Host BMQ en NPM a `172.17.0.1:3002`, manteniendo SSL y demás opciones.
5. Verificar el sitio público y el login.

No ejecutar el rollback sin verificar primero el estado del contenedor antiguo. No eliminarlo hasta cerrar las pruebas funcionales y aprobar expresamente la limpieza.

## Respaldo previo a la migración

Se conservó el respaldo previo:
`/var/backups/wellezy-docker/20261127-bmq-pre-docker/`

Incluye:
- `dist.tar.gz`
- `nginx.conf`
- `SHA256SUMS`

La validación de los hashes del respaldo se completó correctamente durante la migración. Mantener este respaldo hasta que exista una política de retención que permita retirarlo.

## Limpieza pendiente del servidor

No eliminar todavía:
- El contenedor detenido `bmq-web` (rollback).
- El respaldo `/var/backups/wellezy-docker/20261127-bmq-pre-docker`.
- Imágenes que puedan ser necesarias para rollback.
- Archivos históricos o builds hasta verificar su uso.

La limpieza debe realizarse con inventario explícito de contenedores, imágenes, volúmenes, redes y respaldos. No usar `docker system prune -a --volumes` ni comandos globales de prune.

## Historial de infraestructura

- Commit de infraestructura: `5b8824f chore(bmq): versionar infraestructura Docker`.
- Repositorio: `Maicol-Londono/bmq`.
- Rama: `main`.
