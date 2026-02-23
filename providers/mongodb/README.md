# Terraform + MongoDB (database `airflow`)

Este projeto usa Terraform para executar um script no MongoDB via `mongosh`.

Ele cria:
- Database: `airflow` (ou o valor de `database_name`)
- Collection de exemplo: `tabela_ficticia`
- Collection para vagas do LinkedIn: `linkedin_jobs`
- Estrutura com 5 campos ("colunas"):
  - `nome`
  - `email`
  - `status`
  - `prioridade`
  - `criado_em`

## Pré-requisitos

- Terraform >= 1.5
- `mongosh` instalado
- Variável de ambiente `MONGO_STRING` definida

Instalação do `mongosh` (Debian/Ubuntu):

```bash
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://pgp.mongodb.com/server-8.0.asc | sudo gpg --dearmor -o /etc/apt/keyrings/mongodb-server-8.0.gpg
echo "deb [ signed-by=/etc/apt/keyrings/mongodb-server-8.0.gpg ] https://repo.mongodb.org/apt/debian bookworm/mongodb-org/8.0 main" | sudo tee /etc/apt/sources.list.d/mongodb-org-8.0.list
sudo apt-get update
sudo apt-get install -y mongodb-mongosh
```

Exemplo:

```bash
export MONGO_STRING='mongodb+srv://usuario:senha@cluster.exemplo.mongodb.net/?retryWrites=true&w=majority'
```

## Como usar

```bash
terraform init
terraform apply
```

## Variáveis

- `database_name` (default: `airflow`)
- `collection_name` (default: `tabela_ficticia`)
- `linkedin_collection_name` (default: `linkedin_jobs`)
- `insert_sample_document` (default: `true`)

Exemplo com variável customizada:

```bash
terraform apply -var="collection_name=minha_tabela"
```

## Observação

No MongoDB, o conceito equivalente a "tabela" é `collection`.
