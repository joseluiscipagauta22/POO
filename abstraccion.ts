/* 
    En programación, la abstracción permite centrarse en qué hace un objeto, 
    sin preocuparnos por cómo lo hace internamente. Así el código es más fácil de entender y usar. 
*/

interface IVehiculo {
    marca: string;
    encender(): void;
}

class Auto implements IVehiculo {
    marca: string;
    constructor(marca: string){
        this.marca = marca;
    }

    encender(): void {
        console.log(`El ${this.marca} está encendido`);
    }
}

const miAuto = new Auto('bmw');
console.log(miAuto.marca);
miAuto.encender();