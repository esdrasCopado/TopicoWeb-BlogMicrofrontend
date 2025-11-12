// Web Component para mostrar información de una publicación
class PostInfo extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const postId = this.getAttribute('postId');
    this.loadPost(postId);
  }

  async loadPost(postId) {
    try {
      // Cargar datos de la publicación desde JSONPlaceholder
      const [postResponse, userResponse] = await Promise.all([
        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`),
        fetch(`https://jsonplaceholder.typicode.com/users/${postId}`)
      ]);

      const post = await postResponse.json();
      const user = await userResponse.json();

      this.render(post, user);
    } catch (error) {
      this.renderError();
    }
  }

  render(post, user) {
    this.shadowRoot.innerHTML = `
      <style>
        /* Enlaces dentro del post */
        section a {
          color: #f29900;
          text-decoration: none;
          transition: color 0.3s ease, text-shadow 0.3s ease;
        }

        section a:hover {
          color: #fff;
          text-shadow: 0 0 6px rgba(255, 255, 255, 0.6);
        }

        /* Contenedor principal del post */
        section {
          background: #2b2c2f;
          border-radius: 10px;
          padding: 16px 20px;
          margin: 12px 0;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
          color: #e0e0e0;
          font-family: 'Segoe UI', Arial, sans-serif;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        section:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.45);
        }

        /* Título del post */
        section h2 {
          font-size: 1.4rem;
          margin: 0 0 8px 0;
          color: #f5f5f5;
          line-height: 1.3;
          text-transform: capitalize;
        }

        /* Contenido del post */
        section p {
          font-size: 1rem;
          color: #ddd;
          line-height: 1.6;
          margin: 0 0 10px 0;
          text-align: justify;
        }

        /* Información de fecha y autor */
        .date {
          color: #ccc;
          background: linear-gradient(90deg, #3d3e42, #2f3034);
          text-align: right;
          margin-top: 10px;
          padding: 0.6em 0.8em;
          border-top: 1px solid #555;
          border-bottom: 1px solid #222;
          border-radius: 0 0 8px 8px;
          font-size: 0.9rem;
          font-style: italic;
          letter-spacing: 0.3px;
        }

        .date a {
          color: #ccc;
          text-decoration: none;
        }

        .date span {
          color: #f29900;
          font-weight: 600;
        }
      </style>

      <section>
        <h2>${post.title}</h2>
        <p>${post.body}</p>
        <div class="date">
          Publicado por <span>${user.name}</span> • ${user.company.name}
        </div>
      </section>
    `;
  }

  renderError() {
    this.shadowRoot.innerHTML = `
      <style>
        .error {
          background: #fff0f0;
          color: #a30000;
          border-left: 4px solid #a30000;
          border-radius: 8px;
          padding: 10px 12px;
          margin: 10px 0;
          font-weight: 500;
        }
      </style>
      <div class="error">Error al cargar la publicación</div>
    `;
  }
}

// Registrar el Web Component
customElements.define('post-info', PostInfo);
