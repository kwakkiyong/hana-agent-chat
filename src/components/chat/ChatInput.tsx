import { ArrowUp } from 'lucide-react';

import type { SelectedFile } from '@entities/messages/types/chat';

import { JsxElement } from '@shared/types/commonTypes.ts';

interface ChatInputProps {
  inputValue: string;
  onInputChange: (value: string) => void;
  isLoading: boolean;
  selectedFiles: SelectedFile[];
  onSendMessage: () => void;
  onStopResponse: () => void;
}

export const ChatInput = ({
  inputValue,
  onInputChange,
  isLoading,
  onSendMessage,
  onStopResponse,
}: ChatInputProps): JsxElement => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      e.stopPropagation();
      
      if (isLoading || !inputValue.trim()) {
        return;
      }

      onSendMessage();
    }
  };

  const handleSendClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isLoading || !inputValue.trim()) {
      return;
    }

    onSendMessage();
  };

  return (
    <div className='bg-gray-50 p-4'>
      <div className='mx-auto max-w-4xl'>
        <div className='flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-3 shadow-sm'>
          <textarea
            value={inputValue}
            placeholder='메시지를 입력하세요...'
            className='flex-1 resize-none border-none outline-none py-2 leading-6'
            rows={1}
            disabled={isLoading}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          {isLoading ? (
            <button
              className='flex h-10 w-10 items-center justify-center rounded-lg bg-red-500 text-white hover:bg-red-600'
              onClick={onStopResponse}
            >
              <div className='h-4 w-4 rounded border-2 border-white'></div>
            </button>
          ) : (
            <button
              disabled={!inputValue.trim() || isLoading}
              className='flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50'
              onClick={handleSendClick}
              type='button'
            >
              <ArrowUp className='h-5 w-5' />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
