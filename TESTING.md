# Testing Conventions

This document outlines the conventions for writing and running tests in the Fast-E-Contract backend.

## Frameworks
- **Test Runner:** Jest
- **API Mocking & Requests:** Supertest

## Folder Structure
All tests must be placed in the `/tests` directory in the root of the project.
- Unit Tests for Services: `/tests/services/*.test.js`
- Integration Tests for APIs: `/tests/api/*.test.js`

## Writing Tests
1. **Naming:** Test files must end with `.test.js`.
2. **Mocking:** 
   - External services like `Supabase` and `Telegraf` should be mocked in API tests to avoid writing to the production database or sending real Telegram messages.
   - Example: `jest.mock('@supabase/supabase-js')`
3. **Assertions:** Use Jest's built-in `expect` assertions.

## Running Tests
To run the entire test suite:
```bash
npm test
```

To run a specific test file:
```bash
npx jest tests/api/server.test.js
```
