# ESKAPPAH // DE LOS MUROS

Experiencia web de humor absurdo con estética de terminal intervenida, señales verdes, archivos restringidos y el expediente de Mateo O Algo.

## Editar los textos

**Todo el texto visible de la página está centralizado en `textos.js`.** Ese es el único archivo que necesitas abrir para cambiar títulos, frases, etiquetas, estadísticas y descripciones.

- `textos.js`: todos los textos y bromas, agrupados por apartado.
- `index.html`: estructura base y carga de archivos.
- `styles.css`: paleta, tipografía, efectos visuales y diseño adaptable.
- `script.js`: construye la página usando los textos de `textos.js`.

### Cómo cambiar una frase

1. Abre `textos.js` en GitHub.
2. Pulsa el lápiz (**Edit this file**).
3. Busca el apartado: `hero`, `jupiter`, `mateo`, `astronauta`, etc.
4. Cambia únicamente el texto entre comillas. Conserva las comas, corchetes y comillas del código.
5. Pulsa **Commit changes**.

Las tarjetas repetidas están en listas. Cada línea de una lista representa una tarjeta; puedes cambiar sus frases manteniendo el orden de los elementos.

## Diseño

La identidad visual usa negro profundo, verde Matrix/neón, tipografía monoespaciada, scanlines, paneles de terminal y una lectura vertical. No hay botones de navegación interna: el visitante recorre la página desplazándose manualmente.

## Publicación

GitHub Pages: **Settings → Pages → Deploy from a branch → main → /(root)**.

URL: https://sajonreal.github.io/Eskappah-de-los-muros/

## Añadir tu foto y el GIF

1. Crea una carpeta llamada `assets` en la raíz del repositorio.
2. Sube tu fotografía como `assets/tu-foto.jpg`.
3. Sube el GIF como `assets/hackeo.gif`.
4. En `textos.js`, cambia `foto.src: ""` por `foto.src: "assets/tu-foto.jpg"` y `gif.src: ""` por `gif.src: "assets/hackeo.gif"`.

Mientras esos campos estén vacíos, se muestran los espacios reservados y la animación Matrix generada en la propia página.


## Añadir tu foto y el GIF

1. Crea una carpeta llamada `assets` en la raíz del repositorio.
2. Sube tu fotografía como `assets/tu-foto.jpg`.
3. Sube el GIF como `assets/hackeo.gif`.
4. En `textos.js`, cambia `foto.src: ""` por `foto.src: "assets/tu-foto.jpg"` y `gif.src: ""` por `gif.src: "assets/hackeo.gif"`.

Mientras esos campos estén vacíos, se muestran los espacios reservados y la animación Matrix generada en la propia página.
