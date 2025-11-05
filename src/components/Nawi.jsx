import React, { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  X,
  Minimize2,
  Send,
  Bot,
} from "lucide-react";
import chatService from "../services/chat.service.js";
import ReactMarkdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import formatChatbotResponse from "../utils/formatearTablas.js";

const Nawi = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [position, setPosition] = useState({ x: 100, y: 100 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "¡Hola! Soy Nawi, el asistente virtual de Natural Wish. ¿En qué puedo ayudarte hoy?",
      sender: "bot",
      isTyping: false,
    },
  ]);

  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const chatbotRef = useRef(null);
  const dragRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleMouseDown = (e) => {
    if (dragRef.current && dragRef.current.contains(e.target)) {
      setIsDragging(true);
      const rect = chatbotRef.current.getBoundingClientRect();
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      const newX = e.clientX - dragOffset.x;
      const newY = e.clientY - dragOffset.y;

      // Limitar dentro de la ventana
      const maxX = window.innerWidth - 400;
      const maxY = window.innerHeight - 500;

      setPosition({
        x: Math.max(0, Math.min(newX, maxX)),
        y: Math.max(0, Math.min(newY, maxY)),
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  // Efecto de escritura progresiva
  const typeText = (text, messageId, speed = 20) => {
    let i = 0;
    const messageIndex = messages.findIndex((m) => m.id === messageId);
    if (messageIndex === -1) return;

    const timer = setInterval(() => {
      if (i < text.length) {
        const newMessages = [...messages];
        newMessages[messageIndex].text = text.substring(0, i + 1);
        newMessages[messageIndex].isTyping = true;
        setMessages(newMessages);
        i++;
      } else {
        const newMessages = [...messages];
        newMessages[messageIndex].isTyping = false;
        setMessages(newMessages);
        clearInterval(timer);
      }
    }, speed);
  };

  const handleSendMessage = async () => {
    if (inputMessage.trim() && !isLoading) {
      const userMessage = {
        id: Date.now(),
        text: inputMessage,
        sender: "user",
        isTyping: false,
      };

      setMessages((prev) => [...prev, userMessage]);
      setInputMessage("");
      setIsLoading(true);

      // Crear mensaje de carga
      const loadingMessage = {
        id: Date.now() + 1,
        text: "",
        sender: "bot",
        isTyping: true,
      };
      setMessages((prev) => [...prev, loadingMessage]);

      try {
        const response = await chatService(userMessage.text);

        // Reemplazar el mensaje de carga con la respuesta real
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === loadingMessage.id
              ? { ...msg, text: response, isTyping: true }
              : msg
          )
        );

        // Iniciar efecto de escritura
        typeText(response, loadingMessage.id);
      } catch (err) {
        console.log(err.message);
        const errorMessage =
          "Lo siento, ha ocurrido un error. Por favor, intenta de nuevo.";
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === loadingMessage.id
              ? { ...msg, text: errorMessage, isTyping: false }
              : msg
          )
        );
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div >
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            setTimeout(() => inputRef.current?.focus(), 300);
          }}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-500 to-green-600 hover:from-blue-600 hover:to-green-700 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110 z-10"
        >
          <MessageCircle size={24} />
        </button>
      )}

      {isOpen && (
        <div
          ref={chatbotRef}
          className={`fixed bg-white rounded-xl shadow-2xl border border-gray-200 transition-all duration-300 overflow-hidden ${
            isMinimized ? "w-80 h-12" : "w-96 h-[500px]"
          }`}
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
            cursor: isDragging ? "grabbing" : "default",
            zIndex: 1000,
          }}
        >
         
          <div
            ref={dragRef}
            className="bg-gradient-to-r from-blue-500 to-green-600 text-white p-3 rounded-t-xl cursor-grab active:cursor-grabbing flex items-center justify-between"
            onMouseDown={handleMouseDown}
          >
            <div className="flex items-center space-x-2">
              <Bot size={20} />
              <span className="font-semibold">Nawi</span>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="hover:bg-blue-600 p-1 rounded transition-colors"
              >
                <Minimize2 size={16} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-green-700 p-1 rounded transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              <div className="h-[calc(100%-112px)] overflow-y-auto bg-gray-50 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.sender === "user"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-xs px-4 py-3 rounded-2xl text-sm ${
                          message.sender === "user"
                            ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-br-none"
                            : "bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-sm"
                        }`}
                      >
                        {message.sender === "bot" && message.isTyping && (
                          <div className="flex space-x-1 mb-1">
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                            <div
                              className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                            <div
                              className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.4s" }}
                            ></div>
                          </div>
                        )}
                        <ReactMarkdown remarkPlugins={[remarkBreaks]}>
                          {formatChatbotResponse(
                            message.text.replace(/\\n/g, "\n")
                          )}
                        </ReactMarkdown>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-gray-200 bg-white rounded-b-xl">
                <div className="flex items-center space-x-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Escribe tu mensaje..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-sm"
                    disabled={isLoading}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={isLoading || !inputMessage.trim()}
                    className="bg-gradient-to-r from-blue-500 to-green-600 hover:from-blue-600 hover:to-green-700 text-white p-3 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

    </div>
  );
}

export default Nawi;