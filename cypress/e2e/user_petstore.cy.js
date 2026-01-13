describe('User creation', function () {
  beforeEach(function () {
    cy.fixture('users').then((users) => {
      this.user = users[2];
      this.userName = this.user.username;
      // this.userPassword = this.user.password;
    });
  });

  it('Successful user creation', function () {
    cy.createUser(this.user).then((response) => {
      cy.log(JSON.stringify(response.body));
      expect(response.status).to.eq(200);
    });

    cy.getUser(this.userName).then((response) => {
      cy.log('Status:', response.status);
      cy.log('Body:', JSON.stringify(response.body));
    });
  });

  afterEach(function () {
    cy.deleteUser(this.userName).then((response) => {
      cy.log('Status:', response.status);
      cy.log('Body:', JSON.stringify(response.body));
    });
    cy.getUser(this.userName).then((response) => {
      cy.log('Status:', response.status);
      cy.log('Body:', JSON.stringify(response.body));
    });
  });
});

describe('User updation', function () {
  beforeEach(function () {
    cy.fixture('users').then((users) => {
      this.user = users[1];
      this.userName = this.user.username;
      // this.userPassword = this.user.password;
      this.userUpdate = users[0];
    });
  });

  it('Successful user updation', function () {
    cy.createUser(this.user).as('createUser');

    cy.getUser(this.userName).then((response) => {
      cy.log('Create user:', JSON.stringify(response.body));
    });

    cy.updateUser(this.userName, this.userUpdate).then((response) => {
      cy.log(JSON.stringify(response.body));
      expect(response.status).to.eq(200);
      expect(response.body.type).to.eq('unknown');
    });

    cy.getUser(this.userName).then((response) => {
      cy.log('From Response body:', JSON.stringify(response.body));
      cy.log('From JSON file:', JSON.stringify(this.userUpdate));
      expect(response.body).to.deep.equal(this.userUpdate);
    });
  });

  afterEach(function () {
    cy.deleteUser(this.userName).then((response) => {
      cy.log('Status:', response.status);
      cy.log('Body:', JSON.stringify(response.body));
    });
    cy.getUser(this.userName).then((response) => {
      cy.log('Status:', response.status);
      cy.log('Body:', JSON.stringify(response.body));
    });
  });
});

describe('User deletion', function () {
  beforeEach(function () {
    cy.fixture('users').then((users) => {
      this.user = users[3];
      this.userName = this.user.username;
      // this.userPassword = this.user.password;
    });
  });

  it('Successful user deletion', function () {
    cy.createUser(this.user).as('createUser');

    cy.getUser(this.userName).then((response) => {
      cy.log('Status:', response.status);
      cy.log('Body:', JSON.stringify(response.body));
    });

    cy.deleteUser(this.userName).then((response) => {
      cy.log(JSON.stringify(response.body));
      expect(response.status).to.eq(200);
      expect(response.body.type).to.eq('unknown');
    });

    cy.getUser(this.userName).then((response) => {
      cy.log('Status:', response.status);
      cy.log('Body:', JSON.stringify(response.body));
      expect(response.status).to.eq(404);
    });
  });

  it('Unsuccessful attempt to delete non-existing user', function () {
    cy.generateUniqueUserName().then((uniqueUserName) => {
      // cy.log(uniqueUserName);
      cy.deleteUser(uniqueUserName).then((response) => {
        expect(response.status).to.eq(404);
      });
    });
  });
});
