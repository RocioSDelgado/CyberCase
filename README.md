# CyberCase · Juego narrativo de investigación y ciberseguridad

Durante una guardia en un estudio de e-learning ficticio, el jugador investiga siete incidentes. Cada decisión se evalúa por separado de la prueba que la respalda. Al final se genera un informe de aprendizaje.

[Demo en GitHub Pages](https://rociosdelgado.github.io/CyberCase/) · [Código de la interfaz](src/ui.ts) · [Lógica](src/model.ts) · [Pruebas](tests/)

## Recorrido de prueba

Selecciona una evidencia, decide y compara la explicación con tu respuesta. El informe final recoge los siete incidentes.

## Decisiones técnicas

**CyberCase** otorga hasta 4 puntos a la evidencia y 6 a la decisión. Pedir una pista reduce a 3 el máximo por evidencia. Una puntuación de 60 sobre 70 con la última acción correcta permite el mejor final. Desde 38 se obtiene una revisión y por debajo se necesita una segunda guardia. Los casos son ficticios. El progreso se guarda tras confirmar una decisión.

La aplicación se ejecuta en el navegador. El directorio src separa la lógica de dominio, la interfaz, el marcado y los estilos. El empaquetador de Node.js reúne los recursos en un único HTML autónomo. Se utiliza TypeScript con sintaxis de tipos eliminable. La compilación no realiza comprobación estática de tipos.

## Ejecución y pruebas

Abre docs/index.html directamente o sirve docs con un servidor local. Para regenerar la aplicación y ejecutar las pruebas desde la raíz utiliza Node.js 24 o posterior. No hay dependencias externas.

```sh
node build.mjs
node --test
```

Las pruebas cubren la lógica y simulan un recorrido con un DOM mínimo. La revisión visual y las pruebas con navegadores reales se realizan por separado.

## Publicación

En Settings → Pages selecciona Deploy from a branch, main y /docs. Si cambias el nombre del repositorio o la cuenta, actualiza el enlace de la demo. Después de editar src, regenera el HTML y súbelo junto con el código.

[Rocío Delgado Crespo](https://github.com/RocioSDelgado)
