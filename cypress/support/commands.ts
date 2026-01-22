/// <reference types="cypress" />

// ***********************************************
// Custom commands for the Task Manager application
// ***********************************************

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to login with email and password
       * @example cy.login('user@example.com', 'password123')
       */
      login(email: string, password: string): Chainable<void>
      
      /**
       * Custom command to register a new user
       * @example cy.register('John', 'Doe', 'user@example.com', 'password123')
       */
      register(firstName: string, lastName: string, email: string, password: string): Chainable<void>
      
      /**
       * Custom command to logout
       * @example cy.logout()
       */
      logout(): Chainable<void>
      
      /**
       * Custom command to create a task
       * @example cy.createTask('My Task', 'Task description', 'high')
       */
      createTask(title: string, description: string, priority: string): Chainable<void>
    }
  }
}

// Login command
Cypress.Commands.add('login', (email: string, password: string) => {
  cy.visit('/login')
  cy.get('input[name="email"]').type(email)
  cy.get('input[name="password"]').type(password)
  cy.get('button[type="submit"]').click()
  cy.url().should('include', '/dashboard')
})

// Register command
Cypress.Commands.add('register', (firstName: string, lastName: string, email: string, password: string) => {
  cy.visit('/register')
  cy.get('input[name="firstName"]').type(firstName)
  cy.get('input[name="lastName"]').type(lastName)
  cy.get('input[name="email"]').type(email)
  cy.get('input[name="password"]').type(password)
  cy.get('button[type="submit"]').click()
})

// Logout command
Cypress.Commands.add('logout', () => {
  cy.get('button').contains('Cerrar Sesión').click()
  cy.url().should('include', '/login')
})

// Create task command
Cypress.Commands.add('createTask', (title: string, description: string, priority: string) => {
  cy.get('button').contains('Nueva Tarea').click()
  cy.get('input[name="title"]').type(title)
  cy.get('textarea[name="description"]').type(description)
  cy.get('[role="combobox"]').click()
  cy.get('[role="option"]').contains(priority).click()
  cy.get('button[type="submit"]').click()
})

export {}
