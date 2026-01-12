import { useState } from 'react'

import './App.css'

function App() {

  const userData={
    name:"Sarah Jenkins",
    role:"Frontend Developer",
    imageUrl:"https://i.pravatar.cc/150?img=32",
    
    skills:["React","Javascript","UI/UX Design","Node.js","Python"]
  };

  const [likes, setLikes] = useState(0)
  const [isOnline, setIsOnline] = useState(true);


   function handleLike(){
    setLikes(likes+1);
   }
  
   // 2. The Toggle Function
  function toggleStatus() {
    // This reads: "Set isOnline to whatever isOnline is NOT right now"
    // If it's true, make it false. If it's false, make it true.
    setIsOnline(!isOnline); 
  }


  return (
    <>
     <div className='card-container'>

      {/* CamleCase attributes(src,alt,className) */}
      <img
      src={userData.imageUrl}
      alt="User Avatar"
      className='avatar'
      />

      {/* Rule 2: Curly Braces for variables */}

      <h1>{userData.name}</h1>

      {/* Rule 4: Inline Styling (Object syntax) */}

      <p style={{ color: 'blue', fontStyle: 'italic' }}>
        {userData.role}
      </p>
      
     {/* 3. A new button to control the status */}
      <button onClick={toggleStatus} style={{ marginBottom: '10px', padding: '5px' }}>
        Toggle Status
      </button>






      
       {/* Rule 5: Conditional Rendering (Ternary Operator) */}
       {/* We now use the 'isOnline' state variable here */}
      <div className="status">
        Status: {isOnline ? (
          <span className="online-badge">Online 🟢</span>
        ) : (
          <span className="offline-badge">Offline 🔴</span>
        )}
      </div>

      {/* Rule 6: Lists (Map with Key) */}

      <div className='skills-section'>
        <h3>Skills:</h3>
        <ul>
          {userData.skills.map((skill,index)=>(
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </div>
      
      {/* Interaction: Event Handling */}

      {isOnline &&(
      <button onClick={handleLike} className="like-btn">
        ♥ {likes} Likes
      </button>
      )}


     </div>
       
    </>
  )
}

export default App
