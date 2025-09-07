
import { useState } from 'react'
import { Send, Menu, Search, MoreVertical, Smile, Paperclip, Mic } from 'lucide-react'

type Contact = {
  id: number
  name: string
  avatar: string
  lastMessage: string
  time: string
  unread: number
}

type Message = {
  id: number
  text: string
  time: string
  sent: boolean
  read: boolean
}

const App = () => {
  const [activeContact, setActiveContact] = useState(1)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Record<number, Message[]>>({
    1: [
      { id: 1, text: 'Hey there!', time: '10:30 AM', sent: false, read: true },
      { id: 2, text: 'How are you doing?', time: '10:31 AM', sent: false, read: true },
      { id: 3, text: "I'm good, thanks! How about you?", time: '10:35 AM', sent: true, read: true },
      { id: 4, text: 'Pretty good! Working on a new project.', time: '10:36 AM', sent: false, read: true },
    ],
    2: [
      { id: 1, text: 'Meeting at 2pm tomorrow', time: '9:15 AM', sent: true, read: true },
      { id: 2, text: "Got it, I'll be there", time: '9:20 AM', sent: false, read: true },
    ],
    3: [
      { id: 1, text: 'Did you see the game last night?', time: '8:45 PM', sent: false, read: true },
      { id: 2, text: 'Yeah, crazy ending!', time: '8:50 PM', sent: true, read: true },
    ],
  })

  const contacts: Contact[] = [
    {
      id: 1,
      name: 'John Doe',
      avatar: 'https://picsum.photos/200/200?random=1',
      lastMessage: 'Pretty good! Working on a new project.',
      time: '10:36 AM',
      unread: 0,
    },
    {
      id: 2,
      name: 'Jane Smith',
      avatar: 'https://picsum.photos/200/200?random=2',
      lastMessage: "Got it, I'll be there",
      time: '9:20 AM',
      unread: 1,
    },
    {
      id: 3,
      name: 'Mike Johnson',
      avatar: 'https://picsum.photos/200/200?random=3',
      lastMessage: 'Yeah, crazy ending!',
      time: '8:50 PM',
      unread: 0,
    },
    {
      id: 4,
      name: 'Sarah Williams',
      avatar: 'https://picsum.photos/200/200?random=4',
      lastMessage: 'See you later!',
      time: 'Yesterday',
      unread: 0,
    },
    {
      id: 5,
      name: 'David Brown',
      avatar: 'https://picsum.photos/200/200?random=5',
      lastMessage: 'Thanks for the help',
      time: 'Yesterday',
      unread: 2,
    },
  ]

  const handleSendMessage = () => {
    if (message.trim() === '') return

    const newMessage: Message = {
      id: messages[activeContact].length + 1,
      text: message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sent: true,
      read: false,
    }

    setMessages(prev => ({
      ...prev,
      [activeContact]: [...prev[activeContact], newMessage],
    }))

    setMessage('')
  }

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-full md:w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center">
            <button className="md:hidden mr-2">
              <Menu size={20} />
            </button>
            <h1 className="text-xl font-semibold">ChatTalk</h1>
          </div>
          <button>
            <MoreVertical size={20} />
          </button>
        </div>

        {/* Search */}
        <div className="p-3 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search or start new chat"
              className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Contacts */}
        <div className="flex-1 overflow-y-auto">
          {contacts.map(contact => (
            <div
              key={contact.id}
              className={`flex items-center p-3 border-b border-gray-200 cursor-pointer hover:bg-gray-50 ${activeContact === contact.id ? 'bg-gray-100' : ''}`}
              onClick={() => setActiveContact(contact.id)}
            >
              <img src={contact.avatar} alt={contact.name} className="w-12 h-12 rounded-full mr-3" />
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h3 className="font-medium">{contact.name}</h3>
                  <span className={`text-xs ${contact.unread > 0 ? 'text-primary-500 font-bold' : 'text-gray-500'}`}>
                    {contact.time}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-500 truncate max-w-[180px]">{contact.lastMessage}</p>
                  {contact.unread > 0 && (
                    <span className="bg-primary-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {contact.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-gray-50">
        {/* Chat Header */}
        <div className="p-3 border-b border-gray-200 bg-white flex items-center justify-between">
          <div className="flex items-center">
            <img
              src={contacts.find(c => c.id === activeContact)?.avatar}
              alt={contacts.find(c => c.id === activeContact)?.name}
              className="w-10 h-10 rounded-full mr-3"
            />
            <div>
              <h3 className="font-medium">
                {contacts.find(c => c.id === activeContact)?.name}
              </h3>
              <p className="text-xs text-gray-500">Online</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button>
              <Search size={20} className="text-gray-500" />
            </button>
            <button>
              <MoreVertical size={20} className="text-gray-500" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-3">
            {messages[activeContact].map(msg => (
              <div
                key={msg.id}
                className={`flex ${msg.sent ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs md:max-w-md rounded-lg px-4 py-2 ${msg.sent ? 'bg-primary-500 text-white' : 'bg-white'}`}
                >
                  <p>{msg.text}</p>
                  <div className={`text-xs mt-1 flex items-center justify-end ${msg.sent ? 'text-primary-100' : 'text-gray-500'}`}>
                    {msg.time}
                    {msg.sent && (
                      <span className="ml-1">
                        {msg.read ? '✓✓' : '✓'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Message Input */}
        <div className="p-3 border-t border-gray-200 bg-white">
          <div className="flex items-center">
            <button className="p-2 text-gray-500 hover:text-gray-700">
              <Smile size={20} />
            </button>
            <button className="p-2 text-gray-500 hover:text-gray-700">
              <Paperclip size={20} />
            </button>
            <input
              type="text"
              value={message}
              onChange={e => setMessage(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message"
              className="flex-1 mx-2 px-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white"
            />
            <button
              className="p-2 text-gray-500 hover:text-gray-700"
              onClick={handleSendMessage}
            >
              {message.trim() === '' ? <Mic size={20} /> : <Send size={20} className="text-primary-500" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
  