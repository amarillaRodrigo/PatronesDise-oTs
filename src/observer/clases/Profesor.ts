import { IPublicher } from "../interfaces/IPublicher";
import { ISubscriber } from "../interfaces/ISubscriber";

export class Profesor implements IPublicher {
    private subscribers: ISubscriber[] = [];
    
    suscribe(subscriber: ISubscriber): void {
        this.subscribers.push(subscriber);
    }

    unsuscribe(subscriber: ISubscriber): void {
        this.subscribers = this.subscribers.filter(sub => sub !== subscriber);
    }

    publish(message: string): void {
        console.log(`[Profesor] Publico: ${message}`);
        this.subscribers.forEach(subscriber => subscriber.update(message)); 
    }
}