async function translateText() {
    const text = document.getElementById("text").value;
    const source = document.getElementById("source").value;
    const target = document.getElementById("target").value;

    if (!text.trim()) {
        alert("Please enter text.");
        return;
    }

    try {
        const response = await fetch("/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text,
                source,
                target
            })
        });

        const data = await response.json();

        document.getElementById("result").value =
            data.translatedText || "Translation Failed";
    } catch (error) {
        console.error(error);
        alert("Unable to connect to the server.");
    }
}