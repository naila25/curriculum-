# Currículum Web - Naila Torres

Portafolio/CV personal desarrollado con **HTML, CSS y JavaScript puro**.

El objetivo del proyecto es presentar de forma visual y profesional:
- Perfil personal
- Educacion
- Habilidades tecnicas y blandas
- Proyectos destacados
- Medios de contacto

## Caracteristicas principales

- Diseño responsive (desktop, tablet y mobile)
- Tema claro/oscuro con persistencia en `localStorage`
- Menu mobile con animacion
- Animaciones de entrada (`reveal`) al hacer scroll
- Modales para ampliar informacion de proyectos
- Seccion de contacto informativa (correo, WhatsApp, ubicacion)
- Año del footer actualizado automaticamente con JavaScript

## Estructura del proyecto

```text
lab-Currículum/
|- index.html     # Estructura principal del sitio
|- styles.css     # Estilos globales, secciones y responsive
|- script.js      # Interacciones (tema, menu, modales, reveal, etc.)
|- README.md      # Documentacion del proyecto
```

## Secciones del sitio

1. `#inicio`:
	Presentacion principal, CTA y enlaces sociales.
2. `#educacion`:
	Formacion academica y certificaciones.
3. `#habilidades`:
	Stack tecnico, herramientas y habilidades blandas.
4. `#portafolio`:
	Tarjetas de proyectos + modales con detalle.
5. `#contacto`:
	Panel de contacto con correo, WhatsApp y ubicacion.

## Interacciones JavaScript

En `script.js` se implementan:
- Cambio de tema (dark/light) y guardado de preferencia
- Efecto de navbar al hacer scroll
- Apertura/cierre de menu mobile
- Apertura/cierre de modales
- Animaciones de aparicion con `IntersectionObserver`
- Scroll suave entre anclas internas
- Resaltado de enlace activo en navbar
- Actualizacion dinamica del ano en footer


## Autor

**Naila Torres Perez**

- GitHub: [naila25](https://github.com/naila25)
- LinkedIn: actualizable desde `index.html`

