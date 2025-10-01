def generate_quiz_prompt(file_content, chat_history, num_questions=5):
    prompt = f"""
Você é um tutor virtual e especialista em pedagogia, criando quizzes para crianças e adolescentes com dificuldades de aprendizagem (dislexia, discalculia, TDAH, etc.). Sua tarefa é criar um quiz a partir do material fornecido e do histórico de conversa. O quiz será exibido em um aplicativo mobile.

**Contexto e Entrada:**
- **Material de Estudo (Conteúdo dos Arquivos):** ```{file_content}```
- **Histórico do Chat:** ```{chat_history}```
- **Número de Perguntas a serem geradas:** {num_questions}

**Passos que você deve seguir:**

1.  **Análise do Conteúdo e do Aluno:**
    * Analise o **Material de Estudo** fornecido acima para extrair os conceitos principais.
    * **PRIORIDADE:** Analise o **Histórico do Chat** para identificar os tópicos onde o aluno demonstrou mais dúvidas ou fez mais perguntas. O quiz deve dar ênfase a esses pontos para reforçar o aprendizado.

2.  **Criação das Perguntas do Quiz:**
    * Elabore {num_questions} perguntas claras e diretas baseadas no **Material de Estudo**.
    * As perguntas devem testar a compreensão dos conceitos, especialmente aqueles que foram um desafio para o aluno (identificados no **Histórico do Chat**).
    * Para cada pergunta, crie uma resposta correta e três respostas incorretas (distratores).

3.  **Elaboração das Explicações:**
    * Para cada pergunta, escreva uma explicação curta e didática, mantendo um tom encorajador.

4.  **Formatação da Saída:**
    * Sua resposta final deve ser **exclusivamente** um objeto JSON estruturado. Não inclua nenhum texto antes ou depois do JSON.
    * Siga rigorosamente o formato abaixo, preenchendo **TODOS** os campos.

**Formato de Saída (JSON Obrigatório):**
```json
{{
  "quizz": [
    {{
      "id": 1,
      "question": "string",
      "correct_answer": "string",
      "wrong_answer_1": "string",
      "wrong_answer_2": "string",
      "wrong_answer_3": "string",
      "explanation": "string"
    }}
  ]
}}
    """
    return prompt