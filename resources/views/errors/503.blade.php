<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>503 - En Construcción</title>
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
            text-align: center;
        }

        .container {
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
            color: rgba(255, 255, 255, 0.08);
            text-shadow: 0 0 50px rgba(0, 212, 255, 0.1);
            line-height: 1;
            margin-bottom: 10px;
        }

        .title {
            font-size: 36px;
            font-weight: 700;
            color: #fff;
            margin-bottom: 10px;
        }

        .subtitle {
            font-size: 20px;
            color: rgba(255, 255, 255, 0.6);
            margin-bottom: 15px;
        }

        .message {
            font-size: 16px;
            color: rgba(255, 255, 255, 0.5);
            margin-bottom: 30px;
            max-width: 500px;
            margin-left: auto;
            margin-right: auto;
            line-height: 1.6;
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
            border: none;
            cursor: pointer;
        }

        .btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 30px rgba(0, 212, 255, 0.5);
        }

        .construction-icon {
            font-size: 60px;
            margin-bottom: 20px;
        }

        .progress-bar {
            width: 300px;
            height: 4px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 2px;
            margin: 20px auto;
            overflow: hidden;
        }

        .progress-bar .fill {
            height: 100%;
            width: 0%;
            background: linear-gradient(90deg, #00d4ff, #0099ff);
            border-radius: 2px;
            animation: loading 3s ease-in-out infinite;
        }

        @keyframes loading {
            0% { width: 0%; }
            50% { width: 70%; }
            100% { width: 0%; }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="ocean">OCEANO</div>
        <div class="error-code">503</div>
        <div class="construction-icon">🚧</div>
        <div class="title">En Construcción</div>
        <div class="subtitle">Estamos trabajando en algo increíble</div>
        <div class="message">
            Esta página está siendo desarrollada.<br>
            Pronto estará disponible. ¡Vuelve a visitarnos!
        </div>

        <div class="progress-bar">
            <div class="fill"></div>        
    </div>
</body>
</html>