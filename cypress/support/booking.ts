import {apiRequest, QueryParams} from './api';
import {ApiResponse} from './api';
import * as auth from "../fixtures/test-data/auth.json";

export interface BookingDates {
    checkin: string;
    checkout: string;
}

export interface BookingData {
    firstname: string;
    lastname: string;
    totalprice: number;
    depositpaid: boolean;
    bookingdates: BookingDates;
    additionalneeds?: string;
}

/**
 * Creates a new booking.
 * @param bookingData - The booking data to create.
 * @param bookingData.firstname - Guest's first name.
 * @param bookingData.lastname - Guest's last name.
 * @param bookingData.totalprice - Total price of the booking.
 * @param bookingData.depositpaid - Whether the deposit has been paid.
 * @param bookingData.bookingdates - Check-in and check-out dates.
 * @param bookingData.additionalneeds - Optional additional needs (e.g., "Breakfast").
 * @returns Cypress chainable containing the API response with bookingid and booking details.
 */
export function createBooking(bookingData?: BookingData): Cypress.Chainable<ApiResponse> {
    return apiRequest({
        method: 'POST',
        endpoint: 'booking',
        body: bookingData,
    });
}

/**
 * Retrieves bookings, optionally filtered by parameters.
 * @param filter - Optional filter parameters (firstname, lastname, checkin, checkout).
 * @param logResponse - Whether to log the response. Defaults to Cypress.expose().logResponse.
 * @returns Cypress chainable containing the API response with an array of booking IDs.
 */
export function getBookings(filter?: QueryParams[], logResponse = Cypress.expose().logResponse): Cypress.Chainable<ApiResponse> {
    return apiRequest({
        method: 'GET',
        endpoint: 'booking',
        qs: filter ?? undefined,
    }, logResponse);
}

/**
 * Retrieves a single booking by its ID.
 * @param bookingId - The ID of the booking to retrieve.
 * @param logResponse - Whether to log the response. Defaults to Cypress.expose().logResponse.
 * @returns Cypress chainable containing the API response with booking details.
 */
export function getBookingDetails(bookingId: number, logResponse = Cypress.expose().logResponse): Cypress.Chainable<ApiResponse> {
    return apiRequest({
        method: 'GET',
        endpoint: `booking/${bookingId}`,
    }, logResponse);
}

/**
 * Updates an existing booking.
 * @param bookingId - The ID of the booking to update.
 * @param bookingData - The updated booking data.
 * @param authOptions - Authentication options for the request.
 * @param authOptions.cookie - Optional token cookie for authentication. If provided, takes precedence over authorization header.
 * @param authOptions.authorization - Optional authorization header value. Defaults to Basic auth from auth.json.
 * @returns Cypress chainable containing the API response with updated booking details.
 */
export function updateBooking(bookingId: number, bookingData?: BookingData, authOptions: {cookie?: string, authorization?: string} = {cookie: undefined, authorization: auth.authorization}): Cypress.Chainable<ApiResponse> {
    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    };

    if (authOptions.cookie) {
        headers['Cookie'] = `token=${authOptions.cookie}`;
    } else {
        headers['Authorization'] = authOptions.authorization;
    }

    return apiRequest({
        method: 'PUT',
        endpoint: `booking/${bookingId}`,
        headers,
        body: bookingData,
    });
}

/**
 * Partially updates an existing booking.
 * @param bookingId - The ID of the booking to update.
 * @param bookingData - The partial booking data to update (only fields to be changed).
 * @param authOptions - Authentication options for the request.
 * @param authOptions.cookie - Optional token cookie for authentication. If provided, takes precedence over authorization header.
 * @param authOptions.authorization - Optional authorization header value. Defaults to Basic auth from auth.json.
 * @returns Cypress chainable containing the API response with updated booking details.
 */
export function partialUpdateBooking(bookingId: number, bookingData?: Partial<BookingData> | any, authOptions: {cookie?: string, authorization?: string} = {cookie: undefined, authorization: auth.authorization}): Cypress.Chainable<ApiResponse> {
    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    };

    if (authOptions.cookie) {
        headers['Cookie'] = `token=${authOptions.cookie}`;
    } else {
        headers['Authorization'] = authOptions.authorization;
    }

    return apiRequest({
        method: 'PATCH',
        endpoint: `booking/${bookingId}`,
        headers,
        body: bookingData,
    });
}

/**
 * Deletes a booking by its ID.
 * @param bookingId - The ID of the booking to delete.
 * @param authOptions - Authentication options for the request.
 * @param authOptions.cookie - Optional token cookie for authentication. If provided, takes precedence over authorization header.
 * @param authOptions.authorization - Optional authorization header value. Defaults to Basic auth from auth.json.
 * @returns Cypress chainable containing the API response.
 */
export function deleteBooking(bookingId: number, authOptions: {cookie?: string, authorization?: string} = {cookie: undefined, authorization: auth.authorization}): Cypress.Chainable<ApiResponse> {
    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
    };

    if (authOptions.cookie) {
        headers['Cookie'] = `token=${authOptions.cookie}`;
    } else {
        headers['Authorization'] = authOptions.authorization;
    }

    return apiRequest({
        method: 'DELETE',
        endpoint: `booking/${bookingId}`,
        headers,
    });
}
