"use client";

import { useEffect, useState, useRef } from "react";

import io from "socket.io-client";

const socket = io("http://localhost:5000");

export default function ChatPage() {

  // USERNAME
  const [username, setUsername] =
    useState("");

  // JOIN STATUS
  const [joined, setJoined] =
    useState(false);

  // MESSAGE INPUT
  const [message, setMessage] =
    useState("");

  // MESSAGES
  const [messages, setMessages] =
    useState<any[]>([]);

  // TYPING STATE
  const [typingUser, setTypingUser] =
    useState("");

  // ONLINE USERS
  const [onlineUsers, setOnlineUsers] =
    useState(1);

  // CHAT REF
  const chatRef = useRef<HTMLDivElement>(null);

  // SEND MESSAGE
  function sendMessage() {

    if (!message.trim()) return;

    const messageData = {
      username,
      text: message,
      time: new Date().toLocaleTimeString(),
    };

    socket.emit(
      "send-message",
      messageData
    );

    setMessage("");

    socket.emit(
      "stop-typing"
    );
  }

  // HANDLE TYPING
  function handleTyping(
    e: React.ChangeEvent<HTMLInputElement>
  ) {

    setMessage(e.target.value);

    socket.emit(
      "typing",
      username
    );

    setTimeout(() => {

      socket.emit(
        "stop-typing"
      );

    }, 1000);
  }

  // SOCKET EVENTS
  useEffect(() => {

    // RECEIVE MESSAGE
    socket.on(
      "receive-message",
      (data) => {

        setMessages(prev => [
          ...prev,
          data,
        ]);
      }
    );

    // TYPING
    socket.on(
      "user-typing",
      (name) => {

        setTypingUser(name);
      }
    );

    // STOP TYPING
    socket.on(
      "user-stop-typing",
      () => {

        setTypingUser("");
      }
    );

    // ONLINE USERS
    socket.on(
      "online-users",
      (count) => {

        setOnlineUsers(count);
      }
    );

    return () => {

      socket.off(
        "receive-message"
      );

      socket.off(
        "user-typing"
      );

      socket.off(
        "user-stop-typing"
      );

      socket.off(
        "online-users"
      );
    };

  }, []);

  // AUTO SCROLL
  useEffect(() => {

    if (chatRef.current) {

      chatRef.current.scrollTop =
        chatRef.current.scrollHeight;
    }

  }, [messages]);

  return (
    <main className="
      min-h-screen
      bg-gradient-to-br
      from-[#050816]
      via-[#0B1120]
      to-purple-950
      text-white
      flex
      items-center
      justify-center
      px-5
      py-10
      relative
      overflow-hidden
    ">

      {/* GLOW */}
      <div className="
        absolute
        top-[-200px]
        left-[-200px]
        w-[500px]
        h-[500px]
        bg-purple-500/20
        blur-[150px]
        rounded-full
      "></div>

      <div className="
        absolute
        bottom-[-200px]
        right-[-200px]
        w-[500px]
        h-[500px]
        bg-pink-500/20
        blur-[150px]
        rounded-full
      "></div>

      {/* JOIN SCREEN */}
      {!joined && (

        <div className="
          bg-white/5
          border border-white/10
          backdrop-blur-xl
          rounded-[40px]
          p-10
          w-full
          max-w-md
          relative
          z-10
          shadow-[0_0_30px_rgba(168,85,247,0.2)]
        ">

          <h1 className="
            text-5xl
            font-black
            text-center
            mb-10
          ">

            PlayShoon Chat

          </h1>

          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            className="
              w-full
              px-5
              py-4
              rounded-2xl
              bg-black/30
              border border-white/10
              outline-none
              text-lg
            "
          />

          <button
            onClick={() => {

              if (!username) return;

              setJoined(true);

              socket.emit(
                "user-joined",
                username
              );
            }}
            className="
              mt-6
              w-full
              py-4
              rounded-2xl
              bg-gradient-to-r
              from-purple-600
              to-pink-500
              text-xl
              font-bold
              hover:scale-105
              transition
            "
          >

            Join Chat

          </button>

        </div>
      )}

      {/* CHAT UI */}
      {joined && (

        <div className="
          w-full
          max-w-5xl
          bg-white/5
          border border-white/10
          backdrop-blur-xl
          rounded-[40px]
          p-6
          relative
          z-10
          shadow-[0_0_40px_rgba(168,85,247,0.15)]
        ">

          {/* HEADER */}
          <div className="
            flex
            flex-wrap
            items-center
            justify-between
            gap-4
            mb-6
          ">

            <div>

              <h1 className="
                text-4xl
                font-black
              ">

                Global Gaming Chat

              </h1>

              <p className="
                text-gray-400
                mt-1
              ">

                Welcome,
                {" "}
                {username}

              </p>

            </div>

            {/* ONLINE */}
            <div className="
              px-5
              py-3
              rounded-2xl
              bg-green-500/20
              text-green-400
              font-bold
              text-lg
            ">

              🟢 {onlineUsers} Online

            </div>

          </div>

          {/* CHAT AREA */}
          <div
            ref={chatRef}
            className="
              h-[500px]
              overflow-y-auto
              bg-black/20
              rounded-3xl
              p-5
              space-y-4
              border border-white/5
            "
          >

            {messages.length === 0 && (

              <div className="
                h-full
                flex
                items-center
                justify-center
                text-gray-500
                text-xl
              ">

                Start chatting with gamers 🎮

              </div>
            )}

            {messages.map(
              (msg, index) => (

              <div
                key={index}
                className={`
                  max-w-[80%]
                  p-4
                  rounded-3xl
                  shadow-lg

                  ${msg.username === username
                    ? `
                      ml-auto
                      bg-gradient-to-r
                      from-purple-600
                      to-pink-500
                    `
                    : `
                      bg-white/10
                      border border-white/10
                    `
                  }
                `}
              >

                {/* USER */}
                <div className="
                  flex
                  items-center
                  justify-between
                  mb-2
                ">

                  <h2 className="
                    font-black
                    text-lg
                  ">

                    {msg.username}

                  </h2>

                  <span className="
                    text-xs
                    text-gray-300
                  ">

                    {msg.time}

                  </span>

                </div>

                {/* TEXT */}
                <p className="
                  text-lg
                  break-words
                ">

                  {msg.text}

                </p>

              </div>

            ))}

          </div>

          {/* TYPING */}
          <div className="
            h-8
            mt-3
            text-gray-400
            italic
          ">

            {typingUser &&
              typingUser !== username &&
              `${typingUser} is typing...`
            }

          </div>

          {/* INPUT */}
          <div className="
            flex
            gap-4
            mt-2
          ">

            <input
              type="text"
              placeholder="Type message..."
              value={message}
              onChange={handleTyping}
              onKeyDown={(e) => {

                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
              className="
                flex-1
                px-5
                py-4
                rounded-2xl
                bg-black/30
                border border-white/10
                outline-none
                text-lg
              "
            />

            <button
              onClick={sendMessage}
              className="
                px-8
                py-4
                rounded-2xl
                bg-gradient-to-r
                from-purple-600
                to-pink-500
                font-bold
                text-lg
                hover:scale-105
                transition
                shadow-[0_0_20px_rgba(168,85,247,0.4)]
              "
            >

              Send

            </button>

          </div>

        </div>
      )}

    </main>
  );
}