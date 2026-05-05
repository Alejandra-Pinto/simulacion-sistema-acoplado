// Variables globales para las masas
let masa1, masa2, constanteElasticidad, coeficienteFriccion, x0, theta0, L, masaPendulo, tiempoMax, g, I, chartInstance;
let omega1,omega2,amplitud, A1SobreB1, A2SobreB2, A1, A2, A, primerTermino, denominador, segundoTermino, a, b;

// Función para inicializar y dibujar las masas desde el inicio (sin movimiento)
function init() {
    let simulacionResorte = document.getElementById("simulacionResorte");
    let ctx = simulacionResorte.getContext("2d");
    draw(ctx, 0,0); // Dibujar con posición inicial 0 (en reposo)
}

// Función para la integración numérica (Euler simple)
function simulate() {
    let dt = 0.02; // Paso de tiempo
    let t = 0;
    let simulacionResorte = document.getElementById("simulacionResorte");
    let ctx = simulacionResorte.getContext("2d");

    // Función para calcular la posición con la ecuación dependiendo del tipo de movimiento
    function posicion1(t) {
        return A1 * Math.cos(Math.sqrt(omega1) * t) + A2 * Math.cos(Math.sqrt(omega2) * t); // Posición X
    }

    function posicion2(t) {
        // Ajustar la ecuación del ángulo para que sea más coherente con la oscilación del sistema
        
        return ( (A1 / a) * Math.cos(Math.sqrt(omega1) * t) + (A2/(-1*b)) * Math.cos(Math.sqrt(omega2) * t) );
    }

    // Función para dibujar las dos masas en el canvas y el péndulo
    function draw(ctx, x, angle) {
        ctx.clearRect(0, 0, simulacionResorte.width, simulacionResorte.height);

        let canvasWidth = simulacionResorte.width;
        let canvasHeight = simulacionResorte.height;

        let xBase = canvasWidth / 2 + x * 50;
        if (xBase < 50) xBase = 50;
        if (xBase > canvasWidth - 50) xBase = canvasWidth - 50;

        let size1 = 60;
        let size2 = 40;
        let y1 = canvasHeight - size1 - 150; // Ajusta la posición de la masa grande en el eje Y
        let y2 = y1 - size2;

        // Dibujar la masa grande (azul)
        ctx.fillStyle = "#66b6ab";
        ctx.fillRect(xBase - size1 / 2, y1, size1, size1);

        // Dibujar la masa pequeña (roja)
        ctx.fillStyle = "#8bce93";
        ctx.fillRect(xBase - size2 / 2, y2, size2, size2);

        // Dibujar la línea del resorte (desde el borde izquierdo hasta la masa grande)
        ctx.beginPath();
        ctx.moveTo(0, y1 + size1 / 2); // Resorte en el mismo nivel que la masa grande
        ctx.lineTo(xBase - size1 / 2, y1 + size1 / 2); // Al nivel de la masa grande
        ctx.strokeStyle = "black";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Dibujar la base (una línea horizontal)
        ctx.beginPath();
        ctx.moveTo(0, canvasHeight - 150); // Línea base a 50px del borde inferior
        ctx.lineTo(canvasWidth, canvasHeight - 150);
        ctx.strokeStyle = "black";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Parámetros del péndulo (como barra)
        let pendulumLength = 100;  // Longitud de la barra del péndulo
        let pendulumX = xBase;     // El péndulo cuelga del centro de la masa grande
        let pendulumY = y1 + size1 / 2; // La masa grande está en y1, el péndulo cuelga desde su centro

        // Coordenadas del extremo del péndulo usando trigonometría (solo barra)
        let pendulumEndX = pendulumX + pendulumLength * Math.sin(angle);
        let pendulumEndY = pendulumY + pendulumLength * Math.cos(angle);

        // Dibujar la barra del péndulo
        ctx.beginPath();
        ctx.moveTo(pendulumX, pendulumY); // Punto de suspensión en el centro de la masa grande
        ctx.lineTo(pendulumEndX, pendulumEndY); // Extremo de la barra del péndulo
        ctx.strokeStyle = "#5b7c8d";
        ctx.lineWidth = 16; // Grosor de la barra del péndulo
        ctx.stroke();
    }

    // Función para simular el movimiento del sistema
    function step() {
        let x = posicion1(t);
        let angle = posicion2(t); // Oscilación del péndulo

        draw(ctx, x, angle); // Dibujar las masas, el resorte y el péndulo

        t += dt;

        requestAnimationFrame(step);
    }
    step();
}


