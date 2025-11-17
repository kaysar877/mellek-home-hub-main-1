
import React, { useEffect, useRef } from 'react';

const BackgroundAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationFrameId: number;

    // Set canvas dimensions
    const setCanvasDimensions = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    setCanvasDimensions();
    window.addEventListener('resize', setCanvasDimensions);
    
    // Animation frames
    let animationFrame = 0;
    let lastTimestamp = 0;
    const fps = 30;
    const frameInterval = 1000 / fps;
    
    // Create buildings silhouette
    const drawBuildings = () => {
      ctx.fillStyle = '#1E40AF'; // Mellek primary color
      
      // Draw city skyline
      const buildingHeights = [150, 200, 250, 180, 220, 300, 280, 190, 240];
      const buildingWidth = canvas.width / (buildingHeights.length - 1);
      
      for (let i = 0; i < buildingHeights.length; i++) {
        const height = buildingHeights[i];
        ctx.fillRect(i * buildingWidth, canvas.height - height, buildingWidth, height);
      }
    };
    
    // Character
    const character = {
      x: -50,
      y: canvas.height - 120,
      width: 30,
      height: 60,
      speed: 3,
      moving: true,
      direction: 1,
      frame: 0
    };
    
    // Mellek office
    const office = {
      x: canvas.width * 0.7,
      y: canvas.height - 200,
      width: 150,
      height: 200
    };
    
    // Draw character
    const drawCharacter = () => {
      ctx.fillStyle = '#333';
      
      // Body
      ctx.fillRect(character.x, character.y, character.width, character.height);
      
      // Head
      ctx.beginPath();
      ctx.arc(character.x + character.width / 2, character.y - 15, 15, 0, Math.PI * 2);
      ctx.fill();
      
      // Face (simple smile)
      ctx.beginPath();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.arc(
        character.x + character.width / 2, 
        character.y - 15, 
        8, 
        0.2 * Math.PI, 
        0.8 * Math.PI
      );
      ctx.stroke();
      
      // Eyes
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(character.x + character.width / 2 - 5, character.y - 20, 3, 0, Math.PI * 2);
      ctx.arc(character.x + character.width / 2 + 5, character.y - 20, 3, 0, Math.PI * 2);
      ctx.fill();
    };
    
    // Draw Mellek office
    const drawOffice = () => {
      // Building
      ctx.fillStyle = '#0F2A5F';
      ctx.fillRect(office.x, office.y, office.width, office.height);
      
      // Door
      ctx.fillStyle = '#6B7280';
      ctx.fillRect(office.x + office.width / 2 - 15, office.y + office.height - 40, 30, 40);
      
      // Windows
      ctx.fillStyle = '#E5E7EB';
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 2; j++) {
          ctx.fillRect(
            office.x + 20 + i * 40, 
            office.y + 30 + j * 50, 
            25, 
            25
          );
        }
      }
      
      // Sign
      ctx.fillStyle = '#FFF';
      ctx.fillRect(office.x, office.y - 30, office.width, 30);
      
      ctx.fillStyle = '#1E40AF';
      ctx.font = 'bold 20px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('MELLEK', office.x + office.width / 2, office.y - 10);
    };
    
    // Animation flags
    let reachedOffice = false;
    let exitedWithAgent = false;
    let showProperty = false;
    let handshake = false;
    
    // Agent character
    const agent = {
      x: office.x + office.width / 2,
      y: office.y + office.height - 40,
      width: 30,
      height: 60,
      visible: false
    };
    
    // Draw agent
    const drawAgent = () => {
      if (!agent.visible) return;
      
      ctx.fillStyle = '#1E40AF';
      
      // Body
      ctx.fillRect(agent.x, agent.y, agent.width, agent.height);
      
      // Head
      ctx.beginPath();
      ctx.arc(agent.x + agent.width / 2, agent.y - 15, 15, 0, Math.PI * 2);
      ctx.fill();
      
      // Face
      ctx.beginPath();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.arc(
        agent.x + agent.width / 2, 
        agent.y - 15, 
        8, 
        0.2 * Math.PI, 
        0.8 * Math.PI
      );
      ctx.stroke();
      
      // Eyes
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(agent.x + agent.width / 2 - 5, agent.y - 20, 3, 0, Math.PI * 2);
      ctx.arc(agent.x + agent.width / 2 + 5, agent.y - 20, 3, 0, Math.PI * 2);
      ctx.fill();
    };
    
    // Property
    const property = {
      x: canvas.width * 0.2,
      y: canvas.height - 150,
      width: 200,
      height: 150,
      visible: false
    };
    
    // Draw property
    const drawProperty = () => {
      if (!property.visible) return;
      
      // House
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(property.x, property.y, property.width, property.height);
      
      // Roof
      ctx.fillStyle = '#B45309';
      ctx.beginPath();
      ctx.moveTo(property.x - 10, property.y);
      ctx.lineTo(property.x + property.width + 10, property.y);
      ctx.lineTo(property.x + property.width / 2, property.y - 50);
      ctx.closePath();
      ctx.fill();
      
      // Door
      ctx.fillStyle = '#7C2D12';
      ctx.fillRect(
        property.x + property.width / 2 - 15,
        property.y + property.height - 50,
        30,
        50
      );
      
      // Windows
      ctx.fillStyle = '#E5E7EB';
      ctx.fillRect(property.x + 30, property.y + 30, 40, 40);
      ctx.fillRect(property.x + property.width - 70, property.y + 30, 40, 40);
    };

    // Speech bubble
    const drawSpeechBubble = (x: number, y: number, text: string) => {
      const padding = 10;
      const fontSize = 14;
      
      ctx.font = `${fontSize}px Arial`;
      const textWidth = ctx.measureText(text).width;
      
      // Bubble
      ctx.fillStyle = 'white';
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 1;
      
      // Draw bubble with tail
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 10, y + 10);
      ctx.lineTo(x - 5, y + 10);
      ctx.lineTo(x - 5, y + 10 + padding + fontSize + padding);
      ctx.lineTo(x - 5 + textWidth + padding * 2, y + 10 + padding + fontSize + padding);
      ctx.lineTo(x - 5 + textWidth + padding * 2, y + 10);
      ctx.lineTo(x + 10, y + 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      // Text
      ctx.fillStyle = 'black';
      ctx.fillText(text, x - 5 + padding, y + 10 + padding + fontSize);
    };
    
    // Animation loop
    const animate = (timestamp: number) => {
      if (timestamp - lastTimestamp >= frameInterval) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw sky gradient background
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(1, '#E0F7FA');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Ground
        ctx.fillStyle = '#8D6E63';
        ctx.fillRect(0, canvas.height - 60, canvas.width, 60);
        
        drawBuildings();
        drawOffice();
        
        if (showProperty) {
          drawProperty();
        }
        
        // Character animation
        if (character.moving) {
          if (!reachedOffice) {
            // Walking to office
            character.x += character.speed;
            
            if (character.x >= office.x + office.width / 2 - 30) {
              character.moving = false;
              reachedOffice = true;
              
              // Show speech bubble after reaching office
              setTimeout(() => {
                agent.visible = true;
                exitedWithAgent = true;
                
                // Wait and then start moving again
                setTimeout(() => {
                  character.moving = true;
                  character.direction = -1; // Move left
                  agent.x = character.x + 50;
                }, 1000);
              }, 1000);
            }
          } else if (exitedWithAgent && !showProperty) {
            // Walking with agent
            character.x += character.direction * character.speed;
            agent.x += character.direction * character.speed;
            
            if (character.x <= property.x + property.width / 2) {
              character.moving = false;
              showProperty = true;
              property.visible = true;
              
              // Show handshake after some time
              setTimeout(() => {
                handshake = true;
                
                // Reset animation after completion
                setTimeout(() => {
                  // Reset the animation
                  character.x = -50;
                  character.moving = true;
                  character.direction = 1;
                  reachedOffice = false;
                  exitedWithAgent = false;
                  agent.visible = false;
                  showProperty = false;
                  property.visible = false;
                  handshake = false;
                }, 2000);
              }, 1500);
            }
          } else if (!exitedWithAgent) {
            // Reset position to start a new cycle
            character.x = -50;
          }
        }
        
        // Draw characters
        drawCharacter();
        drawAgent();
        
        // Draw speech bubbles based on animation state
        if (reachedOffice && !exitedWithAgent) {
          drawSpeechBubble(
            character.x + character.width / 2, 
            character.y - 40,
            "I need help finding a property!"
          );
        }
        
        if (agent.visible && !showProperty) {
          drawSpeechBubble(
            agent.x + agent.width / 2,
            agent.y - 40,
            "I'll show you our best options!"
          );
        }
        
        if (showProperty && !handshake) {
          drawSpeechBubble(
            agent.x + agent.width / 2,
            agent.y - 40,
            "This property matches your needs!"
          );
        }
        
        if (handshake) {
          drawSpeechBubble(
            character.x + character.width / 2,
            character.y - 40,
            "Perfect! I'll take it!"
          );
          
          // Draw handshake
          ctx.strokeStyle = '#333';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(character.x + character.width, character.y - 10);
          ctx.lineTo(agent.x, agent.y - 10);
          ctx.stroke();
        }
        
        animationFrame++;
        lastTimestamp = timestamp;
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };
    
    // Start animation
    animate(0);
    
    // Cleanup
    return () => {
      window.removeEventListener('resize', setCanvasDimensions);
      cancelAnimationFrame(animationFrameId)
    };
  }, []);
  
  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
};

export default BackgroundAnimation;
