describe('Profile Form E2E', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('renders all fields and allows editing', () => {
    cy.get('input[name="name"]').should('exist');
    cy.get('input[name="email"]').should('exist');
    cy.get('input[name="phone"]').should('exist');
    cy.get('input[name="address"]').should('exist');

    cy.get('input[name="name"]').clear().type('John Doe');
    cy.get('input[name="email"]').clear().type('john@example.com');
    cy.get('input[name="phone"]').clear().type('+1234567890');
    cy.get('input[name="address"]').clear().type('123 Main St');

    cy.get('input[name="name"]').should('have.value', 'John Doe');
    cy.get('input[name="email"]').should('have.value', 'john@example.com');
    cy.get('input[name="phone"]').should('have.value', '+1234567890');
    cy.get('input[name="address"]').should('have.value', '123 Main St');
  });

  it('submits the form successfully', () => {
    cy.intercept(
      'PUT',
      'https://jsonplaceholder.typicode.com/users/1',
      {
        statusCode: 200,
        body: { success: true },
      }
    ).as('updateUser');

    cy.get('input[name="name"]').clear().type('Jane Doe');
    cy.get('input[name="email"]').clear().type('jane@example.com');
    cy.get('input[name="phone"]').clear().type('+9876543210');
    cy.get('input[name="address"]').clear().type('456 Elm St');

    cy.get('button[type="submit"]').click();

    cy.wait('@updateUser', { timeout: 10000 });

    cy.contains(/profile updated successfully/i).should('be.visible');
  });
});
