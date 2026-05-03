const { test, expect } = require('@playwright/test');
const ENV = require('../env');
const logger = require('../utils/logger');
const userPayload = require('../payloads/userPayload.json');

test.describe('ReqRes API Automation', () => {

  const BASE_URL = `${ENV.API_BASE_URL}/api/users`;
  let userId;

  // Prepare headers to prevent 401 errors
  const apiHeaders = ENV.API_KEY ? { 'x-api-key': ENV.API_KEY } : {};

  test('Create, Fetch and Update User Flow @api', async ({ request }) => {
    try {
      await test.step('Create a user, validate HTTP status code and store ID', async () => {
        logger.info(`[API Request] POST ${BASE_URL} | Headers: ${JSON.stringify(apiHeaders)} | Payload: ${JSON.stringify(userPayload.create)}`);

        const createResponse = await request.post(BASE_URL, {
          headers: apiHeaders,
          data: userPayload.create
        });

        const createResponseBodyText = await createResponse.text();
        logger.info(`[API Response] POST ${BASE_URL} | Status: ${createResponse.status()} | Body: ${createResponseBodyText}`);

        if (createResponse.status() === 401) {
          throw new Error('ReqRes returned 401 Unauthorized. You may need to add an API_KEY in API.env.js.');
        }

        expect(createResponse.status()).toBe(201);

        const createResponseBody = JSON.parse(createResponseBodyText);
        userId = createResponseBody.id;

        expect(userId).toBeDefined();
        expect(createResponseBody.name).toBe(userPayload.create.name);
        logger.info(`Successfully created user with ID: ${userId}`);
      });

      await test.step('Get the created user details and validate', async () => {
        const getUrl = `${BASE_URL}/${userId}`;
        logger.info(`[API Request] GET ${getUrl} | Headers: ${JSON.stringify(apiHeaders)}`);

        const getResponse = await request.get(getUrl, {
          headers: apiHeaders
        });

        const getResponseBodyText = await getResponse.text();
        logger.info(`[API Response] GET ${getUrl} | Status: ${getResponse.status()} | Body: ${getResponseBodyText}`);

        if (getResponse.status() === 200) {
          const getResponseBody = JSON.parse(getResponseBodyText);
          expect(getResponseBody.data.id).toBe(Number(userId));
          expect(getResponseBody.data.name).toBe(userPayload.create.name);
          logger.info(`Successfully fetched and validated user ID: ${userId}`);
        } else if (getResponse.status() === 404) {
          logger.info(`Mock API Limitation: ReqRes returned 404. GET validation bypassed as new users aren't persisted.`);
        } else {
          expect(getResponse.status(), `Expected 200 or 404 but got ${getResponse.status()}`).toBe(200);
        }
      });

      await test.step('Update user name, and validate', async () => {
        const putUrl = `${BASE_URL}/${userId}`;
        logger.info(`[API Request] PUT ${putUrl} | Headers: ${JSON.stringify(apiHeaders)} | Payload: ${JSON.stringify(userPayload.update)}`);

        const updateResponse = await request.put(putUrl, {
          headers: apiHeaders,
          data: userPayload.update
        });

        const updateResponseBodyText = await updateResponse.text();
        logger.info(`[API Response] PUT ${putUrl} | Status: ${updateResponse.status()} | Body: ${updateResponseBodyText}`);

        expect(updateResponse.status()).toBe(200);

        const updateResponseBody = JSON.parse(updateResponseBodyText);
        expect(updateResponseBody.name).toBe(userPayload.update.name);
        logger.info(`Successfully updated user name to: ${updateResponseBody.name}`);
      });
    } catch (error) {
      logger.error('API Test failed', error);
      throw error;
    }
  });
});
