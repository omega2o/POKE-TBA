# POKE-TBA - Arquitetura do Sistema

## Objetivo

O POKE-TBA é um sistema para criação e análise de times de Pokémon, com suporte tanto aos jogos oficiais quanto a fangames e hack ROMs que alteram estatísticas, tipos, habilidades, golpes e mecânicas.

---

# Tecnologias

- Node.js
- Express.js
- MongoDB
- Mongoose
- EJS (Frontend inicialmente)
- Bootstrap (Interface)
- PokéAPI (Importação dos dados oficiais)

---

# Arquitetura

Controller
↓
Service
↓
Repository (Model)
↓
MongoDB

---

# Entidades

## Game

Representa um jogo.

Exemplos:

- Official
- Radical Red
- Elite Redux
- Infinite Fusion
- Unbound

---

## Pokemon

Informações imutáveis.

Campos:

- Dex Number
- Nome
- Espécie
- Geração
- Evoluções
- Sprite Oficial

---

## PokemonGameData

Representa um Pokémon dentro de um jogo específico.

Campos:

- Pokémon
- Game
- Tipos
- Stats
- Habilidades
- Moves disponíveis
- Formas
- Tier

---

## Type

Campos:

- Nome
- Weak To
- Resist To
- Immune To

---

## Move

Campos:

- Nome
- Tipo
- Categoria
- Poder
- Precisão
- PP
- Prioridade
- Contato
- Efeito

---

## Ability

Campos:

- Nome
- Descrição

---

## Item

Campos:

- Nome
- Categoria
- Descrição
- Efeito

---

## Team

Campos:

- Nome
- Game
- Lista de Pokémon
- Data de criação

---

## TeamPokemon

Representa um Pokémon dentro do time.

Campos:

- PokemonGameData
- Nature
- Ability
- Item
- Moves
- EVs
- IVs
- Level
- Tera Type (quando aplicável)

---

# Engine

Responsável por:

- Calcular fraquezas
- Calcular resistências
- Calcular imunidades
- Cobertura ofensiva
- STAB
- Sinergia
- Speed Control
- Hazard Control
- Balanceamento físico/especial
- Sugestões automáticas

---

# Futuro

- Login
- Compartilhamento de times
- Exportação Showdown
- Importação Showdown
- IA para sugestão de Pokémon
- Comparação entre jogos
- Comparação entre times
- Simulador de batalha