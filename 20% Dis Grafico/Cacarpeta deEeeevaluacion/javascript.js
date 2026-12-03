const estudiantes = ["ana","pepe"," luis"," ajelandro"];
estudiantes.push = ["seba"];
console.log(estudiantes[0]+ estudiantes[3]);


const numeros = [10,20,30,40,50];
console.log(numeros[0]+numeros[1]+numeros[2]+numeros[3]+numeros[4]);

const persona={
    nombre:"Dayid ",
    edad: 16 + " años",
    pais: "Bogotá",
    grado: 11,
};
console.log(persona.nombre + persona.edad)
console.log(persona)



const estudiantes1=[
    {nombre: "Ana",  nota:4.5},
    {nombre: "Luis",  nota:3.8},
    {nombre: "Carlos", nota:2.9},
];



estudiantes1.forEach(estudiante => {
    console.log(estudiante.nombre, estudiante.nota);
});

var promedio = (
    estudiantes1[0].nota +
    estudiantes1[1].nota +
    estudiantes1[2].nota
) / 3;

console.log(promedio);

const texto = "Bienvenidos a la clase de Javascript";
console.log(texto)
console.log( "esta frase tiene "+ texto.split(" ").length + " palabras");

var grado = 11;
var nombre = "sebas";
var direccion = "kra 31a #31c 32sur"; 
var telefono = 313_1313_111;
var edad = 16;

console.log(`
Hola amigos me llamo `+nombre+` y tengo ` + edad + ` años, estudio en el inem y soy de grado` + grado + ` mi número de teléfono es`+ telefono+ ` y la dirección de mi casa es ` + direccion)





const estudiantes2 = [
    {nombre:"sebas", edad:16, nota:4.2},
    {nombre:"ana", edad:15, nota:4.8},
    {nombre:"luis", edad:17, nota:3.9}
];

console.log(estudiantes2);

var mejor = estudiantes2[0];

if(estudiantes2[1].nota > mejor.nota){
    mejor = estudiantes2[1];
}

if(estudiantes2[2].nota > mejor.nota){
    mejor = estudiantes2[2];
}

console.log("El estudiante con mejor nota es: " + mejor.nombre + " con " + mejor.nota);

var promedio = (
    estudiantes2[0].nota +
    estudiantes2[1].nota +
    estudiantes2[2].nota
) / 3;

console.log("El promedio general es: " + promedio);