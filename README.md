# PZ Express Managua — Sitio web

Landing page de una sola página para **PZ Express Managua**, agencia de paquetería y envíos internacionales de USA a Nicaragua.

- Sitio: <https://pzexpressni.com>
- Repositorio: <https://github.com/paulomcnally/pzexpressni.com>
- Facebook: <https://www.facebook.com/agencia.de.envios.pz.express.managua>

## Tecnología

Sitio estático sin dependencias de build: HTML, CSS y JavaScript puros.

| Archivo | Descripción |
| --- | --- |
| `index.html` | Contenido, secciones, metadatos SEO y datos estructurados. |
| `styles.css` | Diseño responsive, animaciones y sistema visual. |
| `script.js` | Menú móvil, scrollspy, animaciones de aparición y formulario. |
| `favicon.svg` | Ícono del sitio. |
| `CNAME` | Dominio personalizado de GitHub Pages (`pzexpressni.com`). |
| `robots.txt` / `sitemap.xml` | Indexación en buscadores. |

## Ver en local

```bash
python3 -m http.server 4173
# Abrir http://127.0.0.1:4173/
```

## Contacto y formulario

El formulario de la sección **Contacto** no necesita backend:

- **Enviar consulta por WhatsApp**: valida los campos y abre `wa.me/50575277059` con el mensaje redactado.
- **Enviar por correo**: valida los campos y abre el cliente de correo con destino a `pzexpressmanagua@gmail.com`.

Los enlaces de los servicios hacia el formulario preseleccionan el servicio correspondiente.

Para cambiar el número de WhatsApp o el correo, edita las constantes `WHATSAPP_NUMBER` y `EMAIL` al inicio de `script.js`, y actualiza los enlaces `wa.me` y `mailto:` en `index.html`.

## Publicación con GitHub Pages

El sitio se publica desde la rama `main`, carpeta raíz (`/`), con el archivo `CNAME` incluido.

### DNS para `pzexpressni.com`

En el panel DNS del registrador del dominio:

**Dominio raíz (`pzexpressni.com`) — registros A**

| Tipo | Nombre | Valor |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

**Dominio raíz — registros AAAA (recomendado)**

| Tipo | Nombre | Valor |
| --- | --- | --- |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

**Subdominio `www` — registro CNAME**

| Tipo | Nombre | Valor |
| --- | --- | --- |
| CNAME | `www` | `paulomcnally.github.io` |

En GitHub: **Settings → Pages → Custom domain** debe figurar `pzexpressni.com` y, cuando el certificado esté disponible, activar **Enforce HTTPS**.

> Nota: si el dominio usa los servidores DNS del registrador (`ns1.whois.com`, etc.), primero hay que cambiarlos a los del proveedor donde se administrarán los registros anteriores, o crear los registros directamente en el panel DNS que ofrezca el registrador.
