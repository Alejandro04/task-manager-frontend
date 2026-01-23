describe('Navigation', () => {
  beforeEach(() => {
    // Clear any existing session before each test
    cy.clearCookies()
    cy.clearLocalStorage()
  })

  it('should redirect to login when accessing protected routes without auth', () => {
    cy.visit('/dashboard')
    cy.url({ timeout: 10000 }).should('include', '/login')
  })

  it('should navigate from home to login when not authenticated', () => {
    cy.visit('/')
    // Home page redirects to login when not authenticated
    cy.url({ timeout: 10000 }).should('include', '/login')
  })

  it('should navigate from home to register', () => {
    // Start at login (since home redirects there)
    cy.visit('/')
    cy.url({ timeout: 10000 }).should('include', '/login')
    
    // Click on the register link
    cy.contains("Don't have an account?").parent().find('a').click()
    cy.url().should('include', '/register')
  })

  it('should navigate between login and register', () => {
    cy.visit('/login')
    cy.url().should('include', '/login')
    
    // Navigate to register
    cy.contains("Don't have an account?").parent().find('a').click()
    cy.url().should('include', '/register')
    
    // Navigate back to login
    cy.contains('Already have an account?').parent().find('a').click()
    cy.url().should('include', '/login')
  })

  it('should directly access login page', () => {
    cy.visit('/login')
    cy.contains('Task Manager').should('be.visible')
    cy.contains('Sign in to your account').should('be.visible')
  })

  it('should directly access register page', () => {
    cy.visit('/register')
    cy.contains('Create Account').should('be.visible')
    cy.contains('Sign up for a new account').should('be.visible')
  })

  it('should have proper page titles and headers', () => {
    // Check login page
    cy.visit('/login')
    cy.contains('h1', 'Task Manager').should('be.visible')
    
    // Check register page
    cy.visit('/register')
    cy.contains('h1', 'Create Account').should('be.visible')
  })
})
