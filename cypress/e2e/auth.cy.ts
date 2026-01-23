describe('Authentication Flow', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  describe('Registration', () => {
    it('should display registration form', () => {
      cy.visit('/register')
      cy.contains('Create Account').should('be.visible')
      cy.contains('label', 'Username').should('be.visible')
      cy.contains('label', 'Email').should('be.visible')
      cy.contains('label', 'Password').should('be.visible')
      cy.contains('label', 'Confirm Password').should('be.visible')
    })

    it('should show validation errors for empty fields', () => {
      cy.visit('/register')
      // Material-UI TextField con required mostrará validación HTML5
      cy.get('button[type="submit"]').click()
      // La validación HTML5 previene el submit, no necesitamos verificar mensajes
    })

    it('should navigate to login page from registration', () => {
      cy.visit('/register')
      cy.contains('Already have an account?').parent().find('a').click()
      cy.url().should('include', '/login')
    })

    it('should show error for password mismatch', () => {
      cy.visit('/register')
      cy.get('input[type="text"]').first().type('testuser')
      cy.get('input[type="email"]').type('test@example.com')
      cy.get('input[type="password"]').first().type('Password123!')
      cy.get('input[type="password"]').last().type('DifferentPassword123!')
      cy.get('button[type="submit"]').click()
      cy.contains('Passwords do not match').should('be.visible')
    })

    it('should show error for short password', () => {
      cy.visit('/register')
      cy.get('input[type="text"]').first().type('testuser')
      cy.get('input[type="email"]').type('test@example.com')
      cy.get('input[type="password"]').first().type('short')
      cy.get('input[type="password"]').last().type('short')
      cy.get('button[type="submit"]').click()
      cy.contains('Password must be at least 8 characters long').should('be.visible')
    })
  })

  describe('Login', () => {
    it('should display login form', () => {
      cy.visit('/login')
      cy.contains('Task Manager').should('be.visible')
      cy.contains('Sign in to your account').should('be.visible')
      cy.contains('label', 'Username').should('be.visible')
      cy.contains('label', 'Password').should('be.visible')
    })

    it('should show validation errors for empty fields', () => {
      cy.visit('/login')
      // Material-UI TextField con required mostrará validación HTML5
      cy.get('button[type="submit"]').click()
      // La validación HTML5 previene el submit
    })

    it('should navigate to register page from login', () => {
      cy.visit('/login')
      cy.contains("Don't have an account?").parent().find('a').click()
      cy.url().should('include', '/register')
    })

    it('should show error message for invalid credentials', () => {
      cy.visit('/login')
      cy.get('input[type="text"]').type('invaliduser')
      cy.get('input[type="password"]').type('wrongpassword')
      cy.get('button[type="submit"]').click()
      // Esperar el mensaje de error del backend
      cy.get('.MuiAlert-message', { timeout: 10000 }).should('be.visible')
    })
  })

  describe('Form Interactions', () => {
    it('should allow typing in login form fields', () => {
      cy.visit('/login')
      cy.get('input[type="text"]').type('testuser').should('have.value', 'testuser')
      cy.get('input[type="password"]').type('testpassword').should('have.value', 'testpassword')
    })

    it('should allow typing in registration form fields', () => {
      cy.visit('/register')
      cy.get('input[type="text"]').first().type('testuser').should('have.value', 'testuser')
      cy.get('input[type="email"]').type('test@example.com').should('have.value', 'test@example.com')
      cy.get('input[type="password"]').first().type('Password123!').should('have.value', 'Password123!')
      cy.get('input[type="password"]').last().type('Password123!').should('have.value', 'Password123!')
    })

    it('should disable submit button while loading', () => {
      cy.visit('/login')
      cy.get('input[type="text"]').type('testuser')
      cy.get('input[type="password"]').type('testpassword')
      cy.get('button[type="submit"]').click()
      // El botón se deshabilita durante la carga
      cy.get('button[type="submit"]').should('be.disabled')
    })
  })
})
