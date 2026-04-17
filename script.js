//EJERCICIO 1
let auto ={
    marca:"Ford",
    modelo:"Raptor",
    año:"2026"
};
console.log(auto.modelo);

//EJERCICIO 2
let persona={
    nombre:"Josefina",
    edad:15
};
persona.edad=32;
persona.profesion="Maestra";
console.log(persona)

//EJERCICIO 3
let libro={
    titulo:"Caos",
    autor:"Magali Tajes"
};
let{titulo,autor} = libro ;
console.log(titulo);
console.log(autor);

//EJERCICIO 4
let alumnos=[
   {nombre:"Sofia" , nota:8},
   {nombre:"juan" , nota:5},
   {nombre:"oscar" , nota:10}
];
let mejor = alumnos[0];
for (let alumno of alumnos) {
    if (alumno.nota > mejor.nota) {
        mejor = alumno;
    }
}
console.log(mejor.nombre); 
        