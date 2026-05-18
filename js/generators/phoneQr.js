import { BaseQr } from './baseQr.js';

export class PhoneQr extends BaseQr {
    buildPayload(text) {
        return 'tel:' + text;
    }
}
