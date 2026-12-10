import { createMollieClient } from '@mollie/api-client';
import config from '../../../config';

const mollieClient = createMollieClient({
    apiKey: config.mollie.mollie_api_key! as string,
});

export default mollieClient;