function graficarTodasLasEcuacionesMAS(A1,A2,omega1,omega2,a,b){
    let ctx = document.getElementById("graficosMovimiento").getContext("2d");
    let tiempos = [];
    let posiciones = [];
    let posiciones2 = [];
    let velocidades = [];
    let velocidades2 = [];
    let aceleraciones = [];
    let aceleraciones2 = [];
    let dt = 0.01;
    //tiempoMax = 10;

    console.log('A1 '+A1);
    console.log('A2 '+A2);
    console.log('omega1 '+omega1);
    console.log('omega2'+omega2);
    console.log('a '+a);
    console.log('b '+b);
    // Calcula los valores de posición, velocidad y aceleración en función del tiempo
    for (let t = 0; t <= tiempoMax; t += dt) {
        tiempos.push(parseFloat(t.toFixed(2)));
        let x = A1*Math.cos(Math.sqrt(omega1)*t) + A2*Math.cos(Math.sqrt(omega2)*t); // Posición X
        let theta = (A1/a)*Math.cos(Math.sqrt(omega1)*t) + (A2/(-1*b))*Math.cos(Math.sqrt(omega2)*t);
        let v1 = -A1 * Math.sqrt(omega1) * Math.sin(Math.sqrt(omega1) * t) - A2 * Math.sqrt(omega2) * Math.sin(Math.sqrt(omega2) * t);; // Velocidad
        let v2 = -(A1 / a) * Math.sqrt(omega1) * Math.sin(Math.sqrt(omega1) * t) - (A2/(-1*b)) * Math.sqrt(omega2) * Math.sin(Math.sqrt(omega2) * t);
        let a1 = -A1 * omega1 * Math.cos(Math.sqrt(omega1) * t) - A2 * omega2 * Math.cos(Math.sqrt(omega2) * t); // Aceleración
        let a2 = -(A1 / a) * omega1 * Math.cos(Math.sqrt(omega1) * t) - (A2/(-1*b)) * omega2 * Math.cos(Math.sqrt(omega2) * t);
        
        posiciones.push(x);
        posiciones2.push(theta);
        velocidades.push(v1);
        velocidades2.push(v2);
        aceleraciones.push(a1);
        aceleraciones2.push(a2);
    }

    // Destruir el gráfico previo si existe
    if (chartInstance) {
        chartInstance.destroy();
    }

    // Crea el gráfico con los tres datasets
    chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: tiempos,
            datasets: [
                {
                    label: 'Posición x(t)',
                    data: posiciones,
                    borderColor: 'rgba(230, 126, 34, 1)',
                    borderWidth: 2,
                    fill: false
                },
                {
                    label: 'Posición Θ(t)',
                    data: posiciones2,
                    borderColor: 'rgba(105, 202, 85, 1)',
                    borderWidth: 2,
                    fill: false
                },
                {
                    label: 'Velocidad v1(t)',
                    data: velocidades,
                    borderColor: 'rgba(165, 105, 189,1)',
                    borderWidth: 2,
                    fill: false
                },
                {
                    label: 'Velocidad v2(t)',
                    data: velocidades2,
                    borderColor: 'rgba(355, 10, 172, 1)',
                    borderWidth: 2,
                    fill: false
                },
                {
                    label: 'Aceleración a1(t)',
                    data: aceleraciones,
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2,
                    fill: false
                },
                {
                    label: 'Aceleración a2(t)',
                    data: aceleraciones2,
                    borderColor: 'rgba(21, 141, 59, 1)',
                    borderWidth: 2,
                    fill: false
                }
            ]
        },
        options: {
            scales: {
                x: { 
                    title: { display: true, text: 'Tiempo (t)' }
                },    
                y: { title: { display: true, text: 'Valor' } }
            }
        }
    });
}

