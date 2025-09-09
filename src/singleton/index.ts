import { ConexionBD } from "./clases/ConexionBD";

export async function runSingleton() {
    console.log('\n=== SINGLETON: Conexion a Base de Datos ===');
    const conexion1 = new ConexionBD('localhost', 3000, 'user1').getInstance();
    conexion1.Conectar();
    conexion1.Conectar(); // Se intenta conectar ya conectado

    conexion1.Desconectar();
    conexion1.Desconectar(); // Se intenta desconectar ya desconectado

}