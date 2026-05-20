import { TextQr } from './generators/textQr.js';
import { UrlQr } from './generators/urlQr.js';
import { PhoneQr } from './generators/phoneQr.js';
import { EmailQr } from './generators/emailQr.js';

const DEFAULT_GENERATOR = TextQr;

const GENERATOR_REGISTRY = {
    url: UrlQr,
    phone: PhoneQr,
    email: EmailQr
};

function normalizeType(type) {
    if (typeof type !== 'string') {
        return '';
    }

    return type.trim().toLowerCase();
}

function resolveGeneratorClass(type) {
    const normalizedType = normalizeType(type);
    return GENERATOR_REGISTRY[normalizedType] || DEFAULT_GENERATOR;
}

export function registerGenerator(type, GeneratorClass) {
    const normalizedType = normalizeType(type);

    if (!normalizedType || typeof GeneratorClass !== 'function') {
        return false;
    }

    GENERATOR_REGISTRY[normalizedType] = GeneratorClass;
    return true;
}

export function createGenerator(type) {
    const GeneratorClass = resolveGeneratorClass(type);
    return new GeneratorClass();
}
