import React, { useState, useEffect, useRef } from 'react';
import { User } from 'firebase/auth';
import { initAuth, googleSignIn, logoutGoogle } from '../../lib/googleAuth';
import { listSpaces, listMessages, postMessage, createSpace, listMembers } from '../../lib/googleChat';
import { ChatSpace, ChatMessage, ChatMember } from '../../types';
import {
  X,
  Send,
  Plus,
  RefreshCw,
  LogOut,
  MessageSquare,
  Users,
  ShieldAlert,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  HelpCircle,
  ExternalLink
} from 'lucide-react';

interface GoogleChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GoogleChatModal: React.FC<GoogleChatModalProps> = ({ isOpen, onClose }) => {
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loadingAuth, setLoadingAuth] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);

  // Chat state
  const [spaces, setSpaces] = useState<ChatSpace[]>([]);
  const [selectedSpace, setSelectedSpace] = useState<ChatSpace | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [members, setMembers] = useState<ChatMember[]>([]);
  const [loadingSpaces, setLoadingSpaces] = useState<boolean>(false);
  const [loadingMessages, setLoadingMessages] = useState<boolean>(false);
  const [chatError, setChatError] = useState<string | null>(null);

  // Input states
  const [newMessageText, setNewMessageText] = useState<string>('');
  const [sendingMessage, setSendingMessage] = useState<boolean>(false);

  // Create Space states
  const [showCreateSpaceModal, setShowCreateSpaceModal] = useState<boolean>(false);
  const [newSpaceName, setNewSpaceName] = useState<string>('');
  const [creatingSpace, setCreatingSpace] = useState<boolean>(false);

  // Confirmation dialog state for sending message
  const [showSendConfirm, setShowSendConfirm] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    setLoadingAuth(true);
    const unsubscribe = initAuth(
      (user, token) => {
        setGoogleUser(user);
        setAccessToken(token);
        setLoadingAuth(false);
        fetchUserSpaces(token);
      },
      () => {
        setGoogleUser(null);
        setAccessToken(null);
        setLoadingAuth(false);
      }
    );

    return () => {
      unsubscribe();
    };
  }, [isOpen]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleGoogleLogin = async () => {
    setAuthError(null);
    setLoadingAuth(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setGoogleUser(result.user);
        setAccessToken(result.accessToken);
        fetchUserSpaces(result.accessToken);
      }
    } catch (err: any) {
      console.error('Sign-in error:', err);
      setAuthError(err?.message || 'Failed to authenticate with Google. Please try again.');
    } finally {
      setLoadingAuth(false);
    }
  };

  const handleGoogleLogout = async () => {
    await logoutGoogle();
    setGoogleUser(null);
    setAccessToken(null);
    setSpaces([]);
    setSelectedSpace(null);
    setMessages([]);
  };

  const fetchUserSpaces = async (token: string) => {
    setLoadingSpaces(true);
    setChatError(null);
    try {
      const spaceList = await listSpaces(token);
      setSpaces(spaceList);
      if (spaceList.length > 0 && !selectedSpace) {
        handleSelectSpace(token, spaceList[0]);
      }
    } catch (err: any) {
      console.error('Fetch spaces error:', err);
      setChatError(err?.message || 'Could not load Google Chat spaces. Make sure Google Chat is enabled on your Workspace account.');
    } finally {
      setLoadingSpaces(false);
    }
  };

  const handleSelectSpace = async (token: string, space: ChatSpace) => {
    setSelectedSpace(space);
    setLoadingMessages(true);
    setChatError(null);
    try {
      const [msgList, memberList] = await Promise.all([
        listMessages(token, space.name).catch(() => []),
        listMembers(token, space.name).catch(() => []),
      ]);
      setMessages(msgList);
      setMembers(memberList);
    } catch (err: any) {
      console.error('Fetch messages error:', err);
      setChatError(err?.message || 'Could not load messages for this space.');
    } finally {
      setLoadingMessages(false);
    }
  };

  const handleSendMessageConfirm = async () => {
    if (!accessToken || !selectedSpace || !newMessageText.trim()) return;

    setSendingMessage(true);
    setChatError(null);
    try {
      const sentMsg = await postMessage(accessToken, selectedSpace.name, newMessageText.trim());
      setMessages((prev) => [...prev, sentMsg]);
      setNewMessageText('');
      setShowSendConfirm(false);
    } catch (err: any) {
      console.error('Send message error:', err);
      setChatError(err?.message || 'Failed to send message to Google Chat.');
    } finally {
      setSendingMessage(false);
    }
  };

  const handleCreateNewSpace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken || !newSpaceName.trim()) return;

    setCreatingSpace(true);
    setChatError(null);
    try {
      const created = await createSpace(accessToken, newSpaceName.trim());
      setSpaces((prev) => [created, ...prev]);
      setSelectedSpace(created);
      setNewSpaceName('');
      setShowCreateSpaceModal(false);
      handleSelectSpace(accessToken, created);
    } catch (err: any) {
      console.error('Create space error:', err);
      setChatError(err?.message || 'Failed to create Google Chat space.');
    } finally {
      setCreatingSpace(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden shadow-2xl relative text-white">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-900/60">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-white tracking-wide">Google Chat Workspace</h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  Live Sync
                </span>
              </div>
              <p className="text-xs text-neutral-400">
                Collaborate with The Digital GuruJi team in real time
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {googleUser && (
              <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-neutral-900 border border-neutral-800">
                {googleUser.photoURL ? (
                  <img src={googleUser.photoURL} alt="Avatar" className="w-5 h-5 rounded-full" />
                ) : (
                  <div className="w-5 h-5 rounded-full bg-emerald-600 text-[10px] flex items-center justify-center font-bold">
                    {googleUser.displayName?.charAt(0) || 'U'}
                  </div>
                )}
                <span className="text-xs text-neutral-200 font-medium truncate max-w-[120px]">
                  {googleUser.displayName || googleUser.email}
                </span>
                <button
                  onClick={handleGoogleLogout}
                  title="Sign out of Google"
                  className="text-neutral-400 hover:text-red-400 transition-colors p-1"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <button
              onClick={onClose}
              id="close-google-chat-modal-btn"
              className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        {loadingAuth ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-4">
            <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin" />
            <p className="text-sm text-neutral-400 font-mono">Initializing Google Chat authentication...</p>
          </div>
        ) : !googleUser || !accessToken ? (
          /* Sign In View */
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center max-w-lg mx-auto space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-emerald-400 shadow-xl">
              <MessageSquare className="w-8 h-8" />
            </div>

            <div>
              <h4 className="text-xl font-bold text-white mb-2">Connect Your Google Account</h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Sign in with your Google Account to access live Google Chat spaces, communicate with campaign managers at <strong className="text-white">The Digital GuruJi</strong>, and review strategy updates in real time.
              </p>
            </div>

            {authError && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-xs text-red-300 flex items-start space-x-2 text-left w-full">
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            {/* Official Material Google Sign-In Button */}
            <button
              onClick={handleGoogleLogin}
              id="google-chat-signin-btn"
              className="w-full bg-white text-neutral-900 font-semibold px-6 py-3.5 rounded-xl hover:bg-neutral-100 transition-all flex items-center justify-center space-x-3 shadow-lg active:scale-95"
            >
              <svg className="w-5 h-5" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
              <span>Sign in with Google</span>
            </button>

            <div className="text-[11px] text-neutral-500 flex items-center justify-center space-x-1">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Uses official Google Chat API with OAuth 2.0 security.</span>
            </div>
          </div>
        ) : (
          /* Authenticated Google Chat Interface */
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            
            {/* Sidebar: Spaces List */}
            <div className="w-full md:w-80 bg-neutral-900/40 border-r border-neutral-800 flex flex-col flex-shrink-0">
              <div className="p-4 border-b border-neutral-800 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">
                  Chat Spaces ({spaces.length})
                </span>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => fetchUserSpaces(accessToken)}
                    title="Refresh Spaces"
                    className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loadingSpaces ? 'animate-spin' : ''}`} />
                  </button>
                  <button
                    onClick={() => setShowCreateSpaceModal(true)}
                    id="create-space-btn"
                    className="p-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500 hover:text-black rounded-lg transition-all flex items-center space-x-1 text-xs font-bold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">New Space</span>
                  </button>
                </div>
              </div>

              {/* Spaces List */}
              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {loadingSpaces ? (
                  <div className="p-6 text-center text-xs text-neutral-500 space-y-2">
                    <RefreshCw className="w-4 h-4 animate-spin mx-auto text-emerald-400" />
                    <p>Loading spaces...</p>
                  </div>
                ) : spaces.length === 0 ? (
                  <div className="p-6 text-center text-xs text-neutral-400 space-y-3">
                    <HelpCircle className="w-8 h-8 mx-auto text-neutral-600" />
                    <p className="font-medium text-neutral-300">No Google Chat Spaces Found</p>
                    <p className="text-[11px] text-neutral-500">
                      Create your first agency space to begin chatting with strategy consultants.
                    </p>
                    <button
                      onClick={() => setShowCreateSpaceModal(true)}
                      className="px-3 py-2 bg-emerald-500 text-black text-xs font-bold rounded-lg hover:bg-emerald-400 transition-colors"
                    >
                      + Create Agency Space
                    </button>
                  </div>
                ) : (
                  spaces.map((space) => {
                    const isSelected = selectedSpace?.name === space.name;
                    return (
                      <button
                        key={space.name}
                        onClick={() => handleSelectSpace(accessToken, space)}
                        className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between group border ${
                          isSelected
                            ? 'bg-emerald-500/10 border-emerald-500/40 text-white font-semibold'
                            : 'bg-transparent border-transparent text-neutral-300 hover:bg-neutral-900 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center space-x-3 truncate">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              isSelected
                                ? 'bg-emerald-500 text-black'
                                : 'bg-neutral-800 text-neutral-400 group-hover:text-white'
                            }`}
                          >
                            <MessageSquare className="w-4 h-4" />
                          </div>
                          <div className="truncate">
                            <p className="text-xs font-bold truncate">
                              {space.displayName || space.name.replace('spaces/', 'Space ')}
                            </p>
                            <p className="text-[10px] text-neutral-500 font-mono truncate">
                              {space.spaceType || 'Group Space'}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Main Chat Messages Window */}
            <div className="flex-1 flex flex-col bg-neutral-950 overflow-hidden">
              {selectedSpace ? (
                <>
                  {/* Active Space Header */}
                  <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-900/30">
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center space-x-2">
                        <span>{selectedSpace.displayName || selectedSpace.name}</span>
                        <span className="text-[10px] bg-neutral-800 text-neutral-400 font-mono px-2 py-0.5 rounded">
                          {selectedSpace.type || 'SPACE'}
                        </span>
                      </h4>
                      <p className="text-xs text-neutral-400 flex items-center space-x-2 mt-0.5">
                        <Users className="w-3 h-3 text-neutral-500" />
                        <span>{members.length} Members</span>
                      </p>
                    </div>

                    <button
                      onClick={() => handleSelectSpace(accessToken, selectedSpace)}
                      title="Reload Messages"
                      className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-900 transition-colors"
                    >
                      <RefreshCw className={`w-4 h-4 ${loadingMessages ? 'animate-spin' : ''}`} />
                    </button>
                  </div>

                  {/* Errors Banner */}
                  {chatError && (
                    <div className="p-3 bg-red-500/10 border-b border-red-500/30 text-xs text-red-300 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                        <span>{chatError}</span>
                      </div>
                      <button onClick={() => setChatError(null)} className="text-neutral-400 hover:text-white">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Messages Feed */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {loadingMessages ? (
                      <div className="flex flex-col items-center justify-center h-full text-xs text-neutral-500 space-y-2">
                        <RefreshCw className="w-5 h-5 animate-spin text-emerald-400" />
                        <p>Syncing messages from Google Chat...</p>
                      </div>
                    ) : messages.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-center text-xs text-neutral-500 space-y-2 p-6">
                        <MessageSquare className="w-8 h-8 text-neutral-700" />
                        <p className="text-neutral-300 font-medium">No messages in this space yet.</p>
                        <p className="text-[11px] text-neutral-500">Send the first message below to initiate discussion.</p>
                      </div>
                    ) : (
                      messages.map((msg) => {
                        const isMe = msg.sender?.displayName === googleUser?.displayName;
                        return (
                          <div
                            key={msg.name}
                            className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} space-y-1`}
                          >
                            <div className="flex items-center space-x-2 text-[10px] text-neutral-500 font-mono">
                              <span>{msg.sender?.displayName || 'Chat Member'}</span>
                              <span>•</span>
                              <span>
                                {msg.createTime
                                  ? new Date(msg.createTime).toLocaleTimeString([], {
                                      hour: '2-digit',
                                      minute: '2-digit',
                                    })
                                  : 'Just now'}
                              </span>
                            </div>
                            <div
                              className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                                isMe
                                  ? 'bg-emerald-600 text-white rounded-tr-none'
                                  : 'bg-neutral-900 border border-neutral-800 text-neutral-200 rounded-tl-none'
                              }`}
                            >
                              {msg.text || msg.formattedText || '(No text content)'}
                            </div>
                          </div>
                        );
                      })
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Message Composer */}
                  <div className="p-4 border-t border-neutral-800 bg-neutral-900/50">
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        placeholder={`Message #${selectedSpace.displayName || 'Google Chat'}...`}
                        value={newMessageText}
                        onChange={(e) => setNewMessageText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey && newMessageText.trim()) {
                            e.preventDefault();
                            setShowSendConfirm(true);
                          }
                        }}
                        className="flex-1 bg-black border border-neutral-800 rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500 transition-colors"
                      />

                      <button
                        onClick={() => setShowSendConfirm(true)}
                        disabled={!newMessageText.trim() || sendingMessage}
                        id="send-chat-msg-btn"
                        className="px-4 py-3 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:hover:bg-emerald-500 text-black font-bold rounded-xl transition-all flex items-center space-x-1.5 text-xs"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-neutral-500 text-xs">
                  <MessageSquare className="w-12 h-12 text-neutral-800 mb-3" />
                  <p className="text-neutral-300 font-semibold text-sm">Select a space to view messages</p>
                  <p className="text-neutral-500 text-xs mt-1">Or create a new space for your agency campaign.</p>
                </div>
              )}
            </div>
          </div>
        )}

      </div>

      {/* Confirmation Dialog for Sending Message (MANDATORY per Workspace Skill guidelines for data mutation) */}
      {showSendConfirm && (
        <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-md w-full p-6 text-white space-y-4 shadow-2xl">
            <div className="flex items-center space-x-3 text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
              <h4 className="text-base font-bold text-white">Confirm Google Chat Message</h4>
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Are you sure you want to post this message to Google Chat Space{' '}
              <strong className="text-white font-semibold">
                "{selectedSpace?.displayName || selectedSpace?.name}"
              </strong>
              ?
            </p>

            <div className="p-3 bg-black border border-neutral-800 rounded-xl text-xs text-neutral-300 italic">
              "{newMessageText}"
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                onClick={() => setShowSendConfirm(false)}
                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-xl text-xs transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSendMessageConfirm}
                disabled={sendingMessage}
                id="confirm-send-chat-msg-btn"
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl text-xs transition-colors flex items-center space-x-2"
              >
                {sendingMessage ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Posting...</span>
                  </>
                ) : (
                  <span>Confirm & Send</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal for Creating New Google Chat Space */}
      {showCreateSpaceModal && (
        <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateNewSpace}
            className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-md w-full p-6 text-white space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <h4 className="text-base font-bold text-white flex items-center space-x-2">
                <Plus className="w-5 h-5 text-emerald-400" />
                <span>Create Google Chat Space</span>
              </h4>
              <button
                type="button"
                onClick={() => setShowCreateSpaceModal(false)}
                className="text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-neutral-300 leading-relaxed">
              Create a new collaborative space in your Google Workspace Chat account for strategy sessions and team updates.
            </p>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                Space Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. GuruJi Growth Strategy #1"
                value={newSpaceName}
                onChange={(e) => setNewSpaceName(e.target.value)}
                className="w-full bg-black border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateSpaceModal(false)}
                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-xl text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={creatingSpace || !newSpaceName.trim()}
                id="submit-create-space-btn"
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-black font-bold rounded-xl text-xs flex items-center space-x-2"
              >
                {creatingSpace ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Creating...</span>
                  </>
                ) : (
                  <span>Create Space</span>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};
