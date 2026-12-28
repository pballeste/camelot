# Harmonic DJing

[![Harmonic DJing](marca/Harmonic-DJing-Dark.png)](https://pballeste.github.io/camelot/)

**[Estudar no guia](https://pballeste.github.io/camelot/) · [Consultar no celular](https://pballeste.github.io/camelot/calculadora/) · [Girar o disco no guia](https://pballeste.github.io/camelot/#calculadora)**

Oficina de mixagem harmônica em português para DJs que usam rekordbox, CDJ, XDJ ou controladoras. O guia combina animações, exemplos sonoros e exercícios. Na cabine, abra a calculadora, selecione o tom da faixa e teste as sugestões no fone.

Na roda completa, o anel interno mostra os tons menores (A) e o externo mostra os maiores (B). A [vista Disco](https://pballeste.github.io/camelot/calculadora/?tom=8A&vista=disco) reproduz as seis janelas do protótipo.

Experimente [8A, Lá menor](https://pballeste.github.io/camelot/calculadora/?tom=8A). Compare 7A, 9A e 8B. Toque numa sugestão para avançar ou use **Desfazer**.

## Materiais

| Para | Arquivo |
| --- | --- |
| Estudar e ouvir | [Guia completo](index.html) com estilos, animações e áudio no próprio HTML |
| Consultar durante o set | [Calculadora móvel](calculadora/index.html) |
| Imprimir a roda | [33 × 48 cm](impressao/calculadora/Harmonic-DJing-33x48.pdf) ou [33 × 48,3 cm](impressao/calculadora/Harmonic-DJing-A3-Plus.pdf) |
| Conferir a montagem | [Prévia](impressao/calculadora/03-montada.svg) · [Instruções](impressao/calculadora/Montagem.txt) · [24 posições](impressao/calculadora/conferencia.csv) |
| Preparar a gráfica | [Guia de produção](docs/producao.md) · [Artes](impressao/calculadora/arte/) · [Linhas de corte](impressao/calculadora/corte/) |
| Aplicar a marca | [Logo, ícone e variantes em SVG e PNG](marca/) |

### Fichas de 15 × 15 cm

1. [Roda de Camelot](impressao/fichas/Harmonic-DJing-01.svg)
2. [Transições harmônicas](impressao/fichas/Harmonic-DJing-02.svg)
3. [Guia de tonalidades](impressao/fichas/Harmonic-DJing-03.svg)
4. [Círculo das quintas](impressao/fichas/Harmonic-DJing-04.svg)

## Manutenção

O GitHub Pages publica a raiz de main, sem compilação. Preserve o caminho calculadora/ e a âncora #calculadora do guia. Os SVG de impressão e os gráficos embutidos no guia são arquivos independentes. Ao mudar tonalidades, atualize também a tabela de conferência.

Na raiz do projeto, execute com Node.js e Python 3, sem instalar pacotes adicionais.

~~~sh
node testes/guia.cjs
node testes/calculadora.cjs
python3 -m http.server 8080 --bind 127.0.0.1
~~~

Abra [o guia local](http://127.0.0.1:8080/) e teste o botão da versão móvel. Confira o tom recebido, os dois anéis, a troca de visualização, o retorno pelo botão Desfazer e a reprodução dos exemplos após o toque.

Projeto de Persival Ballesté.
