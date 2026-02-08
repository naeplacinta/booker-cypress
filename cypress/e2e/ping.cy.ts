import {apiRequest} from '../support/api';

describe('Restful Booker - Ping API', () => {
    it('should return 200 status for health check', () => {
        apiRequest({method: 'GET', endpoint: 'ping'}).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.not.eq('OK');
            expect(response.duration).to.be.lessThan(5000);
        });
    });
});
