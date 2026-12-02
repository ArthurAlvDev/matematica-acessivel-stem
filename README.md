# Equação Acessível

Conversor web **100% local** de LaTeX para **MathML semântico**, com leitura em português e geração de folhas STEM acessíveis em HTML, Markdown e relatório.

- Site: <https://equacao.olacdev.com>
- Licença: MIT
- Feito por **OlacDev** — <https://olacdev.com/>

## O problema

Fórmulas em páginas web são, muitas vezes, imagens ou notação renderizada sem estrutura. Leitores de tela não conseguem ler a expressão, e a pessoa cega ou com baixa visão perde exatamente o conteúdo central da aula. MathML resolve isso quando é semântico — mas escrever MathML à mão é inviável para quem já escreve em LaTeX.

## O que a ferramenta faz

1. **Converte LaTeX em MathML semântico** (`<math>` com `semantics`, `alttext` e anotação de fala em PT-BR).
2. **Gera a leitura em voz**: "fração com numerador menos b mais ou menos raiz quadrada de b ao quadrado menos 4 a c e denominador 2 a".
3. **Monta a folha acessível**: títulos, texto, fórmulas no texto e equações numeradas com leitura e fonte LaTeX.
4. **Exporta** HTML autônomo (abre em qualquer navegador, MathML preservado), Markdown e relatório com erros de sintaxe por linha.
5. **Aponta erros** com a linha exata em vez de falhar em silêncio.

## Como usar

1. Cole o conteúdo em Markdown, com `$...$` para fórmulas no texto e `$$...$$` para equações em destaque.
2. Clique em **Converter**.
3. Revise a pré-visualização e a leitura de cada equação.
4. Exporte a folha `.html` ou `.md`.

## Sintaxe suportada

| Grupo | Comandos |
| --- | --- |
| Estrutura | `\frac{}{}`, `\sqrt{}`, `\sqrt[3]{}`, `^`, `_`, `_^`, `(...)`, `[...]`, `\|...\|` |
| Gregas | `\alpha` … `\omega`, `\Gamma` … `\Omega` |
| Relações | `\le`, `\ge`, `\neq`, `\approx`, `\equiv`, `\to`, `\in`, `\subset`, `\subseteq` |
| Operadores | `\pm`, `\cdot`, `\times`, `\div`, `\infty`, `\partial`, `\emptyset` |
| Grandes operadores | `\sum`, `\prod`, `\int`, `\iint`, `\oint`, `\lim` |
| Funções | `\sin`, `\cos`, `\tan`, `\log`, `\ln`, `\exp`, `\max`, `\min`, `\det`, `\gcd` |
| Texto e acentos | `\text{}`, `\mathrm{}`, `\vec{}`, `\hat{}`, `\bar{}`, `f'` |
| Conjuntos numéricos | `\mathbb{Z}`, `\mathbb{R}`, `\mathbb{N}`, `\mathbb{Q}`, `\mathbb{C}` |

**Não suportado nesta versão:** ambientes `matrix`, `cases`, `align`, `\overbrace`, `\underbrace`, cores e macros personalizadas. O erro é reportado na interface e no relatório.

## Estrutura

```
index.html          interface acessível (atalho, foco visível, status ao vivo)
src/latex.js        tokenizador e parser descendente recursivo (precedência, implícito)
src/mathml.js       AST → MathML + fala PT-BR + forma linear
src/sheet.js        Markdown com $...$ / $$...$$ → folha, Markdown e relatório
src/app.js          interface, pré-visualização em iframe isolado, exportações
tests/              65 testes (node:test), sem dependências
```

## Desenvolvimento

```bash
npm test        # 65 testes
npm run serve   # http://localhost:8081
```

## Decisões de acessibilidade

- `alttext` em **todas** as expressões, mesmo quando o leitor de tela não suporta MathML.
- `annotation encoding="application/x-speech"` com a leitura em PT-BR.
- Texto alternativo descreve a **estrutura** ("fração com numerador …"), não o glifo.
- Interface com foco visível, contraste AA, `aria-live` para status e respeito a `prefers-reduced-motion`.
- Pré-visualização em `iframe sandbox=""`: o HTML gerado nunca executa script na origem do app.

## Privacidade

Nenhuma requisição de rede após o carregamento. Sem cookies, sem analytics, sem fontes externas. A CSP restringe scripts, estilos e frames à própria origem.

## Limitações conhecidas

- Cobertura parcial de LaTeX (subconjunto declarado acima).
- A leitura automática é um rascunho: notação específica de disciplina pode precisar de ajuste manual no `alttext`.
- Sem teste formal com usuários nesta versão.

## Licença

MIT — veja [LICENSE](LICENSE).

Citação sugerida:

> FERREIRA, A. A. **Equação Acessível: conversor local de LaTeX para MathML semântico e folhas STEM acessíveis**. 2026. Software. Disponível em: <https://equacao.olacdev.com>.

## Versionamento (obrigatório para qualquer agente de IA)

Este site mostra a versão no rodapé, no formato `V X.XXX.YYY`:
- **X**: versão maior. Fixa em `1` até o dono decidir mudar.
- **XXX**: sequência deste site. Sobe 1 a cada publicação e nunca repete nem diminui.
- **YYY**: código do agente que fez a mudança. Tabela completa em [AGENTES.md](AGENTES.md).

Ao mexer neste repositório (Equação Acessível, equacao.olacdev.com), todo agente deve, no mesmo trabalho:
1. Subir a versão em `index.html` (elemento `versao-site` no rodapé): XXX + 1, com o seu YYY. A versão nova é sempre maior que a atual.
2. Registrar a mudança no topo do `CHANGELOG.md`: versão, agente (IA, contexto, código), data e o que mudou.
3. Fazer commit e push na branch principal: a Vercel publica sozinha. Conferir a versão no rodapé do site no ar.
4. Atualizar a própria memória com a versão publicada.
5. Se o seu YYY não estiver em `AGENTES.md`: procurar a sua IA e o seu contexto no `AGENTES.md`, no `CHANGELOG.md`
   e no `README.md` de **todos** os repositórios (lista no AGENTES.md). Se já houver um código para você, use esse.
   Se não houver, criar o próximo código livre e adicioná-lo ao `AGENTES.md` de todos os repositórios da lista.

Exemplo de registro no CHANGELOG:

```
## V 1.001.002 — Claude (Sincronia OlacDev, 002) — 2026-12-03
- Mudou tal coisa.
- Corrigiu tal outra.
```
