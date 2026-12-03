<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AgroApp - Todas Culturas</title>
  <link rel="manifest" href="manifest.json" />
  <style>
    :root {
      --green-dark: #1b5e20;
      --green-main: #2e7d32;
      --green-soft: #e8f5e9;
      --orange: #ef6c00;
      --bg: #eef3ee;
      --card: #ffffff;
      --text: #1f2937;
      --muted: #6b7280;
      --border: #d1d5db;
    }
    * { box-sizing: border-box; font-family: 'Segoe UI', Roboto, Arial, sans-serif; }
    body { margin: 0; background: var(--bg); color: var(--text); padding: 14px; }
    .app-wrap { max-width: 780px; margin: 0 auto; }

    .top-header {
      text-align: center;
      background: var(--card);
      border-radius: 14px;
      padding: 16px 14px;
      margin-bottom: 14px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
      border: 1px solid #dce5dc;
    }
    .top-header h1 { margin: 0; font-size: 1.5rem; color: var(--green-dark); }
    .top-header p { margin: 4px 0 0; font-size: 0.9rem; color: var(--muted); }

    .card {
      background: var(--card);
      border-radius: 14px;
      padding: 16px;
      margin-bottom: 14px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
      border: 1px solid #dce5dc;
    }
    .card h2 {
      margin: 0 0 12px;
      font-size: 1.1rem;
      color: var(--green-dark);
    }

    .type-toggle {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 14px;
    }
    .type-btn {
      padding: 13px;
      border-radius: 10px;
      border: 2px solid var(--green-main);
      background: #fff;
      color: var(--green-dark);
      font-weight: 800;
      font-size: 0.95rem;
      cursor: pointer;
    }
    .type-btn.active {
      background: var(--green-main);
      color: #fff;
    }

    label {
      display: block;
      font-weight: 700;
      font-size: 0.9rem;
      margin: 10px 0 5px;
    }
    input[type="text"], input[type="password"], input[type="number"], select, textarea {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid var(--border);
      border-radius: 8px;
      font-size: 0.95rem;
      background: #fff;
      color: var(--text);
    }

    #previewBox {
      margin-top: 10px;
      text-align: center;
      display: none;
    }
    #previewImg {
      max-width: 100%;
      max-height: 250px;
      border-radius: 10px;
      border: 2px solid var(--green-main);
    }

    .btn {
      width: 100%;
      padding: 13px;
      border: none;
      border-radius: 10px;
      font-size: 1rem;
      font-weight: 800;
      cursor: pointer;
      margin-top: 12px;
    }
    .btn-green { background: var(--green-main); color: #fff; }
    .btn-orange { background: var(--orange); color: #fff; }
    .btn:disabled { opacity: 0.6; cursor: not-allowed; }

    .inline-row {
      display: grid;
      grid-template-columns: 1fr 1fr auto;
      gap: 10px;
      align-items: end;
    }
    @media (max-width: 600px) {
      .inline-row { grid-template-columns: 1fr; }
    }

    .status-banner {
      margin-top: 10px;
      padding: 10px 12px;
      border-radius: 8px;
      background: #fff8e1;
      border-left: 4px solid var(--orange);
      font-size: 0.9rem;
      font-weight: 600;
      display: none;
    }

    .diag-result {
      background: var(--green-soft);
      border-left: 5px solid var(--green-dark);
      border-radius: 10px;
      padding: 14px;
      margin-top: 12px;
    }
    .diag-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: 10px;
      margin-bottom: 12px;
    }
    .info-box {
      background: #fff;
      border: 1px solid #c8e6c9;
      border-radius: 8px;
      padding: 9px 11px;
    }
    .info-box small {
      display: block;
      font-size: 0.72rem;
      text-transform: uppercase;
      color: var(--muted);
      font-weight: 700;
    }
    .info-box strong {
      font-size: 0.96rem;
      color: var(--green-dark);
    }
    .detail-block {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 11px 12px;
      margin-top: 8px;
      line-height: 1.48;
      font-size: 0.93rem;
    }
    .detail-block h3 {
      margin: 0 0 5px;
      font-size: 0.95rem;
      color: #b71c1c;
    }

    .my-choice-box {
      background: #fffbf2;
      border: 1px solid #ffcc80;
      border-radius: 10px;
      padding: 12px;
      margin-top: 12px;
    }

    .history-list {
      max-height: 280px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .history-item {
      background: #f9fafb;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 9px 11px;
      font-size: 0.88rem;
      display: flex;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }
    .history-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 10px;
      gap: 10px;
      flex-wrap: wrap;
    }
    .small-btn {
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: #fff;
      font-weight: 700;
      cursor: pointer;
    }
    .hidden { display: none; }
  </style>
</head>
<body>
  <div class="app-wrap">
    <header class="top-header">
      <h1>🌱 AgroApp - TODOS</h1>
      <p>Doenças + Pragas • Todas as culturas • Foto Automática + Minha Escolha</p>
    </header>

    <section class="card">
      <div class="type-toggle">
        <button type="button" class="type-btn active" id="btnDoenca" onclick="setTipo('Doença')">🦠 DOENÇA</button>
        <button type="button" class="type-btn" id="btnPraga" onclick="setTipo('Praga')">🐛 PRAGA</button>
      </div>

      <label for="photoFile">📸 Foto (identifica cultura, doença ou praga automaticamente)</label>
      <input type="file" id="photoFile" accept="image/*" capture="environment" onchange="handlePhotoChange(event)" />
      <div id="previewBox">
        <img id="previewImg" alt="Prévia da foto selecionada" />
      </div>

      <label for="culturaSelect">🌾 Cultura</label>
      <select id="culturaSelect">
        <option value="Qualquer Cultura" selected>Qualquer Cultura (Detectar pela foto)</option>
        <option value="Citros">Citros</option>
        <option value="Cacau">Cacau</option>
        <option value="Banana">Banana</option>
        <option value="Café">Café</option>
        <option value="Pimenta-do-reino">Pimenta-do-reino</option>
        <option value="Tomate">Tomate</option>
        <option value="Pimentão / Pimenta">Pimentão / Pimenta</option>
        <option value="Milho">Milho</option>
        <option value="Soja">Soja</option>
        <option value="Feijão">Feijão</option>
        <option value="Morango">Morango</option>
        <option value="Uva">Uva</option>
        <option value="Mandioca">Mandioca</option>
        <option value="Ornamentais / Flores">Ornamentais / Flores</option>
      </select>

      <label id="alvoLabel" for="alvoSelect">🦠 Doença</label>
      <select id="alvoSelect"></select>

      <label for="obsInput">📝 Observação</label>
      <input type="text" id="obsInput" placeholder="Ex: depois da chuva, tem formiga junto, manchas no fruto..." />

      <label for="caldaLitrosMain">💧 Volume de calda para aplicação (litros)</label>
      <input type="number" id="caldaLitrosMain" value="20" min="0.5" step="0.5" />

      <label for="apiKeyInput">🔑 Chave API Gemini (automático por foto)</label>
      <input type="password" id="apiKeyInput" value="AQ.Ab8RN6J85r3OkK6QYA90O1N2km63bFn_gJhqOdf_KDWdRsWYzw" placeholder="Cole sua chave API..." />

      <button type="button" class="btn btn-green" id="btnDiagnostico" onclick="executarDiagnostico()">
        🔍 DIAGNOSTICAR AGORA
      </button>

      <div id="statusBanner" class="status-banner"></div>

      <div id="resultadoBox" class="diag-result hidden">
        <div class="diag-grid">
          <div class="info-box">
            <small>Cultura</small>
            <strong id="outCultura">-</strong>
          </div>
          <div class="info-box">
            <small>Alvo (Doença / Praga)</small>
            <strong id="outAlvo">-</strong>
          </div>
          <div class="info-box">
            <small>Produto Indicado</small>
            <strong id="outProduto">-</strong>
          </div>
          <div class="info-box">
            <small>Dosagem</small>
            <strong id="outDosagem">-</strong>
          </div>
          <div class="info-box">
            <small>Qtd. de Aplicações</small>
            <strong id="outAplicacoes">-</strong>
          </div>
          <div class="info-box">
            <small>Dias / Intervalo</small>
            <strong id="outDias">-</strong>
          </div>
        </div>

        <div class="detail-block">
          <h3>🧪 Maneira de Manipular e Preparar</h3>
          <div id="outManipulacao">-</div>
        </div>

        <div class="detail-block">
          <h3>🚜 Como Aplicar e Cronograma em Dias</h3>
          <div id="outComoAplicar">-</div>
        </div>

        <div class="my-choice-box">
          <strong>✍️ Minha Escolha (alterar produto manualmente)</strong>
          <label for="escolhaProdutoSelect">Escolher Produto:</label>
          <select id="escolhaProdutoSelect" onchange="toggleOutroInsumo()">
            <option value="Cobre / Bordalesa">Cobre / Bordalesa (2,5 g/L)</option>
            <option value="Enxofre">Enxofre Molhável (3,0 g/L)</option>
            <option value="Neem">Óleo de Neem + Sabão de Potássio (5,0 mL/L)</option>
            <option value="Bt">Bacillus thuringiensis - Bt (2,0 g/L)</option>
            <option value="Fosfito">Fosfito de Potássio (3,0 mL/L)</option>
            <option value="Trichoderma">Trichoderma spp. (2,0 g/L)</option>
            <option value="Sabão de Potássio">Sabão de Potássio (5,0 mL/L)</option>
            <option value="OUTRO">Outro produto (digitar)...</option>
          </select>

          <input type="text" id="outroInsumoNome" class="hidden" style="margin-top:8px;" placeholder="Digite o nome do produto escolhido..." />

          <button type="button" class="btn btn-orange" onclick="aplicarMinhaEscolha()">
            ✅ USAR MINHA ESCOLHA E RECALCULAR
          </button>
        </div>
      </div>
    </section>

    <section class="card">
      <h2>🧪 Calculadora de Dose (Referência)</h2>
      <div class="inline-row">
        <div>
          <label for="calcLitros">Volume de calda (litros)</label>
          <input type="number" id="calcLitros" value="1" min="0.5" step="0.5" />
        </div>
        <div>
          <label for="calcInsumo">Insumo</label>
          <select id="calcInsumo">
            <option value="Bt" selected>Bt</option>
            <option value="Neem">Neem</option>
            <option value="Cobre / Bordalesa">Cobre / Bordalesa</option>
            <option value="Enxofre">Enxofre</option>
            <option value="Fosfito">Fosfito</option>
            <option value="Trichoderma">Trichoderma</option>
            <option value="Sabão de Potássio">Sabão de Potássio</option>
          </select>
        </div>
        <div>
          <button type="button" class="btn btn-green" style="margin-top:0;" onclick="calcularDoseReferencia()">CALCULAR</button>
        </div>
      </div>
      <div id="calcOutput" style="margin-top:10px; font-weight:700; color:var(--green-dark);">
        Bt: 2,0 g para 1 L (2 g/L de referência).
      </div>
    </section>

    <section class="card">
      <h2>📚 Histórico</h2>
      <div id="historyList" class="history-list"></div>
      <div class="history-actions">
        <button type="button" class="small-btn" onclick="limparHistorico()">Limpar</button>
        <button type="button" class="small-btn" onclick="alert('No Chrome/Edge ou celular: toque nos 3 pontinhos (⋮) > Instalar aplicativo ou Adicionar à tela inicial.')">
          📱 COMO INSTALAR COMO APP
        </button>
      </div>
    </section>
  </div>

  <script>
    const DEFAULT_KEY = "AQ.Ab8RN6J85r3OkK6QYA90O1N2km63bFn_gJhqOdf_KDWdRsWYzw";
    const apiKeyInput = document.getElementById('apiKeyInput');
    apiKeyInput.value = localStorage.getItem('agroapp_key_v3') || DEFAULT_KEY;
    apiKeyInput.addEventListener('input', () => {
      localStorage.setItem('agroapp_key_v3', apiKeyInput.value.trim());
    });

    const DOENCAS = [
      'Mancha Foliar', 'Oídio', 'Ferrugem', 'Mofo',
      'Murcha', 'Vírus', 'Fumagina', 'Deficiência',
      'Vassoura-de-bruxa', 'Pinta Preta', 'Antracnose', 'Pinta-preta dos Citros / Melanose'
    ];
    const PRAGAS = [
      'Pulgão', 'Lagarta / Traça', 'Mosca-branca', 'Nematoide',
      'Ácaro Rajado / Ácaro Verde', 'Cochonilha', 'Psilídeo', 'Broca / Percevejo'
    ];

    const INSUMOS = {
      'Bt': { dose: 2.0, un: 'g', apps: '3 aplicações', dias: 'A cada 7 dias (Dias 0, 7 e 14)', manip: '1. Usar EPI. 2. Usar água sem cloro e com pH entre 6,0 e 7,0. 3. Dissolver o pó no balde e completar o volume no tanque sob agitação. Não misturar com cobre.', aplic: 'Aplicar no fim da tarde (após 16h30) para evitar degradação solar; focar folhas novas e frutos atacados.' },
      'Neem': { dose: 5.0, un: 'mL', apps: '3 a 4 aplicações', dias: 'A cada 5 a 7 dias (Dias 0, 5, 10 e 15)', manip: '1. Usar EPI. 2. Misturar o óleo com sabão neutro ou potássico antes de jogar na água para emulsificar bem e não separar na calda.', aplic: 'Aplicar nas horas frescas (manhã cedo ou final da tarde), molhando bem o verso das folhas e brotações.' },
      'Cobre / Bordalesa': { dose: 2.5, un: 'g', apps: '3 aplicações', dias: 'A cada 7 a 10 dias (Dias 0, 10 e 20)', manip: '1. Usar EPI. 2. Pré-diluir em balde com pouca água e adicionar ao tanque com metade da água (pH próximo a 6,5–7,0). 3. Completar volume.', aplic: 'Aplicar de forma preventiva ou logo nos primeiros sintomas, cobrindo uniformemente folhas e frutos sem escorrer em excesso.' },
      'Enxofre': { dose: 3.0, un: 'g', apps: '3 aplicações', dias: 'A cada 7 a 10 dias (Dias 0, 7 e 14)', manip: '1. Usar EPI. 2. Fazer pasta em balde com pouca água antes de colocar no pulverizador. 3. Não aplicar junto com óleo mineral/vegetal (respeitar 15 dias).', aplic: 'Aplicar com temperatura abaixo de 28°C para evitar queima (fitotoxidez) em folhas e frutos.' },
      'Fosfito': { dose: 3.0, un: 'mL', apps: '2 a 3 aplicações', dias: 'A cada 10 a 14 dias (Dias 0, 10 e 20)', manip: '1. Usar EPI. 2. Adicionar na água de pulverização (pH 6,0–6,8) sob agitação constante e completar o volume.', aplic: 'Aplicar via foliar nas horas mais frescas para estimular as defesas naturais da planta.' },
      'Trichoderma': { dose: 2.0, un: 'g', apps: '2 a 3 aplicações', dias: 'A cada 7 dias (Dias 0, 7 e 14)', manip: '1. Usar EPI. 2. Diluir em água limpa sem excesso de cloro e sem fungicidas químicos incompatíveis no tanque.', aplic: 'Aplicar no fim da tarde ou em drench/colo da planta com solo úmido.' },
      'Sabão de Potássio': { dose: 5.0, un: 'mL', apps: '3 aplicações', dias: 'A cada 5 a 7 dias (Dias 0, 5 e 10)', manip: '1. Usar EPI. 2. Diluir diretamente na água limpa até formar solução homogênea.', aplic: 'Aplicar no início da manhã ou final da tarde, atingindo diretamente pulgões, mosca-branca e fumagina.' }
    };

    let tipoAtual = 'Doença';
    let photoBase64 = null;
    let photoMime = 'image/jpeg';
    let ultimoDiagnostico = null;

    function setTipo(tipo) {
      tipoAtual = tipo;
      document.getElementById('btnDoenca').classList.toggle('active', tipo === 'Doença');
      document.getElementById('btnPraga').classList.toggle('active', tipo === 'Praga');
      document.getElementById('alvoLabel').textContent = tipo === 'Doença' ? '🦠 Doença' : '🐛 Praga';

      const sel = document.getElementById('alvoSelect');
      const lista = tipo === 'Doença' ? DOENCAS : PRAGAS;
      sel.innerHTML = lista.map(item => `<option value="${item}">${item}</option>`).join('');
    }

    function handlePhotoChange(event) {
      const file = event.target.files[0];
      if (!file) {
        photoBase64 = null;
        document.getElementById('previewBox').style.display = 'none';
        return;
      }
      photoMime = file.type || 'image/jpeg';
      const reader = new FileReader();
      reader.onload = (e) => {
        document.getElementById('previewImg').src = e.target.result;
        document.getElementById('previewBox').style.display = 'block';
        photoBase64 = e.target.result.split(',')[1];
      };
      reader.readAsDataURL(file);
    }

    function showStatus(msg) {
      const el = document.getElementById('statusBanner');
      el.textContent = msg;
      el.style.display = msg ? 'block' : 'none';
    }

    function fallbackProtocolo(cultura, alvo, obs, litros) {
      const lower = (alvo + ' ' + obs).toLowerCase();
      let chave = tipoAtual === 'Praga' ? 'Neem' : 'Cobre / Bordalesa';
      if (lower.includes('lagarta') || lower.includes('broca')) chave = 'Bt';
      else if (lower.includes('oídio') || lower.includes('ácaro')) chave = 'Enxofre';
      else if (lower.includes('pulgão') || lower.includes('fumagina') || lower.includes('mosca')) chave = 'Sabão de Potássio';

      const info = INSUMOS[chave];
      const total = (info.dose * litros).toFixed(1).replace('.', ',');
      return {
        cultura,
        alvo,
        produto: `${chave} (${info.dose} ${info.un}/L)`,
        dosagem: `${total} ${info.un} para ${litros} L (${info.dose} ${info.un}/L)`,
        qtd_aplicacoes: info.apps,
        intervalo_dias: info.dias,
        manipulacao: info.manip,
        como_aplicar: `${info.aplic} ${obs ? 'Observação considerada: ' + obs + '.' : ''}`
      };
    }

    async function executarDiagnostico() {
      const litros = parseFloat(document.getElementById('caldaLitrosMain').value) || 20;
      const culturaSel = document.getElementById('culturaSelect').value;
      const alvoSel = document.getElementById('alvoSelect').value;
      const obs = document.getElementById('obsInput').value.trim();
      const apiKey = apiKeyInput.value.trim();

      if (photoBase64 && apiKey) {
        const btn = document.getElementById('btnDiagnostico');
        btn.disabled = true;
        showStatus('⏳ Analisando foto automaticamente para identificar cultura, doença/praga e protocolo...');

        const prompt = `Você é um engenheiro agrônomo especialista em fitossanidade. Analise a imagem e os dados do campo (Tipo: ${tipoAtual}; Cultura selecionada: ${culturaSel}; Alvo selecionado: ${alvoSel}; Observação: ${obs || 'nenhuma'}; Volume de calda: ${litros} L).
Responda EXCLUSIVAMENTE em JSON válido sem markdown com estas chaves exatas:
{
  "cultura": "Cultura identificada na foto (ex: Citros / Limão)",
  "alvo": "Doença ou praga identificada na foto",
  "produto": "Produto / ingrediente ativo recomendado",
  "dosagem": "Dose por litro e quantidade total para ${litros} L",
  "qtd_aplicacoes": "Número de aplicações (ex: 3 aplicações)",
  "intervalo_dias": "Intervalo em dias (ex: A cada 7 dias - Dias 0, 7 e 14)",
  "manipulacao": "Passo a passo de EPI, preparo, diluição e pH da calda",
  "como_aplicar": "Como aplicar no campo, horário e cronograma em dias"
}`;

        try {
          const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': apiKey
            },
            body: JSON.stringify({
              contents: [{
                parts: [
                  { text: prompt },
                  { inline_data: { mime_type: photoMime, data: photoBase64 } }
                ]
              }]
            })
          });

          const data = await resp.json();
          if (data.error) throw new Error(data.error.message);

          const raw = data.candidates[0].content.parts[0].text;
          const clean = raw.replace(/```json|```/g, '').trim();
          const parsed = JSON.parse(clean);

          ultimoDiagnostico = parsed;
          renderResultado(parsed);
          salvarHistorico(parsed.cultura, parsed.alvo, obs);
          showStatus('✅ Diagnóstico automático concluído pela foto.');
          btn.disabled = false;
          return;
        } catch (err) {
          showStatus('⚠️ Falha na chamada da API (' + err.message + '). Gerando protocolo técnico com os dados selecionados...');
        } finally {
          btn.disabled = false;
        }
      }

      const culturaFinal = culturaSel === 'Qualquer Cultura' ? 'Cultura não especificada' : culturaSel;
      const proto = fallbackProtocolo(culturaFinal, alvoSel, obs, litros);
      ultimoDiagnostico = proto;
      renderResultado(proto);
      salvarHistorico(proto.cultura, proto.alvo, obs);
      if (!photoBase64) {
        showStatus('ℹ️ Nenhuma foto anexada: diagnóstico gerado pelo seletor manual.');
      }
    }

    function toggleOutroInsumo() {
      const val = document.getElementById('escolhaProdutoSelect').value;
      document.getElementById('outroInsumoNome').classList.toggle('hidden', val !== 'OUTRO');
    }

    function aplicarMinhaEscolha() {
      const litros = parseFloat(document.getElementById('caldaLitrosMain').value) || 20;
      const culturaSel = document.getElementById('culturaSelect').value;
      const alvoSel = document.getElementById('alvoSelect').value;
      const obs = document.getElementById('obsInput').value.trim();
      const chosen = document.getElementById('escolhaProdutoSelect').value;

      const cultura = (ultimoDiagnostico && culturaSel === 'Qualquer Cultura')
        ? ultimoDiagnostico.cultura
        : culturaSel;
      const alvo = (ultimoDiagnostico && !alvoSel)
        ? ultimoDiagnostico.alvo
        : alvoSel;

      if (chosen === 'OUTRO') {
        const nomeCustom = document.getElementById('outroInsumoNome').value.trim() || 'Produto Escolhido';
        const customProto = {
          cultura,
          alvo,
          produto: nomeCustom,
          dosagem: `Conforme bula para ${litros} L de calda`,
          qtd_aplicacoes: '2 a 3 aplicações (conforme monitoramento)',
          intervalo_dias: 'A cada 7 dias (Dias 0, 7 e 14)',
          manipulacao: `1. Usar EPI completo. 2. Encher metade do tanque com água limpa (${(litros / 2).toFixed(1)} L), corrigir pH se necessário (6,0–6,5), adicionar "${nomeCustom}" sob agitação e completar para ${litros} L.`,
          como_aplicar: `Aplicar nas horas mais frescas do dia (manhã cedo ou fim da tarde), garantindo cobertura uniforme. ${obs ? 'Obs: ' + obs : ''}`
        };
        ultimoDiagnostico = customProto;
        renderResultado(customProto);
        showStatus('✅ Protocolo atualizado com sua escolha de produto.');
        return;
      }

      const info = INSUMOS[chosen];
      const total = (info.dose * litros).toFixed(1).replace('.', ',');
      const proto = {
        cultura,
        alvo,
        produto: `${chosen} (${info.dose} ${info.un}/L)`,
        dosagem: `${total} ${info.un} para ${litros} L (${info.dose} ${info.un}/L)`,
        qtd_aplicacoes: info.apps,
        intervalo_dias: info.dias,
        manipulacao: info.manip,
        como_aplicar: `${info.aplic} ${obs ? 'Obs: ' + obs : ''}`
      };
      ultimoDiagnostico = proto;
      renderResultado(proto);
      showStatus('✅ Protocolo recalculado com o produto escolhido por você.');
    }

    function renderResultado(d) {
      document.getElementById('outCultura').textContent = d.cultura;
      document.getElementById('outAlvo').textContent = d.alvo;
      document.getElementById('outProduto').textContent = d.produto;
      document.getElementById('outDosagem').textContent = d.dosagem;
      document.getElementById('outAplicacoes').textContent = d.qtd_aplicacoes;
      document.getElementById('outDias').textContent = d.intervalo_dias;
      document.getElementById('outManipulacao').textContent = d.manipulacao;
      document.getElementById('outComoAplicar').textContent = d.como_aplicar;

      const box = document.getElementById('resultadoBox');
      box.classList.remove('hidden');
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function calcularDoseReferencia() {
      const litros = parseFloat(document.getElementById('calcLitros').value) || 1;
      const insumo = document.getElementById('calcInsumo').value;
      const info = INSUMOS[insumo];
      const total = (info.dose * litros).toFixed(1).replace('.', ',');
      const refStr = String(info.dose).replace('.', ',');
      const litStr = String(litros).replace('.', ',');
      document.getElementById('calcOutput').textContent =
        `${insumo}: ${total} ${info.un} para ${litStr} L (${refStr} ${info.un}/L de referência).`;
    }

    function salvarHistorico(cultura, alvo, obs) {
      const hist = JSON.parse(localStorage.getItem('agroapp_hist_v3') || '[]');
      const agora = new Date().toLocaleString('pt-BR');
      hist.unshift({
        tipo: tipoAtual,
        alvo,
        cultura,
        obs,
        data: agora
      });
      localStorage.setItem('agroapp_hist_v3', JSON.stringify(hist.slice(0, 30)));
      renderHistorico();
    }

    function renderHistorico() {
      const hist = JSON.parse(localStorage.getItem('agroapp_hist_v3') || '[]');
      const el = document.getElementById('historyList');
      if (!hist.length) {
        el.innerHTML = '<div style="color:#6b7280; font-size:0.9rem;">Nenhum registro no histórico ainda.</div>';
        return;
      }
      el.innerHTML = hist.map(item => `
        <div class="history-item">
          <div>
            <strong>[${item.tipo}] ${item.alvo}</strong> — ${item.cultura}
            ${item.obs ? `<div style="color:#4b5563;">Obs: ${item.obs}</div>` : ''}
          </div>
          <div style="color:#6b7280; font-size:0.8rem;">${item.data}</div>
        </div>
      `).join('');
    }

    function limparHistorico() {
      localStorage.removeItem('agroapp_hist_v3');
      renderHistorico();
    }

    setTipo('Doença');
    renderHistorico();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  </script>
</body>
</html>
