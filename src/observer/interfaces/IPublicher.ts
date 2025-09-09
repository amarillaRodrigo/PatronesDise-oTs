import { ISubscriber } from "./ISubscriber";

export interface IPublicher{
    suscribe(subscriber: ISubscriber): void;
    unsuscribe(subscriber: ISubscriber): void;
    publish (message: string): void;
}