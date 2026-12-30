# Genéricos en TypeScript

Tres ejemplos que podés correr juntos: una función para leer el primer elemento de un array, una función que acepta solo claves del objeto y un almacén genérico con tipo por defecto. El proyecto incluye pruebas para las llamadas que el compilador debe rechazar.

## Requisitos

- Git y una versión LTS vigente de Node.js con npm.
- Permisos de escritura en la carpeta de trabajo. No necesitás cuentas, credenciales ni TypeScript global.
- Los comandos son iguales en Bash (Linux y macOS) y PowerShell (Windows).

## Instalación

1. Cloná el repositorio y entrá a la carpeta:

```bash
git clone https://github.com/frenchita/typescript-generics-example.git
cd typescript-generics-example
```

2. Instalá el compilador local definido en el manifiesto:

```bash
npm install
```

## Configuración

El ejemplo no usa variables de entorno. `.env.example` solo deja constancia de eso: no hay valores que completar ni hace falta copiarlo a `.env`. `tsconfig.json` activa el modo estricto y configura la salida en `dist/`.

## Ejecución y verificación

Primero corré el chequeo de tipos sin generar JavaScript:

```bash
npm run --silent check
```

Si todo está bien, termina sin imprimir nada y devuelve código de salida cero. Las líneas marcadas con `@ts-expect-error` tienen que producir un diagnóstico para que este chequeo pase.

Después compilá y corré la demo:

```bash
npm run --silent start
```

Salida esperada:

```text
first: 200
empty: undefined
name: Ada
status: ready
visits: 0
missing: undefined
```

La demo no ejecuta `src/type-tests.ts`. El compilador sí lo comprueba. La instancia numérica del almacén conserva el cero y devuelve `undefined` para una clave ausente.

## Estructura del proyecto

```text
.
├── .env.example       # Indica que no hay variables de entorno.
├── .gitignore         # Excluye dependencias, salida y archivos de entorno locales.
├── README.md          # Instalación, ejecución y verificación.
├── package.json      # Dependencia de TypeScript y scripts de npm.
├── tsconfig.json     # Compilación estricta y resolución de módulos de Node.js.
└── src/
    ├── demo.ts        # Ejemplos que se ejecutan en Node.js.
    ├── generics.ts    # Funciones genéricas y clase Store.
    └── type-tests.ts  # Casos aceptados y rechazados por el compilador.
```

## Solución de problemas

- `npm error enoent Could not read package.json`: corré los comandos dentro de la carpeta clonada, donde está el manifiesto.
- `sh: 1: tsc: not found` en Linux, o `'tsc' is not recognized as an internal or external command` en Windows: falta el compilador local. Instalá las dependencias, incluidas las de desarrollo. Si tu entorno las omite, usá el comando de abajo.
- `Argument of type 'number' is not assignable to parameter of type 'string'.`: si modificaste la demo, revisá si estás usando un almacén vacío que tomó el tipo por defecto. Crealo con un tipo numérico explícito o con una entrada numérica inicial.
- `Unused '@ts-expect-error' directive.`: la llamada que debería fallar ahora compila. Revisá si cambiaste el contrato de la función o si el caso de prueba dejó de ser inválido.

```bash
npm install --include=dev
```

## Licencia

Dominio público ([The Unlicense](https://unlicense.org)). Podés usar, copiar, modificar, distribuir y vender este código, para lo que quieras, sin pedir permiso y sin nombrar al autor. Ver [LICENSE](LICENSE).

---

📖 Tutorial completo: https://danielsegovia.com/tutoriales/genericos-typescript/
