export async function createChat(message, ai_provider = "gemini") {
    try {
        const response = await fetch("http://localhost:5000/api/chat/create", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message,
                ai_provider
            })
        });

        const result = await response.json();

        if (result.success && result.data && result.data.content) {
            return result.data.content;
        } else {
            throw new Error(result.error || "Erro ao criar chat");
        }
    } catch (err) {
        throw err;
    }
}