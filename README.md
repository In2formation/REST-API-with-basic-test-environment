# Car Value API & Test Suite

A RESTful API project showcasing test-driven development (TDD) practices with a focus on the **Car Value API** implementation and comprehensive test environment setup.

## My Contributions

### Car Value API (API-1)
Developed the core car value calculation API that:
- Calculates vehicle value based on model name and manufacturing year
- Implements robust input validation (type checking, range validation, format verification)
- Handles edge cases and error scenarios
- Uses alphabetic character position algorithm for value calculation
- Returns structured JSON responses with error handling

**Key Features:**
- Model name validation (must contain letters, case-insensitive)
- Year validation (integer, realistic range 1910-present)
- Input type checking and error messaging
- Algorithm: Sum of letter positions × 100 + year

### Test Environment Setup
Designed and implemented the complete testing infrastructure:
- Configured Jest testing framework
- Created comprehensive unit test suites for all API endpoints
- Established test case documentation standards
- Set up test automation workflow
- Implemented test coverage for edge cases and error handling

**Test Coverage Includes:**
- Input validation tests
- Calculation accuracy tests
- Error handling scenarios
- Edge case verification
- Type checking validation

## Project Structure

```
backend/
├── tests/
│   └── unit/
│       ├── API-1.carValue.test.js
│       ├── API-2.riskRating.test.js
│       ├── API-3.quote.test.js
│       └── API-4.discount.test.js
├── working-functions/
│   ├── API-1.carValue.js
│   ├── API-2.riskRating.js
│   ├── API-3.quote.js
│   └── API-4.discount.js
├── docs/
│   ├── API-1-test-cases.md
│   ├── API-2-test-cases.md
│   ├── API-3-test-cases.md
│   └── API-4-test-cases.md
├── jest.config.cjs
├── package.json
└── server.js
```

## Installation

```bash
npm install
```

## Running Tests

```bash
# Run all tests
npm test

# Run specific test suite
npm test API-1.carValue.test.js

# Run tests with coverage
npm test -- --coverage
```

## API Usage Example

### Car Value API Endpoint

**Request:**
```javascript
calculateCarValue("Civic", 2014)
```

**Response:**
```json
{
  "car_value": 6614
}
```

**Error Response:**
```json
{
  "error": "model and year are required"
}
```

## Technologies Used

- **Node.js** - Runtime environment
- **Jest** - Testing framework
- **ES6 Modules** - Modern JavaScript syntax
- **RESTful API** - Architecture pattern

## Skills Demonstrated

- Test-Driven Development (TDD)
- Unit Testing & Test Automation
- API Development & Design
- Input Validation & Error Handling
- JavaScript ES6+
- Jest Testing Framework
- Documentation & Code Organization
