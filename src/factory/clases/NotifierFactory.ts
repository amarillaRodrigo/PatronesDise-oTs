import { INotifier } from "../interfaces/INotifier";
import { Channel } from "../interfaces/channel";
import { EmailNotifier } from "./EmailNotifier";
import { SmsNotifier } from "./SmsNotifier";
import { WhatsappNotifier } from "./WhatsappNotifier";

export class NotifierFactory {
    static create(channel: Channel): INotifier {
        switch (channel) {
            case Channel.Email:
                return new EmailNotifier();
            case Channel.Sms:
                return new SmsNotifier();
            case Channel.Whatsapp:
                return new WhatsappNotifier();
            default:
                throw new Error("Canal no soportado");
        }
    }
}