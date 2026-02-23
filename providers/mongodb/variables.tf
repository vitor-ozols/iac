variable "database_name" {
  description = "Nome da database MongoDB a ser criada"
  type        = string
  default     = "airflow"
}

variable "collection_name" {
  description = "Nome da collection de exemplo"
  type        = string
  default     = "tabela_ficticia"
}

variable "insert_sample_document" {
  description = "Insere um documento de exemplo na collection"
  type        = bool
  default     = true
}

variable "linkedin_collection_name" {
  description = "Nome da collection para vagas do LinkedIn"
  type        = string
  default     = "linkedin_jobs"
}
