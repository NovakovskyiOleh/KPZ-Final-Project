export class StorageService {
    static instance = null;

    static getInstance() {
        if (!StorageService.instance) {
            StorageService.instance = new StorageService();
        }

        return StorageService.instance;
    }

    save(value) {
        const items = this.getAll();
        items.push(value);

        localStorage.setItem('qr-history', JSON.stringify(items));
    }

    getAll() {
        return JSON.parse(localStorage.getItem('qr-history')) || [];
    }
}
