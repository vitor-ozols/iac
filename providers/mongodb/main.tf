resource "null_resource" "mongodb_setup" {
  triggers = {
    database_name          = var.database_name
    collection_name        = var.collection_name
    linkedin_collection    = var.linkedin_collection_name
    insert_sample_document = tostring(var.insert_sample_document)
    script_checksum        = filesha256("${path.module}/scripts/setup_airflow.js")
  }

  provisioner "local-exec" {
    interpreter = ["/bin/bash", "-c"]
    command     = <<-EOT
      set -euo pipefail

      if [ -z "$${MONGO_STRING:-}" ]; then
        echo "Erro: variável de ambiente MONGO_STRING não está definida."
        exit 1
      fi

      TF_DB_NAME='${var.database_name}' \
      TF_COLLECTION_NAME='${var.collection_name}' \
      TF_LINKEDIN_COLLECTION_NAME='${var.linkedin_collection_name}' \
      TF_INSERT_SAMPLE='${var.insert_sample_document}' \
      mongosh "$MONGO_STRING" --quiet "${path.module}/scripts/setup_airflow.js"
    EOT
  }
}
