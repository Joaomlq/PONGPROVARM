$().ready(function () {
    var canvas = $("#quadro")[0];
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    var ctx = canvas.getContext("2d");

    var pontos1 = 0;
    var pontos2 = 0;

    var bola = {
        "x": canvas.width / 2,
        "y": canvas.height / 2,
        "r": 10,
        "vx": -5, 
        "vy": -5, 
        "cor": "white",
        "t": function () { return this.y - this.r },
        "b": function () { return this.y + this.r },
        "d": function () { return this.x + this.r },
        "e": function () { return this.x - this.r },
        atualiza: function () {
            this.x += this.vx;
            this.y += this.vy;
        },
        desenharObjeto: function () {
            ctx.fillStyle = this.cor;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }
    }

    var p1 = {
        "x": canvas.width / 8,
        "y": canvas.height / 2.8,
        "l": 10,
        "a": 125,
        "vy": 5, // antes 2
        "cor": "white",
        "t": function () { return this.y },
        "b": function () { return this.y + this.a },
        "d": function () { return this.x + this.l },
        "e": function () { return this.x },
        atualiza: function () {
            this.y += this.vy;
        },
        desenharObjeto: function () {
            ctx.fillStyle = this.cor;
            ctx.fillRect(this.x, this.y, this.l, this.a);
        }
    }
    // paddle direito (PC)
    var p2 = {
        "x": canvas.width - canvas.width / 8,
        "y": canvas.height / 2.8,
        "l": 10,
        "a": 125,
        "vy": 6, 
        "cor": "white",
        "t": function () { return this.y },
        "b": function () { return this.y + this.a },
        "d": function () { return this.x + this.l },
        "e": function () { return this.x },
        atualiza: function () {
            this.y += this.vy;
        },
        desenharObjeto: function () {
            ctx.fillStyle = this.cor;
            ctx.fillRect(this.x, this.y, this.l, this.a);
        }
    }

    function detectaColisao(p1, p2) {
        if (p1.b() > p2.t() && p1.d() > p2.e() && p2.b() > p1.t() && p2.d() > p1.e()) {
            if (bola.vy > 0) {
                bola.vy += 2; 
            } else {
                bola.vy -= 2; 
            }
            bola.vx = bola.vx * -1;
        }
        else {
            colisao = false;
        }
    }

    function detectaLimite(obj) {
        if (obj.y < 0) {
            obj.y = 0;
            obj.vy = obj.vy * -1;
        }
        if (obj.y + obj.a > canvas.height) {
            obj.y = canvas.height - obj.a;
            obj.vy = obj.vy * -1;
        }
    }

    function detectaLimiteBola(bola) {
        if (bola.e() <= 0) {
            bola.x = canvas.width / 2;
            bola.y = canvas.height / 2;
            bola.vx = Math.random() < 0.5 ? 5 : -5; 
            bola.vy = (Math.random() * 6 - 3); // 
            pontos2 += 1;
        }
        if (bola.t() <= 0) {
            bola.y = bola.r;
            bola.vy = bola.vy * -1;
        }
        if (bola.d() >= canvas.width) {
            bola.x = canvas.width / 2;
            bola.y = canvas.height / 2;
            bola.vx = Math.random() < 0.5 ? 5 : -5; 
            bola.vy = (Math.random() * 6 - 3);  
            pontos1 += 1;
        }
        if (bola.b() >= canvas.height) {
            bola.y = canvas.height - bola.r;
            bola.vy = bola.vy * -1;
        }
    }

    function apagarTela() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    function desenharTela() {
        apagarTela();

        ctx.fillStyle = "white";
        ctx.font = "40px monospace";
        ctx.textAlign = "center";
        ctx.fillText("PINGA", canvas.width / 2, 40);

        ctx.font = "20px monospace";
        ctx.fillText(pontos1, canvas.width / 4, canvas.height - 10);
        ctx.fillText(pontos2, (canvas.width / 4) * 3, canvas.height - 10);

        bola.atualiza();
        p1.atualiza();
        p2.atualiza();

        detectaColisao(bola, p1);
        detectaColisao(bola, p2);

        detectaLimiteBola(bola);
        detectaLimite(p1);
        detectaLimite(p2);

        bola.desenharObjeto();
        p1.desenharObjeto();
        p2.desenharObjeto();

        requestAnimationFrame(desenharTela);
    }

    desenharTela();

    $(window).keydown(function (event) {
        if (event.which == 38) { // cima
            p1.vy = -5; 
        }
        if (event.which == 40) { // baixo
            p1.vy = 5; 
        }
    });
});
