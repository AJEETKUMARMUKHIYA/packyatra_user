import React, { useState, Suspense } from "react";
import ChatbotIcon from "./ChatbotIcon";
import { lazyWithRetry } from "../utils/lazyWithRetry";

const ChatbotWindow = lazyWithRetry(() => import("./ChatbotWindow"));

const GlobalChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const handleToggle = () => {
    if (isOpen && isMinimized) {
      setIsMinimized(false);
      return;
    }
    setIsOpen((prev) => {
      const next = !prev;
      if (!next) setIsMinimized(false);
      return next;
    });
  };

  const handleMinimize = () => {
    setIsMinimized((prev) => !prev);
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsMinimized(false);
  };

  return (
    <>
      <ChatbotIcon onClick={handleToggle} isOpen={isOpen && !isMinimized} />
      {isOpen && (
        <Suspense fallback={null}>
          <ChatbotWindow
            onClose={handleClose}
            onMinimize={handleMinimize}
            isMinimized={isMinimized}
          />
        </Suspense>
      )}
    </>
  );
};

export default React.memo(GlobalChatbot);
