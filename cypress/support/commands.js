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

import loginPage from "../pages/loginPage"

// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add("login",(username,password)=>{
    loginPage.login(username,password)
})
Cypress.Commands.add("getAuthToken",()=>{
    return cy.fixture("authData").then((authData)=>{
       return  cy.request({method:"POST",
                    url:`${Cypress.env('apiBaseUrl')}/auth`,
                    body:authData
        }).then((response)=>{
            expect(response.status).to.eq(200);

            Cypress.env('authToken', response.body.token);
            cy.log(response.body.token);
        })
    })
})