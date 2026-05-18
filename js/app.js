import { createGenerator } from './qrFactory.js';
import { StorageService } from './storage.js';

const storage = StorageService.getInstance();

window.generateQr = function () {
    const type = document.getElementById('type').value;
    const text = document.getElementById('text').value;

    const generator = createGenerator(type);

    if (!generator.validate(text)) {
        alert('Некоректні дані');
        return;
    }

    const payload = generator.buildPayload(text);

    const qrBox = document.getElementById('qrcode');
    qrBox.innerHTML = '';

    new QRCode(qrBox, {
        text: payload,
        width: 220,
        height: 220
    });

    storage.save(payload);
    loadHistory();
};

window.clearQr = function () {
    document.getElementById('qrcode').innerHTML = '';
    document.getElementById('text').value = '';
};

function loadHistory() {
    const history = storage.getAll();
    const historyBox = document.getElementById('history');

    historyBox.innerHTML = '';

    history.reverse().forEach(item => {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.innerText = item;

        historyBox.appendChild(div);
    });
}

loadHistory();
