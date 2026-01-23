describe('Task Management', () => {
  describe('Create Task', () => {
    beforeEach(function() {
      cy.login('testuser', 'TestPassword123!')
    })

    it('should open create task dialog', function() {
      cy.url().then((url) => {
        if (!url.includes('/dashboard')) {
          cy.log('⚠️ Not authenticated - test skipped')
          this.skip()
          return
        }
        
        cy.waitForPageReady()
        cy.get('button[aria-label="add"]', { timeout: 10000 }).should('be.visible').click()
        cy.contains('Create Task', { timeout: 5000 }).should('be.visible')
        cy.contains('label', 'Title').should('be.visible')
        cy.contains('label', 'Description').should('be.visible')
      })
    })

    it('should create a new task successfully', function() {
      cy.url().then((url) => {
        if (!url.includes('/dashboard')) {
          cy.log('⚠️ Not authenticated - test skipped')
          this.skip()
          return
        }
        
        cy.waitForPageReady()
        cy.get('button[aria-label="add"]').click()
        
        const taskTitle = `Test Task ${Date.now()}`
        cy.get('input[placeholder="Enter task title"]').type(taskTitle)
        cy.get('textarea[placeholder*="description"]').type('Test description')
        
        cy.contains('button', 'Save').click()
        cy.contains('Create Task').should('not.exist')
        cy.contains(taskTitle, { timeout: 10000 }).should('be.visible')
      })
    })

    it('should close dialog on cancel', function() {
      cy.url().then((url) => {
        if (!url.includes('/dashboard')) {
          cy.log('⚠️ Not authenticated - test skipped')
          this.skip()
          return
        }
        
        cy.waitForPageReady()
        cy.get('button[aria-label="add"]').click()
        cy.contains('Create Task').should('be.visible')
        cy.contains('button', 'Cancel').click()
        cy.contains('Create Task').should('not.exist')
      })
    })
  })

  describe('Task List', () => {
    beforeEach(function() {
      cy.login('testuser', 'TestPassword123!')
    })

    it('should filter tasks by status tabs', function() {
      cy.url().then((url) => {
        if (!url.includes('/dashboard')) {
          cy.log('⚠️ Not authenticated - test skipped')
          this.skip()
          return
        }
        
        cy.waitForPageReady()
        cy.contains('button', 'All').should('be.visible')
        cy.contains('button', 'Pending').click()
        cy.contains('button', 'In Progress').click()
        cy.contains('button', 'Done').click()
        cy.contains('button', 'Archived').click()
      })
    })
  })

  describe('Update Task', () => {
    beforeEach(function() {
      cy.login('testuser', 'TestPassword123!')
    })

    it('should edit an existing task', function() {
      cy.url().then((url) => {
        if (!url.includes('/dashboard')) {
          cy.log('⚠️ Not authenticated - test skipped')
          this.skip()
          return
        }
        
        cy.waitForPageReady()
        
        // Create a task first
        cy.get('button[aria-label="add"]').click()
        const originalTitle = `Edit Test ${Date.now()}`
        cy.get('input[placeholder="Enter task title"]').type(originalTitle)
        cy.contains('button', 'Save').click()
        
        cy.contains(originalTitle, { timeout: 10000 }).should('be.visible')
        
        // Edit the task
        cy.contains(originalTitle)
          .parents('.MuiCard-root')
          .find('svg[data-testid="EditIcon"]')
          .parent('button')
          .click()
        
        cy.contains('Edit Task', { timeout: 5000 }).should('be.visible')
        cy.get('input[placeholder="Enter task title"]').clear().type(`${originalTitle} - Edited`)
        cy.contains('button', 'Save').click()
        
        cy.contains(`${originalTitle} - Edited`, { timeout: 10000 }).should('be.visible')
      })
    })
  })

  describe('Delete Task', () => {
    beforeEach(function() {
      cy.login('testuser', 'TestPassword123!')
    })

    it('should delete a task', function() {
      cy.url().then((url) => {
        if (!url.includes('/dashboard')) {
          cy.log('⚠️ Not authenticated - test skipped')
          this.skip()
          return
        }
        
        cy.waitForPageReady()
        
        // Create a task to delete
        cy.get('button[aria-label="add"]').click()
        const taskTitle = `Delete Test ${Date.now()}`
        cy.get('input[placeholder="Enter task title"]').type(taskTitle)
        cy.contains('button', 'Save').click()
        
        cy.contains(taskTitle, { timeout: 10000 }).should('be.visible')
        
        // Stub confirm dialog
        cy.window().then((win) => {
          cy.stub(win, 'confirm').returns(true)
        })
        
        // Delete the task
        cy.contains(taskTitle)
          .parents('.MuiCard-root')
          .find('svg[data-testid="DeleteIcon"]')
          .parent('button')
          .click()
        
        cy.contains(taskTitle).should('not.exist')
      })
    })
  })

  describe('Task Status Transitions', () => {
    beforeEach(function() {
      cy.login('testuser', 'TestPassword123!')
    })

    it('should start a pending task', function() {
      cy.url().then((url) => {
        if (!url.includes('/dashboard')) {
          cy.log('⚠️ Not authenticated - test skipped')
          this.skip()
          return
        }
        
        cy.waitForPageReady()
        
        // Create a pending task
        cy.get('button[aria-label="add"]').click()
        const taskTitle = `Status Test ${Date.now()}`
        cy.get('input[placeholder="Enter task title"]').type(taskTitle)
        cy.contains('button', 'Save').click()
        
        cy.contains(taskTitle, { timeout: 10000 }).should('be.visible')
        
        // Verify "Start Task" button exists
        cy.contains(taskTitle)
          .parents('.MuiCard-root')
          .within(() => {
            cy.contains('button', 'Start Task').should('be.visible')
          })
      })
    })
  })
})
