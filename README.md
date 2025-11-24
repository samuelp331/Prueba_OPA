# Optimizador de mochila (calorías vs peso)

Aplicación realizada con Node.js, React + Vite que cumple con la solicitud de: 

una serie de excursionitas desea crear un software que calcula la combinación óptima de elementos para escalar un risco que cumplen un mínimo de calorías sin sobrepasar el peso máximo y devuelve la opción con menor peso posible.

## Cómo usar

1. Define el mínimo de calorías y el peso máximo (los pesos se redondean al entero más cercano).
2. Agrega los elementos con su nombre, peso y calorías.
3. Haz clic en **Calcular**. La app muestra el conjunto óptimo, el peso total y las calorías logradas. Si no hay solución dentro del peso máximo

- Los pesos se tratan como enteros para que el algoritmo sea determinista y rápido en el navegador.

## Requeriminetos solicitados

- **Interoperable**: es una SPA en React, lista para desplegar en cualquier hosting estático.
- **Portabilidad**: funciona en OSX, Linux y Windows (solo necesitas Node + navegador).
- **Mantenible**: componentes pequeños y estilos aislados en `src/App.jsx` y `src/App.css`.
- **Persistencia**: se puede añadir almacenamiento local (localStorage) o una API si se requiere guardar inventarios.
- **Control de versiones**: el proyecto es compatible con Git/GitHub sin configuraciones adicionales.
