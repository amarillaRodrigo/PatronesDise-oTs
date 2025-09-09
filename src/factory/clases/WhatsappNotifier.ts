import { INotifier } from "../interfaces/INotifier";

export class WhatsappNotifier implements INotifier {
    send(to: string, message: string): void {
        if (to.length !== 10) {
            throw new Error("Número de teléfono inválido");
        }
        console.log(`[WhatsApp] A: ${to} -- ${message}`);
}
}