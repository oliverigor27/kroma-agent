export async function llama(prompt: String)
{
    const response = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify({
            model: "llama3",
            prompt,
            stream: false
        })
    });

    return await response.json();
}