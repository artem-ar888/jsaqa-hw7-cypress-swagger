// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('createUser', (user) => {
  cy.request({
    method: 'POST',
    url: '/user',
    body: user,
  });
});

Cypress.Commands.add('deleteUser', (userName) => {
  cy.request({
    method: 'DELETE',
    url: `/user/${userName}`,
    failOnStatusCode: false,
  });
});

Cypress.Commands.add('getUser', (userName) => {
  cy.request({
    method: 'GET',
    url: `/user/${userName}`,
    failOnStatusCode: false,
  });
});

Cypress.Commands.add('updateUser', (userName, userUpdate) => {
  cy.request({
    method: 'PUT',
    url: `/user/${userName}`,
    body: userUpdate,
    // failOnStatusCode: false,
  });
});

Cypress.Commands.add(
  'generateUniqueUserName',
  (basePrefix = 'test_user_', attemps = 0) => {
    const uniqueUserName = `${basePrefix}${Date.now()}_${attemps}`;
    return cy.getUser(uniqueUserName).then((response) => {
      if (response.status === 404) {
        return uniqueUserName;
      } else {
        return cy.generateUniqueUserName(basePrefix, attemps + 1);
      }
    });
  },
);
