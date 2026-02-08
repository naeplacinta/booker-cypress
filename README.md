# Restful Booker API Test Suite

Cypress API testing project for the [Restful Booker](https://restful-booker.herokuapp.com/) API.

## Prerequisites

- Node.js (v16 or higher)
- npm

## Installation

```bash
npm install
```

## Running Tests

### Run all tests in headless mode
```bash
npx cypress run
```

### Run tests with Cypress UI
```bash
npx cypress open
```

### Run specific test file
```bash
npx cypress run --spec "cypress/e2e/booking.cy.ts"
```

## Project Structure

```
cypress/
├── e2e/                    # Test files
│   ├── auth.cy.ts          # Authentication tests
│   ├── booking.cy.ts       # Booking CRUD tests
│   └── ping.cy.ts          # Health check tests
├── fixtures/
│   └── test-data/          # Test data files
│       ├── auth.json       # Authorization credentials
│       └── credentials.json # User credentials
├── reports/                # Mochawesome test reports
└── support/
    ├── api.ts              # Generic API request helper
    ├── auth.ts             # Authentication functions
    ├── booking.ts          # Booking API functions
    ├── commands.ts         # Custom Cypress commands
    └── index.ts            # Support file entry point
```

## API Functions

### Authentication (`support/auth.ts`)
- `authenticate(credentials)` - Get auth token

### Booking (`support/booking.ts`)
- `createBooking(bookingData)` - Create a new booking
- `getBookings(filter?, logResponse?)` - Get all bookings with optional filters
- `getBookingDetails(bookingId, logResponse?)` - Get booking by ID
- `updateBooking(bookingId, bookingData, authOptions?)` - Full update of a booking
- `partialUpdateBooking(bookingId, bookingData, authOptions?)` - Partial update of a booking
- `deleteBooking(bookingId, authOptions?)` - Delete a booking

## Test Coverage

### Auth Tests
- Successful authentication with valid credentials
- Failed authentication with invalid/missing credentials

### Booking Tests
- **Get Booking**: Get all bookings, get by ID, filter by name/date
- **Create Booking**: Valid data, invalid date range, empty body, missing fields
- **Update Booking**: Full update, invalid data, missing data
- **Partial Update**: Valid partial data, invalid fields
- **Delete Booking**: Valid/invalid booking ID with valid/invalid authorization and cookie auth

## Configuration

Configuration is in `cypress.config.ts`:

- **Base URL**: `https://restful-booker.herokuapp.com/`
- **Reporter**: Mochawesome with HTML reports in `cypress/reports/`

### Custom Config Options
- `logResponse` - Enable/disable API response logging (default: true)
- `checkAllBookingIds` - Validate all booking IDs in list responses (default: false)

## Test Reports

After running tests, HTML reports are generated in `cypress/reports/`. Open `index.html` to view the report.

## Technologies

- [Cypress](https://www.cypress.io/) v15.9.0
- [TypeScript](https://www.typescriptlang.org/) v5.9.3
- [Mochawesome Reporter](https://github.com/LironEr/cypress-mochawesome-reporter) v3.8.2
