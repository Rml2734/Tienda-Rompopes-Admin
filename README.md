# Tienda Rompopes · Panel de Administración

Panel web para gestionar la tienda **Rompopes Don Nino**: dashboard con estadísticas, pedidos, productos y clientes.

## Tecnologías
HTML · CSS · JavaScript · Vite · Chart.js

## Funciones
- Login con contraseña (el backend devuelve un token JWT)
- Dashboard: total de pedidos, ingresos, ticket promedio, pedidos pendientes
- Gráficas: productos más vendidos, estados de pedidos y ventas semanales
- Gestión de pedidos: filtrar por estado, ver detalle y cambiar el estado (el cliente recibe un correo)
- Listado de productos y clientes
- Modo día / noche

## Repositorios relacionados
- [Tienda-Rompopes](https://github.com/Rml2734/Tienda-Rompopes) (tienda)
- [Tienda-Rompopes-backend](https://github.com/Rml2734/Tienda-Rompopes-backend) (API, necesaria para que el panel funcione)

## Instalación
```bash
npm install
cp .env.example .env.development   # VITE_API_URL=http://localhost:3001
npm run dev                         # abre http://localhost:5173
npm run build                       # genera la carpeta dist/ para publicar
```

## Seguridad
- Todas las peticiones al API envían el token; si vence, vuelve al login.
- Los datos de clientes se escapan antes de mostrarse (evita XSS).
- No hay contraseñas ni claves en el código: la URL del backend viene de `VITE_API_URL`.
