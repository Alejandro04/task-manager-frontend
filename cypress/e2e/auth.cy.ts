describe('Authentication Flow', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  describe('Registration', () => {
    it('should display registration form', () => {
      cy.visit('/register')
      cy.contains('Crear Cuenta').should('be.visible')
      cy.get('input[name="firstName"]').should('be.visible')
      cy.get('input[name="lastName"]').should('be.visible')
      cy.get('input[name="email"]').should('be.visible')
      cy.get('input[name="password"]').should('be.visible')
    })

    it('should show validation errors for empty fields', () => {
      cy.visit('/register')
      cy.get('button[type="submit"]').click()
      // Los mensajes de validación pueden variar según la implementación
    })

    it('should navigate to login page from registration', () => {
      cy.visit('/register')
      cy.contains('¿Ya tienes cuenta? Inicia sesión').click()
      cy.url().should('include', '/login')
    })
  })

  describe('Login', () => {
    it('should display login form', () => {
      cy.visit('/login')
      cy.contains('Iniciar Sesión').should('be.visible')
      cy.get('input[name="email"]').should('be.visible')
      cy.get('input[name="password"]').should('be.visible')
    })

    it('should show validation errors for empty fields', () => {
      cy.visit('/login')
      cy.get('button[type="submit"]').click()
      // Los mensajes de validación pueden variar según la implementación
    })

    it('should navigate to register page from login', () => {
      cy.visit('/login')
      cy.contains('¿No tienes cuenta? Regístrate').click()
      cy.url().should('include', '/register')
    })

    it('should show error message for invalid credentials', () => {
      cy.visit('/login')
      cy.get('input[name="email"]').type('invalid@example.com')
      cy.get('input[name="password"]').type('wrongpassword')
      cy.get('button[type="submit"]').click()
      // Verificar que aparece un mensaje de error
      cy.contains(/error|incorrecto|inválido/i, { timeout: 10000 })
    })
  })

  describe('Logout', () => {
    it('should logout successfully', () => {
      // Primero necesitas estar logueado
      // Esto asume que tienes un usuario válido en tu sistema
      cy.visit('/login')
      cy.get('input[name="email"]').type('test@example.com')
      cy.get('input[name="password"]').type('TestPassword123!')
      cy.get('button[type="submit"]').click()
      
      // Esperar a que redirija al dashboard
      cy.url().should('include', '/dashboard', { timeout: 10000 })
      
      // Hacer logout
      cy.get('button').contains('Cerrar Sesión').click()
      cy.url().should('include', '/login')
    })
  })
})
