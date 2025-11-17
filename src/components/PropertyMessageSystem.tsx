import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Send, Lock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { 
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle 
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  receiverName: string;
  content: string;
  timestamp: number;
  propertyId: string;
  propertyTitle: string;
  isRead: boolean;
  isEncrypted?: boolean;
}

interface PropertyMessageSystemProps {
  propertyId: string;
  propertyTitle: string;
  ownerId: string;
  ownerName: string;
  compact?: boolean;
}

const PropertyMessageSystem: React.FC<PropertyMessageSystemProps> = ({
  propertyId,
  propertyTitle,
  ownerId,
  ownerName,
  compact = false
}) => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentConversation, setCurrentConversation] = useState<Message[]>([]);
  const [privateMode, setPrivateMode] = useState(true);
  
  const userEmail = localStorage.getItem('userEmail') || '';
  const userName = localStorage.getItem('userName') || '';
  const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
  
  // Check if the current user is the owner
  const isOwner = userEmail === ownerId;
  
  useEffect(() => {
    if (isLoggedIn) {
      // Load messages from localStorage
      loadMessages();
    }
  }, [isLoggedIn, propertyId, userEmail]);
  
  const loadMessages = () => {
    // In a real app, these would come from a database
    const allMessages = JSON.parse(localStorage.getItem('propertyMessages') || '[]');
    
    // Filter messages for this property and involving the current user
    const relevantMessages = allMessages.filter((msg: Message) => {
      const isRelatedToProperty = msg.propertyId === propertyId;
      const isUserInvolved = msg.senderId === userEmail || msg.receiverId === userEmail;
      return isRelatedToProperty && isUserInvolved;
    });
    
    setMessages(relevantMessages);
    
    // Get current conversation (between current user and property owner)
    const conversation = relevantMessages.filter((msg: Message) => {
      return (msg.senderId === userEmail && msg.receiverId === ownerId) || 
             (msg.senderId === ownerId && msg.receiverId === userEmail);
    });
    
    setCurrentConversation(conversation);
  };
  
  // Simple "encryption" for demo purposes
  const encryptMessage = (content: string): string => {
    if (!privateMode) return content;
    // This is just for demo purposes - not real encryption
    return btoa(content);
  };
  
  const decryptMessage = (content: string, isEncrypted: boolean = true): string => {
    if (!isEncrypted) return content;
    try {
      // This is just for demo purposes - not real decryption
      return atob(content);
    } catch (e) {
      return content; // If not actually encrypted
    }
  };
  
  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    if (!isLoggedIn) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to message the property owner.",
        variant: "destructive",
      });
      setOpen(false);
      navigate('/login', { state: { redirectTo: `/property/${propertyId}` } });
      return;
    }
    
    // Encrypt message content if private mode is enabled
    const encryptedContent = encryptMessage(message);
    
    // Create new message
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: userEmail,
      senderName: userName,
      receiverId: ownerId,
      receiverName: ownerName,
      content: encryptedContent,
      timestamp: Date.now(),
      propertyId,
      propertyTitle,
      isRead: false,
      isEncrypted: privateMode
    };
    
    // Add to local storage
    const allMessages = JSON.parse(localStorage.getItem('propertyMessages') || '[]');
    const updatedMessages = [...allMessages, newMessage];
    localStorage.setItem('propertyMessages', JSON.stringify(updatedMessages));
    
    // Update state
    setMessages(prevMessages => [...prevMessages, newMessage]);
    setCurrentConversation(prevConversation => [...prevConversation, newMessage]);
    
    // Clear input
    setMessage('');
    
    toast({
      title: "Message Sent",
      description: `Your message has been sent to ${ownerName}.`,
    });
  };
  
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };
  
  if (compact) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button 
            variant="ghost" 
            size="sm"
            className="p-1 h-8 text-gray-500"
          >
            <MessageCircle className="h-4 w-4 mr-1" />
            <span className="text-xs">Message</span>
          </Button>
        </DialogTrigger>
        
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              Message about {propertyTitle}
              {privateMode && (
                <Badge variant="outline" className="ml-2 flex items-center gap-1 bg-green-50 text-green-600 border-green-200">
                  <Lock className="h-3 w-3" />
                  <span className="text-xs">Private</span>
                </Badge>
              )}
            </DialogTitle>
            <DialogDescription>
              Send a message to {ownerName} about this property
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex items-center justify-end mb-2">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setPrivateMode(!privateMode)}
              className={`text-xs flex items-center gap-1 ${privateMode ? 'text-green-600' : 'text-gray-500'}`}
            >
              {privateMode ? <Lock className="h-3 w-3" /> : <Shield className="h-3 w-3" />}
              {privateMode ? 'Private Mode' : 'Standard Mode'}
            </Button>
          </div>
          
          <div className="flex flex-col space-y-4 max-h-[50vh] overflow-y-auto p-4 bg-gray-50 rounded-md">
            {currentConversation.length > 0 ? (
              currentConversation.map((msg, index) => {
                const isUserMessage = msg.senderId === userEmail;
                const prevMsg = index > 0 ? currentConversation[index - 1] : null;
                const showDate = !prevMsg || formatDate(prevMsg.timestamp) !== formatDate(msg.timestamp);
                const displayContent = isUserMessage || !msg.isEncrypted 
                  ? decryptMessage(msg.content, msg.isEncrypted) 
                  : msg.content;
                
                return (
                  <React.Fragment key={msg.id}>
                    {showDate && (
                      <div className="text-center my-2">
                        <span className="text-xs bg-white px-2 py-1 rounded-full shadow-sm">
                          {formatDate(msg.timestamp)}
                        </span>
                      </div>
                    )}
                    <div 
                      className={`flex ${isUserMessage ? 'justify-end' : 'justify-start'}`}
                    >
                      <div 
                        className={`max-w-[70%] rounded-lg px-3 py-2 ${
                          isUserMessage ? 'bg-mellek-primary text-white' : 'bg-white shadow-sm'
                        }`}
                      >
                        {msg.isEncrypted && !isUserMessage && (
                          <div className="flex items-center gap-1 mb-1">
                            <Lock className="h-3 w-3 text-gray-400" />
                            <span className="text-xs text-gray-400">Encrypted</span>
                          </div>
                        )}
                        <p className="text-sm">{displayContent}</p>
                        <span className={`text-xs ${isUserMessage ? 'text-blue-100' : 'text-gray-500'}`}>
                          {formatTime(msg.timestamp)}
                        </span>
                      </div>
                    </div>
                  </React.Fragment>
                );
              })
            ) : (
              <div className="text-center text-gray-500 py-10">
                <MessageCircle className="mx-auto h-8 w-8 opacity-50 mb-2" />
                <p>No messages yet. Start the conversation!</p>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <Input
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1"
            />
            <Button 
              onClick={handleSendMessage} 
              size="icon"
              className="bg-mellek-primary hover:bg-mellek-secondary"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }
  
  return (
    <Card className="backdrop-blur-sm bg-white/90 border border-gray-100 shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center">
          Contact {isOwner ? 'Interested Buyers' : ownerName}
          {privateMode && (
            <Badge variant="outline" className="ml-2 flex items-center gap-1 bg-green-50 text-green-600 border-green-200">
              <Lock className="h-3 w-3" />
              <span className="text-xs">Private</span>
            </Badge>
          )}
        </CardTitle>
        <CardDescription>
          {isOwner ? 'Respond to inquiries about your property' : 'Send a message about this property'}
        </CardDescription>
        <div className="flex justify-end">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setPrivateMode(!privateMode)}
            className={`text-xs flex items-center gap-1 ${privateMode ? 'text-green-600' : 'text-gray-500'}`}
          >
            {privateMode ? <Lock className="h-3 w-3" /> : <Shield className="h-3 w-3" />}
            {privateMode ? 'Private Mode' : 'Standard Mode'}
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        {currentConversation.length > 0 ? (
          <div className="space-y-4 max-h-[300px] overflow-y-auto p-2 bg-gray-50 rounded-md">
            {currentConversation.map((msg, index) => {
              const isUserMessage = msg.senderId === userEmail;
              const prevMsg = index > 0 ? currentConversation[index - 1] : null;
              const showDate = !prevMsg || formatDate(prevMsg.timestamp) !== formatDate(msg.timestamp);
              const displayContent = isUserMessage || !msg.isEncrypted 
                ? decryptMessage(msg.content, msg.isEncrypted) 
                : msg.content;
              
              return (
                <React.Fragment key={msg.id}>
                  {showDate && (
                    <div className="text-center my-2">
                      <span className="text-xs bg-white px-2 py-1 rounded-full shadow-sm">
                        {formatDate(msg.timestamp)}
                      </span>
                    </div>
                  )}
                  <div 
                    className={`flex ${isUserMessage ? 'justify-end' : 'justify-start'}`}
                  >
                    <div 
                      className={`max-w-[70%] rounded-lg px-3 py-2 ${
                        isUserMessage ? 'bg-mellek-primary text-white' : 'bg-white shadow-sm'
                      }`}
                    >
                      {msg.isEncrypted && !isUserMessage && (
                        <div className="flex items-center gap-1 mb-1">
                          <Lock className="h-3 w-3 text-gray-400" />
                          <span className="text-xs text-gray-400">Encrypted</span>
                        </div>
                      )}
                      <p className="text-sm">{displayContent}</p>
                      <span className={`text-xs ${isUserMessage ? 'text-blue-100' : 'text-gray-500'}`}>
                        {formatTime(msg.timestamp)}
                      </span>
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-10 bg-gray-50 rounded-md">
            <MessageCircle className="mx-auto h-12 w-12 opacity-50 mb-2" />
            <p>No messages yet. Start the conversation!</p>
          </div>
        )}
      </CardContent>
      
      <CardFooter>
        <div className="flex items-center w-full space-x-2">
          <Textarea
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 resize-none backdrop-blur-sm bg-white/80"
            rows={2}
          />
          <Button 
            onClick={handleSendMessage} 
            className="h-full bg-mellek-primary hover:bg-mellek-secondary"
          >
            <Send className="h-4 w-4 mr-2" />
            Send
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default PropertyMessageSystem;
