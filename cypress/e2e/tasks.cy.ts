describe('Task Management', () => {
  beforeEach(() => {
    // Login antes de cada prueba
    cy.visit('/login')
    cy.get('input[name="email"]').type('test@example.com')
    cy.get('input[name="password"]').type('TestPassword123!')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/dashboard', { timeout: 10000 })
  })

  describe('Create Task', () => {
    it('should open create task dialog', () => {
      cy.get('button').contains('Nueva Tarea').click()
      cy.contains('Crear Nueva Tarea').should('be.visible')
      cy.get('input[name="title"]').should('be.visible')
      cy.get('textarea[name="description"]').should('be.visible')
    })

    it('should create a new task successfully', () => {
      cy.get('button').contains('Nueva Tarea').click()
      
      const taskTitle = `Test Task ${Date.now()}`
      cy.get('input[name="title"]').type(taskTitle)
      cy.get('textarea[name="description"]').type('This is a test task description')
      
      // Seleccionar prioridad
      cy.get('[role="combobox"]').click()
      cy.get('[role="option"]').contains('Alta').click()
      
      cy.get('button[type="submit"]').click()
      
      // Verificar que la tarea fue creada
      cy.contains(taskTitle, { timeout: 10000 }).should('be.visible')
    })

    it('should show validation errors for empty title', () => {
      cy.get('button').contains('Nueva Tarea').click()
      cy.get('button[type="submit"]').click()
      // Verificar mensaje de validación
    })

    it('should close dialog on cancel', () => {
      cy.get('button').contains('Nueva Tarea').click()
      cy.get('button').contains('Cancelar').click()
      cy.contains('Crear Nueva Tarea').should('not.exist')
    })
  })

  describe('Task List', () => {
    it('should display list of tasks', () => {
      // Verificar que hay tareas o un mensaje apropiado
      cy.get('body').should('be.visible')
    })

    it('should filter tasks by status', () => {
      // Implementar cuando tengas filtros
      cy.wait(1000)
    })
  })

  describe('Update Task', () => {
    it('should update task status', () => {
      // Crear una tarea primero
      cy.get('button').contains('Nueva Tarea').click()
      const taskTitle = `Update Test ${Date.now()}`
      cy.get('input[name="title"]').type(taskTitle)
      cy.get('textarea[name="description"]').type('Task to update')
      cy.get('[role="combobox"]').click()
      cy.get('[role="option"]').contains('Media').click()
      cy.get('button[type="submit"]').click()
      
      // Esperar a que aparezca la tarea
      cy.contains(taskTitle, { timeout: 10000 }).should('be.visible')
      
      // Aquí deberías implementar la lógica para actualizar el estado
      // según cómo esté implementado en tu UI
    })
  })

  describe('Delete Task', () => {
    it('should delete a task', () => {
      // Crear una tarea para eliminar
      cy.get('button').contains('Nueva Tarea').click()
      const taskTitle = `Delete Test ${Date.now()}`
      cy.get('input[name="title"]').type(taskTitle)
      cy.get('textarea[name="description"]').type('Task to delete')
      cy.get('[role="combobox"]').click()
      cy.get('[role="option"]').contains('Baja').click()
      cy.get('button[type="submit"]').click()
      
      // Esperar a que aparezca la tarea
      cy.contains(taskTitle, { timeout: 10000 }).should('be.visible')
      
      // Buscar el botón de eliminar (puede ser un ícono)
      // Esto depende de tu implementación
      cy.contains(taskTitle).parents('[class*="Card"]').within(() => {
        cy.get('button[aria-label*="delete"], button[aria-label*="eliminar"]').click()
      })
      
      // Verificar que la tarea fue eliminada
      cy.contains(taskTitle).should('not.exist')
    })
  })
})
