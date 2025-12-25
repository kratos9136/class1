import React from 'react'
import Card  from './components/Card.jsx'

const App = () => {
  const DumyData = [
  {
    "id": 1,
    "username": "kaushik_t",
    "profilePic": "https://randomuser.me/api/portraits/men/11.jpg",
    "backgroundPhoto": "https://images.unsplash.com/photo-1503264116251-35a269479413",
    "bio": "Frontend developer | Learning every day 🚀",
    "likes": 1240,
    "posts": 42,
    "views": 18500
  },
  {
    "id": 2,
    "username": "ananya.codes",
    "profilePic": "https://randomuser.me/api/portraits/women/12.jpg",
    "backgroundPhoto": "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    "bio": "UI/UX enthusiast 🎨 | Code & coffee",
    "likes": 980,
    "posts": 35,
    "views": 14320
  },
  {
    "id": 3,
    "username": "rohit.dev",
    "profilePic": "https://randomuser.me/api/portraits/men/32.jpg",
    "backgroundPhoto": "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    "bio": "JavaScript | React | Tailwind",
    "likes": 2100,
    "posts": 58,
    "views": 26700
  },
  {
    "id": 4,
    "username": "priya.designs",
    "profilePic": "https://randomuser.me/api/portraits/women/45.jpg",
    "backgroundPhoto": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
    "bio": "Designing clean and simple interfaces ✨",
    "likes": 760,
    "posts": 28,
    "views": 10240
  },
  {
    "id": 5,
    "username": "arjun.tech",
    "profilePic": "https://randomuser.me/api/portraits/men/54.jpg",
    "backgroundPhoto": "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    "bio": "Tech lover | Building cool stuff 💻",
    "likes": 1560,
    "posts": 46,
    "views": 19890
  },
  {
    "id": 6,
    "username": "neha.creates",
    "profilePic": "https://randomuser.me/api/portraits/women/68.jpg",
    "backgroundPhoto": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "bio": "Content creator | Minimal vibes 🌿",
    "likes": 1890,
    "posts": 61,
    "views": 25410
  },
  {
    "id": 7,
    "username": "sahil.codes",
    "profilePic": "https://randomuser.me/api/portraits/men/77.jpg",
    "backgroundPhoto": "https://images.unsplash.com/photo-1508780709619-79562169bc64",
    "bio": "Full-stack in progress 🔧",
    "likes": 640,
    "posts": 19,
    "views": 8240
  },
  {
    "id": 8,
    "username": "megha.ui",
    "profilePic": "https://randomuser.me/api/portraits/women/81.jpg",
    "backgroundPhoto": "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d",
    "bio": "Turning ideas into pixels 💡",
    "likes": 1320,
    "posts": 39,
    "views": 17650
  }
]

  return (
    <div className='flex gap-10 flex-wrap justify-center items-center min-h-screen bg-gray-200 p-10' >
      {DumyData.map((data,idx)=>(
        <Card key={idx} keyy={data["id"]} name={data["username"]} photo={data["profilePic"]} backgroundPhoto={data["backgroundPhoto"]} bio={data["bio"]} like={data["likes"]} post={data["posts"]} views={data["views"]} /> 
        
        
      ))}
    
    </div>

    
  )
}

export default App