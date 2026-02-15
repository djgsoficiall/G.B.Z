console.log('Hello World!');
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GBZ | Streetwear Premium</title>
    <!-- Google Fonts: Poppins e Cinzel para o Logo -->
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;700&family=Cinzel+Decorative:wght@700&display=swap" rel="stylesheet">
    <style>
        :root {
            --black: #000000;
            --gold-gradient: linear-gradient(135deg, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C);
            --gold-solid: #D4AF37;
            --transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
            background-color: var(--black);
            color: white;
            font-family: 'Poppins', sans-serif;
            overflow-x: hidden;
        }

        /* Efeito de Gradiente Dourado no Texto */
        .gold-text {
            background: var(--gold-gradient);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            display: inline-block;
        }

        /* Logo Estilizado */
        .logo-gbz {
            font-family: 'Cinzel Decorative', serif;
            font-size: 5rem;
            letter-spacing: 10px;
            margin-bottom: 20px;
        }

        /* Botão Premium */
        .btn-gold {
            background: var(--gold-gradient);
            color: black;
            border: none;
            padding: 15px 40px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            cursor: pointer;
            transition: var(--transition);
            border-radius: 2px;
            font-size: 0.9rem;
        }

        .btn-gold:hover {
            transform: scale(1.05);
            filter: brightness(1.2);
            box-shadow: 0 0 20px rgba(191, 149, 63, 0.4);
        }

        /* --- MODO FECHADO --- */
        #modo-fechado {
            height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            padding: 20px;
        }

        .closed-content {
            max-width: 400px;
            animation: fadeIn 1.5s ease;
        }

        .closed-content h2 {
            font-weight: 300;
            margin-bottom: 30px;
            letter-spacing: 1px;
        }

        .form-acesso input {
            width: 100%;
            padding: 15px;
            margin-bottom: 15px;
            background: transparent;
            border: 1px solid #333;
            color: white;
            font-family: 'Poppins', sans-serif;
            outline: none;
        }

        .form-acesso input:focus {
            border-color: var(--gold-solid);
        }

        .success-msg {
            display: none;
            color: var(--gold-solid);
            margin-top: 20px;
            font-weight: 300;
        }

        /* --- MODO ABERTO (DROP) --- */
        #modo-aberto {
            display: none;
        }

        .hero {
            height: 80vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
        }

        .hero h1 { font-size: 1.5rem; font-weight: 300; margin-bottom: 30px; letter-spacing: 5px; }

        /* Grade de Produtos */
        .products-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 40px;
            padding: 50px 10%;
        }

        .product-card {
            text-align: center;
            transition: var(--transition);
        }

        .product-img {
            width: 100%;
            aspect-ratio: 3/4;
            background: #111; /* Placeholder */
            margin-bottom: 20px;
            overflow: hidden;
            position: relative;
        }

        .product-img img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(50%); transition: 0.5s; }
        .product-card:hover img { filter: grayscale(0%); transform: scale(1.05); }

        .product-info h3 { font-weight: 400; margin-bottom: 5px; }
        .product-info p { color: var(--gold-solid); font-weight: 700; margin-bottom: 15px; }

        /* Seção Escassez */
        .scarcity {
            padding: 100px 20px;
            text-align: center;
            background: #050505;
        }

        .timer {
            font-size: 3rem;
            font-weight: 700;
            margin: 20px 0;
            color: var(--gold-solid);
        }

        /* Rodapé */
        footer {
            padding: 50px 20px;
            text-align: center;
            border-top: 1px solid #111;
            font-size: 0.8rem;
            color: #666;
        }

        footer a { color: var(--gold-solid); text-decoration: none; margin: 0 10px; }

        /* Painel Admin Mockup */
        .admin-toggle {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 1000;
            background: rgba(255,255,255,0.1);
            padding: 10px;
            border-radius: 5px;
            font-size: 10px;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
            .logo-gbz { font-size: 3rem; }
            .timer { font-size: 2rem; }
        }
    </style>