function mostrarEcuacionMovimientoMAS(masa1, masa2, masaPendulo, constanteElasticidad, x0, theta0, L) {
    
    //Amplitud fija inicial
    A=(coeficienteFriccion*g*(masa1+masa2))/constanteElasticidad;
    g=9.81;

    if (x0 === 0 && theta0 === 0) {
        alert("La posición inicial de los bloques y del péndulo es cero. No se puede calcular la ecuación del movimiento porque el movimiento es nulo.");
        return;
    }
    //condición para saber si la masa pequeña no se cae 
    if (x0 > A) {
        alert("El bloque superior se desliza porque el coeficiente de fricción es muy bajo. Revisa tus parámetros.");
        return;
    }else if(theta0<=0.26 && theta0>(-0.26)){
        I = (masaPendulo*L*L)/3;
        primerTermino = (masaPendulo*g*L*L)/(2*I) + (constanteElasticidad*L)/(masa1+masa2+(I/(L*L)));
        console.log(primerTermino);
        denominador = 2*(L-(I/(L*(masa1+masa2+I/(L*L)))));
        console.log(denominador);
        segundoTermino = Math.pow(primerTermino,2) - 2*(L-(I/(L*(masa1+masa2+I/(L*L)))))* 
        (constanteElasticidad*L*L*masaPendulo*g)/(I*(masa1+masa2+(I/(L*L))));
        console.log(segundoTermino);
        //Calcular los omega: omega1, omega2
        omega1 = ((primerTermino) - Math.sqrt(segundoTermino))/denominador;
        omega2 = ((primerTermino) + Math.sqrt(segundoTermino))/denominador;
        console.log(omega1);
        console.log(omega2);

        //Calcular la relación entre amplitudes:
        A1SobreB1 = -L + (L*L*masaPendulo*g)/(2*I*omega1); //tantas veces la amplitud B1
        A2SobreB2 = -L + (L*L*masaPendulo*g)/(2*I*omega2); //tantas veces la amplitud B2
        a = A1SobreB1;
        b = A2SobreB2*(-1);

        A1 = (a*(x0 + b*theta0))/(a+b) ;
        A2 = x0 - A1;

        console.log('A1 ' + A1);
        console.log('A2 ' + A2);

        let tipoVib = document.getElementById("tipoVib");
        let equation = document.getElementById("edo1");
        let equation2 = document.getElementById("edo2");
        if(A1<0.001 && A1>(-0.001)){
            A1 = 0;
        }
        if(A2<0.001 && A2>(-0.001)){
            A2 = 0;
        }

        if(A2 === 0.00){ //Estaría en el primer modo de vibración
            A2=0;
            tipoVib.innerHTML = `El movimiento está en el primer modo de vibración`;
            // Actualizar la ecuación en el HTML
            equation.innerHTML = `x(t) = ${A1.toFixed(2)} cos(${(Math.sqrt(omega1)).toFixed(2)}t)`;
            equation2.innerHTML = `Θ(t) = ${(A1/a).toFixed(2)} cos(${(Math.sqrt(omega1)).toFixed(2)}t)`;

        }else if(A1 === 0.00){ //Estaría en el segundo modo de vibración
            A1=0;
            tipoVib.innerHTML = `El movimiento está en el segundo modo de vibración`;
            // Actualizar la ecuación en el HTML
            equation.innerHTML = `x(t) = ${A2.toFixed(2)} cos(${(Math.sqrt(omega2)).toFixed(2)}t)`;
            equation2.innerHTML = `Θ(t) = ${(A2/(-1*b)).toFixed(2)} cos(${(Math.sqrt(omega2)).toFixed(2)}t)`;

        }else{
            // Actualizar la ecuación en el HTML
            tipoVib.innerHTML = ``;
            equation.innerHTML = `x(t) = ${A1.toFixed(2)} cos(${(Math.sqrt(omega1)).toFixed(2)}t) + (${A2.toFixed(2)} cos(${(Math.sqrt(omega2)).toFixed(2)}t))`;
            equation2.innerHTML = `Θ(t) = ${(A1/a).toFixed(2)} cos(${(Math.sqrt(omega1)).toFixed(2)}t) + (${(A2/(-1*b)).toFixed(2)} cos(${(Math.sqrt(omega2)).toFixed(2)}t))`;
        }


       graficarTodasLasEcuacionesMAS(A1,A2,omega1,omega2,a,b);
    }else{
        alert("El valor absoluto del ángulo inicial no puede ser mayor a 15 grados (0.26 rad). Verifica tus parámetros.");
        return;
    }

    
}



