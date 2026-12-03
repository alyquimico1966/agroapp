<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AgroApp - Diagnóstico Fitossanitário & Manejo</title>
  <link rel="manifest" href="manifest.json" />
  <style>
    :root {
      --primary: #1b5e20;
      --primary-light: #2e7d32;
      --accent: #ef6c00;
      --bg: #f4f6f4;
      --card: #ffffff;
      --text: #1f2937;
      --border: #d1d5db;
    }
    * { box-sizing: border-box; font-family: 'Segoe UI', Roboto, sans-serif; }
    body { margin: 0; background: var(--bg); color: var(--text); padding: 14px; }
    .container { max-width: 720px; margin: 0 auto; }
    header {
      background: var(--primary); color: #fff; padding: 16px;
      border-radius: 10px; margin-bottom: 16px; text-align: center;
    }
    header h1 { margin: 0; font-size: 1.35rem; }
    header p { margin: 4px 0 0; font-size: 0.85rem; opacity: 0.9; }
    .card {
      background: var(--card); border-radius: 10px; padding: 16px;
      margin-bottom: 14px; box-shadow: 0 2px 6px rgba(0,0,0,0.06);
      border: 1px solid var(--border);
    }
    .card h2 {
      margin: 0 0 12px; font-size: 1.05rem; color: var(--primary);
      border-bottom: 2px solid #e8f5e9; padding-bottom: 6px;
    }
    label { display: block; font-weight: 600; font-size: 0.88rem; margin: 10px 0 4px; }
    input[type="text"], input[type="password"], input[type="number"], select {
      width: 100%; padding: 10px; border: 1px solid var(--border);
      border-radius: 6px; font-size: 0.95rem; background: #fff;
    }
    .tabs { display: flex; gap: 8px; margin-bottom: 12px; }
    .tab-btn {
      flex: 1; padding: 10px; border: 1px solid var(--primary);
      background: #fff; color: var(--primary); font-weight: 700;
      border-radius: 6px; cursor: pointer;
    }
    .tab-btn.active { background: var(--primary); color: #fff; }
    .btn {
      width: 100%; padding: 12px; border: none; border-radius: 8px;
      font-size: 1rem; font-weight: 700; cursor: pointer; margin-top: 12px;
    }
    .btn-primary { background: var(--primary-light); color: #fff; }
    .btn-accent { background: var(--accent); color: #fff; }
    .btn:disabled { opacity: 0.6; cursor: not-allowed; }
    #preview-container {
      margin-top: 10px; text-align: center; display: none;
    }
    #preview-img {
      max-width: 100%; max-height: 260px; border-radius: 8px;
      border: 2px solid var(--primary-light);
    }
    .result-box {
      background: #f1f8e9; border-left: 5px solid var(--primary);
      padding: 14px; border-radius: 6px; margin-top: 12px;
    }
    .result-grid {
      display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px;
    }
    .badge {
      background: #fff; padding: 8px 10px; border-radius: 6px;
      border: 1px solid #c8e6c9;
    }
    .badge span { display: block; font-size: 0.75rem; color: #555; text-transform: uppercase; }
    .badge strong { font-size: 0.98rem; color: var(--primary); }
    .protocol-section {
      background: #fff; padding: 12px; border-radius: 6px;
      border: 1px solid #d1d5db; margin-top: 10px; line-height: 1.5;
    }
    .protocol-section h3 { margin: 0 0 6px; font-size: 0.95rem; color: #b71c1c; }
    .hidden { display: none; }
    .status-msg { font-size: 0.9rem; font-weight: 600; color: var(--accent); margin-top: 8px; }
    @media (max-width: 500px) { .result-grid { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>🌱 AgroApp — Fitossanidade & Calda</h1>
      <p>Diagnóstico por Foto (IA) + Protocolo de Aplicação</p>
    </header>

    <!-- Configuração API Key -->
    <div class="card">
      <h2>🔑 Configuração de Reconhecimento por Foto</h2>
      <label for="apiKey">Chave API Google Gemini:</label>
      <input type="password" id="apiKey" value="AQ.Ab8RN6J85r3OkK6QYA90O1N2km63bFn_gJhqOdf_KDWdRsWYzw" placeholder="Cole sua chave..." />
      <small style="color:#555;">Chave pré-configurada. Você pode alterar quando quiser.</small>
    </div>

    <!-- Modo de Operação -->
    <div class="card">
      <h2>🔍 Modo de Diagnóstico</h2>
      <div class="tabs">
        <button class="tab-btn active" id="btnTabAuto" onclick="switchMode('auto')">📸 Automático (Foto)</button>
        <button class="tab-btn" id="btnTabManual" onclick="switchMode('manual')">✍️ Minha Escolha</button>
      </div>

      <!-- MODO AUTOMÁTICO -->
      <div id="mode-auto">
        <label for="photoInput">Tirar Foto ou Selecionar Imagem da Planta:</label>
        <input type="file" id="photoInput" accept="image/*" capture="environment" onchange="previewImage(event)" />
        <div id="preview-container">
          <img id="preview-img" alt="Pré-visualização da planta" />
        </div>

        <label for="volumeCaldaAuto">Volume de Calda / Tanque (Litros):</label>
        <input type="number" id="volumeCaldaAuto" value="20" min="1" />

        <button class="btn btn-primary" id="btnAnalyze" onclick="analyzePhoto()">
          Analisar Foto e Gerar Protocolo
        </button>
        <div id="loadingMsg" class="status-msg hidden">⏳ Analisando cultura, sintomas e formulando calda...</div>
      </div>

      <!-- MODO MANUAL (MINHA ESCOLHA) -->
      <div id="mode-manual" class="hidden">
        <label for="manualCultura">Cultura:</label>
        <select id="manualCultura">
          <option value="Pimentão / Pimenta">Pimentão / Pimenta</option>
          <option value="Tomate">Tomate</option>
          <option value="Pepino / Cucurbitáceas">Pepino / Cucurbitáceas</option>
          <option value="Alface / Folhosas">Alface / Folhosas</option>
          <option value="Milho">Milho</option>
          <option value="Feijão">Feijão</option>
          <option value="Outra Cultura">Outra Cultura</option>
        </select>

        <label for="manualAlvo">Praga ou Doença Identificada:</label>
        <input type="text" id="manualAlvo" placeholder="Ex: Ácaro-branco, Oídio, Mosca-branca, Mancha-bacteriana..." />

        <label for="manualProduto">Produto de Minha Escolha:</label>
        <select id="manualProduto" onchange="toggleCustomProduct()">
          <option value="Abamectina 18 EC">Abamectina 18 EC (Acaricida/Inseticida)</option>
          <option value="Enxofre Molhável 80%">Enxofre Molhável 80% (Fungicida/Acaricida)</option>
          <option value="Óleo de Neem + Sabão Potássico">Óleo de Neem + Sabão Potássico</option>
          <option value="Oxicloreto de Cobre 50%">Oxicloreto de Cobre 50% (Bactericida/Fungicida)</option>
          <option value="Mancozebe 800 WP">Mancozebe 800 WP (Fungicida Protetor)</option>
          <option value="Tiametoxam 250 WG">Tiametoxam 250 WG (Inseticida Sistêmico)</option>
          <option value="Bacillus thuringiensis (Bt)">Bacillus thuringiensis (Lagartas)</option>
          <option value="OUTRO">Outro produto (digitar nome)...</option>
        </select>

        <input type="text" id="customProductName" class="hidden" style="margin-top:8px;" placeholder="Digite o nome comercial ou princípio ativo..." />

        <label for="volumeCaldaManual">Volume de Calda / Bomba (Litros):</label>
        <input type="number" id="volumeCaldaManual" value="20" min="1" />

        <button class="btn btn-accent" onclick="generateManualProtocol()">
          Gerar Protocolo com Minha Escolha
        </button>
      </div>
    </div>

    <!-- RESULTADO / PROTOCOLO DE CAMPO -->
    <div class="card hidden" id="resultCard">
      <h2>📋 Protocolo Técnico de Aplicação</h2>
      <div class="result-box">
        <div class="result-grid">
          <div class="badge">
            <span>Cultura Identificada</span>
            <strong id="resCultura">-</strong>
          </div>
          <div class="badge">
            <span>Doença / Praga</span>
            <strong id="resAlvo">-</strong>
          </div>
          <div class="badge">
            <span>Produto Recomendado</span>
            <strong id="resProduto">-</strong>
          </div>
          <div class="badge">
            <span>Dosagem / Quantidade</span>
            <strong id="resDosagem">-</strong>
          </div>
          <div class="badge">
            <span>Nº de Aplicações</span>
            <strong id="resQtdAplicacoes">-</strong>
          </div>
          <div class="badge">
            <span>Intervalo (Dias)</span>
            <strong id="resIntervalo">-</strong>
          </div>
        </div>

        <div class="protocol-section">
          <h3>🧪 Maneira de Manipular e Preparar a Calda</h3>
          <p id="resManipulacao">-</p>
        </div>

        <div class="protocol-section">
          <h3>🚜 Como Aplicar e Cronograma</h3>
          <p id="resAplicacao">-</p>
        </div>

        <button class="btn btn-primary" style="margin-top:12px;" onclick="transferToManual()">
          ✏️ Ajustar Produto na "Minha Escolha"
        </button>
      </div>
    </div>
  </div>

  <script>
    const DEFAULT_KEY = "AQ.Ab8RN6J85r3OkK6QYA90O1N2km63bFn_gJhqOdf_KDWdRsWYzw";
    const apiKeyInput = document.getElementById('apiKey');
    const savedKey = localStorage.getItem('agroapp_gemini_key');
    apiKeyInput.value = savedKey || DEFAULT_KEY;

    apiKeyInput.addEventListener('input', () => {
      localStorage.setItem('agroapp_gemini_key', apiKeyInput.value.trim());
    });

    let base64Image = null;
    let imageMimeType = 'image/jpeg';

    function switchMode(mode) {
      document.getElementById('mode-auto').classList.toggle('hidden', mode !== 'auto');
      document.getElementById('mode-manual').classList.toggle('hidden', mode !== 'manual');
      document.getElementById('btnTabAuto').classList.toggle('active', mode === 'auto');
      document.getElementById('btnTabManual').classList.toggle('active', mode === 'manual');
    }

    function toggleCustomProduct() {
      const sel = document.getElementById('manualProduto').value;
      document.getElementById('customProductName').classList.toggle('hidden', sel !== 'OUTRO');
    }

    function previewImage(event) {
      const file = event.target.files[0];
      if (!file) return;
      imageMimeType = file.type || 'image/jpeg';
      const reader = new FileReader();
      reader.onload = function(e) {
        document.getElementById('preview-img').src = e.target.result;
        document.getElementById('preview-container').style.display = 'block';
        base64Image = e.target.result.split(',')[1];
      };
      reader.readAsDataURL(file);
    }

    async function analyzePhoto() {
      const apiKey = apiKeyInput.value.trim();
      if (!apiKey) {
        alert('Por favor, preencha a Chave API no campo superior.');
        return;
      }
      if (!base64Image) {
        alert('Selecione ou tire uma foto da planta primeiro.');
        return;
      }

      const litros = parseFloat(document.getElementById('volumeCaldaAuto').value) || 20;
      const btn = document.getElementById('btnAnalyze');
      const loading = document.getElementById('loadingMsg');

      btn.disabled = true;
      loading.classList.remove('hidden');

      const prompt = `Você é um engenheiro agrônomo especialista em fitossanidade. Analise a imagem anexada e responda EXCLUSIVAMENTE em formato JSON válido, sem markdown, com as seguintes chaves exatas:
{
  "cultura": "Nome da cultura agrícola identificada",
  "alvo": "Nome comum e científico da praga ou doença identificada",
  "produto": "Ingrediente ativo e formulação recomendada",
  "dosagem": "Dose por litro e total calculado para ${litros} litros de calda",
  "qtd_aplicacoes": "Número total de aplicações recomendadas (ex: 3 aplicações)",
  "intervalo_dias": "Intervalo em dias entre aplicações (ex: A cada 7 dias)",
  "manipulacao": "Passo a passo detalhado de EPI, ordem de mistura no tanque, pH ideal da calda e cuidados de manipulação",
  "como_aplicar": "Instruções práticas de aplicação (horário, cobertura foliar, bico, dias exatos do cronograma: Dia 0, Dia X...)"
}`;

      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey
          },
          body: JSON.stringify({
            contents: [{
              parts: [
                { text: prompt },
                { inline_data: { mime_type: imageMimeType, data: base64Image } }
              ]
            }]
          })
        });

        const data = await response.json();
        if (data.error) throw new Error(data.error.message);

        const rawText = data.candidates[0].content.parts[0].text;
        const cleanJson = rawText.replace(/```json|```/g, '').trim();
        const result = JSON.parse(cleanJson);

        renderProtocol(result);
      } catch (err) {
        alert('Erro ao analisar imagem: ' + err.message);
      } finally {
        btn.disabled = false;
        loading.classList.add('hidden');
      }
    }

    function generateManualProtocol() {
      const cultura = document.getElementById('manualCultura').value;
      const alvo = document.getElementById('manualAlvo').value.trim() || 'Controle Preventivo / Curativo';
      const selProd = document.getElementById('manualProduto').value;
      const produto = selProd === 'OUTRO'
        ? (document.getElementById('customProductName').value.trim() || 'Produto Personalizado')
        : selProd;
      const litros = parseFloat(document.getElementById('volumeCaldaManual').value) || 20;

      const protocolos = {
        'Abamectina 18 EC': {
          dosePorLitro: 1.0, unidade: 'mL',
          qtd: '2 a 3 aplicações', intervalo: '7 dias (Dias 0, 7 e 14)',
          manip: '1. Usar EPI completo (luvas nitrílicas, máscara PFF2, óculos e macacão). 2. Encher o tanque até 50% com água limpa (pH 5,5 a 6,5). 3. Adicionar ' + (1.0 * litros).toFixed(1) + ' mL de Abamectina agitando continuamente. 4. Completar o volume para ' + litros + ' L.',
          aplic: 'Pulverizar no final da tarde (após 16h30), pois o produto é fotodegradável. Dirigir o jato principalmente para a face inferior das folhas (página abaxial), onde ficam os ácaros e larvas.'
        },
        'Enxofre Molhável 80%': {
          dosePorLitro: 3.0, unidade: 'g',
          qtd: '3 aplicações', intervalo: '7 a 10 dias (Dias 0, 7 e 14)',
          manip: '1. Fazer uma pré-diluição de ' + (3.0 * litros).toFixed(0) + ' g em um balde com pouca água formando uma pasta homogênea. 2. Despejar no pulverizador já com metade da água e completar até ' + litros + ' L. Não misturar com óleos minerais/vegetais (intervalo mínimo de 15 dias).',
          aplic: 'Aplicar com temperatura abaixo de 28°C e boa umidade relativa para evitar fitotoxidez (queima das folhas). Cobertura total da planta.'
        },
        'Óleo de Neem + Sabão Potássico': {
          dosePorLitro: 5.0, unidade: 'mL',
          qtd: '3 a 4 aplicações', intervalo: '5 a 7 dias (Dias 0, 5, 10 e 15)',
          manip: '1. Diluir primeiro o Sabão Potássico (' + (5.0 * litros).toFixed(0) + ' mL) na água para emulsificar. 2. Adicionar o Óleo de Neem (' + (5.0 * litros).toFixed(0) + ' mL) agitando bem para não separar fases. 3. Completar para ' + litros + ' L e usar imediatamente.',
          aplic: 'Aplicar exclusivamente no início da manhã ou final da tarde (sem sol forte). Molhar bem brotações novas e verso das folhas por ação de contato.'
        },
        'Oxicloreto de Cobre 50%': {
          dosePorLitro: 2.5, unidade: 'g',
          qtd: '3 aplicações', intervalo: '7 a 10 dias (Dias 0, 10 e 20)',
          manip: '1. Pré-diluir ' + (2.5 * litros).toFixed(1) + ' g em balde separado. 2. Adicionar ao tanque com água (pH neutro 6,5-7,0 — evitar água muito ácida que libera cobre livre tóxico). 3. Completar até ' + litros + ' L.',
          aplic: 'Aplicar preventivamente ou nos primeiros sintomas de bacterioses/manchas foliares. Evitar aplicar em dias muito frios e úmidos ou na florada aberta.'
        },
        'Mancozebe 800 WP': {
          dosePorLitro: 2.5, unidade: 'g',
          qtd: '3 aplicações', intervalo: '7 dias (Dias 0, 7 e 14)',
          manip: '1. Usar EPI completo. 2. Dissolver ' + (2.5 * litros).toFixed(1) + ' g gradualmente no tanque sob agitação constante para evitar empelotamento. 3. Completar volume para ' + litros + ' L.',
          aplic: 'Fungicida de contato protetor: exige cobertura uniforme de toda a parte aérea antes de chuvas ou irrigação por aspersão. Respeitar carência antes da colheita.'
        },
        'Tiametoxam 250 WG': {
          dosePorLitro: 0.4, unidade: 'g',
          qtd: '2 aplicações', intervalo: '10 a 14 dias (Dias 0 e 14)',
          manip: '1. Pesar ' + (0.4 * litros).toFixed(1) + ' g com precisão. 2. Adicionar os grânulos dispersíveis diretamente na água sob agitação até completa dissolução. 3. Completar até ' + litros + ' L.',
          aplic: 'Pode ser aplicado via pulverização foliar ou via drench/gotejamento no colo da planta. Evitar aplicação durante a visitação de abelhas.'
        },
        'Bacillus thuringiensis (Bt)': {
          dosePorLitro: 1.5, unidade: 'g',
          qtd: '2 a 3 aplicações', intervalo: '5 a 7 dias (Dias 0, 5 e 10)',
          manip: '1. Ajustar pH da água entre 6,0 e 7,0 (água alcalina inativa a bactéria). 2. Diluir ' + (1.5 * litros).toFixed(1) + ' g em ' + litros + ' L sem usar água clorada. 3. Não misturar com fungicidas cúpricos.',
          aplic: 'Aplicar ao entardecer (raios UV degradam os cristais proteicos). Focar nas folhas novas e frutos onde as lagartas recém-eclodidas se alimentam.'
        }
      };

      const info = protocolos[produto] || {
        dosePorLitro: 'Conforme bula', unidade: '',
        qtd: '2 a 3 aplicações (avaliar monitoramento)',
        intervalo: '7 dias (Dias 0, 7 e 14)',
        manip: '1. Equipar-se com EPI completo. 2. Adicionar água limpa até metade do tanque (' + (litros / 2) + ' L), corrigir pH para 6,0–6,5. 3. Adicionar a dose recomendada do produto "' + produto + '" sob agitação e completar para ' + litros + ' L.',
        aplic: 'Aplicar nas horas mais frescas do dia (início da manhã ou final da tarde), garantindo cobertura uniforme sem escorrimento excessivo.'
      };

      const dosagemTexto = typeof info.dosePorLitro === 'number'
        ? `${info.dosePorLitro} ${info.unidade}/L (Total: ${(info.dosePorLitro * litros).toFixed(1)} ${info.unidade} em ${litros} L)`
        : info.dosePorLitro;

      renderProtocol({
        cultura: cultura,
        alvo: alvo,
        produto: produto,
        dosagem: dosagemTexto,
        qtd_aplicacoes: info.qtd,
        intervalo_dias: info.intervalo,
        manipulacao: info.manip,
        como_aplicar: info.aplic
      });
    }

    function renderProtocol(data) {
      document.getElementById('resCultura').textContent = data.cultura;
      document.getElementById('resAlvo').textContent = data.alvo;
      document.getElementById('resProduto').textContent = data.produto;
      document.getElementById('resDosagem').textContent = data.dosagem;
      document.getElementById('resQtdAplicacoes').textContent = data.qtd_aplicacoes;
      document.getElementById('resIntervalo').textContent = data.intervalo_dias;
      document.getElementById('resManipulacao').textContent = data.manipulacao;
      document.getElementById('resAplicacao').textContent = data.como_aplicar;

      const card = document.getElementById('resultCard');
      card.classList.remove('hidden');
      card.scrollIntoView({ behavior: 'smooth' });
    }

    function transferToManual() {
      document.getElementById('manualAlvo').value = document
