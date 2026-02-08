import {apiRequest} from './api';
import {ApiResponse} from './api';

interface AuthCredentials {
    username?: string;
    password?: string;
}

export function authenticate(credentials: AuthCredentials): Cypress.Chainable<ApiResponse> {
    return apiRequest({
        method: 'POST',
        endpoint: 'auth',
        body: credentials,
    });
}
