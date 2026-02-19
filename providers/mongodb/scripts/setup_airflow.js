const dbName = process.env.TF_DB_NAME || "airflow";
const collectionName = process.env.TF_COLLECTION_NAME || "tabela_ficticia";
const insertSample = (process.env.TF_INSERT_SAMPLE || "true") === "true";

const targetDb = db.getSiblingDB(dbName);
const existingCollections = targetDb.getCollectionNames();

if (!existingCollections.includes(collectionName)) {
  targetDb.createCollection(collectionName, {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["nome", "email", "status", "prioridade", "criado_em"],
        properties: {
          nome: {
            bsonType: "string",
            description: "Nome do responsável"
          },
          email: {
            bsonType: "string",
            description: "Email do responsável"
          },
          status: {
            enum: ["novo", "em_andamento", "concluido"],
            description: "Status da tarefa"
          },
          prioridade: {
            enum: ["baixa", "media", "alta"],
            description: "Nível de prioridade"
          },
          criado_em: {
            bsonType: "date",
            description: "Data de criação"
          }
        }
      }
    }
  });

  print(`Collection '${collectionName}' criada na database '${dbName}'.`);
} else {
  print(`Collection '${collectionName}' já existe na database '${dbName}'.`);
}

if (insertSample) {
  targetDb.getCollection(collectionName).updateOne(
    { email: "exemplo@ficticio.com" },
    {
      $set: {
        nome: "Tarefa Exemplo",
        email: "exemplo@ficticio.com",
        status: "novo",
        prioridade: "media",
        criado_em: new Date()
      }
    },
    { upsert: true }
  );

  print("Documento de exemplo inserido/atualizado.");
}
