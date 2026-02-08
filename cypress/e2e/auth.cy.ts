import {authenticate} from '../support/auth';
import * as credentials from '../fixtures/test-data/credentials.json';

describe('Restful Booker - Auth API', () => {
    const validCredentials = credentials.valid;
    const invalidCredentials = credentials.invalid;
    it('should return 200 status with valid credentials', () => {
        authenticate(validCredentials).then((response) => {
            expect(response.status).to.eq(200);
        });
    });

    it('should return a token with valid credentials', () => {
        authenticate(validCredentials).then((response) => {
            expect(response.body).to.have.property('token');
            expect(response.body.token).to.be.a('string');
            expect(response.body.token).to.not.be.empty;
        });
    });

    [
        {name: 'invalid credentials', credentials: invalidCredentials},
        {name: 'missing credentials', credentials: {}},
    ].forEach(({name, credentials}) => {
        it(`should return error with ${name}`, () => {
            authenticate(credentials).then((response) => {
                expect(response.status === 400 && response.body.reason === 'Bad credentials', `Status code ${response.status} is not 400 or reason ${response.body.reason} is not "Bad credentials"`).to.be.true;
            });
        });
    });
});
