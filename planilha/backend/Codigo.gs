/**
 * AlocaSim — versão planilha / Base Comum (passo 7)
 *
 * Backend Apps Script vinculado à planilha do módulo. Guarda os dados do
 * AlocaSim (eventos, estudantes, salas e alocações) nesta planilha e lê a
 * Base Comum Escolar somente para importar: estudantes cursando por turma,
 * salas/ambientes, timbre da escola e a camada OPERACIONAL de apoio
 * (sala de educação especial, atendimento individualizado, tempo extra,
 * acompanhante, material adaptado).
 *
 * A camada restrita de Apoio_Estudante (atipia, laudo, CIDs) NUNCA é lida
 * nem enviada ao navegador, e nada é escrito na Base Comum.
 */

var VERSAO_MODULO = 'passo 7 — planilha / Base Comum';
var TAMANHO_PARTE = 40000; // limite de célula do Sheets é 50.000 caracteres

var ABAS = {
  Configuracao: ['chave', 'valor'],
  Dados: ['parte', 'dados_json', 'atualizado_em']
};

function doGet() {
  return HtmlService.createHtmlOutputFromFile('AlocaSim')
    .setTitle('AlocaSim')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function planilhaModulo_() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

function garantirAbas_() {
  var ss = planilhaModulo_();
  Object.keys(ABAS).forEach(function (nome) {
    var aba = ss.getSheetByName(nome);
    if (!aba) {
      aba = ss.insertSheet(nome);
      aba.getRange(1, 1, 1, ABAS[nome].length).setValues([ABAS[nome]]);
      aba.setFrozenRows(1);
    }
  });
}

function texto_(valor) {
  if (valor === null || valor === undefined) return '';
  if (valor instanceof Date) return valor.toISOString();
  return String(valor).trim();
}

function sim_(valor) {
  var t = texto_(valor).toUpperCase();
  return t === 'SIM' || t === 'S' || t === 'TRUE' || t === '1';
}

function lerObjetos_(ss, nomeAba) {
  var aba = ss.getSheetByName(nomeAba);
  if (!aba) return { cabecalhos: [], linhas: [] };
  var valores = aba.getDataRange().getValues();
  if (!valores.length) return { cabecalhos: [], linhas: [] };
  var cab = valores[0].map(texto_);
  var linhas = [];
  for (var i = 1; i < valores.length; i++) {
    var obj = {};
    var vazia = true;
    cab.forEach(function (c, j) {
      obj[c] = valores[i][j];
      if (texto_(valores[i][j]) !== '') vazia = false;
    });
    if (!vazia) linhas.push(obj);
  }
  return { cabecalhos: cab, linhas: linhas };
}

function lerConfiguracao_() {
  var config = {};
  lerObjetos_(planilhaModulo_(), 'Configuracao').linhas.forEach(function (linha) {
    config[texto_(linha.chave)] = texto_(linha.valor);
  });
  return config;
}

function gravarConfiguracao_(novos) {
  garantirAbas_();
  var aba = planilhaModulo_().getSheetByName('Configuracao');
  var atuais = lerConfiguracao_();
  Object.keys(novos).forEach(function (chave) { atuais[chave] = novos[chave]; });
  var linhas = Object.keys(atuais).sort().map(function (chave) {
    return [chave, atuais[chave]];
  });
  aba.clearContents();
  aba.getRange(1, 1, 1, 2).setValues([ABAS.Configuracao]);
  if (linhas.length) aba.getRange(2, 1, linhas.length, 2).setValues(linhas);
}

/* ---------------- estado do módulo (eventos, estudantes, salas) ---------------- */

function obterEstado() {
  garantirAbas_();
  var partes = lerObjetos_(planilhaModulo_(), 'Dados').linhas
    .sort(function (a, b) { return Number(a.parte) - Number(b.parte); })
    .map(function (linha) { return texto_(linha.dados_json); });
  var db = null;
  if (partes.length) {
    try { db = JSON.parse(partes.join('')); } catch (e) { db = null; }
  }
  var config = lerConfiguracao_();
  return {
    db: db,
    id_base_comum: config.id_base_comum || '',
    versao_modulo: VERSAO_MODULO
  };
}

function salvarEstado(dbJson) {
  garantirAbas_();
  var texto = String(dbJson || '');
  JSON.parse(texto); // valida antes de gravar
  var aba = planilhaModulo_().getSheetByName('Dados');
  var agora = new Date().toISOString();
  var linhas = [];
  for (var i = 0; i < texto.length; i += TAMANHO_PARTE) {
    linhas.push([linhas.length + 1, texto.substring(i, i + TAMANHO_PARTE), agora]);
  }
  if (!linhas.length) linhas.push([1, '{}', agora]);
  aba.clearContents();
  aba.getRange(1, 1, 1, 3).setValues([ABAS.Dados]);
  aba.getRange(2, 1, linhas.length, 3).setValues(linhas);
  return { ok: true, partes: linhas.length, atualizado_em: agora };
}

/* ---------------- leitura da Base Comum (somente leitura) ---------------- */

function extrairIdPlanilha_(endereco) {
  var t = texto_(endereco);
  var m = t.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (m) return m[1];
  if (/^[a-zA-Z0-9-_]{20,}$/.test(t)) return t;
  throw new Error('Endereço da Base Comum não reconhecido. Cole o link da planilha da base.');
}

function abrirBase_(endereco) {
  var idBase = extrairIdPlanilha_(endereco);
  return { id: idBase, ss: SpreadsheetApp.openById(idBase) };
}

function configBase_(base) {
  var config = {};
  lerObjetos_(base, 'Configuracao').linhas.forEach(function (linha) {
    config[texto_(linha.chave)] = texto_(linha.valor);
  });
  return config;
}

function turmasDaBase_(base) {
  var turmas = {};
  lerObjetos_(base, 'Turmas').linhas.forEach(function (t) {
    if (texto_(t.status).toUpperCase() === 'ENCERRADA') return;
    turmas[texto_(t.id_turma)] = {
      id_turma: texto_(t.id_turma),
      nome_turma: texto_(t.nome_turma) || texto_(t.id_turma),
      etapa: texto_(t.etapa),
      serie_ano: texto_(t.serie_ano),
      turno: texto_(t.turno),
      ano_letivo: texto_(t.ano_letivo),
      estudantes: 0
    };
  });
  lerObjetos_(base, 'Matriculas').linhas.forEach(function (m) {
    if (texto_(m.situacao).toUpperCase() !== 'CURSANDO') return;
    var turma = turmas[texto_(m.id_turma)];
    if (turma) turma.estudantes++;
  });
  return Object.keys(turmas).map(function (id) { return turmas[id]; })
    .sort(function (a, b) { return a.nome_turma.localeCompare(b.nome_turma); });
}

function salasDaBase_(base) {
  return lerObjetos_(base, 'Salas_Ambientes').linhas
    .filter(function (s) {
      var status = texto_(s.status).toUpperCase();
      return status !== 'INATIVA' && status !== 'MANUTENCAO';
    })
    .map(function (s) {
      var especial = sim_(s.uso_educacao_especial);
      var capacidade = Number(s.capacidade) || 0;
      var capacidadeNee = Number(s.capacidade_atendimento_nee) || 0;
      return {
        id_sala_base: texto_(s.id_sala),
        nome: texto_(s.nome_sala) || texto_(s.id_sala),
        capacidade: especial && capacidadeNee > 0 ? capacidadeNee : capacidade,
        apoio: especial,
        tipo_ambiente: texto_(s.tipo_ambiente)
      };
    })
    .filter(function (s) { return s.nome && s.capacidade > 0; })
    .sort(function (a, b) { return a.nome.localeCompare(b.nome); });
}

/**
 * Prévia da Base Comum. Não grava nada, nem aqui nem na base.
 * Da aba Apoio_Estudante só contam os atendimentos operacionais;
 * nenhum campo restrito sai daqui.
 */
function lerBaseComum(endereco) {
  garantirAbas_();
  var aberta = abrirBase_(endereco);
  var config = configBase_(aberta.ss);
  var turmas = turmasDaBase_(aberta.ss);
  var salas = salasDaBase_(aberta.ss);
  var apoiosOperacionais = lerObjetos_(aberta.ss, 'Apoio_Estudante').linhas
    .filter(function (a) { return apoioOperacional_(a).atipico; }).length;
  return {
    id_base_comum: aberta.id,
    escola: config.nome_escola || '',
    subtitulo: config.subtitulo_escola || '',
    tem_logo: !!config.logo_timbre,
    ano_letivo: config.ano_letivo_ativo || '',
    turmas: turmas,
    salas: salas,
    apoios_operacionais: apoiosOperacionais
  };
}

/**
 * Camada operacional do apoio: o que a alocação precisa saber.
 * Campos restritos (atipia, laudo, CID) não são lidos aqui.
 */
function apoioOperacional_(a) {
  if (texto_(a.status).toUpperCase() === 'ENCERRADO' ||
      texto_(a.status).toUpperCase() === 'INATIVO') {
    return { atipico: false, obs: '' };
  }
  var salaEspecial = sim_(a.atendimento_sala_educacao_especial) || sim_(a.sala_separada);
  var individualizado = sim_(a.atendimento_individualizado);
  var partes = [];
  if (salaEspecial) partes.push('Sala de educação especial');
  if (individualizado) partes.push('Atendimento individualizado');
  var tempoExtra = Number(a.tempo_extra_pct) || 0;
  if (tempoExtra > 0) partes.push('Tempo extra de ' + tempoExtra + '%');
  if (sim_(a.acompanhante)) partes.push('Acompanhante');
  if (sim_(a.material_adaptado) || sim_(a.prova_adaptada)) partes.push('Material/prova adaptada');
  if (sim_(a.leitor)) partes.push('Leitor');
  if (sim_(a.escriba) || sim_(a.transcritor)) partes.push('Escriba/transcritor');
  return {
    atipico: salaEspecial || individualizado,
    obs: partes.join('; ')
  };
}

/**
 * Importa estudantes das turmas escolhidas, salas e timbre da Base Comum.
 * Devolve os dados para a tela fundir no estado do módulo (sem duplicar);
 * a gravação acontece no salvarEstado. Nada é escrito na base.
 */
function importarBaseComum(endereco, idsTurmas, importarSalas, importarTimbre) {
  garantirAbas_();
  var aberta = abrirBase_(endereco);
  var base = aberta.ss;
  var escolhidas = {};
  (idsTurmas || []).forEach(function (id) { escolhidas[texto_(id)] = true; });

  var pessoas = {};
  lerObjetos_(base, 'Pessoas').linhas.forEach(function (p) {
    pessoas[texto_(p.id_pessoa)] = texto_(p.nome_social) || texto_(p.nome_completo);
  });
  var turmas = {};
  turmasDaBase_(base).forEach(function (t) { turmas[t.id_turma] = t; });

  var apoioPorPessoa = {};
  lerObjetos_(base, 'Apoio_Estudante').linhas.forEach(function (a) {
    var operacional = apoioOperacional_(a);
    if (operacional.atipico || operacional.obs) {
      apoioPorPessoa[texto_(a.id_pessoa)] = operacional;
    }
  });

  var alunos = [];
  lerObjetos_(base, 'Matriculas').linhas.forEach(function (m) {
    if (texto_(m.situacao).toUpperCase() !== 'CURSANDO') return;
    var idTurma = texto_(m.id_turma);
    if (!escolhidas[idTurma]) return;
    var idPessoa = texto_(m.id_pessoa);
    var apoio = apoioPorPessoa[idPessoa] || { atipico: false, obs: '' };
    alunos.push({
      id: texto_(m.numero_matricula) || idPessoa,
      nome: pessoas[idPessoa] || '(sem nome na base)',
      turma: (turmas[idTurma] || {}).nome_turma || idTurma,
      atipico: apoio.atipico,
      obs: apoio.obs
    });
  });
  alunos.sort(function (a, b) {
    return a.turma.localeCompare(b.turma) || a.nome.localeCompare(b.nome);
  });

  var config = configBase_(base);
  var resultado = {
    id_base_comum: aberta.id,
    alunos: alunos,
    salas: importarSalas ? salasDaBase_(base) : [],
    timbre: null
  };
  if (importarTimbre) {
    resultado.timbre = {
      nome: config.nome_escola || '',
      subtitulo: config.subtitulo_escola || '',
      logo: config.logo_timbre || ''
    };
  }
  gravarConfiguracao_({ id_base_comum: aberta.id, versao_modulo: VERSAO_MODULO });
  return resultado;
}
