const dbName = process.env.TF_DB_NAME || "airflow";
const fakeCollectionName =
  process.env.TF_COLLECTION_NAME || "tabela_ficticia";
const linkedinCollectionName =
  process.env.TF_LINKEDIN_COLLECTION_NAME || "linkedin_jobs";
const insertSample = (process.env.TF_INSERT_SAMPLE || "true") === "true";

const targetDb = db.getSiblingDB(dbName);

function collectionExists(name) {
  return targetDb.getCollectionNames().includes(name);
}

function ensureCollection(name, schema) {
  if (!collectionExists(name)) {
    targetDb.createCollection(name, {
      validator: {
        $jsonSchema: schema
      }
    });
    print(`Collection '${name}' criada na database '${dbName}'.`);
  } else {
    const result = targetDb.runCommand({
      collMod: name,
      validator: { $jsonSchema: schema },
      validationLevel: "moderate"
    });
    if (result.ok) {
      print(`Schema da collection '${name}' atualizado na database '${dbName}'.`);
    } else {
      print(
        `Falha ao atualizar schema da collection '${name}': ${tojson(result)}`
      );
    }
  }
}

if (collectionExists(fakeCollectionName)) {
  targetDb.getCollection(fakeCollectionName).drop();
  print(
    `Collection fictícia '${fakeCollectionName}' removida da database '${dbName}'.`
  );
}

ensureCollection(linkedinCollectionName, {
  bsonType: "object",
  required: [
    "title",
    "company",
    "location",
    "url",
    "keyword",
    "timestamp",
    "processed",
    "processed_at"
  ],
  properties: {
    title: {
      bsonType: "string",
      description: "Titulo da vaga"
    },
    company: {
      bsonType: "string",
      description: "Empresa"
    },
    location: {
      bsonType: "string",
      description: "Localizacao da vaga"
    },
    url: {
      bsonType: "string",
      description: "URL da vaga"
    },
    keyword: {
      bsonType: "string",
      description: "Palavra-chave usada na busca"
    },
    timestamp: {
      anyOf: [{ bsonType: "string" }, { bsonType: "date" }],
      description: "Data/hora de publicacao"
    },
    processed: {
      bsonType: "bool",
      description: "Status de processamento"
    },
    processed_at: {
      anyOf: [{ bsonType: "string" }, { bsonType: "date" }],
      description: "Data de processamento"
    }
  }
});

if (insertSample) {
  print("Insert sample habilitado, mas nenhuma coleção fictícia será criada.");
}
