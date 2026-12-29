
import { randomUUID } from 'node:crypto';

export class AuthService {

    constructor(request) {

        this.request = request;

    }

    async registerClient() {

        const email = `automation_${randomUUID()}@example.com`;

        return await this.request.post('/api-clients/', {

            data: {
                clientName: 'AutomationTester',
                clientEmail: email
            }

        });

    }

}
