/// <reference types="cypress" />

// ***********************************************
// Custom commands for the Task Manager application
// ***********************************************

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to login with username and password
       * @example cy.login('testuser', 'password123')
       */
      login(username: string, password: string): Chainable<void>
      
      /**
       * Custom command to safely wait for page to be ready
       * @example cy.waitForPageReady()
       */
      waitForPageReady(): Chainable<void>
      
      /**
       * Custom command to logout
       * @example cy.logout()
       */
      logout(): Chainable<void>
    }
  }
}

// Wait for page to be ready
Cypress.Commands.add('waitForPageReady', () => {
  cy.window().should('exist')
  cy.document().should('exist')
  cy.get('body').should('be.visible')
})

// Login command - updated to match actual implementation
Cypress.Commands.add('login', (username: string, password: string) => {
  cy.clearCookies()
  cy.clearLocalStorage()
  cy.visit('/login', { timeout: 10000 })
  cy.waitForPageReady()
  
  cy.get('input[type="text"]', { timeout: 10000 }).should('be.visible').type(username)
  cy.get('input[type="password"]').should('be.visible').type(password)
  cy.get('button[type="submit"]').click()
  
  // Wait for either dashboard or login (in case of wrong credentials)
  cy.url({ timeout: 15000 }).should('satisfy', (url: string) => {
    return url.includes('/dashboard') || url.includes('/login')
  })
})

// Logout command - updated to match actual implementation
Cypress.Commands.add('logout', () => {
  cy.get('svg[data-testid="LogoutIcon"]').parent('button').click()
  cy.url({ timeout: 10000 }).should('include', '/login')
})

export {}
