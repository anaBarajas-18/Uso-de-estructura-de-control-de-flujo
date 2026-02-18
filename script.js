// Array para almacenar el historial de números
let historialNumeros = [];

// Función principal para evaluar el número
function evaluarNumero(numero) {
    // Validaciones
    if (numero === undefined || numero === null || numero === '') {
        return { mensaje: "Por favor ingresa un número", tipo: "error" };
    }
    
    // Convertir a número
    const num = Number(numero);
    
    // Verificar si es un número válido
    if (isNaN(num)) {
        return { mensaje: "Entrada no válida", tipo: "error" };
    }
    
    // Validar si es mayor a 1000
    if (num > 1000) {
        return { mensaje: "Número demasiado alto", tipo: "error" };
    }
    
    // Evaluar el número según los rangos
    let mensaje = "";
    let tipo = "";
    
    if (num < 0) {
        mensaje = "Número negativo";
        tipo = "negativo";
    } else if (num >= 0 && num <= 10) {
        mensaje = "Número pequeño";
        tipo = "pequeno";
    } else if (num >= 11 && num <= 50) {
        mensaje = "Número mediano";
        tipo = "mediano";
    } else if (num > 50) {
        mensaje = "Número grande";
        tipo = "grande";
    }
    
    return { mensaje, tipo, valor: num };
}

// Función para actualizar el historial en el DOM
function actualizarHistorial() {
    const historialLista = document.getElementById('historialLista');
    historialLista.innerHTML = '';
    
    historialNumeros.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = `Número ${index + 1}: ${item.valor} - ${item.mensaje}`;
        li.className = item.tipo;
        historialLista.appendChild(li);
    });
    
    // Actualizar contador
    document.getElementById('contador').textContent = historialNumeros.length;
    
    // Actualizar número mayor
    if (historialNumeros.length > 0) {
        const mayor = Math.max(...historialNumeros.map(item => item.valor));
        document.getElementById('numeroMayor').textContent = mayor;
    } else {
        document.getElementById('numeroMayor').textContent = '-';
    }
}

// Función para mostrar resultado
function mostrarResultado(resultado) {
    const resultadoElement = document.getElementById('resultado');
    resultadoElement.textContent = resultado.mensaje;
    
    // Remover todas las clases de color
    resultadoElement.classList.remove('negativo', 'pequeno', 'mediano', 'grande', 'error');
    
    // Agregar la clase correspondiente
    if (resultado.tipo) {
        resultadoElement.classList.add(resultado.tipo);
    }
}

// Función para manejar la evaluación
function manejarEvaluacion() {
    const input = document.getElementById('numeroInput');
    const valor = input.value.trim();
    
    const resultado = evaluarNumero(valor);
    mostrarResultado(resultado);
    
    // Si no hay error y el resultado tiene un valor, guardar en historial
    if (resultado.tipo !== 'error' && resultado.valor !== undefined) {
        historialNumeros.push({
            valor: resultado.valor,
            mensaje: resultado.mensaje,
            tipo: resultado.tipo
        });
        actualizarHistorial();
    }
}

// Función para limpiar todo
function limpiarTodo() {
    // Vaciar input
    document.getElementById('numeroInput').value = '';
    
    // Borrar mensaje de resultado
    const resultadoElement = document.getElementById('resultado');
    resultadoElement.textContent = '';
    resultadoElement.className = '';
    
    // Vaciar historial
    historialNumeros = [];
    actualizarHistorial();
}

// Inicializar cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    // Obtener elementos
    const btnEvaluar = document.getElementById('btnEvaluar');
    const btnLimpiar = document.getElementById('btnLimpiar');
    const input = document.getElementById('numeroInput');
    
    // Agregar event listeners
    btnEvaluar.addEventListener('click', manejarEvaluacion);
    
    btnLimpiar.addEventListener('click', limpiarTodo);
    
    // Permitir evaluar con Enter
    input.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            manejarEvaluacion();
        }
    });
});