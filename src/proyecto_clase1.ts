//   MODELO (INTERFACES) 

interface IEstudiante {
    id: number;
    nombre: string;
    edad: number;
    carrera: string;
    activo: boolean;
    promedio: number;
}

interface IResultado<T> {
    ok: boolean;
    mensaje: string;
    data?: T;
}

//  LÓGICA (CLASES) 

class Estudiante implements IEstudiante {
    constructor(
        public id: number,
        public nombre: string,
        public edad: number,
        public carrera: string,
        public activo: boolean,
        public promedio: number
    ) {}
}

class SistemaEstudiantes {
    private estudiantes: Estudiante[] = [];

    agregar(est: Estudiante): IResultado<Estudiante> {
        // Validaciones
        const existe = this.estudiantes.some(e => e.id === est.id);
        if (existe) return { ok: false, mensaje: Error: El ID ${est.id} ya existe. };
        
        if (est.edad < 15 || est.edad > 80) {
            return { ok: false, mensaje: "Error: La edad debe estar entre 15 y 80 años." };
        }

        if (est.promedio < 0 || est.promedio > 10) {
            return { ok: false, mensaje: "Error: El promedio debe estar entre 0 y 10." };
        }

        this.estudiantes.push(est);
        return { ok: true, mensaje: "Estudiante agregado con éxito.", data: est };
    }

    listar(): Estudiante[] {
        console.log("\n--- Lista Total de Estudiantes ---");
        for (const e of this.estudiantes) {
            console.log([ID: ${e.id}] ${e.nombre} - ${e.carrera} (Promedio: ${e.promedio}));
        }
        return this.estudiantes;
    }

    buscarPorId(id: number): IResultado<Estudiante> {
        let encontrado: Estudiante | undefined;
        
        // Uso de bucle for 
        for (let i = 0; i < this.estudiantes.length; i++) {
            if (this.estudiantes[i].id === id) {
                encontrado = this.estudiantes[i];
                break;
            }
        }

        if (!encontrado) return { ok: false, mensaje: Estudiante con ID ${id} no encontrado. };
        return { ok: true, mensaje: "Estudiante encontrado.", data: encontrado };
    }

    actualizarPromedio(id: number, nuevoPromedio: number): IResultado<Estudiante> {
        if (nuevoPromedio < 0 || nuevoPromedio > 10) {
            return { ok: false, mensaje: "Error: Promedio inválido." };
        }

        const res = this.buscarPorId(id);
        if (res.ok && res.data) {
            res.data.promedio = nuevoPromedio;
            return { ok: true, mensaje: "Promedio actualizado.", data: res.data };
        }
        return res;
    }

    cambiarEstado(id: number, activo: boolean): IResultado<Estudiante> {
        const res = this.buscarPorId(id);
        if (res.ok && res.data) {
            res.data.activo = activo;
            return { ok: true, mensaje: Estado cambiado a ${activo ? 'Activo' : 'Inactivo'}., data: res.data };
        }
        return res;
    }

    listarActivos(): Estudiante[] {
        const activos: Estudiante[] = [];
        for (const e of this.estudiantes) {
            if (e.activo) activos.push(e);
        }
        return activos;
    }

    promedioGeneral(): number {
        if (this.estudiantes.length === 0) return 0;
        let suma = 0;
        for (const e of this.estudiantes) {
            suma += e.promedio;
        }
        return suma / this.estudiantes.length;
    }
}

//  FUNCIONES OBLIGATORIAS 

function mostrarMenu(): void {
    console.log("========================================");
    console.log("   SISTEMA DE GESTIÓN UNIVERSITARIA     ");
    console.log("========================================");
}

function ejecutarDemo(sistema: SistemaEstudiantes): void {
    mostrarMenu();

    //  Agregar 3 estudiantes
    console.log("-> Agregando estudiantes...");
    sistema.agregar(new Estudiante(1, "Ana García", 20, "Ingeniería", true, 9.5));
    sistema.agregar(new Estudiante(2, "Luis Pérez", 22, "Arquitectura", true, 8.0));
    sistema.agregar(new Estudiante(3, "Marta Rivas", 19, "Medicina", true, 7.2));

    // Listar todos
    sistema.listar();

    // Buscar 1 por ID
    console.log("\n-> Buscando ID 2:");
    const busqueda = sistema.buscarPorId(2);
    console.log(busqueda.ok ? busqueda.data : busqueda.mensaje);

    //  Actualizar promedio
    console.log("\n-> Actualizando promedio de ID 1 a 10:");
    sistema.actualizarPromedio(1, 10);

    //  Cambiar estado a inactivo (ID 3)
    console.log("\n-> Desactivando ID 3 (Marta):");
    sistema.cambiarEstado(3, false);

    // Listar solo activos
    console.log("\n--- Estudiantes Activos ---");
    const activos = sistema.listarActivos();
    activos.forEach(e => console.log(${e.nombre} está activo.));

    //  Promedio general
    console.log(\n-> Promedio General del Curso: ${sistema.promedioGeneral().toFixed(2)});
}


const miSistema = new SistemaEstudiantes();
ejecutarDemo(miSistema);