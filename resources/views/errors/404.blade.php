<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>404 - Página No Encontrada</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460);
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            color: white;
        }
        
        .container {
            text-align: center;
            padding: 40px;
        }
        
        .ocean {
            font-size: 80px;
            font-weight: 900;
            color: #00d4ff;
            text-shadow: 0 0 30px rgba(0, 212, 255, 0.3);
            letter-spacing: 10px;
            margin-bottom: 20px;
        }
        
        .error-code {
            font-size: 120px;
            font-weight: 900;
            color: rgba(255, 255, 255, 0.1);
            text-shadow: 0 0 50px rgba(0, 212, 255, 0.2);
            line-height: 1;
            margin-bottom: 10px;
        }
        
        .title {
            font-size: 32px;
            font-weight: 600;
            color: #fff;
            margin-bottom: 15px;
        }
        
        .message {
            font-size: 18px;
            color: rgba(255, 255, 255, 0.7);
            margin-bottom: 30px;
        }
        
        .btn {
            display: inline-block;
            padding: 14px 40px;
            background: linear-gradient(135deg, #00d4ff, #0099ff);
            color: white;
            text-decoration: none;
            border-radius: 50px;
            font-weight: 600;
            font-size: 16px;
            transition: all 0.3s ease;
            box-shadow: 0 4px 20px rgba(0, 212, 255, 0.3);
        }
        
        .btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 30px rgba(0, 212, 255, 0.5);
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="ocean">OCEANO</div>
        <div class="error-code">404</div>
        <div class="title">Página No Encontrada</div>
        <div class="message">
            La página que buscas no existe o ha sido movida.
        </div>
        <a href="{{ url('/') }}" class="btn">Volver al inicio</a>
    </div>
</body>
</html>