document.getElementById('tipoGrafica').addEventListener('change', function() {
    let seleccion = this.value;
    
    // Mostrar el contenedor de las gráficas
    //document.getElementById("divGraficaMovimiento").style.display = "block";

    // Dependiendo de la selección, ocultar o mostrar las gráficas individuales
    if (chartInstance) {
        // Mostrar todas las gráficas
        if (seleccion === "14") {
            chartInstance.data.datasets[0].hidden=false, // Posición x
            chartInstance.data.datasets[1].hidden=false, // Posición theta
            chartInstance.data.datasets[2].hidden=false, // velocidad 1
            chartInstance.data.datasets[3].hidden=false, // velocidad 2
            chartInstance.data.datasets[4].hidden=false, // acelereación 1
            chartInstance.data.datasets[5].hidden=false, // aceleración 2
            chartInstance.options.scales.y.title.text = 'Valor'; // Título genérico para el eje Y
        } else if (seleccion === "11") {
            chartInstance.data.datasets[0].hidden=false; //
            chartInstance.data.datasets[1].hidden=false, // Posición theta
            chartInstance.data.datasets[2].hidden=true, // velocidad 1
            chartInstance.data.datasets[3].hidden=true, // velocidad 2
            chartInstance.data.datasets[4].hidden=true, // acelereación 1
            chartInstance.data.datasets[5].hidden=true, // aceleración 2
            chartInstance.options.scales.y.title.text = 'Posición'; // Actualiza el título del eje Y
        } else if (seleccion === "12") {
            chartInstance.data.datasets[0].hidden=true; //
            chartInstance.data.datasets[1].hidden=true, // Posición theta
            chartInstance.data.datasets[2].hidden=false, // velocidad 1
            chartInstance.data.datasets[3].hidden=false, // velocidad 2
            chartInstance.data.datasets[4].hidden=true, // acelereación 1
            chartInstance.data.datasets[5].hidden=true, // aceleración 2
            chartInstance.options.scales.y.title.text = 'Velocidad (v)'; // Actualiza el título del eje Y
        } else if (seleccion === "13") {
            chartInstance.data.datasets[0].hidden=true; //
            chartInstance.data.datasets[1].hidden=true, // Posición theta
            chartInstance.data.datasets[2].hidden=true, // velocidad 1
            chartInstance.data.datasets[3].hidden=true, // velocidad 2
            chartInstance.data.datasets[4].hidden=false, // acelereación 1
            chartInstance.data.datasets[5].hidden=false, // aceleración 2
            chartInstance.options.scales.y.title.text = 'Aceleración (a)'; // Actualiza el título del eje Y
        }
        chartInstance.update(); // Actualizar el gráfico
    }
});
// Cuando se presiona el botón de simular
document.getElementById('Calcular').addEventListener('click', function (e) {
    e.preventDefault();

    // Recoger los valores ingresados por el usuario
    masa1 = parseFloat(document.getElementById('masa1').value);
    masa2 = parseFloat(document.getElementById('masa2').value);
    constanteElasticidad = parseFloat(document.getElementById('constanteElasticidad').value);
    coeficienteFriccion = parseFloat(document.getElementById('coeficienteFriccion').value);
    L = parseFloat(document.getElementById('longitudPendulo').value);
    masaPendulo = parseFloat(document.getElementById('masaPendulo').value);

    x0 = parseFloat(document.getElementById('posicionInicial').value);
    theta0 = parseFloat(document.getElementById('posicionInicialPendulo').value);

    tiempoMax = parseFloat(document.getElementById('tiempoGraficas').value);
    
    // Validación: masa2 debe ser menor que masa1
    if (masa2 > masa1) {
        alert("La masa 2 debe ser menor que la masa 1.");
        return;
    }
    //Mostrar la ecuación de movimiento
    mostrarEcuacionMovimientoMAS(masa1, masa2, masaPendulo, constanteElasticidad, x0, theta0, L);
      
    // Inicia la simulación
    console.log('entra a bandera');
    simulate();
    
    
});
// Llama a init() cuando cargue la página para que dibuje las masas y el péndulo estáticos
window.onload = init;
