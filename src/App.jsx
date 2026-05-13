import { useState } from 'react'
import './App.css'

const initialFeed = [
  {
    id: 1,
    name: 'Aarav Kumar',
    handle: '@aarav',
    time: '2h ago',
    content: 'Launched a new landing page for my startup today! Loving the smooth interactions and mobile-friendly layout.',
    likes: 22,
    comments: 5,
    avatar: 'https://i.pravatar.cc/150?img=32'
  },
  {
    id: 2,
    name: 'Priya Singh',
    handle: '@priya',
    time: '5h ago',
    content: 'Working on an accessibility audit for our community app. Small improvements make a big impact.',
    likes: 18,
    comments: 4,
    avatar: 'https://i.pravatar.cc/150?img=12'
  },
  {
    id: 3,
    name: 'Rohan Patel',
    handle: '@rohan',
    time: '1d ago',
    content: 'Here is a simple React feed component with like counts, comments, and post creation.',
    likes: 36,
    comments: 12,
    avatar: 'https://i.pravatar.cc/150?img=39'
  }
]

function App() {
  const [feed, setFeed] = useState(initialFeed)
  const [newPost, setNewPost] = useState('')

  const addPost = (event) => {
    event.preventDefault()
    if (!newPost.trim()) return

    const nextPost = {
      id: Date.now(),
      name: 'You',
      handle: '@you',
      time: 'Just now',
      content: newPost.trim(),
      likes: 0,
      comments: 0,
      avatar: 'https://i.pravatar.cc/150?img=5'
    }

    setFeed((current) => [nextPost, ...current])
    setNewPost('')
  }

  const toggleLike = (postId) => {
    setFeed((current) =>
      current.map((post) =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      )
    )
  }

  return (
    <div className="social-app">
      <header className="social-header">
        <div>
          <h1>Social Media Platform</h1>
          <p>Create posts, like messages, and browse a clean activity feed.</p>
        </div>
      </header>

      <section className="post-creator">
        <form onSubmit={addPost}>
          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="Share an update with your followers..."
            rows="4"
          />
          <button type="submit">Post Update</button>
        </form>
      </section>

      <section className="feed-list">
        {feed.map((post) => (
          <article key={post.id} className="feed-card">
            <div className="feed-meta">
              <img src={post.avatar} alt={`${post.name} avatar`} />
              <div>
                <strong>{post.name}</strong>
                <span>{post.handle} · {post.time}</span>
              </div>
            </div>
            <p>{post.content}</p>
            <div className="feed-actions">
              <button onClick={() => toggleLike(post.id)}>👍 Like {post.likes}</button>
              <button>💬 Comment {post.comments}</button>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}

export default App
