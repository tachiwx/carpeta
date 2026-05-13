
const formulario = document.getElementById("formulario");
const errores = document.getElementById("errores");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event){

event.preventDefault();

errores.innerHTML = "";
resultado.innerHTML = "";

const cliente = document.getElementById("cliente").value.trim();
const capital = Number(document.getElementById("capital").value);

let sumaPorcentajes = 0;
let rentabilidadPonderada = 0;
let hayErrores = false;

if(cliente === ""){
errores.innerHTML += `
<p>El nombre del cliente es obligatorio.</p>
`;
hayErrores = true;
}

if(capital <= 0 || isNaN(capital)){
errores.innerHTML += `
<p>El capital debe ser mayor a 0.</p>
`;
hayErrores = true;
}

for(let i = 1; i <= 4; i++){

const porcentaje = Number(document.getElementById(`porcentaje${i}`).value);
const rentabilidad = Number(document.getElementById(`rentabilidad${i}`).value);

if(porcentaje < 0 || porcentaje > 100 || isNaN(porcentaje)){
errores.innerHTML += `
<p>El porcentaje del instrumento ${i} debe estar entre 0 y 100.</p>
`;
hayErrores = true;
}

if(rentabilidad < 0 || rentabilidad > 50 || isNaN(rentabilidad)){
errores.innerHTML += `
<p>La rentabilidad del instrumento ${i} debe estar entre 0 y 50.</p>
`;
hayErrores = true;
}

sumaPorcentajes += porcentaje;

rentabilidadPonderada += (porcentaje * rentabilidad) / 100;
}

if(sumaPorcentajes !== 100){
errores.innerHTML += `
<p>La suma de porcentajes debe ser exactamente 100%.</p>
`;
hayErrores = true;
}

if(hayErrores){
return;
}

const valorFinal = capital * (1 + rentabilidadPonderada / 100);

let categoria = "";
let color = "";

if(rentabilidadPonderada >= 10){
categoria = "Portafolio Agresivo";
color = "green";
}
else if(rentabilidadPonderada >= 5){
categoria = "Portafolio Equilibrado";
color = "blue";
}
else{
categoria = "Portafolio Conservador";
color = "orange";
}

resultado.style.backgroundColor = color;
resultado.style.color = "white";
resultado.style.padding = "20px";
resultado.style.borderRadius = "10px";

resultado.innerHTML = `
<h2>Resultado del Portafolio</h2>

<div class="resumen">

<table>

<tr>
<th>Condición</th>
<th>Categoría</th>
</tr>

<tr>
<td>Rentabilidad ≥ 10%</td>
<td>Portafolio Agresivo</td>
</tr>

<tr>
<td>Rentabilidad entre 5% y 9.99%</td>
<td>Portafolio Equilibrado</td>
</tr>

<tr>
<td>Rentabilidad entre 0% y 4.99%</td>
<td>Portafolio Conservador</td>
</tr>

</table>

<p>
<strong>Categoría Obtenida:</strong>
${categoria}
</p>

<p>
<strong>Rentabilidad del Portafolio:</strong>
${rentabilidadPonderada.toFixed(2)}%
</p>

<p>
<strong>Cliente:</strong>
${cliente}
</p>

<p>
<strong>Capital Inicial:</strong>
$${capital.toLocaleString("es-CL")}
</p>

<p>
<strong>Valor Final:</strong>
$${valorFinal.toLocaleString("es-CL", {
minimumFractionDigits: 2,
maximumFractionDigits: 2
})}
</p>

</div>
`;
});



