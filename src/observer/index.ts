import { Profesor } from "./clases/Profesor";
import { Student } from "./clases/Student";

export async function runObserver() {
    console.log('\n=== OBSERVER: Profesor -> Alumnos ===');
    const profesor = new Profesor();
    const alum1 = new Student('Rodrigo');
    const alum2 = new Student('Walter');

    profesor.suscribe(alum1);
    profesor.suscribe(alum2);

    profesor.publish('La clase se atrasa a las 20hs');
    profesor.unsuscribe(alum2);
    profesor.publish('Recordatorio: Entregar el TP4');
}   