# Sistema de Gestión de Productos y Pedidos

Este es el mini-proyecto del Módulo II del curso de Express.js con TypeScript. La idea era ir metiendo cada concepto de TypeScript (tipos, interfaces, uniones, narrowing, enums, generics) directo sobre un proyecto real, en vez de verlo todo suelto y sin contexto. Terminó siendo un sistema chiquito que simula el catálogo de productos y el armado de un pedido de una tienda.

## Con qué está hecho

- Node.js + TypeScript
- tsx para correr los `.ts` directo en desarrollo sin tener que compilar cada vez
- npm

## Cómo está organizado

```
src/
├── models/       # Los "moldes" de los datos: Product, Customer, Order
├── services/     # La lógica de negocio (buscar productos, calcular totales, actualizar stock)
├── types/        # ServiceResponse<T>, la respuesta genérica que reutilizo en todo
└── index.ts      # El punto de entrada, aquí es donde arma un pedido de ejemplo y lo muestra
```

## Para correrlo

Primero instala las dependencias:
```bash
npm install
```

Para verificar que los tipos estén bien (sin generar nada, solo chequea):
```bash
npm run typecheck
```

Para correrlo en modo desarrollo, directo desde el `.ts`:
```bash
npm run start
```

Para compilar a JavaScript de verdad:
```bash
npm run build
```

Para correr ya el JavaScript compilado (lo que quedó en `dist/`):
```bash
npm run serve
```

Y si quieres el combo completo (typecheck + build) de una sola vez:
```bash
npm run check
```

## Qué hace exactamente

Cuando lo corres, arma un catálogo con 3 productos (Laptop, Monitor, Mouse), crea un cliente, revisa que haya stock suficiente antes de meter cosas al pedido, calcula el total automáticamente, y te muestra todo envuelto en una respuesta tipo `ServiceResponse<Order>` (que es genérica, la misma estructura la reutilizo para el catálogo también). De paso deja ver otras cositas que fui armando en el camino: filtrar solo los productos disponibles, buscar por nombre sin importar mayúsculas/minúsculas, actualizar el stock después de una venta, y un manejo seguro de identificadores que pueden ser número o texto.

## Nota

Este proyecto es la base para el Módulo III, donde esto mismo se conecta con Express.js para exponerlo como una API real.

## Autor

Hainer  Castellano — Tecnólogo en Análisis y Desarrollo de Software (SENA)