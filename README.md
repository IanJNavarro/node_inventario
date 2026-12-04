# Inventario del aventurero

API REST con Node.js y Express.

## Ejecutar

    npm install
    npm run dev

Servidor en http://localhost:3000 (se puede cambiar con PORT en un archivo .env).

## Servicios

| Método | Ruta | Descripción |
|---|---|---|
| POST | /inventario | Registrar un objeto |
| GET | /inventario | Consultar todos los objetos |
| PATCH | /inventario/:id/usar | Usar una unidad; al llegar a cero se elimina |

Ejemplo de body para el POST:

    { "nombre": "Arco corto", "tipo": "ARMA", "cantidad": 1, "valor": 180 }
