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

// Overwrite cy.type ให้มี delay ทุกที่
Cypress.Commands.overwrite('type', (originalFn, subject, text, options = {}) => {
	return originalFn(subject, text, { ...options, delay: 100 });
});

// Overwrite cy.click ให้มี delay ทุกที่
Cypress.Commands.overwrite('click', (originalFn, subject, options = {}) => {
	return new Cypress.Promise((resolve) => {
		setTimeout(() => {
			resolve(originalFn(subject, options));
		}, 100); // delay 200ms
	});
});

// Overwrite cy.visit ให้มี delay ทุกที่
Cypress.Commands.overwrite('visit', (originalFn, url, options = {}) => {
	return new Cypress.Promise((resolve) => {
		setTimeout(() => {
			resolve(originalFn(url, options));
		}, 300); // delay 500ms
	});
});