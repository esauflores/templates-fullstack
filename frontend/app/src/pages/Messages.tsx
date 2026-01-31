import { useState } from "react";
import { supabase } from "@lib/supabase";

function getClientId() {
  let id = localStorage.getItem("client_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("client_id", id);
  }
  return id;
}

export function Messages() {
  const [name, setName] = useState("");
  const [greetMsg, setGreetMsg] = useState("");
  const [saving, setSaving] = useState(false);

  async function greet() {
    const message = `Hello, ${name}!`;
    setGreetMsg(message);

    setSaving(true);
    const { error } = await supabase
      .from("messages")
      .insert({ message, client_id: getClientId() });

    if (error) {
      setGreetMsg(`Error saving message: ${error.message}`);
    }
    setSaving(false);
  }

  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-8">Messages</h1>

      <form
        className="flex gap-2 mb-4 justify-center"
        onSubmit={(e) => {
          e.preventDefault();
          greet();
        }}
      >
        <input
          className="px-4 py-2 rounded bg-zinc-800 border border-zinc-700 focus:border-zinc-500 outline-none"
          onChange={(e) => setName(e.currentTarget.value)}
          placeholder="Enter a name..."
        />
        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 rounded bg-zinc-700 hover:bg-zinc-600 disabled:opacity-50 transition-colors"
        >
          {saving ? "Saving..." : "Greet"}
        </button>
      </form>

      {greetMsg && <p className="text-zinc-400">{greetMsg}</p>}
    </div>
  );
}
