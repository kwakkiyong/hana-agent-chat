import {useEffect, useRef} from 'react';

import {ChatInput} from '@components/chat/ChatInput.tsx';
import {MessageList} from '@components/chat/MessageList.tsx';

import {useChat} from '@features/chat/model/useChat.ts';

import {JsxElement} from '@shared/types/commonTypes.ts';

interface ChatProps {
    chatRoomId: string;
    initialMessage?: string;
}

export const ChatScreen = ({chatRoomId, initialMessage}: ChatProps): JsxElement => {
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const hasSentInitialMessage = useRef(false);

    const {
        messages,
        inputValue,
        setInputValue,
        isLoading,
        selectedFiles,
        handleSendMessage,
        handleStopResponse,
    } = useChat(messagesEndRef, chatRoomId);

    // 초기 메시지가 있고 아직 전송하지 않았으면 자동으로 전송
    useEffect(() => {
        if (initialMessage && !hasSentInitialMessage.current && messages.length > 0) {
            // 초기 메시지(봇 인사말)가 로드된 후에 사용자 메시지 전송
            hasSentInitialMessage.current = true;
            handleSendMessage(initialMessage);
        }
    }, [initialMessage, messages.length, handleSendMessage]);

    return (
        <div className='flex h-full flex-col'>
            <div className='flex flex-1 flex-col overflow-hidden'>
                <div className='flex-1 overflow-y-auto'>
                    <div className='px-[20%]'>
                        <MessageList messages={messages} isLoading={isLoading} messagesEndRef={messagesEndRef}/>
                    </div>
                </div>
                <div className='flex-shrink-0'>
                    <ChatInput
                        inputValue={inputValue}
                        isLoading={isLoading}
                        selectedFiles={selectedFiles}
                        onInputChange={setInputValue}
                        onSendMessage={handleSendMessage}
                        onStopResponse={handleStopResponse}
                    />
                </div>
            </div>
        </div>
    );
};

