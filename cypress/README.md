# Cypress E2E Testing

Este directorio contiene las pruebas end-to-end (e2e) para el Task Manager.

## Estructura

```
cypress/
├── e2e/                    # Archivos de pruebas
│   ├── auth.cy.ts         # Pruebas de autenticación
│   ├── dashboard.cy.ts    # Pruebas del dashboard
│   ├── navigation.cy.ts   # Pruebas de navegación
│   └── tasks.cy.ts        # Pruebas de gestión de tareas
├── fixtures/              # Datos de prueba
│   └── example.json       # Datos de ejemplo
└── support/               # Archivos de soporte
    ├── commands.ts        # Comandos personalizados
    └── e2e.ts            # Configuración de soporte

```

## Comandos Disponibles

### Ejecutar pruebas en modo interactivo
```bash
npm run test:e2e
```

### Ejecutar pruebas en modo headless
```bash
npm run test:e2e:headless
```

## Comandos Personalizados

### `cy.login(email, password)`
Inicia sesión con las credenciales proporcionadas.

```typescript
cy.login('test@example.com', 'TestPassword123!')
```

### `cy.register(firstName, lastName, email, password)`
Registra un nuevo usuario.

```typescript
cy.register('John', 'Doe', 'john@example.com', 'JohnPassword123!')
```

### `cy.logout()`
Cierra la sesión del usuario actual.

```typescript
cy.logout()
```

### `cy.createTask(title, description, priority)`
Crea una nueva tarea.

```typescript
cy.createTask('My Task', 'Task description', 'high')
```

## Fixtures

Los datos de prueba se encuentran en `cypress/fixtures/example.json` e incluyen:
- Usuarios de prueba
- Tareas de ejemplo

## Configuración

La configuración de Cypress se encuentra en `cypress.config.ts`:
- **baseUrl**: http://localhost:3000
- **viewport**: 1280x720
- **video**: Desactivado por defecto
- **screenshots**: Activado en caso de fallo

## Notas Importantes

1. **Credenciales de prueba**: Asegúrate de tener un usuario de prueba válido en tu sistema antes de ejecutar las pruebas. Las pruebas usan `test@example.com` / `TestPassword123!` por defecto.

2. **Servidor de desarrollo**: El servidor de Next.js debe estar corriendo en `http://localhost:3000` antes de ejecutar las pruebas.

3. **Tiempos de espera**: Algunas operaciones tienen timeouts aumentados para permitir que las operaciones asíncronas (como llamadas a la API) se completen.

4. **Selectores**: Las pruebas usan selectores basados en nombres de campos (`name="email"`), texto visible, y roles ARIA. Si cambias la UI, es posible que necesites actualizar los selectores.

## Mejores Prácticas

1. Usa los comandos personalizados cuando sea posible para mantener las pruebas DRY.
2. Mantén las pruebas independientes entre sí.
3. Usa fixtures para datos de prueba consistentes.
4. Añade timeouts apropiados para operaciones asíncronas.
5. Usa selectores estables (data-testid, roles ARIA) en lugar de selectores frágiles basados en estructura HTML.

## Troubleshooting

### Las pruebas fallan con timeout
- Verifica que el servidor de desarrollo esté corriendo
- Aumenta los timeouts en las pruebas si es necesario
- Verifica que la API backend esté disponible

### No encuentra elementos
- Verifica los selectores en el código
- Usa Cypress Test Runner para inspeccionar el DOM
- Añade esperas explícitas si los elementos se cargan dinámicamente

### Problemas de autenticación
- Verifica que las credenciales de prueba sean válidas
- Asegúrate de que Cognito esté configurado correctamente
- Revisa los logs del navegador en Cypress Test Runner
