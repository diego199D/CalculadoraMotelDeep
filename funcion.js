<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculadora de Tiempo - Motel</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
            background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 15px;
        }
        
        .container {
            width: 100%;
            max-width: 500px;
            background: rgba(255, 255, 255, 0.95);
            border-radius: 20px;
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
            overflow: hidden;
        }
        
        .header {
            background: #2c3e50;
            color: white;
            text-align: center;
            padding: 20px;
            position: relative;
        }
        
        .header h1 {
            font-size: 1.8rem;
            margin-bottom: 5px;
        }
        
        .header p {
            font-size: 1rem;
            opacity: 0.9;
        }
        
        .content {
            padding: 25px;
        }
        
        .input-group {
            margin-bottom: 25px;
        }
        
        .input-group h3 {
            color: #2c3e50;
            margin-bottom: 15px;
            font-size: 1.3rem;
            display: flex;
            align-items: center;
        }
        
        .input-group h3 i {
            margin-right: 10px;
            color: #3498db;
        }
        
        .time-inputs {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
        }
        
        .input-box {
            flex: 1;
            min-width: 120px;
        }
        
        .input-box label {
            display: block;
            margin-bottom: 8px;
            color: #2c3e50;
            font-weight: 500;
        }
        
        select, input {
            width: 100%;
            padding: 14px;
            border: 2px solid #e0e0e0;
            border-radius: 12px;
            font-size: 1.1rem;
            background: white;
            outline: none;
            transition: border-color 0.3s;
        }
        
        select:focus, input:focus {
            border-color: #3498db;
            box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2);
        }
        
        .tarifa-box {
            background: #e3f2fd;
            padding: 20px;
            border-radius: 15px;
            margin: 25px 0;
        }
        
        .tarifa-box label {
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 10px;
            display: block;
        }
        
        .btn-calculate {
            background: #27ae60;
            color: white;
            border: none;
            width: 100%;
            padding: 18px;
            font-size: 1.3rem;
            border-radius: 12px;
            cursor: pointer;
            transition: background 0.3s;
            font-weight: 600;
            margin: 15px 0;
            box-shadow: 0 5px 15px rgba(39, 174, 96, 0.4);
        }
        
        .btn-calculate:hover {
            background: #219653;
        }
        
        .btn-calculate:active {
            transform: translateY(2px);
        }
        
        .result-container {
            background: #2c3e50;
            color: white;
            border-radius: 15px;
            padding: 25px;
            text-align: center;
            margin-top: 20px;
            display: none;
        }
        
        .result-title {
            font-size: 1.3rem;
            margin-bottom: 20px;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        
        .result-title i {
            margin-right: 10px;
            color: #3498db;
        }
        
        .result-item {
            display: flex;
            justify-content: space-between;
            margin-bottom: 15px;
            padding-bottom: 15px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .result-item:last-child {
            border-bottom: none;
            margin-bottom: 0;
            padding-bottom: 0;
        }
        
        .result-label {
            font-weight: 400;
            text-align: left;
        }
        
        .result-value {
            font-weight: 600;
            text-align: right;
        }
        
        .total {
            font-size: 1.4rem;
            color: #27ae60;
            margin-top: 10px;
            font-weight: 700;
        }
        
        .error-message {
            background: #e74c3c;
            color: white;
            padding: 15px;
            border-radius: 12px;
            margin: 15px 0;
            text-align: center;
            display: none;
        }
        
        .footer {
            text-align: center;
            padding: 15px;
            color: #7f8c8d;
            font-size: 0.9rem;
        }
        
        @media (max-width: 480px) {
            .time-inputs {
                flex-direction: column;
                gap: 15px;
            }
            
            .header h1 {
                font-size: 1.5rem;
            }
            
            .input-group h3 {
                font-size: 1.2rem;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1><i class="fas fa-clock"></i> Calculadora de Tiempo - Motel</h1>
            <p>Calcula el tiempo de estadía y el costo total</p>
        </div>
        
        <div class="content">
            <div class="input-group">
                <h3><i class="fas fa-door-open"></i> Hora de Entrada</h3>
                <div class="time-inputs">
                    <div class="input-box">
                        <label>Hora</label>
                        <select id="entry-hour">
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                            <option value="6">6</option>
                            <option value="7">7</option>
                            <option value="8">8</option>
                            <option value="9">9</option>
                            <option value="10">10</option>
                            <option value="11">11</option>
                            <option value="12">12</option>
                        </select>
                    </div>
                    
                    <div class="input-box">
                        <label>Minutos</label>
                        <select id="entry-minute">
                            <option value="00">00</option>
                            <option value="05">05</option>
                            <option value="10">10</option>
                            <option value="15">15</option>
                            <option value="20">20</option>
                            <option value="25">25</option>
                            <option value="30">30</option>
                            <option value="35">35</option>
                            <option value="40">40</option>
                            <option value="45">45</option>
                            <option value="50">50</option>
                            <option value="55">55</option>
                        </select>
                    </div>
                    
                    <div class="input-box">
                        <label>Periodo</label>
                        <select id="entry-period">
                            <option value="AM">AM</option>
                            <option value="PM">PM</option>
                        </select>
                    </div>
                </div>
            </div>
            
            <div class="input-group">
                <h3><i class="fas fa-door-closed"></i> Hora de Salida</h3>
                <div class="time-inputs">
                    <div class="input-box">
                        <label>Hora</label>
                        <select id="exit-hour">
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                            <option value="6">6</option>
                            <option value="7">7</option>
                            <option value="8">8</option>
                            <option value="9">9</option>
                            <option value="10">10</option>
                            <option value="11">11</option>
                            <option value="12">12</option>
                        </select>
                    </div>
                    
                    <div class="input-box">
                        <label>Minutos</label>
                        <select id="exit-minute">
                            <option value="00">00</option>
                            <option value="05">05</option>
                            <option value="10">10</option>
                            <option value="15">15</option>
                            <option value="20">20</option>
                            <option value="25">25</option>
                            <option value="30">30</option>
                            <option value="35">35</option>
                            <option value="40">40</option>
                            <option value="45">45</option>
                            <option value="50">50</option>
                            <option value="55">55</option>
                        </select>
                    </div>
                    
                    <div class="input-box">
                        <label>Periodo</label>
                        <select id="exit-period">
                            <option value="AM">AM</option>
                            <option value="PM">PM</option>
                        </select>
                    </div>
                </div>
            </div>
            
            <div class="tarifa-box">
                <label for="tarifa">Tarifa por Hora ($)</label>
                <input type="number" id="tarifa" min="1" value="150" placeholder="Ingrese tarifa por hora">
            </div>
            
            <div class="error-message" id="error-message">
                <i class="fas fa-exclamation-triangle"></i> <span id="error-text"></span>
            </div>
            
            <button class="btn-calculate" id="calculate-btn">
                <i class="fas fa-calculator"></i> Calcular Tiempo y Costo
            </button>
            
            <div class="result-container" id="result-container">
                <h3 class="result-title"><i class="fas fa-receipt"></i> Resultado</h3>
                
                <div class="result-item">
                    <span class="result-label">Hora de entrada:</span>
                    <span class="result-value" id="result-entry"></span>
                </div>
                
                <div class="result-item">
                    <span class="result-label">Hora de salida:</span>
                    <span class="result-value" id="result-exit"></span>
                </div>
                
                <div class="result-item">
                    <span class="result-label">Tiempo total:</span>
                    <span class="result-value" id="result-time"></span>
                </div>
                
                <div class="result-item">
                    <span class="result-label">Tarifa por hora:</span>
                    <span class="result-value" id="result-tarifa"></span>
                </div>
                
                <div class="result-item">
                    <span class="result-label">Costo total:</span>
                    <span class="result-value total" id="result-cost"></span>
                </div>
            </div>
        </div>
        
        <div class="footer">
            <p>Calculadora para motel &copy; 2023 - Diseñada para uso móvil</p>
        </div>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', function() {
            const calculateBtn = document.getElementById('calculate-btn');
            const resultContainer = document.getElementById('result-container');
            const errorMessage = document.getElementById('error-message');
            const errorText = document.getElementById('error-text');
            
            // Establecer valores iniciales
            document.getElementById('entry-hour').value = '8';
            document.getElementById('entry-period').value = 'PM';
            document.getElementById('exit-hour').value = '10';
            document.getElementById('exit-period').value = 'PM';
            
            calculateBtn.addEventListener('click', calculateTimeAndCost);
            
            function calculateTimeAndCost() {
                // Ocultar resultados y errores previos
                resultContainer.style.display = 'none';
                errorMessage.style.display = 'none';
                
                // Obtener valores de entrada
                const entryHour = parseInt(document.getElementById('entry-hour').value);
                const entryMinute = parseInt(document.getElementById('entry-minute').value);
                const entryPeriod = document.getElementById('entry-period').value;
                
                const exitHour = parseInt(document.getElementById('exit-hour').value);
                const exitMinute = parseInt(document.getElementById('exit-minute').value);
                const exitPeriod = document.getElementById('exit-period').value;
                
                const tarifa = parseFloat(document.getElementById('tarifa').value);
                
                // Validar tarifa
                if (isNaN(tarifa) {
                    showError('Por favor ingrese una tarifa válida');
                    return;
                }
                
                // Convertir a formato 24 horas
                const entry24 = convertTo24Hour(entryHour, entryMinute, entryPeriod);
                const exit24 = convertTo24Hour(exitHour, exitMinute, exitPeriod);
                
                // Calcular minutos totales
                const entryMinutes = entry24.hours * 60 + entry24.minutes;
                let exitMinutes = exit24.hours * 60 + exit24.minutes;
                
                // Manejar el caso cuando la salida es del día siguiente
                if (exit24.hours < entry24.hours || 
                   (exit24.hours === entry24.hours && exit24.minutes < entry24.minutes)) {
                    exitMinutes += 24 * 60; // Añadir un día (24 horas)
                }
                
                const totalMinutes = exitMinutes - entryMinutes;
                
                // Validar que el tiempo sea positivo
                if (totalMinutes < 0) {
                    showError('La hora de salida no puede ser anterior a la hora de entrada');
                    return;
                }
                
                // Calcular horas y minutos
                const hours = Math.floor(totalMinutes / 60);
                const minutes = totalMinutes % 60;
                
                // Calcular costo
                const totalHours = hours + (minutes / 60);
                const costo = totalHours * tarifa;
                
                // Formatear horas para mostrar
                const formattedEntry = formatTime(entryHour, entryMinute, entryPeriod);
                const formattedExit = formatTime(exitHour, exitMinute, exitPeriod);
                
                // Mostrar resultados
                document.getElementById('result-entry').textContent = formattedEntry;
                document.getElementById('result-exit').textContent = formattedExit;
                document.getElementById('result-time').textContent = `${hours} horas y ${minutes} minutos`;
                document.getElementById('result-tarifa').textContent = `$${tarifa.toFixed(2)}`;
                document.getElementById('result-cost').textContent = `$${costo.toFixed(2)}`;
                
                resultContainer.style.display = 'block';
            }
            
            function convertTo24Hour(hour, minute, period) {
                let hours = hour;
                
                if (period === 'AM') {
                    if (hour === 12) {
                        hours = 0; // 12 AM es 0:00
                    }
                } else { // PM
                    if (hour !== 12) {
                        hours = hour + 12; // Convertir a 24 horas (excepto 12 PM)
                    }
                }
                
                return {
                    hours: hours,
                    minutes: minute
                };
            }
            
            function formatTime(hour, minute, period) {
                return `${hour}:${minute.toString().padStart(2, '0')} ${period}`;
            }
            
            function showError(message) {
                errorText.textContent = message;
                errorMessage.style.display = 'block';
            }
        });
    </script>
</body>
</html>
