import { MessageSquare, X, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useRef, useEffect } from "react";
import { ChatbotInterface } from "./ChatbotInterface";
import { useIsMobile } from "@/hooks/use-mobile";

export const ChatbotButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 }); // Will be set in useEffect
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hasDragged, setHasDragged] = useState(false);
  const [initialPosition, setInitialPosition] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  // Set initial position to bottom-right
  useEffect(() => {
    const updatePosition = () => {
      const savedX = localStorage.getItem('chatbotButtonX');
      const savedY = localStorage.getItem('chatbotButtonY');
      if (savedX !== null && savedY !== null) {
        setPosition({ x: parseInt(savedX, 10), y: parseInt(savedY, 10) });
        setInitialPosition({ x: parseInt(savedX, 10), y: parseInt(savedY, 10) });
      } else {
        setPosition({
          x: window.innerWidth - 80, // 56 button + 24 margin
          y: window.innerHeight - 80
        });
        setInitialPosition({
          x: window.innerWidth - 80,
          y: window.innerHeight - 80
        });
      }
    };
    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, []);

  useEffect(() => {
    const handleMove = (clientX: number, clientY: number) => {
      if (isDragging) {
        const deltaX = clientX - dragStart.x;
        const deltaY = clientY - dragStart.y;
        const newX = initialPosition.x + deltaX;
        const newY = initialPosition.y + deltaY;

        // Keep button within viewport bounds
        const maxX = window.innerWidth - 56; // Button width
        const maxY = window.innerHeight - 56; // Button height

        setPosition({
          x: Math.max(0, Math.min(newX, maxX)),
          y: Math.max(0, Math.min(newY, maxY))
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault(); // Prevent scrolling
      const touch = e.touches[0];
      handleMove(touch.clientX, touch.clientY);
    };

    const handleEnd = () => {
      setIsDragging(false);
      if (position.x !== initialPosition.x || position.y !== initialPosition.y) {
        setHasDragged(true);
      }
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleEnd);
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('touchend', handleEnd);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleEnd);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging, dragStart]);

  const handleStart = (clientX: number, clientY: number, event?: React.TouchEvent | React.MouseEvent) => {
    setHasDragged(false);
    setInitialPosition(position);
    setDragStart({ x: clientX, y: clientY });
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging && hasDragged) {
      // Save position to localStorage when drag ends
      localStorage.setItem('chatbotButtonX', position.x.toString());
      localStorage.setItem('chatbotButtonY', position.y.toString());
    }
  }, [isDragging, hasDragged, position]);

  const handleMouseDown = (e: React.MouseEvent) => {
    handleStart(e.clientX, e.clientY, e);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (isMobile) {
      e.preventDefault(); // Prevent default touch behavior
      const touch = e.touches[0];
      handleStart(touch.clientX, touch.clientY, e);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <div
        ref={buttonRef}
        className={`fixed z-50 ${!isMobile ? 'cursor-move' : 'touch-manipulation select-none-mobile'}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transition: isDragging ? 'none' : 'all 0.3s ease'
        }}
        onMouseDown={!isMobile ? handleMouseDown : undefined}
        onTouchStart={isMobile ? handleTouchStart : undefined}
      >
        <Button
          size="lg"
          onClick={() => {
            if (hasDragged) {
              setHasDragged(false);
              return;
            }
            setIsOpen(!isOpen);
          }}
          className={`${isMobile ? 'h-16 w-16' : 'h-14 w-14'} rounded-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground shadow-2xl hover:scale-110 transition-all duration-300 ${
            isDragging ? 'scale-105' : ''
          } ${isMobile ? 'active:scale-95 touch-manipulation' : ''}`}
        >
          {isOpen ? <X className={`${isMobile ? 'w-7 h-7' : 'w-6 h-6'}`} /> : <Bot className={`${isMobile ? 'w-7 h-7' : 'w-6 h-6'}`} />}
        </Button>
      </div>

      {/* Chatbot Interface */}
      {isOpen && <ChatbotInterface onClose={() => setIsOpen(false)} position={position} />}
    </>
  );
};