</head>
<body>

    <!-- MODO FECHADO -->
    <section id="modo-fechado">
        <div class="closed-content">
            <h1 class="logo-gbz gold-text">GBZ</h1>
            <h2>Drop fechado.<br>Solicite acesso para entrar.</h2>
            
            <div id="acesso-form" class="form-acesso">
                <input type="text" id="nome" placeholder="Seu Nome">
                <input type="email" id="email" placeholder="Seu Melhor E-mail">
                <button class="btn-gold" onclick="solicitarAcesso()">Solicitar Acesso</button>
            </div>

            <div id="success-msg" class="success-msg">
                Seu acesso está em análise. Você será notificado por e-mail.
            </div>
        </div>
    </section>

    <!-- MODO ABERTO -->
    <main id="modo-aberto">
        <header class="hero">
            <h1 class="logo-gbz gold-text">GBZ</h1>
            <h1>EXCLUSIVIDADE NÃO É PARA TODOS.</h1>
            <button class="btn-gold">Comprar Agora</button>
        </header>

        <section class="products-grid">
            <!-- Produto 1 -->
            <div class="product-card">
                <div class="product-img">
                    <img src="https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&q=80&w=600" alt="Camiseta GBZ">
                </div>
                <div class="product-info">
                    <h3>Essential Tee "G" Black</h3>
                    <p>R$ 129,90</p>
                    <button class="btn-gold">Comprar</button>
                </div>
            </div>
            <!-- Produto 2 -->
            <div class="product-card">
                <div class="product-img">
                    <img src="https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&q=80&w=600" alt="Moletom GBZ">
                </div>
                <div class="product-info">
                    <h3>Premium Hoodie GBZ Dourado</h3>
                    <p>R$ 249,90</p>
                    <button class="btn-gold">Comprar</button>
                </div>
            </div>
        </section>

        <section class="scarcity">
            <h2 class="gold-text">PEÇAS LIMITADAS. SEM REPOSIÇÃO.</h2>
            <div class="timer" id="countdown">00:00:00:00</div>
            <p>O drop encerra em breve.</p>
        </section>

        <footer>
            <p>Siga-nos no <a href="#">Instagram @gbz.brand</a></p>
            <p>Suporte: contato@gbzbrand.com</p>
            <br>
            <p>&copy; 2024 GBZ. Todos os direitos reservados.</p>
        </footer>
    </main>

    <!-- BOTÃO ADMIN (PARA TESTE) -->
    <div class="admin-toggle">
        MODO ADM: 
        <button onclick="toggleModo()">Alternar Aberto/Fechado</button>
    </div>

    <script>
        // Lógica de Troca de Modo
        function toggleModo() {
            const fechado = document.getElementById('modo-fechado');
            const aberto = document.getElementById('modo-aberto');
            
            if (fechado.style.display !== 'none') {
                fechado.style.display = 'none';
                aberto.style.display = 'block';
            } else {
                fechado.style.display = 'flex';
                aberto.style.display = 'none';
            }
        }

        // Lógica de Solicitação de Acesso
        function solicitarAcesso() {
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;

            if (nome && email) {
                document.getElementById('acesso-form').style.display = 'none';
                document.getElementById('success-msg').style.display = 'block';
                console.log("Acesso solicitado:", {nome, email});
            } else {
                alert("Por favor, preencha todos os campos.");
            }
        }

        // Contador Regressivo Simples
        function startTimer(duration, display) {
            var timer = duration, days, hours, minutes, seconds;
            setInterval(function () {
                days = parseInt(timer / (60 * 60 * 24), 10);
                hours = parseInt((timer % (60 * 60 * 24)) / (60 * 60), 10);
                minutes = parseInt((timer % (60 * 60)) / 60, 10);
                seconds = parseInt(timer % 60, 10);

                display.textContent = 
                    (days < 10 ? "0" + days : days) + ":" +
                    (hours < 10 ? "0" + hours : hours) + ":" +
                    (minutes < 10 ? "0" + minutes : minutes) + ":" +
                    (seconds < 10 ? "0" + seconds : seconds);

                if (--timer < 0) {
                    timer = 0;
                }
            }, 1000);
        }

        window.onload = function () {
            var duration = 60 * 60 * 48; // 48 horas de exemplo
            var display = document.querySelector('#countdown');
            startTimer(duration, display);
        };
    </script>
</body>
</html>