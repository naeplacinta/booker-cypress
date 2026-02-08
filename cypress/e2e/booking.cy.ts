import {apiRequest} from '../support/api';
import * as credentials from '../fixtures/test-data/credentials.json';
import {createBooking, deleteBooking, getBookingDetails, getBookings, updateBooking, partialUpdateBooking} from "../support/booking";
import {authenticate} from "../support/auth";
import * as auth from '../fixtures/test-data/auth.json';

describe('Restful Booker - Booking API', () => {
    const validCredentials = credentials.valid;
    const validBookingId = 10;
    const invalidBookingId = 9999;
    const validFirstName = 'John';
    const invalidFirstName = 'Nae';
    const validLastName = 'Ericsson';
    const invalidLastName = 'Tester';
    const validCheckinDate = '2025-01-31';
    const validCheckoutDate = '2026-12-31';
    const invalidDate = 'invalid-date';
    const newBookingRequestBody = {
        firstname : "True",
        lastname : "Styler",
        totalprice : 111,
        depositpaid : true,
        bookingdates : {
            checkin : "2026-10-01",
            checkout : "2026-10-10"
        },
        additionalneeds : "Breakfast"
    };

    context('Get booking', () => {
        it('get all booking IDs', () => {
            getBookings().then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body).to.be.an('array');
                Cypress.expose().checkAllBookingIds && response.body.forEach((booking: any) => {
                    expect(booking).to.have.property('bookingid');
                    expect(booking.bookingid).to.be.a('number');
                });
            });
        });

        it(`get booking details for a valid booking ID = ${validBookingId}`, () => {
            apiRequest({
                method: 'GET',
                endpoint: `booking/${validBookingId}`,
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body).to.have.property('firstname');
                expect(response.body).to.have.property('lastname');
                expect(response.body).to.have.property('totalprice');
                expect(response.body).to.have.property('depositpaid');
                expect(response.body).to.have.property('bookingdates');
                expect(response.body.bookingdates).to.have.property('checkin');
                expect(response.body.bookingdates).to.have.property('checkout');
                expect(response.body).to.have.property('additionalneeds');
            });
        });

        it(`return 404 status for an invalid booking ID ${invalidBookingId}`, () => {
            apiRequest({
                method: 'GET',
                endpoint: `booking/${invalidBookingId}`,
            }).then((response) => {
                expect(response.status).to.eq(404);
                expect(response.body).to.eq('Not Found');
            });
        });

        [
            {
                valid: "first",
                name: validFirstName
            },
            {
                valid: "last",
                name: validLastName
            }
        ].forEach(data => {
            it(`filter bookings by valid ${data.valid}name = ${data.name}`, () => {
                getBookings(data.valid === "first" ? [{firstname: data.name}] : [{lastname: data.name}], false).then((response) => {
                    expect(response.status).to.eq(200);
                    expect(response.body).to.be.an('array');
                    expect(response.body.length).to.be.greaterThan(0);
                    response.body.forEach((booking: any) => {
                        expect(booking).to.have.property('bookingid');
                        expect(booking.bookingid).to.be.a('number');
                        getBookingDetails(booking.bookingid, false).then((bookingDetails) => {
                            expect(data.valid === "first" ? bookingDetails.body.firstname : bookingDetails.body.lastname).to.eq(data.name);
                        });
                    });
                });
            });
        });

        [
            {
                invalid: "first",
                name: invalidFirstName
            },
            {
                invalid: "last",
                name: invalidLastName
            }
        ].forEach(data => {
            it(`filter bookings by invalid ${data.invalid}name = ${data.name}`, () => {
                getBookings(data.invalid === "first" ? [{firstname: data.name}] : [{lastname: data.name}]).then((response) => {
                    expect(response.status).to.eq(200);
                    expect(response.body).to.be.an('array');
                    expect(response.body.length).to.be.eq(0);
                });
            });
        });

        [
            {
                valid: "checkin",
                date: validCheckinDate
            },
            {
                valid: "checkout",
                date: validCheckoutDate
            }
        ].forEach(data => {
            it(`filter bookings by valid ${data.valid} date`, () => {
                getBookings(data.valid === "checkin"? [{checkin: validCheckinDate}]: [{checkout: validCheckoutDate}], false).then((response) => {
                    expect(response.status).to.eq(200);
                    expect(response.body).to.be.an('array');
                    expect(response.body.length).to.be.greaterThan(0);
                    response.body.forEach((booking: any) => {
                        expect(booking).to.have.property('bookingid');
                        expect(booking.bookingid).to.be.a('number');
                        getBookingDetails(booking.bookingid, false).then((bookingDetails) => {
                            const returnedDate = new Date(data.valid === "checkin"? bookingDetails.body.bookingdates.checkin: bookingDetails.body.bookingdates.checkout);
                            const expectedDate = new Date(data.valid === "checkin"? validCheckinDate: validCheckoutDate);
                            expect(returnedDate.getTime()).to.be.gte(expectedDate.getTime());
                        });
                    });
                });
            });
        });

        [
            "checkin",
            "checkout"
        ].forEach(date => {
            it(`filter bookings by invalid ${date} date`, () => {
                getBookings(date === "checkin"? [{checkin: invalidDate}]: [{checkout: invalidDate}]).then((response) => {
                    expect(response.status).to.eq(400);
                    expect(response.body).to.be.eq('Bad Request');
                });
            });
        });
    });

    context('Create booking', () => {
        let bookingId = undefined;
        it('create a new booking with valid data', () => {
            createBooking(newBookingRequestBody).then((response) => {
                bookingId = response.body.bookingid?? undefined;
                expect(response.status).to.eq(200);
                expect(response.body).to.have.property('bookingid');
                expect(response.body.bookingid).to.be.a('number');
                expect(response.body).to.have.property('booking');
                expect(response.body.booking).to.deep.eq(newBookingRequestBody);
            });
        });

        it('create a new booking with invalid date range', () => {
            newBookingRequestBody.bookingdates.checkin = '2026-11-01';
            createBooking(newBookingRequestBody).then((response) => {
                bookingId = response.body.bookingid?? undefined;
                expect(response.status).to.eq(400);
                expect(response.body).to.eq('Bad Request');
                expect(response.body).to.have.not.property('bookingid');
            });
        });

        it('create a new booking with a missing name', () => {
            delete newBookingRequestBody.firstname;
            createBooking(newBookingRequestBody).then((response) => {
                bookingId = response.body.bookingid?? undefined;
                expect(response.status).to.eq(400);
                expect(response.body).to.eq('Bad Request');
                expect(response.body).to.have.not.property('bookingid');
            });
        });

        it('create a new booking with an empty request body', () => {
            createBooking().then((response) => {
                bookingId = response.body.bookingid?? undefined;
                expect(response.status).to.eq(400);
                expect(response.body).to.eq('Bad Request');
                expect(response.body).to.have.not.property('bookingid');
            });
        });

        afterEach(() => {
            bookingId && deleteBooking(bookingId);
        });
    });

    context('Update booking', () => {
        let bookingId = undefined;

        beforeEach(() => {
            createBooking(newBookingRequestBody).then((response) => {
                bookingId = response.body.bookingid ?? undefined;
            });
        });

        it('update a booking with valid data', () => {
            newBookingRequestBody.firstname = "updatedTrue";
            updateBooking(bookingId, newBookingRequestBody).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body).to.deep.eq(newBookingRequestBody);
            });
        });

        it('update a booking with invalid data', () => {
            delete newBookingRequestBody.firstname;
            updateBooking(bookingId, newBookingRequestBody).then((response) => {
                expect(response.status).to.eq(400);
                expect(response.body).to.eq('Bad Request');
            });
        });

        it('update a booking with missing data', () => {
            updateBooking(bookingId).then((response) => {
                expect(response.status).to.eq(400);
                expect(response.body).to.eq('Bad Request');
            });
        });

        it('partial update a booking with valid data', () => {
            const updatedFirstName = {firstname: "updatedTrue"};
            const updatedBooking = {...newBookingRequestBody, ...updatedFirstName};
            console.log('updatedBooking = ' + JSON.stringify(updatedBooking));
            partialUpdateBooking(bookingId, updatedFirstName).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body).to.deep.eq(updatedBooking);
            });
        });

        it('partial update a booking with invalid data', () => {
            const noName = {noname: "updatedTrue"};
            partialUpdateBooking(bookingId, noName).then((response) => {
                expect(response.status).to.eq(400);
                expect(response.body).to.eq('Bad Request');
            });
        });

        afterEach(() => {
            bookingId && deleteBooking(bookingId);
        });
    });

    context.only('Delete booking', () => {
        let validToken: string;

        before(() => {
            authenticate(validCredentials).then((response) => {
                validToken = response.body.token;
            });
        });

        [
            {authType: 'authorization', valid: true, expectedStatus: 404},
            {authType: 'authorization', valid: false, expectedStatus: 401},
            {authType: 'cookie', valid: true, expectedStatus: 404},
            {authType: 'cookie', valid: false, expectedStatus: 401},
        ].forEach(({authType, valid, expectedStatus}) => {
            it(`delete invalid booking id using ${valid ? 'valid' : 'invalid'} ${authType}`, () => {
                const authOptions = authType === 'cookie'
                    ? {cookie: valid ? validToken : 'invalidtoken123'}
                    : {authorization: valid ? auth.authorization : 'Basic aW52YWxpZDppbnZhbGlk'};
                deleteBooking(invalidBookingId, authOptions).then((response) => {
                    expect(response.status).to.eq(expectedStatus);
                });
            });
        });
    });
});
