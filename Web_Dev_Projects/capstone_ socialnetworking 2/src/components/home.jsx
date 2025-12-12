import React, { useState, useEffect } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Home = () => {
  const [likedPhotos, setLikedPhotos] = useState({});
  const [topic, setTopic] = useState('all');
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState({});
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);
  const navLinkClass = ({ isActive }) => isActive ? 'text-sky-500 font-medium' : 'text-gray-700 hover:text-sky-500';
  const [user, setUser] = useState(null);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPost, setNewPost] = useState({ text: '', image: null });
  const navigate = useNavigate();



  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  const PEXELS_API_KEY = 'u7Ks6f46u39aTV7Z3LYl0HoyRnQIEcIzoR6V8ErfxHzPgcvJnl4qruAv';

  const uploadedImages = [
    {
      id: 'cloudinary-1',
      author: 'Cloudinary',
      image: 'https://res.cloudinary.com/dj4xzdd0h/image/upload/v1751784793/6_photo_sivwr9.avif',
      description: 'Tranquil forest landscape – perfect escape into nature.',
      category: 'nature',
      featured: true,
    },
    {
      id: 'cloudinary-2',
      author: 'Cloudinary',
      image: 'https://res.cloudinary.com/dj4xzdd0h/image/upload/v1751784793/2photo_e2btzj.jpg',
      description: 'Historic streets with local charm – explore the world.',
      category: 'travel',
      featured: true,
    },
    {
      id: 'cloudinary-3',
      author: 'Cloudinary',
      image: 'https://res.cloudinary.com/dj4xzdd0h/image/upload/v1751784793/4photo_pfwryf.jpg',
      description: 'Athletes in action – the thrill of sports captured.',
      category: 'sports',
      featured: true,
    },
    {
      id: 'cloudinary-4',
      author: 'Cloudinary',
      image: 'https://res.cloudinary.com/dj4xzdd0h/image/upload/v1751784793/3_photo_igqaeu.jpg',
      description: 'Early morning mist in a peaceful natural setting.',
      category: 'nature',
      featured: true,
    },
    {
      id: 'cloudinary-5',
      author: 'Cloudinary',
      image: 'https://res.cloudinary.com/dj4xzdd0h/image/upload/v1751784792/1photo_qz11ft.jpg',
      description: 'Golden hour by the sea – a perfect travel memory.',
      category: 'travel',
      featured: true,
    },
    {
      id: 'cloudinary-6',
      author: 'Cloudinary',
      image: 'https://res.cloudinary.com/dj4xzdd0h/image/upload/v1751784771/great-wall-of-china-most-visited-tourist-attraction_ipwq9f.png',
      description: 'The Great Wall of China – history carved in stone.',
      category: 'travel',
      featured: true,
    },
    {
      id: 'cloudinary-7',
      author: 'Cloudinary',
      image: 'https://res.cloudinary.com/dj4xzdd0h/image/upload/v1751784770/Most_Popular_Sports_By_Country_ij4rtp.webp',
      description: 'A world united by sports – most popular games globally.',
      category: 'sports',
      featured: true,
    },
    {
      id: 'cloudinary-8',
      author: 'Cloudinary',
      image: 'https://res.cloudinary.com/dj4xzdd0h/image/upload/v1751784766/pexels-photo-2834917_nizxdy.jpg',
      description: 'Lush greenery beside calm waters – pure natural beauty.',
      category: 'nature',
      featured: true,
    },
    {
      id: 'cloudinary-9',
      author: 'Cloudinary',
      image: 'https://res.cloudinary.com/dj4xzdd0h/image/upload/v1751784765/INDONESIA_tliqyn.jpg',
      description: 'Vibrant Indonesian culture – a journey of colors.',
      category: 'travel',
      featured: true,
    },
    {
      id: 'cloudinary-10',
      author: 'Cloudinary',
      image: 'https://res.cloudinary.com/dj4xzdd0h/image/upload/v1751784765/p_wtiakh.webp',
      description: 'Excitement of the game – sports spirit in motion.',
      category: 'sports',
      featured: true,
    },
  ];

  const fetchPhotos = async (searchTerm = '') => {
    try {
      setLoading(true);
      setError(null);

      const queries = searchTerm ? [searchTerm] : ['nature', 'travel', 'sports'];
      const pexelsPhotos = [];

      for (const query of queries) {
        const response = await fetch(
          `https://api.pexels.com/v1/search?query=${query}&per_page=6&page=1`,
          {
            headers: { Authorization: PEXELS_API_KEY },
          }
        );

        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();
        const formatted = data.photos.map((photo) => ({
          id: `pexels-${photo.id}`,
          author: photo.photographer,
          image: photo.src.landscape,
          description: `${photo.alt || 'Beautiful photo'} – ${query}`,
          category: query,
          featured: false,
        }));

        pexelsPhotos.push(...formatted);
      }

      const combined = [...uploadedImages, ...pexelsPhotos];

      const uniquePhotos = combined.filter(
        (photo, index, self) => index === self.findIndex((p) => p.id === photo.id)
      );

      setPhotos(uniquePhotos);

      const initialLikes = {};
      uniquePhotos.forEach((photo) => {
        initialLikes[photo.id] = {
          liked: false,
          count: Math.floor(Math.random() * 500) + 20,
        };
      });
      setLikedPhotos(initialLikes);
    } catch (error) {
      console.error('Error fetching photos:', error);
      setError('Could not fetch from Pexels. Showing Cloudinary only.');
      setPhotos(uploadedImages);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPhotos();
    // Load user info from localStorage
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }
  }, []);

  const filteredPhotos =
    topic === 'all'
      ? photos
      : photos.filter(
          (photo) =>
            photo.category?.toLowerCase().includes(topic.toLowerCase()) ||
            photo.description.toLowerCase().includes(topic.toLowerCase())
        );

  const toggleLike = (id) => {
    setLikedPhotos((prev) => {
      const current = prev[id];
      return {
        ...prev,
        [id]: {
          liked: !current.liked,
          count: current.count + (current.liked ? -1 : 1),
        },
      };
    });
  };

  const handleTopicChange = (newTopic) => {
    setTopic(newTopic);
    fetchPhotos(newTopic === 'all' ? '' : newTopic);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleCommentSubmit = (e, photoId) => {
    e.preventDefault();
    if (!newComment[photoId]) return;

    setComments((prev) => ({
      ...prev,
      [photoId]: [...(prev[photoId] || []), newComment[photoId]],
    }));

    setNewComment((prev) => ({
      ...prev,
      [photoId]: '',
    }));
  };

  const sendMessageToAI = async (message) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const cleanedMsg = message.trim().toLowerCase();
  
        if (['hi', 'hi.', 'hi...', 'hello'].includes(cleanedMsg)) {
          resolve('hello 😊 how can I help you?');
        } else if (cleanedMsg.includes('how are you')) {
          resolve('I am fine, thank you! 😊');
        } else if (cleanedMsg.includes('help')) {
          resolve('Please drop your message on the Contact Us page — we’ll get in touch soon!');
        } else if (
          cleanedMsg.includes('weather') ||
          cleanedMsg.includes('whether') || 
          cleanedMsg.includes('how is the weather')
        ) {
          resolve('It’s nice and sunny today ☀️');
        } else if (
          cleanedMsg.includes('not able to login') ||
          cleanedMsg.includes('can\'t login') ||
          cleanedMsg.includes('login issue') ||
          cleanedMsg.includes('unable to login')
        ) {
          resolve('Please check the email or password that you have entered.');
        } else if (
          cleanedMsg === 'thank you' ||
          cleanedMsg === 'thanks' ||
          cleanedMsg === 'thankyou'
        ) {
          resolve('Ok, thank you! 🙏');
        } else if (cleanedMsg.includes('how can i post')) {
          resolve(`Thanks! If you want to create a social media feed like Instagram (where users can post photos with captions), here’s a step-by-step breakdown tailored to your needs — using React for frontend and (optionally) Firebase or Node.js backend.`);
        } else if (cleanedMsg.includes('how can i comment')) {
          resolve(`If you want to add a comment feature like Instagram to your social media app (built with React), here's exactly how you can do it:\n\nFeatures:\n- Users can write and submit comments under each post\n- All comments show up in a list under the post\n- Each comment is tied to a specific post`);
        } else if (
          cleanedMsg.includes('how to increase followers') ||
          cleanedMsg.includes('how can i increase followers')
        ) {
          resolve(`To increase followers on Instagram genuinely and sustainably, you need a mix of smart content strategy, consistency, and engagement. Here's a full breakdown:`);
        } else {
          resolve('This is a predefined response from Adfluence AI.');
        }
      }, 1000);
    });
  };
  

    const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    setChatMessages((prev) => [...prev, { from: 'user', text: chatInput }]);
    setChatInput('');
    setIsChatLoading(true);

    const aiResponse = await sendMessageToAI(chatInput);
    setChatMessages((prev) => [...prev, { from: 'ai', text: aiResponse }]);
    setIsChatLoading(false);
  };

  const handleCreatePost = () => {
    if (!newPost.text.trim()) return;
    
    const post = {
      id: `user-post-${Date.now()}`,
      author: user?.name || 'Anonymous',
      image: newPost.image || 'https://via.placeholder.com/800x600/38bdf8/ffffff?text=User+Post',
      description: newPost.text,
      category: 'user',
      featured: false,
      isUserPost: true,
      timestamp: new Date().toISOString()
    };
    
    setPhotos(prev => [post, ...prev]);
    setNewPost({ text: '', image: null });
    setShowCreatePost(false);
    
    // Initialize likes for new post
    setLikedPhotos(prev => ({
      ...prev,
      [post.id]: { liked: false, count: 0 }
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    localStorage.removeItem('rememberedEmail');
    navigate('/login', { replace: true });
  };

  const NavItem = ({ href, children, isActive = false, className = '', onClick }) => {
    if (onClick) {
      return (
        <button
          onClick={onClick}
          className={`transition-all duration-300 hover:text-sky-400 hover:scale-105 transform relative group ${
            isActive ? 'text-sky-400 font-semibold' : isDarkMode ? 'text-gray-300' : 'text-gray-700'
          } ${className}`}
        >
          {children}
          {isActive && (
            <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-sky-400 to-purple-500 rounded-full"></div>
          )}
          <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-sky-400 to-purple-500 rounded-full transition-all duration-300 group-hover:w-full"></div>
        </button>
      );
    }
    
    return (
      <a
        href={href}
        className={`transition-all duration-300 hover:text-sky-400 hover:scale-105 transform relative group ${
          isActive ? 'text-sky-400 font-semibold' : isDarkMode ? 'text-gray-300' : 'text-gray-700'
        } ${className}`}
      >
        {children}
        {isActive && (
          <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-sky-400 to-purple-500 rounded-full"></div>
        )}
        <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-sky-400 to-purple-500 rounded-full transition-all duration-300 group-hover:w-full"></div>
      </a>
    );
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100'}`}>
      <nav className={`fixed w-full top-0 left-0 z-50 bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-200`}>
        <div className="flex justify-between items-center px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center space-x-3">
            <h1 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Adfluence</h1>
            {user && (
              <div className="hidden md:flex items-center space-x-2 text-sm">
                <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>Welcome, <span className="gradient-text font-semibold">{user.name}</span>!</span>
              </div>
            )}
          </div>

          <div className="hidden sm:flex items-center space-x-4 text-sm sm:text-base">
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${isDarkMode ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 text-gray-600'} hover:bg-opacity-80`}
              title={isDarkMode ? 'Light mode' : 'Dark mode'}
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            <NavLink to="/home" className={navLinkClass}>Home</NavLink>
            <NavLink to="/messages" className={navLinkClass}>Messages</NavLink>
            <NavLink to="/profile" className={navLinkClass}>Profile</NavLink>
            <NavLink to="/help" className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg transition-all hover:bg-blue-200 font-semibold">Help</NavLink>
            <button onClick={handleLogout} className="bg-red-100 text-red-600 px-4 py-2 rounded-lg transition-all hover:bg-red-200 font-semibold">Logout</button>
          </div>

          <button className="sm:hidden text-gray-700" onClick={toggleMenu}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className={`flex flex-col px-4 pb-4 space-y-2 sm:hidden text-sm ${isDarkMode ? 'text-white' : 'text-gray-700'}`}>
            <button onClick={toggleDarkMode} className={`p-2 w-fit rounded-full ${isDarkMode ? 'bg-yellow-500 text-gray-900' : 'bg-gray-800 text-white'}`}>
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            <NavLink to="/home" onClick={toggleMenu} className={navLinkClass}>Home</NavLink>
            <NavLink to="/messages" onClick={toggleMenu} className={navLinkClass}>Messages</NavLink>
            <NavLink to="/profile" onClick={toggleMenu} className={navLinkClass}>Profile</NavLink>
            <NavLink to="/help" onClick={toggleMenu} className="bg-sky-100 hover:bg-sky-200 text-sky-600 px-3 py-1 rounded-md transition">Help</NavLink>
            <button onClick={handleLogout} className="bg-red-100 hover:bg-red-200 text-red-600 px-3 py-1 rounded-md transition text-left">Logout</button>
          </div>
        )}
      </nav>

      <header className={`text-white py-16 text-center mt-16 relative overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-gradient-to-r from-blue-500 via-purple-600 to-indigo-600'}`}>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-4xl sm:text-5xl font-black mb-6 text-balance">Welcome to Adfluence</h2>
          <p className="text-xl mb-8 opacity-90 text-balance">Explore and share amazing photos 🌍✨</p>
          <button
            onClick={() => setShowCreatePost(true)}
            className="glass text-white px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 glow-effect text-lg"
          >
            ✨ Create New Post
          </button>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/20 to-secondary-600/20 backdrop-blur-sm"></div>
      </header>

      {showCreatePost && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className={`w-full max-w-md glass-card shadow-2xl animate-slide-up ${isDarkMode ? 'border-slate-700' : 'border-white/30'}`}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black gradient-text">Create New Post</h3>
              <button onClick={() => setShowCreatePost(false)} className="text-slate-500 hover:text-slate-700 text-2xl transition-all hover:scale-110 hover:rotate-90">✕</button>
            </div>
            
            <div className="space-y-4">
              <textarea
                value={newPost.text}
                onChange={(e) => setNewPost(prev => ({ ...prev, text: e.target.value }))}
                placeholder="What's on your mind?"
                className={`w-full h-36 p-4 glass rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-primary-400 transition-all ${
                  isDarkMode 
                    ? 'text-slate-200 placeholder-slate-400'
                    : 'text-slate-900 placeholder-slate-500'
                }`}
              />
              
              <div className="flex justify-end space-x-4">
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="px-6 py-3 text-slate-600 hover:text-slate-800 transition-all hover:scale-105 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreatePost}
                  disabled={!newPost.text.trim()}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  🚀 Post
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="max-w-2xl mx-auto px-4 py-10">
        <div className="flex justify-center space-x-4 mb-10 flex-wrap gap-2">
          {['All', 'Travel', 'Sports', 'Nature'].map((label) => {
            const value = label.toLowerCase();
            return (
              <button
                key={label}
                onClick={() => handleTopicChange(value)}
                className={`px-8 py-3 rounded-2xl text-sm font-bold transition-all hover:scale-105 ${
                  topic === value
                    ? 'btn-primary'
                    : `glass ${isDarkMode ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-primary-600'}`
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-sky-500 border-t-transparent mx-auto"></div>
            <p className={`mt-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Loading photos...</p>
          </div>
        )}

        {error && (
          <div className={`border rounded-lg p-4 mb-8 text-sm ${isDarkMode ? 'bg-red-900 border-red-500 text-red-300' : 'bg-red-50 border-red-200 text-red-600'}`}>
            {error}
          </div>
        )}

        <div className="flex flex-col space-y-6">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              className={`glass-card overflow-hidden transition-all hover:scale-[1.02] hover:shadow-2xl animate-fade-in ${
                isDarkMode ? 'border-slate-700' : 'border-white/30'
              }`}
            >
              {photo.featured && (
                <div className="bg-gradient-to-r from-primary-500 to-secondary-600 text-white px-4 py-3 text-sm font-bold flex items-center space-x-2">
                  <span className="animate-pulse">⭐</span>
                  <span>Featured</span>
                </div>
              )}
              <div className="relative overflow-hidden">
                <img
                  src={photo.image}
                  alt={photo.description}
                  className="w-full h-80 object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/800x600/38bdf8/ffffff?text=Image+Not+Found';
                  }}
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      {photo.author.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold gradient-text">{photo.author}</h3>
                      {photo.isUserPost && (
                        <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {new Date(photo.timestamp).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                  {photo.isUserPost && (
                    <span className="text-xs bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 rounded-full font-semibold shadow-lg">
                      Your Post
                    </span>
                  )}
                </div>
                <p
                  className={`text-sm mb-4 leading-relaxed ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}
                >
                  {photo.description}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => toggleLike(photo.id)}
                      className={`flex items-center space-x-2 transition-all text-sm font-semibold px-4 py-2 rounded-xl hover:scale-105 ${
                        likedPhotos[photo.id]?.liked 
                          ? 'text-white bg-gradient-to-r from-red-500 to-pink-600 shadow-lg' 
                          : `glass ${isDarkMode ? 'text-slate-400 hover:text-red-400' : 'text-slate-500 hover:text-red-500'}`
                      }`}
                    >
                      <span>❤️</span>
                      <span>{likedPhotos[photo.id]?.count || 0}</span>
                    </button>
                    
                    <button className={`flex items-center space-x-2 text-sm px-4 py-2 rounded-xl transition-all hover:scale-105 glass font-semibold ${
                      isDarkMode ? 'text-slate-400 hover:text-blue-400' : 'text-slate-500 hover:text-blue-500'
                    }`}>
                      <span>💬</span>
                      <span>{(comments[photo.id] || []).length}</span>
                    </button>
                    
                    <button className={`flex items-center space-x-2 text-sm px-4 py-2 rounded-xl transition-all hover:scale-105 glass font-semibold ${
                      isDarkMode ? 'text-slate-400 hover:text-green-400' : 'text-slate-500 hover:text-green-500'
                    }`}>
                      <span>🔄</span>
                      <span>Share</span>
                    </button>
                  </div>
                  
                  <button className={`text-sm px-3 py-1 rounded-full transition ${
                    isDarkMode ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-700' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  }`}>
                    ⋯
                  </button>
                </div>

                <div className="mt-4">
                  <h4
                    className={`text-sm font-semibold mb-3 ${
                      isDarkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}
                  >
                    Comments ({(comments[photo.id] || []).length})
                  </h4>
                  <div className="space-y-3 mb-4 max-h-40 overflow-y-auto pr-2">
                    {(comments[photo.id] || []).map((comment, idx) => (
                      <div
                        key={idx}
                        className={`text-sm p-3 rounded-lg flex items-start space-x-3 ${
                          isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-50 text-gray-600'
                        }`}
                      >
                        <div className="w-6 h-6 bg-sky-500 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                          {(user?.name || 'A').charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-xs mb-1">{user?.name || 'Anonymous'}</p>
                          <p>{comment}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <form onSubmit={(e) => handleCommentSubmit(e, photo.id)} className="flex space-x-3">
                    <div className="w-8 h-8 bg-sky-500 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                      {(user?.name || 'A').charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 flex space-x-2">
                      <input
                        type="text"
                        placeholder="Add a comment..."
                        value={newComment[photo.id] || ''}
                        onChange={(e) =>
                          setNewComment((prev) => ({
                            ...prev,
                            [photo.id]: e.target.value,
                          }))
                        }
                        className={`flex-1 border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 transition ${
                          isDarkMode
                            ? 'bg-gray-700 border-gray-600 text-gray-200 placeholder-gray-400'
                            : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                        }`}
                      />
                      <button
                        type="submit"
                        disabled={!newComment[photo.id]?.trim()}
                        className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition"
                      >
                        Post
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          ))}
        </div>

        {!loading && filteredPhotos.length === 0 && (
          <div
            className={`text-center py-12 animate-fadeInUp ${
              isDarkMode ? 'text-gray-400' : 'text-gray-500'
            }`}
          >
            <div className="text-6xl mb-4 animate-bounce">🔍</div>
            <p className="text-lg">No photos found for "{topic}". Try a different category!</p>
          </div>
        )}
      </main>

      <footer
        className={`text-center py-8 text-sm border-t backdrop-blur-sm ${
          isDarkMode 
            ? 'bg-gray-800/50 text-gray-400 border-gray-700/50' 
            : 'bg-white/50 text-gray-500 border-gray-200/50'
        }`}
      >
        <div className="animate-pulse">
          © 2025 Adfluence. Connect. Inspire. Grow. ✨
        </div>
      </footer>

      {}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-2">
        {isChatOpen && (
          <div
            className={`w-80 max-w-xs backdrop-blur-md rounded-2xl shadow-2xl p-6 flex flex-col transition-all duration-500 transform animate-fadeInUp ${
              isDarkMode 
                ? 'bg-gray-800/90 shadow-purple-500/20 border border-gray-700/50' 
                : 'bg-white/90 shadow-sky-500/20 border border-gray-200/50'
            }`}
            style={{ maxHeight: '32rem' }}
          >
            <header className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg bg-gradient-to-r from-sky-600 to-purple-600 bg-clip-text text-transparent">
                AI Chatbot
              </h3>
              <button
                onClick={() => setIsChatOpen(false)}
                className="text-gray-600 hover:text-gray-900 dark:hover:text-gray-400 font-bold text-xl transition-all duration-300 transform hover:rotate-90"
                aria-label="Close chat"
              >
                ✕
              </button>
            </header>
            <div className="flex-1 overflow-y-auto h-64 mb-4 flex flex-col space-y-3 scrollbar-thin scrollbar-thumb-sky-500 scrollbar-track-transparent">
              {chatMessages.length === 0 && (
                <div className="text-gray-400 text-sm italic text-center py-8 animate-pulse">
                  Ask me anything! 🤖
                </div>
              )}
              {chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-2xl max-w-[85%] transition-all duration-300 animate-fadeInUp ${
                    msg.from === 'user'
                      ? 'bg-gradient-to-r from-sky-500 to-purple-600 text-white self-end rounded-tr-md shadow-lg'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-200 self-start rounded-tl-md shadow-md backdrop-blur-sm'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              {isChatLoading && (
                <div className="text-gray-500 italic text-sm animate-pulse flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-sky-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-sky-500 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-sky-500 rounded-full animate-bounce delay-200"></div>
                  </div>
                  <span>AI is typing...</span>
                </div>
              )}
            </div>
            <form onSubmit={handleChatSubmit} className="flex space-x-3">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 rounded-xl border px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all duration-300 backdrop-blur-sm dark:bg-gray-700/80 dark:text-gray-200 dark:border-gray-600/50"
                disabled={isChatLoading}
              />
              <button
                type="submit"
                disabled={isChatLoading}
                className="bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-600 hover:to-purple-700 text-white px-4 py-2 rounded-xl text-sm disabled:opacity-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Send
              </button>
            </form>
          </div>
        )}

        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="btn-primary rounded-full p-4 shadow-2xl focus:ring-4 focus:ring-primary-400/50 animate-bounce glow-effect"
          aria-label="Toggle chatbot"
          title={isChatOpen ? 'Close chatbot' : 'Open chatbot'}
        >
          <span className="text-2xl">💬</span>
        </button>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        
        .animate-slideInFromRight {
          animation: slideInFromRight 0.5s ease-out forwards;
        }
        
        .scrollbar-thin {
          scrollbar-width: thin;
        }
        
        .scrollbar-thumb-sky-500 {
          scrollbar-color: #0ea5e9 transparent;
        }
        
        .group:hover .group-hover\:scale-110 {
          transform: scale(1.1);
        }
        
        /* Custom scrollbar for webkit browsers */
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #0ea5e9, #8b5cf6);
          border-radius: 3px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #0284c7, #7c3aed);
        }
        
        /* Smooth scroll behavior */
        html {
          scroll-behavior: smooth;
        }
        
        /* Loading animation for images */
        .image-loading {
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: loading 1.5s infinite;
        }
        
        @keyframes loading {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;


