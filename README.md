# Blog Microfrontends

Un blog moderno construido con arquitectura de microfrontends usando Web Components nativos.

## Características

- **Web Components nativos**: Cada publicación y sección de comentarios es un microfrontend independiente
- **`<post-info>`**: Componente que muestra la información de una publicación
- **`<comments-info>`**: Componente que muestra los comentarios de una publicación
- **API REST**: Utiliza JSONPlaceholder para obtener datos dinámicos
- **Diseño responsivo**: Interfaz moderna y adaptable
- **Shadow DOM**: Encapsulación de estilos para cada componente

## Estructura del Proyecto

```
blog-microfrontends/
├── index.html              # Página principal del blog
├── post-info.js           # Web Component para publicaciones
├── comments-info.js       # Web Component para comentarios
├── styles.css             # Estilos globales
└── README.md              # Documentación
```

## Uso

Cada componente se utiliza mediante atributos HTML:

```html
<!-- Mostrar una publicación -->
<post-info postId="1"></post-info>

<!-- Mostrar comentarios de esa publicación -->
<comments-info postId="1"></comments-info>
```

## Instalación

1. Clona este repositorio:
```bash
git clone https://github.com/tu-usuario/blog-microfrontends.git
```

2. Abre `index.html` en tu navegador

No se requiere ninguna instalación adicional, ya que utiliza Web Components nativos.

## Tecnologías

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- Web Components API
- Shadow DOM
- JSONPlaceholder API

## Arquitectura de Microfrontends

Cada componente (`<post-info>` y `<comments-info>`) es un microfrontend independiente que:

- Se carga de forma autónoma
- Tiene sus propios estilos encapsulados (Shadow DOM)
- Obtiene sus propios datos de la API
- Puede desplegarse y actualizarse independientemente

## Demostración

El blog muestra 5 publicaciones diferentes, cada una con su propia sección de comentarios expandible.
# TopicoWeb-BlogMicrofrontend
