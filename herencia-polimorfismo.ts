// Interfaz: define el contrato general
interface IEmpleado {
  trabajar(): void;
  mostrarInformacion(): void;
}

// Clase base: implementa la interfaz 
class Empleado implements IEmpleado {
  protected nombre: string;  // heredable, no público
  protected salario: number; // heredable, no público

  constructor(nombre: string, salario: number) {
    this.nombre = nombre;
    this.salario = salario;
  }

  trabajar(): void {
    console.log(`${this.nombre} está trabajando.`);
  }

  mostrarInformacion(): void {
    console.log(`Empleado: ${this.nombre}, Salario: $${this.salario}`);
  }
}

// 3. Clase hija: hereda de Empleado
class Gerente extends Empleado {
  private departamento: string;

  constructor(nombre: string, salario: number, departamento: string) {
    super(nombre, salario); // usamos constructor de la clase base
    this.departamento = departamento;
  }

  // Sobrescribimos método (polimorfismo)
  trabajar(): void {
    console.log(`${this.nombre} está gestionando el departamento de ${this.departamento}.`);
  }

  // Método adicional que usa los atributos protected
  aumentarSalario(porcentaje: number): void {
    this.salario += this.salario * (porcentaje / 100);
    console.log(`${this.nombre} ahora gana $${this.salario}`);
  }

  mostrarInformacion(): void {
    console.log(
      `Gerente: ${this.nombre}, Depto: ${this.departamento}, Salario: $${this.salario}`
    );
  }
}

// crear objeto de la instancia de la clase Uso
const gerente1 = new Gerente("Juan", 5000, "Ventas");
gerente1.trabajar();
gerente1.mostrarInformacion();
gerente1.aumentarSalario(10); 
// console.log(gerente1.nombre); // Error: 'nombre' is protected
