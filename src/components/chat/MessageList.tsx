import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
import remarkBreaks from 'remark-breaks';
import remarkGfm from 'remark-gfm';

import ReactMarkdown from 'react-markdown';

import type { Message } from '@entities/messages/types/chat';

import { JsxElement } from '@shared/types/commonTypes.ts';

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
  messagesEndRef: React.RefObject<HTMLDivElement | null>;
}

export const MessageList = ({ messages, isLoading, messagesEndRef }: MessageListProps): JsxElement => {
  return (
    <div className='flex h-full w-full flex-col space-y-4 p-4'>
      {messages?.map((message) => (
        <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
          <div
            className={`max-w-[80%] rounded-lg px-4 py-3 ${
              message.sender === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-900'
            }`}
          >
            {message.sender === 'bot' ? (
              <div className='markdown-content text-sm'>
                <ReactMarkdown
                  remarkPlugins={[remarkGfm, remarkBreaks]}
                  rehypePlugins={[rehypeRaw, rehypeSanitize]}
                  components={{
                    p: ({ children }) => <p className='mb-2 last:mb-0'>{children}</p>,
                    h1: ({ children }) => <h1 className='mb-2 mt-4 text-xl font-bold first:mt-0'>{children}</h1>,
                    h2: ({ children }) => <h2 className='mb-2 mt-4 text-lg font-bold first:mt-0'>{children}</h2>,
                    h3: ({ children }) => <h3 className='mb-2 mt-3 text-base font-bold first:mt-0'>{children}</h3>,
                    ul: ({ children }) => <ul className='mb-2 ml-4 list-disc'>{children}</ul>,
                    ol: ({ children }) => <ol className='mb-2 ml-4 list-decimal'>{children}</ol>,
                    li: ({ children }) => <li className='mb-1'>{children}</li>,
                    code: ({ className, children, ...props }) => {
                      const isInline = !className;
                      return isInline ? (
                        <code className='rounded bg-gray-300 px-1 py-0.5 font-mono text-xs' {...props}>
                          {children}
                        </code>
                      ) : (
                        <code className='block rounded bg-gray-300 p-2 font-mono text-xs' {...props}>
                          {children}
                        </code>
                      );
                    },
                    pre: ({ children }) => (
                      <pre className='mb-2 overflow-x-auto rounded bg-gray-300 p-2 text-xs'>{children}</pre>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote className='mb-2 border-l-4 border-gray-400 pl-4 italic'>{children}</blockquote>
                    ),
                    a: ({ children, href }) => (
                      <a
                        className='text-blue-600 underline hover:text-blue-800'
                        href={href}
                        target='_blank'
                        rel='noopener noreferrer'
                      >
                        {children}
                      </a>
                    ),
                    strong: ({ children }) => <strong className='font-bold'>{children}</strong>,
                    em: ({ children }) => <em className='italic'>{children}</em>,
                    hr: () => <hr className='my-4 border-gray-400' />,
                    table: ({ children }) => (
                      <div className='mb-2 overflow-x-auto'>
                        <table className='min-w-full border-collapse border border-gray-400'>{children}</table>
                      </div>
                    ),
                    thead: ({ children }) => <thead className='bg-gray-300'>{children}</thead>,
                    tbody: ({ children }) => <tbody>{children}</tbody>,
                    tr: ({ children }) => <tr className='border-b border-gray-400'>{children}</tr>,
                    th: ({ children }) => (
                      <th className='border border-gray-400 px-2 py-1 text-left font-bold'>{children}</th>
                    ),
                    td: ({ children }) => <td className='border border-gray-400 px-2 py-1'>{children}</td>,
                  }}
                >
                  {message.text}
                </ReactMarkdown>
              </div>
            ) : (
              <p className='whitespace-pre-wrap text-sm'>{message.text}</p>
            )}
            <span className='mt-1 block text-xs opacity-70'>{message.timestamp.toLocaleTimeString()}</span>
          </div>
        </div>
      ))}

      {isLoading && (
        <div className='flex justify-start'>
          <div className='rounded-lg bg-gray-200 px-4 py-4'>
            <div className='flex gap-1'>
              <div className='h-2 w-2 animate-bounce rounded-full bg-gray-500'></div>
              <div className='h-2 w-2 animate-bounce rounded-full bg-gray-500' style={{ animationDelay: '0.1s' }}></div>
              <div className='h-2 w-2 animate-bounce rounded-full bg-gray-500' style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
};
