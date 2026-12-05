# SeaS - Sea Saviors

Site institucional da ONG SeaS, dedicada ao resgate, reabilitação e soltura de animais marinhos ameaçados pela poluição e atividades humanas.

## O que foi adicionado para a terceira nota

Para tornar o site estático em uma aplicação dinâmica e interativa, foi implementada a sugestão do enunciado: busca de endereço por CEP via API ViaCEP, integrada ao formulário de contato que já existia na página.

### Funcionalidade

No formulário de "Fale conosco" (seção Contato), foi adicionado um campo **CEP**. Quando o usuário preenche o CEP e sai do campo, o JavaScript:

1. Consulta a API pública ViaCEP
2. Se o CEP for válido, preenche automaticamente os campos Endereço, Bairro e Cidade / UF com os dados retornados pela API.
3. Se o CEP for inválido ou não for encontrado, exibe uma mensagem de erro ao lado do campo.

Além disso, o JavaScript também:

- Valida o envio do formulário: impede o envio padrão, exibe uma mensagem de sucesso alterando o conteúdo HTML da página dinamicamente e limpa o formulário.
- Altera o CSS dinamicamente ao rolar a tela: o cabeçalho ganha uma sombra leve quando a página é rolada, melhorando a percepção visual da navegação.

### Requisitos atendidos

| Requisito | Como foi implementado |
|-----------|----------------------|
| Alterar conteúdo HTML e CSS dinamicamente via JS | Mensagem de sucesso injetada no HTML ao enviar o formulário; estilo do header alterado no scroll |
| Usar eventos (cliques, envios de formulário, rolagem) | blur no CEP, submit do formulário, scroll da janela |
| Buscar dados externos e exibir de forma estruturada | Consulta à API ViaCEP com preenchimento automático dos campos de endereço |

### Estrutura de arquivos

```
SeaS/
├── index.html          # HTML (referencia o JS em arquivo separado)
├── css/
│   └── estilo.css      # CSS + estilos dos novos estados (erro/sucesso)
├── js/
│   └── script.js       # Toda a lógica em JavaScript
├── imagens/            # Imagens do site
└── README.md           # Este arquivo
```