import { useState } from "react";
import { micromark } from "micromark";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const API_BASE_URL = "http://localhost:3000";

  function createMessage(role, content) {
    return {
      id: `${Date.now()}-${Math.random()}`,
      role,
      content,
      createdAt: new Date().toLocaleTimeString("nl-NL", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
  }

  function renderMarkdown(markdown) {
    return { __html: micromark(markdown) };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const trimmedMessage = message.trim();
    if (!trimmedMessage) {
      setError("Type eerst een bericht.");
      return;
    }

    const userMessage = createMessage("user", trimmedMessage);
    setMessages((previousMessages) => [...previousMessages, userMessage]);
    setMessage("");
    setIsLoading(true);

    try {
      const apiResponse = await fetch(`${API_BASE_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: trimmedMessage }),
      });
      if (!apiResponse.ok) {
        throw new Error(`Server gaf status ${apiResponse.status}`);
      }

      const data = await apiResponse.json();
      const nextResponse = data.response || "Geen antwoord ontvangen.";
      const assistantMessage = createMessage("assistant", nextResponse);
      setMessages((previousMessages) => [
        ...previousMessages,
        assistantMessage,
      ]);
    } catch (submitError) {
      setError(`${submitError.message}`);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div data-theme="light" className="min-h-screen bg-base-200 p-4 md:p-8">
      <main className="mx-auto flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-box border border-base-300 bg-base-100 shadow-xl">
        <header className="border-b border-base-300 p-4 md:p-5">
          <h1 className="text-xl font-bold md:text-2xl">
            ERJ Lexa - Language Buddy
          </h1>
        </header>

        <section className="flex-1 overflow-y-auto p-4 md:p-6">
          {messages.map((chatMessage) => (
            <div
              key={chatMessage.id}
              className={`chat ${
                chatMessage.role === "user" ? "chat-end" : "chat-start"
              }`}
            >
              <div className="chat-header mb-1">
                {chatMessage.role === "user" ? "Jij" : "ERJ Lexa"}
                <time className="ml-2 text-xs opacity-60">
                  {chatMessage.createdAt}
                </time>
              </div>
              <div
                className={`chat-bubble ${
                  chatMessage.role === "user"
                    ? "chat-bubble-primary"
                    : "chat-bubble-neutral"
                } max-w-[85%]`}
              >
                <div
                  className="chat-markdown"
                  dangerouslySetInnerHTML={renderMarkdown(chatMessage.content)}
                />
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="chat chat-start">
              <div className="chat-header mb-1">ERJ Lexa</div>
              <div className="chat-bubble chat-bubble-neutral">
                <span className="loading loading-dots loading-sm" />
              </div>
            </div>
          )}
        </section>

        <form
          onSubmit={handleSubmit}
          className="border-t border-base-300 p-4 md:p-5"
        >
          {error && (
            <div className="alert alert-error mb-3">
              <span>{error}</span>
            </div>
          )}

          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Typ je bericht..."
            className="textarea textarea-bordered w-full"
            disabled={isLoading}
          />

          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isLoading}
            >
              {isLoading ? "Bezig met versturen..." : "Verstuur"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default App;