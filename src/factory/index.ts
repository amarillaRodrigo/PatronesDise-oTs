import { NotifierFactory } from "./clases/NotifierFactory";
import { Channel } from "./interfaces/channel";

export async function runFactory() {
    console.log('\n=== FACTORY: Crear Notificaciones (Email/SMS/WhatsApp) ===');
    const email = NotifierFactory.create(Channel.Email);
    const sms = NotifierFactory.create(Channel.Sms)
    const whatsapp = NotifierFactory.create(Channel.Whatsapp)

    email.send('walter.amarilla@correo.com', '¡Hola Walter! Tu suscripción a nuestro curso de Python fue confirmada.');
    sms.send('3704516054', 'Rodrigo, tu código de acceso es 4521.');
    whatsapp.send('3704516054', 'Walter, recuerda tu cita médica mañana a las 10:30 en Medicus');
}