# Site da Prefeitura Municipal de Borba – AM

Protótipo do site institucional da Prefeitura de Borba, feito com HTML, CSS e JavaScript puros (sem frameworks e sem etapa de build). O layout foi inspirado nos sites das prefeituras de Presidente Figueiredo, Porto Velho, Manaus e Apuí, e usa as cores do brasão do município.

## Páginas

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Página inicial: carrossel, faixa de clima e nível do rio, serviços mais acessados, últimas notícias, secretarias e banners de acesso rápido |
| `processo-seletivo.html` | Lista de editais com filtro por situação (abertos, em andamento, encerrados) e etapas do processo |
| `transparencia.html` | Indicadores orçamentários, busca por assunto, atualizações recentes e acesso à informação (e-SIC) |

## Estrutura de pastas

```
site/
├── index.html
├── processo-seletivo.html
├── transparencia.html
├── css/style.css      estilos de todo o site (inclui as regras para celular)
├── js/main.js         interações
└── img/
    ├── logo.png
    ├── borba-praca.jpg
    ├── borba-aerea.jpg
    └── borba-igreja.jpg
```

## Como abrir

Não é preciso instalar nada. Descompacte o zip e abra o arquivo `index.html` no navegador. Para publicar, envie a pasta inteira (mantendo a estrutura acima) para qualquer hospedagem de sites estáticos.

## O que o JavaScript faz

- Menu que abre e fecha no celular.
- Carrossel da página inicial, com troca automática a cada 5 segundos e pontos clicáveis.
- Botões de acessibilidade: A- e A+ (tamanho da letra) e alto contraste, que fica salvo no navegador.
- Abas da página de Processo Seletivo, que filtram os editais por situação.
- Campo da Transparência que filtra os assuntos enquanto se digita.

## Como editar

- **Textos e links:** edite diretamente os arquivos `.html`. Os links de Prefeitura, Secretarias, Notícias, Turismo e Contato ainda apontam para `#`, porque essas páginas não foram criadas.
- **Fotos:** substitua os arquivos em `img/` mantendo os mesmos nomes, ou altere o nome nos arquivos HTML. Prefira fotos com pelo menos 1600 px de largura para o carrossel.
- **Clima e nível do rio:** ficam na faixa logo abaixo do menu em `index.html`. São valores fixos e precisam ser atualizados à mão (atualmente 26 °C e 6,31 m).
- **Orçamento:** os indicadores ficam em `transparencia.html` (receita bruta realizada e despesa bruta empenhada de 2024, e FPM estimado de 2026; fonte IBGE/SICONFI).
- **Cores:** definidas no início de `css/style.css`: azul-marinho `#0c1466`, verde `#1f9d4f` e amarelo `#f2e30f`.

## Dados oficiais já incluídos

- Endereço: Avenida 13 de Maio, nº 108, Centro, Borba – AM, CEP 69.200-000
- CNPJ: 04.477.568/0001-59

## Pendências antes de publicar

- Substituir os dados de exemplo: telefone, e-mail, horário de atendimento, editais, datas, números de edital, documentos e tabelas de atualizações recentes.
- Trocar as fotos por versões em alta resolução. A foto aérea tem a marca d'água "BORBA/TURISMO".
- Criar as páginas que faltam (Secretarias, Notícias, Turismo, Contato e detalhe de edital) e ligar os links.
- Manter a data de atualização de cada documento e indicador da Transparência sempre verdadeira, com dados atualizados.
- Conferir os dados orçamentários na fonte original antes de divulgar.
- Testar em aparelhos reais, principalmente celulares.

## Créditos

Logo e fotos fornecidos pela equipe do projeto. Ícones desenhados em SVG dentro das próprias páginas. Fonte do sistema (sem arquivos de fontes externos).
