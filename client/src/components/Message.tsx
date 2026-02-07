import React from "react";
import type { Message as MessageType, User } from "../types";

const isImage = (url: string) => /\.(jpg|jpeg|png|gif|webp)$/i.test(url);

const Message: React.FC<{ message: MessageType; isOwn: boolean }> = ({ message, isOwn }) => {
  const text = message.text;
  const file = message.fileUrl || message.fileurl;

  return (
    <div className={`p-3 my-2 max-w-[70%] rounded shadow-sm ${
      isOwn 
        ? "ml-auto bg-blue-500 text-white rounded-bl-2xl rounded-tl-2xl rounded-tr-2xl" 
        : "bg-gray-100 dark:bg-gray-700 text-black dark:text-white rounded-br-2xl rounded-tr-2xl rounded-tl-2xl"
    }`}>      
      {text && <div className="whitespace-pre-wrap break-words">{text}</div>}
      {file && (
        <div className="mt-2">
          {isImage(file) ? (
            <img src={file} alt="sent file" className="max-w-sm rounded" loading="lazy" />
          ) : (
            <a href={file} target="_blank" rel="noreferrer" className={`inline-block p-2 rounded ${
              isOwn ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-200 dark:bg-gray-600 hover:bg-gray-300"
            }`}>
              📎 Download file
            </a>
          )}
        </div>
      )}
      <div className={`text-xs mt-1 ${
        isOwn ? "text-blue-100" : "text-gray-500 dark:text-gray-400"
      }`}>{new Date(message.createdAt).toLocaleTimeString()}</div>
    </div>
  );
};

export default Message;
