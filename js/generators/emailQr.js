import { BaseQr } from './baseQr.js';

export class EmailQr extends BaseQr {
    buildPayload(text) {
        return 'mailto:' + text;
    }
}
