# Como usar o AlocaSim

O AlocaSim tem **duas versões completas**. Esta página é a **avulsa**: um
arquivo HTML único que roda no navegador, sem planilha nem servidor.
Escolas que já têm a **Base Comum Escolar** usam a versão ligada a ela —
estudantes, salas e timbre lidos da base, dados guardados na planilha do
módulo — instalada pelo [roteiro da pasta `planilha/`](planilha/INSTALAR.md).

## Dois jeitos de usar

- **Conhecer (degustação):** abra a página publicada. Na primeira abertura
  já existe um evento de exemplo, com estudantes e salas fictícios,
  alocado. Gere os gabaritos e as folhas de redação dele para ver o
  resultado antes de cadastrar qualquer dado real.
- **Usar de verdade:** baixe o `index.html` deste repositório e abra no
  navegador do computador da escola (clique duplo no arquivo). Os dados
  ficam salvos nesse navegador. Para guardar ou mudar de computador, use
  **Backup → Exportar** (gera um arquivo JSON) e, no outro lugar,
  **Restaurar Backup**.

## Antes da primeira prova

1. **Crie o evento** e, no bloco *Timbre do evento*, escreva o nome da sua
   instituição, o complemento e envie o logotipo (PNG ou JPG). É isso que
   sai no cabeçalho dos gabaritos, das folhas de redação e dos relatórios.
2. **Importe os estudantes** colando a lista da secretaria (matrícula,
   nome, turma; marque o atendimento individualizado quando houver — essa
   informação serve só para a alocação em sala de apoio e não é impressa
   nos gabaritos).
3. **Cadastre as salas** com a capacidade de cada uma, marcando as de
   apoio.
4. **Execute a alocação.** Se faltarem vagas, o AlocaSim avisa pelo nome
   quem ficou sem sala: amplie as salas e execute de novo.
5. **Gere os materiais:** gabaritos e folhas de redação saem em .DOCX,
   ordenados por sala e nome, com conferência antes de gerar.

## O gabarito é ZipGrade de 20 questões

A folha incorporada segue o padrão de leitura do **ZipGrade, com 20
questões** (A–E, 3 gabaritos por página). O AlocaSim entrega a folha
nomeada e identificada por sala; a leitura e a correção são feitas no
aplicativo ZipGrade, depois da aplicação.

Se a sua prova tem outra quantidade de questões, na tela de geração você
pode baixar o modelo incorporado, ajustar no Word mantendo as marcas de
leitura e carregar como modelo próprio — o FAQ da própria tela explica os
campos aceitos.

## Cuidados

- Os dados vivem no navegador: limpar o histórico/dados do navegador apaga
  o AlocaSim junto. Exporte o backup JSON ao fim de cada evento.
- Confira a primeira tiragem com poucos estudantes antes de imprimir tudo.
- Imprima os gabaritos em tamanho real (100%), sem "ajustar à página",
  para não prejudicar a leitura do ZipGrade.
