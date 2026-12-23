---
title: "Aprove o resultado, não cada etapa"
slug: "approve-outcomes-not-steps"
date: "2026-12-23"
kind: "article"
summary: "Passei a revisar o diff e decidir o que segue para merge, publish ou salvamento, em vez de aprovar cada comando do agente. O acesso dele continuou o mesmo."
tags: [Agentes de Código, Engenharia de Agentes]
draft: false
---

Eu aprovava cada etapa do trabalho do meu agente de código, até os comandos que só liam arquivos. Essas interrupções ficaram difíceis de sustentar. Saber que arquivo o agente ia ler me dizia pouco sobre a mudança que eu ia revisar no fim.

Depois de tantos pedidos para ler arquivos, clicar em Aprovar vira reflexo. Fica mais fácil deixar passar o pedido que merecia atenção. Se eu me afasto, o agente fica parado na próxima aprovação.

Hoje reviso o diff ou o PR para ver se a mudança resolve o que eu pedi. A partir daí, decido o que pode ser salvo e o que segue para merge ou publish.

## Três formas de aprovar o trabalho

Aprovar cada etapa me dá a chance de barrar um comando antes que ele rode. Só que vou avaliando um comando de cada vez. Posso aprovar todas as leituras de arquivo e descobrir no fim que o agente resolveu o problema errado.

Com acesso total e sem aprovação, o agente continua trabalhando sem depender de mim. Ele também pode agir sobre tudo a que o processo tem acesso. Se enviar dados ou alterar um sistema compartilhado, revisar o diff depois não traz os dados de volta nem garante que eu consiga desfazer a alteração.

Dá para combinar a aprovação do resultado com limites que o próprio ambiente aplica. O agente lê, edita e roda testes dentro desses limites. Eu reviso a mudança inteira, e o que fica fora do limite precisa de outra autorização. Se eu restringir demais o ambiente, volto a aprovar ações de rotina. Se der acesso demais, o agente pode fazer algo que eu queria revisar antes.

No meu fluxo, mudei o ponto da revisão, mas o acesso do agente ainda não está restrito a uma pasta. Um diff limpo não mostra que outros arquivos o agente leu nem se ele enviou dados para fora.

## Revisão antes de sair dos limites do ambiente

Em [Running Codex safely at OpenAI](https://openai.com/index/running-codex-safely/), a OpenAI separa o que o Codex consegue fazer de quando ele precisa pedir autorização. O ambiente de execução define onde o agente pode escrever, quais caminhos ficam protegidos e se ele pode acessar a rede. A política de aprovação define quando o Codex precisa de permissão para ir além desses limites.

Em [Auto-review of agent actions without synchronous human oversight](https://openai.com/safety-alignment/auto-review/), a OpenAI explica como outro agente revisa esses pedidos. Ele considera o que a pessoa autorizou, o que a política permite e o que a ação pode causar. Para mim, faz sentido revisar o pedido sem interromper uma pessoa a cada vez.

A OpenAI relata que, no modo Auto-review, as sessões do Codex pararam para pedir aprovação humana com uma frequência cerca de 200 vezes menor do que no modo manual. O número descreve o uso na OpenAI. Eu não contaria com a mesma redução no meu fluxo. A própria OpenAI diz que o Auto-review pode errar e só vê as ações que o Codex pede para executar fora desses limites.

## Onde eu colocaria as aprovações

Eu usaria as mesmas perguntas em qualquer fluxo de desenvolvimento com agentes, independentemente do domínio:

- Dá para desfazer? Reverter uma edição num worktree é diferente de tentar recolher dados que já saíram da máquina.
- Até onde o efeito pode chegar? Uma edição pode ficar só na minha máquina. Um push ou publish pode afetar outras pessoas ou disparar uma automação.
- O que o processo consegue acessar se errar? Eu olho para as pastas, as credenciais e os serviços ao alcance do processo, não só para os arquivos da tarefa.

Se a tarefa é preparar uma mudança num repositório, eu começaria com regras assim:

| Ação | Sai da máquina? | Dá para desfazer? | Regra |
| --- | --- | --- | --- |
| Ler um arquivo do repositório da tarefa | Não | Não altera nada | Permitir |
| Editar um arquivo versionado num worktree separado | Não | Sim | Permitir |
| Apagar um arquivo do projeto que não está no Git e não tem backup | Não | Não | Pedir aprovação |
| Dar push numa branch ou fazer publish de um artefato | Sim | Sem garantia depois que outros têm acesso | Pedir aprovação |
| Enviar credenciais ou arquivos privados para um destino não autorizado | Sim | Não | Bloquear |

Com essas regras, o agente pode preparar o diff sem me esperar. Se quiser dar push, verifico a branch e o destino antes de autorizar. Já apagar o arquivo sem backup exige aprovação, mesmo sendo uma ação local.

Por enquanto, mantenho a aprovação no resultado. Ainda não tenho um fluxo em que eu confie para rodar sozinho. Se rejeitar o PR não desfaz o dano, quero que o ambiente bloqueie a ação até que ela seja autorizada.
