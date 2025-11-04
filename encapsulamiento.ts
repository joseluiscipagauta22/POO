interface IAnimal {
    caminar(): void;
}

class Animal implements IAnimal {
    private _especie: string;
    private _test: string;
    protected _prueba: boolean;

    constructor(especie: string, prueba: boolean, test:string){
        this._especie = especie;
        this._prueba = prueba;
        this._test = test;
    }

    caminar(): void {
        console.log(`El ${this._especie} está caminando`);
    }

    public get especie(): string {
        return this._especie;
    }
    
    public set especie(value: string) {
        this._especie = value;
    }

    public get test_1(): string {
        return this._test;
    }
    public set test_1(value: string) {
        this._test = value;
    }
}

const animal1 = new Animal('perro', true, 'test');
console.log(animal1.especie);
// console.log(animal1.prueba);
animal1.caminar();