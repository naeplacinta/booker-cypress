export interface QueryParams {
    [key: string]: string | number | boolean | undefined;
}

interface RequestOptions {
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    endpoint: string;
    headers?: Record<string, string>;
    body?: Record<string, any>;
    qs?: QueryParams[];
}

export interface ApiResponse {
    status: number;
    body: any;
    duration: number;
}

/**
 * Makes an API request to the configured base URL.
 * @param options - The request configuration options.
 * @param options.method - HTTP method (GET, POST, PUT, PATCH, DELETE).
 * @param options.endpoint - API endpoint path to append to the base URL.
 * @param options.headers - Optional request headers. Defaults to Content-Type: application/json.
 * @param options.body - Optional request body for POST/PUT/PATCH requests.
 * @param options.qs - Optional query string parameters.
 * @param logResponse - Whether to log the response. Defaults to Cypress.expose().logResponse.
 * @returns Cypress chainable containing the API response with status, body, and duration.
 */
export function apiRequest(options: RequestOptions, logResponse: boolean = Cypress.expose().logResponse): Cypress.Chainable<ApiResponse> {
    let output: ApiResponse;
    return cy.request({
        method: options.method,
        url: `${Cypress.config().baseUrl}${options.endpoint}`,
        headers: options.headers ?? {'Content-Type': 'application/json'},
        body: options.body,
        qs: options.qs,
        failOnStatusCode: false,
    }).then(response => {
        output = {
            status: response.status,
            body: response.body,
            duration: response.duration
        };
        if (logResponse) {
            cy.log(`${options.method} request to ${options.endpoint} endpoint has responded with ${JSON.stringify(output, null, 2)}`);
            cy.addTestContext({
                title: `${options.method} request to ${options.endpoint} endpoint has responded with`,
                value: output
            });
        }
    }).then(() => {
        return output;
    });
}
