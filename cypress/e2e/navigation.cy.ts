describe('Navigation', () => {
  it('should redirect to login when accessing protected routes without auth', () => {
    cy.visit('/dashboard')
    cy.url().should('include', '/login')
  })

  it('should navigate from home to login', () => {
    cy.visit('/')
    cy.contains('Iniciar Sesión').click()
    cy.url().should('include', '/login')
  })

  it('should navigate from home to register', () => {
    cy.visit('/')
    cy.contains('Registrarse').click()
    cy.url().should('include', '/register')
  })

  it('should navigate between login and register', () => {
    cy.visit('/login')
    cy.contains('¿No tienes cuenta? Regístrate').click()
    cy.url().should('include', '/register')
    
    cy.contains('¿Ya tienes cuenta? Inicia sesión').click()
    cy.url().should('include', '/login')
  })
})
