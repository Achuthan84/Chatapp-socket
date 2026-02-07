import React, { useState } from "react";

const ChatInput: React.FC<{ onSendMessage: (text: string, file: File | null) => void; isLoading?: boolean }> = ({ onSendMessage, isLoading }) => {
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!text.trim() && !file) return;
    onSendMessage(text.trim(), file);
    setText("");
    setFile(null);
  };

  return (
    <form onSubmit={submit} className="p-4 border-t bg-white dark:bg-gray-800">
      <div className="flex space-x-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a message..."
          className="flex-1 p-2 rounded border bg-gray-50 dark:bg-gray-700"
        />
        <input type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        <button type="submit" disabled={isLoading} className="px-4 py-2 bg-blue-600 text-white rounded">
          {isLoading ? "Sending..." : "Send"}
        </button>
      </div>
    </form>
  );
};

export { ChatInput };
export default ChatInput;
