# IaC por Provider

Estrutura organizada por provider para facilitar evolução do repositório.

## Pastas

- `providers/mongodb`: projeto Terraform para MongoDB (database `airflow` e collection de exemplo)
- `providers/outro-provider`: placeholder para próximos providers (AWS, GCP, etc.)
git 
## Uso

Entre na pasta do provider que quiser aplicar e rode Terraform normalmente.

Exemplo MongoDB:

```bash
cd providers/mongodb
terraform init
terraform apply
```
