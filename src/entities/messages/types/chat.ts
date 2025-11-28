export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot' | 'func_call' | 'func_rep';
  timestamp: Date;
  files?: SelectedFile[];

  satisStatus?: string | undefined;
  inferenceLevel?: string;
}

export interface SelectedFile {
  id: string;
  file: File;
  file_name: string;
  content_type: string;
  content: string;
  preview: string;
}

