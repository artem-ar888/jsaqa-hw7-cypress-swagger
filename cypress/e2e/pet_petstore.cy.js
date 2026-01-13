describe('Petstore API tests - pet', function () {
  before(function () {
    cy.fixture('pet').then((pet) => {
      this.pet = pet;
    });
  });

  it('Petstore API test', function () {
    cy.request({
      method: 'POST',
      url: '/pet',
      body: this.pet,
    }).then((response) => {
      cy.log(JSON.stringify(response.body));
      expect(response.status).to.eq(200);
    });
  });
});
