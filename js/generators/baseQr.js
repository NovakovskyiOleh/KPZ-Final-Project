export class BaseQr {
    validate(text) {
        return text.trim() !== '';
    }

    buildPayload(text) {
        return text;
    }
}
