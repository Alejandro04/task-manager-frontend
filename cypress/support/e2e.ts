// ***********************************************************
// This support file is processed and loaded automatically before your test files.
//
// You can change the location of this file or turn off loading support files
// with the 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

// Alternatively you can use CommonJS syntax:
// require('./commands')

// Handle uncaught exceptions to prevent test failures from application errors
Cypress.on('uncaught:exception', (err, runnable) => {
  // Returning false here prevents Cypress from failing the test
  // Only ignore specific errors related to null document
  if (err.message.includes('Cannot read properties of null')) {
    return false
  }
  if (err.message.includes('reading \'document\'')) {
    return false
  }
  // Let other errors fail the test
  return true
})
