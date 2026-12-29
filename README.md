# AlocaSim

Alocação de estudantes em salas para provas e simulados — misturando turmas,
respeitando salas de apoio — com geração de **gabaritos nomeados e
identificados por sala** e **folhas de redação** nomeadas, prontos para
imprimir.

Faz parte do [Escola em Módulos](https://escolaemmodulos.com.br/): módulos
gratuitos, feitos por professores para escolas públicas.

## Duas versões completas

- **Avulsa, sem planilha:** arquivo HTML único; os dados ficam no
  navegador de quem usa. O botão **Backup** exporta um arquivo JSON para
  guardar o trabalho ou levar para outro computador, e o **Restaurar
  Backup** traz de volta. Ideal para conhecer e para uso pontual.
- **Ligada à Base Comum Escolar** (pasta [`planilha/`](planilha/)):
  estudantes, salas e timbre são lidos da Base Comum da escola, sem
  redigitar, e eventos e alocações ficam guardados numa planilha do
  módulo na conta da escola. A leitura é somente leitura e atipia, laudo
  e CID nunca entram no AlocaSim — só o atendimento operacional de apoio.
  Instale pelo [roteiro da versão planilha](planilha/INSTALAR.md).
- **Degustação:** na primeira abertura, um evento de exemplo com estudantes
  e salas fictícios já vem alocado, para conhecer o resultado sem cadastrar
  nada. Apague o exemplo quando for usar de verdade.
- **Impessoal:** o timbre (nome da instituição, complemento e logotipo) é
  configurado em cada evento e sai no cabeçalho dos gabaritos, das folhas de
  redação e dos relatórios. Serve para qualquer instituição.

## Sobre o gabarito e o ZipGrade

A folha de gabarito incorporada segue o padrão de leitura do **ZipGrade,
com 20 questões** (alternativas A–E, 3 gabaritos por página A4 paisagem).
O AlocaSim gera a folha já nomeada e identificada por sala; **a leitura e a
correção das respostas são feitas no aplicativo ZipGrade**. Para outra
quantidade de questões, a tela de geração tem prévia do modelo, botão para
baixar o modelo editável (.DOCX) e um FAQ para carregar um modelo próprio.

A folha de redação incorporada tem 30 linhas espaçadas em uma página A4,
com identificação do estudante, turma e sala.

## Uso rápido

1. Abra o `index.html` no navegador (ou a página publicada).
2. Crie o evento e configure o timbre da instituição.
3. Importe os estudantes colando a lista (matrícula, nome, turma e, se
   houver, atendimento individualizado) e cadastre as salas.
4. Execute a alocação — se faltarem vagas, o sistema avisa quem ficou sem
   sala.
5. Gere os gabaritos e as folhas de redação: saem ordenados por sala, em
   .DOCX pronto para imprimir.
6. Exporte o backup JSON ao final de cada uso importante.

Veja o [INSTALAR.md](INSTALAR.md) para os detalhes.
