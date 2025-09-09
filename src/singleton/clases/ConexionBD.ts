import { IConecionBD } from "../interfaces/IConecionBD";

export class ConexionBD implements IConecionBD {
    private static instance: ConexionBD;
    private connected: boolean = false;
    private host: string;
    private puerto: number;
    private usuario: string;


    constructor(host: string, puerto: number, usuario: string) {
        this.host = host;
        this.puerto = puerto;
        this.usuario = usuario;
    }

    getInstance(): ConexionBD {
        if (!ConexionBD.instance) {
            ConexionBD.instance = new ConexionBD(this.host, this.puerto, this.usuario);
        }

        return ConexionBD.instance;
    }

    Conectar(): void {
        if (!this.connected) {
            this.connected = true;
            console.log(`Conectado a BD -> ${this.usuario}@${this.host}:${this.puerto}`);
        } else {
            console.log("Ya estás conectado a la base de datos.");
        }
    }

    Desconectar(): void {
        if (this.connected) {
            this.connected = false;
            console.log("Desconectado de la BD.");
        } else {
            console.log ("BD ya esta desconectada.");
        }
    }
}