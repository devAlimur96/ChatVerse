export type ChatMessage = {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  room: string;
  target?: string;
};

export type ActiveUser = {
  id: string;
  name: string;
  online: boolean;
};
