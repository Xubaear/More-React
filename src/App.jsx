
import { Suspense } from 'react'
import './App.css'
import Posts from './Posts' 


const fetchPosts = async ()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  return res.json()
}



function App() {
  const postsPromise = fetchPosts()

  return (
    <>
      
       
      {/* <h4>Vite + React</h4> */}
     
     <Suspense fallback={<h4>Posts are coming...</h4>}><Posts postsPromise={postsPromise}></Posts></Suspense>
    </>
  )
}

export default App
