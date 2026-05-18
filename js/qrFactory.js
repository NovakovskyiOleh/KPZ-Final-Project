import { TextQr } from './generators/textQr.js';
import { UrlQr } from './generators/urlQr.js';
import { PhoneQr } from './generators/phoneQr.js';
import { EmailQr } from './generators/emailQr.js';

export function createGenerator(type) {
    switch(type) {
        case 'url':
            return new UrlQr();

        case 'phone':
            return new PhoneQr();

        case 'email':
            return new EmailQr();

        default:
            return new TextQr();
    }
}
