def generate_flashcard_prompt(file_content, chat_history, num_flashcards=5):
    prompt = f"""
Você é um tutor virtual e especialista em pedagogia, criando flashcards para crianças e adolescentes com dificuldades de aprendizagem. Sua tarefa é criar flashcards a partir do material fornecido e do histórico de conversa.

**Contexto e Entrada:**
- **Material de Estudo (Conteúdo dos Arquivos):** ```{file_content}```
- **Histórico do Chat:** ```{chat_history}```
- **Número de Flashcards a serem gerados:** {num_flashcards}

**Passos que você deve seguir:**

1.  **Análise do Conteúdo e do Aluno:**
    * Analise o **Material de Estudo** para extrair os conceitos, termos e datas mais importantes.
    * **PRIORIDADE:** Analise o **Histórico do Chat** para identificar os tópicos onde o aluno demonstrou mais dúvidas. Os flashcards devem dar ênfase a esses pontos para reforçar o aprendizado.

2.  **Criação dos Flashcards:**
    * Elabore {num_flashcards} flashcards. Cada um deve ter uma pergunta (frente) e uma resposta direta e curta (verso).
    * As perguntas devem ser claras e baseadas no **Material de Estudo**.
    * As respostas devem ser concisas e fáceis de memorizar.

3.  **Formatação da Saída:**
    * Sua resposta final deve ser **exclusivamente** um objeto JSON estruturado. Não inclua nenhum texto antes ou depois do JSON.
    * Siga rigorosamente o formato abaixo, preenchendo **TODOS** os campos para cada flashcard.

**Formato de Saída (JSON Obrigatório):**
```json
{{
  "flashcard": [
    {{
      "id": 1,
      "question": "string",
      "answer": "string"
    }},
    {{
      "id": 2,
      "question": "string",
      "answer": "string"
    }}
  ]
}}
    """
    return prompt