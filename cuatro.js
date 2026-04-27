let nota = 6;
 
// Clasifica la nota según el rango
if (nota >= 9 && nota <= 10) {
    console.log(`Tu nota es ${nota}: Excelente`);
} else if (nota >= 7 && nota <= 8) {
    console.log(`Tu nota es ${nota}: Bueno`);
} else if (nota >= 5 && nota <= 6) {
    console.log(`Tu nota es ${nota}: Recuperación`);
} else if (nota >= 0 && nota <= 4) {
    console.log(`Tu nota es ${nota}: Reprobado`);
} else {
    console.log(`La nota ${nota} no es válida. Ingresa un valor entre 0 y 10.`);
}
