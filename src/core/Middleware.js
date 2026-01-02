export class Middleware {
    constructor(client) {
        this.client = client;
        this.hooks = [];
    }

    use(fn) {
        this.hooks.push(fn);
    }

    async runAll(interaction, command) {
        for (const hook of this.hooks) {
            const result = await hook(interaction, command);
            if (result === false) return false; // Bloque l'exécution
        }
        return true;
    }
}