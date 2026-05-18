import { BaseQr } from './baseQr.js';

export class UrlQr extends BaseQr {
    buildPayload(text) {
        return text.startsWith('http')
            ? text
            : 'https://' + text;
    }
}
