# Instalar o AlocaSim ligado à Base Comum

Esta é a versão completa para escolas que já têm a **Base Comum Escolar**:
estudantes, salas e timbre são lidos da base, sem redigitar, e os eventos
e alocações ficam guardados numa planilha do próprio módulo, na conta da
escola.

Quem não tem Base Comum usa a **versão avulsa**, sem planilha, na página
do AlocaSim — as duas são o mesmo aplicativo; muda onde os dados moram e
de onde vêm os cadastros.

## Antes de começar: os três endereços

1. **Endereço `/copy`** (da planilha-modelo): instala uma cópia própria
   na conta da escola. É o link de instalação.
2. **Endereço `/exec`** (do aplicativo implantado): abre o AlocaSim de
   quem já instalou. É de uso interno da coordenação — o AlocaSim não tem
   login próprio, então **nunca divulgue o seu `/exec`** nem o passe como
   link de instalação.
3. **Repositório**: guarda o kit — código e roteiro. A instalação acontece
   na conta da escola, seguindo os passos abaixo.

## ⚠ Alerta antes de autorizar o Google

- **Escolha da conta**: use a conta dona da cópia da planilha. A cópia, o
  aplicativo e os dados ficam nessa conta.
- **Aviso de aplicativo não verificado**: o Google pode mostrar “O Google
  não verificou este app”. O caminho é **Avançado → Acessar (nome do
  projeto)**. Só prossiga se você colou o código deste kit.
- **Permissões pedidas**: acesso à planilha da cópia (guardar eventos e
  alocações) e leitura da planilha da Base Comum que você indicar. O
  AlocaSim **nunca escreve na Base Comum** e não lê atipia, laudo ou CID —
  só o atendimento operacional de apoio (sala especial, atendimento
  individualizado, tempo extra, acompanhante, material adaptado).
- **Conta institucional pode ser bloqueada** por regra do administrador
  da rede. Nesse caso, peça a liberação ou instale numa conta da escola
  autorizada.

## 1. Copie a planilha-modelo

Abra o link de cópia e clique em **Fazer uma cópia**:

> https://docs.google.com/spreadsheets/d/1bLqDyEwJP_Z84M3_jKwI2ap02mI8I8Ofog5h4_LpPrk/copy

A cópia nasce só com a estrutura — nenhum estudante, nenhum evento.
Renomeie para algo como **AlocaSim — nome da escola** e guarde numa pasta
da escola no Drive. Trabalhe sempre na **sua cópia**.

## 2. Cole o backend e a tela no Apps Script da cópia

1. Na planilha copiada, abra **Extensões → Apps Script**.
2. No arquivo **Código.gs**, apague tudo e cole todo o conteúdo de
   [`backend/Codigo.gs`](backend/Codigo.gs). Salve.
3. Crie um arquivo HTML chamado exatamente **AlocaSim** (menu **+ →
   HTML**), apague o exemplo e cole todo o conteúdo de
   [`frontend/AlocaSim.html`](frontend/AlocaSim.html). Salve.

## 3. Implante como aplicativo da Web

1. **Implantar → Nova implantação → Aplicativo da Web**.
2. Executar como: **Eu**. Quem tem acesso: conforme a regra da escola
   (somente a organização, quando houver domínio).
3. Implante, autorize e guarde o endereço `/exec` — é ele que a
   coordenação abre no dia a dia.

Ao atualizar o backend numa versão futura, é preciso **implantar nova
versão** para as mudanças valerem no endereço publicado; salvar o código
sozinho não atualiza o aplicativo no ar.

## 4. Primeira abertura: ligue à Base Comum

1. Abra o `/exec`. Na primeira vez, um evento de exemplo fictício ajuda a
   conhecer as telas; apague quando quiser.
2. No cartão **Base Comum Escolar** do Dashboard, cole o link da planilha
   da Base Comum da escola e clique em **Ler prévia**.
3. Confira a prévia: marque as turmas, salas e timbre que quer importar e
   confirme. Estudantes entram pela matrícula, sem duplicar ao reler a
   base; eventos já montados não são apagados.
4. Crie o evento real: o timbre já vem da base, os estudantes já estão
   cadastrados com a marcação operacional de apoio, e as salas já existem
   com capacidade — incluindo a de educação especial como sala de apoio.

## O gabarito é ZipGrade de 20 questões

A folha incorporada segue o padrão de leitura do **ZipGrade, com 20
questões** (A–E, 3 por página). O AlocaSim gera a folha nomeada e
identificada por sala; a leitura e a correção são feitas no aplicativo
ZipGrade. Para outra quantidade de questões, use o FAQ da tela de
geração para carregar um modelo próprio.

## Teste curto depois de instalar

1. Importe uma turma pela prévia e confira a contagem de estudantes.
2. Crie um evento, aloque e gere um gabarito e uma folha de redação:
   nome da escola e logotipo devem vir da Base Comum.
3. Feche e reabra o `/exec`: evento e alocação devem continuar lá.
