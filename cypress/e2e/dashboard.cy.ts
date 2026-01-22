describe('Dashboard', () => {
  beforeEach(() => {
    // Nota: Esto asume que tienes un usuario válido
    // Deberás ajustar las credenciales según tu entorno
    cy.visit('/login')
    cy.get('input[name="email"]').type('test@example.com')
    cy.get('input[name="password"]').type('TestPassword123!')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/dashboard', { timeout: 10000 })
  })

  it('should display the dashboard page', () => {
    cy.contains('Mis Tareas').should('be.visible')
    cy.contains('Nueva Tarea').should('be.visible')
  })

  it('should display task statistics', () => {
    // Verificar que hay secciones de estadísticas
    cy.contains(/pendiente|en progreso|completada/i).should('be.visible')
  })

  it('should have a logout button', () => {
    cy.get('button').contains('Cerrar Sesión').should('be.visible')
  })
})
