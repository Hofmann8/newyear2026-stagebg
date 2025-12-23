import { ControlMessage } from '@/types';

const CHANNEL_NAME = 'gala-control-channel';

type MessageHandler = (message: ControlMessage) => void;

// Check if BroadcastChannel is supported
const isBroadcastChannelSupported = (): boolean => {
  return typeof window !== 'undefined' && 'BroadcastChannel' in window;
};

// Singleton channel instance
let channelInstance: BroadcastChannel | null = null;
const handlers: Set<MessageHandler> = new Set();

// Get or create the channel instance
const getChannel = (): BroadcastChannel | null => {
  if (!isBroadcastChannelSupported()) {
    console.warn('BroadcastChannel not supported, falling back to single-window mode');
    return null;
  }

  if (!channelInstance) {
    channelInstance = new BroadcastChannel(CHANNEL_NAME);
    channelInstance.onmessage = (event: MessageEvent<ControlMessage>) => {
      handlers.forEach((handler) => handler(event.data));
    };
  }

  return channelInstance;
};

// Subscribe to channel messages
export const subscribeToChannel = (handler: MessageHandler): (() => void) => {
  handlers.add(handler);
  getChannel(); // Ensure channel is initialized

  // Return unsubscribe function
  return () => {
    handlers.delete(handler);
  };
};

// Send a message through the channel
export const sendMessage = (message: ControlMessage): void => {
  const channel = getChannel();
  if (channel) {
    channel.postMessage(message);
  }
  // Also trigger local handlers for same-window updates
  handlers.forEach((handler) => handler(message));
};

// Close the channel (cleanup)
export const closeChannel = (): void => {
  if (channelInstance) {
    channelInstance.close();
    channelInstance = null;
  }
  handlers.clear();
};
