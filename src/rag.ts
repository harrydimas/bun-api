import { Ollama } from 'ollama'
import fs from 'fs'
import { _search, _index } from './elastic'

const ollama = new Ollama({ host: 'http://localhost:11434' })

async function ingest() {
  const text = fs.readFileSync('./docs/bank-rakyat-indonesia_overview.csv', 'utf-8')

  const vector = await ollama.embeddings({ model: 'llama3.1', prompt: text })

  await _index('rag_docs', {
    content: text,
    embedding: vector.embedding,
    metadata: {
      source: 'bank-rakyat-indonesia_overview.csv',
    },
  })

  console.log('✅ Indexed to Elasticsearch')
}

async function search(text: string) {

  const vector = await ollama.embeddings({ model: 'llama3.1', prompt: text })

  const body = {
    size: 5,
    query: {
      script_score: {
        query: { match_all: {} },
        script: {
          source:
            "cosineSimilarity(params.query_vector, 'embedding') + 1.0",
          params: {
            query_vector: vector.embedding,
          },
        },
      },
    },
  };

  await _search('rag_docs', body)
}

search('company name BBRI')
