# 💕 Landing Page de Aniversario - 7 Años Juntos

Una página web conmemorativa creada con amor para celebrar 7 años de relación. Este proyecto es una carta de amor digital interactiva que recorre los momentos más especiales de una historia de amor compartida.

## 🎯 El Por Qué de Esta Aplicación

Este sitio web fue creado como un regalo especial de aniversario para mi pareja. En lugar de una tarjeta tradicional o un álbum físico, decidí crear una experiencia digital única que combine:

- **Nostalgia**: Un recorrido visual por nuestros momentos más preciados
- **Tecnología**: Animaciones suaves y un diseño moderno que hace la experiencia memorable
- **Personalización**: Cada sección cuenta una parte de nuestra historia juntos
- **Durabilidad**: Un recuerdo digital que podemos revisitar en cualquier momento

La aplicación es más que una simple galería de fotos; es una narrativa interactiva que celebra:
- Nuestros inicios
- Las aventuras compartidas
- Nuestro crecimiento como pareja
- Nuestra hermosa familia con nuestras hijas
- Los logros que hemos alcanzado juntos

## ✨ Características

- **Diseño Responsivo**: Se adapta perfectamente a cualquier dispositivo (móvil, tablet, desktop)
- **Animaciones Fluidas**: Utiliza Framer Motion para transiciones y efectos visuales elegantes
- **Tema Oscuro**: Diseño moderno con un esquema de colores romántico
- **Secciones Interactivas**: Cada memoria tiene su propio diseño y presentación única
- **Optimizado para Rendimiento**: Construido con Next.js 15 para una carga rápida

## 🛠️ Tecnologías Utilizadas

- **[Next.js 15](https://nextjs.org/)**: Framework de React para aplicaciones web modernas
- **[React 19](https://react.dev/)**: Biblioteca de JavaScript para construir interfaces de usuario
- **[TypeScript](https://www.typescriptlang.org/)**: JavaScript con tipos para mayor seguridad
- **[Tailwind CSS](https://tailwindcss.com/)**: Framework de CSS para estilos rápidos y consistentes
- **[Framer Motion](https://www.framer.com/motion/)**: Biblioteca de animaciones para React
- **[Radix UI](https://www.radix-ui.com/)**: Componentes accesibles y sin estilos
- **[Lucide React](https://lucide.dev/)**: Iconos hermosos y personalizables

## 🚀 Instalación y Uso

### Prerrequisitos

- Node.js 18.0 o superior
- pnpm (recomendado) o npm

### Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>

# Entrar al directorio
cd anniversary-landing-page

# Instalar dependencias
pnpm install
```

### Desarrollo

```bash
# Iniciar el servidor de desarrollo
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

### Producción

```bash
# Construir para producción
pnpm build

# Iniciar el servidor de producción
pnpm start
```

## 📁 Estructura del Proyecto

```
├── app/                    # Directorio principal de la aplicación Next.js
│   ├── layout.tsx         # Layout principal con providers
│   ├── page.tsx           # Página principal con las memorias
│   └── globals.css        # Estilos globales
├── components/            # Componentes React
│   ├── hero.tsx          # Sección hero con animación del corazón
│   ├── memory-section.tsx # Componente para cada recuerdo
│   ├── final-message.tsx  # Mensaje final de amor
│   └── ui/               # Componentes de UI reutilizables
├── lib/                   # Utilidades y helpers
├── public/               # Archivos estáticos (imágenes)
└── styles/              # Estilos adicionales
```

## 🎨 Personalización

Para personalizar esta aplicación para tu propia historia:

1. **Edita las memorias** en `app/page.tsx`:
   ```typescript
   const memories = [
     {
       title: "Tu Título",
       description: "Tu descripción",
       images: ["/tu-imagen.jpg"],
       layout: "left" | "right" | "center",
     },
     // Añade más memorias...
   ];
   ```

2. **Actualiza el mensaje final** en `components/final-message.tsx`

3. **Cambia los años** en `components/hero.tsx`:
   ```typescript
   <h1>X Años Juntos</h1>
   ```

4. **Añade tus propias imágenes** en la carpeta `public/`

5. **Personaliza los colores** en `tailwind.config.ts` o `app/globals.css`

## 💡 Ideas de Mejora

- [ ] Añadir música de fondo
- [ ] Integrar un reproductor de video
- [ ] Añadir una línea de tiempo interactiva
- [ ] Crear una sección de comentarios o mensajes
- [ ] Implementar una galería de fotos expandible
- [ ] Añadir efectos de partículas más elaborados

## 📝 Licencia

Este proyecto es personal y fue creado con amor. Siéntete libre de usarlo como inspiración para tu propia historia.

## 💖 Dedicatoria

Para mi solecito de invierno, gracias por estos 7 años maravillosos. Esta página es solo una pequeña muestra de todo lo que significas para mí.

---

Hecho con ❤️ y muchas tazas de café