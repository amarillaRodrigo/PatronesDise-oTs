import { INotifier } from "../interfaces/INotifier";

export class SmsNotifier implements INotifier {
    send(to: string, message: string): void {
        if (to.length !== 10) {
            throw new Error("Número de teléfono inválido");
        }
        console.log(`[SMS] A: ${to} -- ${message}`);
}
}