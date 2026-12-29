<div align="center">

<a href="https://rodneyrinaldi.github.io/stj-mcp-install/"><img src="site/thumbnail.jpg" alt="stj-mcp: jurisprudência do STJ dentro da sua conversa com o Claude. Versão gratuita para Windows." width="720"></a>

[![Versão](https://img.shields.io/github/v/release/rodneyrinaldi/stj-mcp-install?label=vers%C3%A3o&color=d4956a)](https://github.com/rodneyrinaldi/stj-mcp-install/releases/latest)
![Windows 10 e 11](https://img.shields.io/badge/Windows-10%20e%2011-16393f)
![Claude Desktop e Claude Code](https://img.shields.io/badge/Claude-Desktop%20e%20Code-16393f)
[![Licença: uso pessoal gratuito](https://img.shields.io/badge/licen%C3%A7a-uso%20pessoal%20gratuito-16393f)](LICENSE)

**[Baixar para Windows](https://rodneyrinaldi.github.io/stj-mcp-install/)** ·
[Guia de instalação](https://rodneyrinaldi.github.io/stj-mcp-install/guia.html) ·
[Versões](https://github.com/rodneyrinaldi/stj-mcp-install/releases) ·
[Ajuda](#ajuda)

</div>

---

O **stj-mcp** liga o Claude Desktop e o Claude Code a uma base de julgados do
Superior Tribunal de Justiça instalada no seu computador. Você pergunta em português
comum, e o Claude busca os julgados e responde com a citação pronta de cada um.

> [!IMPORTANT]
> Projeto independente, **sem vínculo com o Superior Tribunal de Justiça**. A base é
> um recorte da jurisprudência, não o acervo completo: um resultado vazio não
> significa que não existam julgados sobre o assunto. Confira sempre o texto oficial
> antes de citar uma decisão.

## Como funciona

| | |
|---|---|
| **1. Você pergunta** | Em português comum, na conversa com o Claude, como faria a um colega. |
| **2. O Claude consulta a base** | A base de julgados e a busca ficam no seu computador. |
| **3. Você recebe os julgados** | Com ementa, dados do processo e citação pronta para usar. |

## Recursos

| Recurso | O que faz |
|---|---|
| Busca por significado | Encontra julgados pelo sentido da pergunta, mesmo que a ementa use outras palavras |
| Contraste | Traz um precedente favorável e um desfavorável sobre o mesmo tema |
| Filtros exatos | Órgão julgador, classe, tema, ano, relator, resultado ou trecho literal da ementa |
| Texto da decisão | Abre o julgado completo pelo número do processo |
| Citação pronta | Acompanha todo julgado devolvido |
| Liga e desliga sozinho | A base liga na primeira pergunta e desliga após 10 minutos sem uso, liberando a memória |

## Requisitos

| Item | Necessário |
|---|---|
| Sistema | Windows 10 ou 11, 64 bits |
| Claude | Claude Desktop ou Claude Code |
| Espaço em disco | Cerca de 1,5 GB |
| Memória | Cerca de 1,2 GB livres durante o uso |
| Internet | Só na instalação, para baixar o modelo de busca |
| Permissão | Não precisa ser administrador do computador |

> [!NOTE]
> **A base de julgados já vem no instalador.** É a versão de degustação, reduzida,
> para experimentar. O download de cerca de 1,2 GB feito na instalação é o **modelo
> de busca** bge-m3, o programa que entende o significado das perguntas. Ele não
> contém julgados, é baixado uma única vez e serve para qualquer base.

## Instalação

1. Baixe o instalador na [página de download](https://rodneyrinaldi.github.io/stj-mcp-install/).
2. [Confira o arquivo](#conferir-o-arquivo) pelo código SHA-256.
3. Abra o arquivo e siga o assistente.
4. Feche o Claude por completo, inclusive pelo ícone perto do relógio, e abra de novo.

Para confirmar, pergunte ao Claude: *"Qual o status do stj-mcp?"*

O [guia de instalação](https://rodneyrinaldi.github.io/stj-mcp-install/guia.html)
mostra cada passo com as telas, inclusive o que fazer quando o navegador pausa o
download.

**Ainda não tem o Claude?** Pode instalar o stj-mcp antes. Depois de instalar o
Claude, abra-o uma vez, entre na sua conta, feche-o por completo e rode o instalador
do stj-mcp de novo: ele faz a conexão e mantém a base.

**Para atualizar o programa,** instale a versão nova por cima. A base instalada é
mantida.

### Conferir o arquivo

Baixe o instalador somente da página de download ou da página de
[versões](https://github.com/rodneyrinaldi/stj-mcp-install/releases). No PowerShell,
na pasta do download:

```powershell
Get-FileHash .\stj-mcp-setup-<versão>.exe
```

O resultado deve ser igual ao SHA-256 da página de download e das notas da versão;
maiúsculas e minúsculas não importam. **Se for diferente, não execute o arquivo.**

O instalador ainda não tem assinatura digital. Por isso, o navegador pode pausar o
download e o Windows pode mostrar "O Windows protegeu o computador". Com o SHA-256
conferido, escolha **Manter** no navegador e, no Windows, **Mais informações** e
**Executar assim mesmo**.

<details>
<summary>Conferir também a origem, com o GitHub CLI</summary>

O [GitHub CLI](https://cli.github.com) confirma que o arquivo é o mesmo publicado
neste repositório:

```powershell
gh release verify-asset v<versão> .\stj-mcp-setup-<versão>.exe --repo rodneyrinaldi/stj-mcp-install
```

</details>

## Como usar

Converse normalmente e mencione **stj-mcp** na pergunta, para o Claude saber que deve
consultar esta base.

| Para | Pergunte, por exemplo |
|---|---|
| Pesquisar um assunto | *"Busque no stj-mcp julgados sobre dano moral por atraso de voo."* |
| Ver os dois lados | *"No stj-mcp, traga um julgado favorável e um desfavorável sobre negativa de cobertura por plano de saúde."* |
| Filtrar | *"Liste no stj-mcp os julgados da Terceira Turma de 2023 cuja ementa menciona plano de saúde."* |
| Ler a decisão | *"Mostre a decisão completa do segundo julgado da lista."* |
| Conhecer a base | *"Qual o período e a quantidade de julgados do stj-mcp?"* |

"Favorável" e "desfavorável" referem-se a **quem recorreu** e vêm de uma
classificação automática, não oficial. Leia a decisão antes de usá-la.

## Base completa

A versão gratuita traz uma base reduzida. A base completa (últimos 5 anos ou total)
e as atualizações mensais ou semestrais são entregues à parte, identificadas com o
nome e a OAB do titular, e instaladas com um comando. O passo a passo está no
[guia de instalação](https://rodneyrinaldi.github.io/stj-mcp-install/guia.html#base-completa).

## Privacidade

- **No seu computador:** a base, que é criptografada, e a busca. O programa só usa a
  internet para baixar o modelo de busca.
- **Na conversa com o Claude:** a sua pergunta e os julgados devolvidos são
  processados pela Anthropic, como em qualquer conversa. Não inclua dados sigilosos
  que você não enviaria ao Claude.

## Problemas comuns

| Situação | O que fazer |
|---|---|
| O Claude não encontra o stj-mcp | Feche o Claude por completo e abra de novo. Se continuar, rode o instalador de novo ou use o atalho **Conectar ao Claude**, no menu Iniciar |
| O modelo de busca não foi baixado | Use o atalho **Baixar o modelo de busca**, no menu Iniciar |
| A base está desligada | Peça ao Claude: *"Ligue o stj-mcp."* |
| Nenhum julgado encontrado | Use outras palavras ou menos filtros e confira o período da base |
| Outro erro | Abra o atalho **Verificar a instalação**, no menu Iniciar, e veja o que ele indica |

Mais casos estão no [guia de instalação](https://rodneyrinaldi.github.io/stj-mcp-install/guia.html#problemas).

## Desinstalação

Em **Configurações → Aplicativos → Aplicativos instalados**, escolha **stj-mcp** e
**Desinstalar**. O assistente pergunta se deve apagar também a base e o modelo de
busca.

## Ajuda

- **Dúvida ou erro:** [abra um relato](https://github.com/rodneyrinaldi/stj-mcp-install/issues/new/choose).
  A página é pública: não inclua dados de clientes nem de processos sigilosos.
- **Falha de segurança:** siga a [política de segurança](SECURITY.md), que usa um
  canal privado.

## Licença

Copyright © 2026 Rodney Rinaldi. Todos os direitos reservados.

O uso é gratuito e pessoal, nos termos da [licença](LICENSE), que não permite
redistribuir nem modificar o programa. Este repositório distribui apenas o
instalador; o código-fonte não é público. Os componentes de terceiros e as suas
licenças acompanham o programa instalado.

"Claude" é marca da Anthropic, citada apenas para indicar compatibilidade.
