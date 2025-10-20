
export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  image?: string; // User uploaded image as data URL
  modelImage?: string; // Model generated image as base64 string
}

export interface ImageData {
  mimeType: string;
  data: string; // base64 encoded string without prefix
}
