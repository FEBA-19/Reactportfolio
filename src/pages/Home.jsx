import { useState } from "react"
import { BiLike } from "react-icons/bi"

function Home() {
  const [count, setCount] = useState(0) 
  return (
    <>
      {/* Hero Section */}
      <div id="profile" className='d-flex justify-content-center align-items-center'>
        <div style={{ width: '75%' }} className='row m-2 m-lg-5 p-2 p-lg-5 hero rounded shadow'>
          <div className='col-12 col-lg-6 text-center text-light rounded my-5 py-5'>
            <div className='mt-lg-5 pt-lg-5 pt-0'>
              <h1>Feba Mathew</h1>
              <h3 className='py-4'>MEARN Stack Developer</h3>
              <p>Passionate about creating responsive, user-friendly web applications and turning ideas into interactive digital experiences.</p>
            </div>
          </div>

          <div className='col-12 col-lg-6 mb-4 pb-4 mb-lg-0 pt-lg-0 text-center'>
            <img
              className='img-fluid'
              style={{ maxWidth: "300px", width: "100%" }}
              src="/profile.png"
              alt="No Image"
            />
          </div>
        </div>
      </div>
      {/* Skills */}
      <div id="skills" className="container-fluid row text-center pt-4">
        <h1 style={{color:"#f377b9"}}>SKILLS</h1>
          <div className='row pt-5 py-lg-5'>
            <div className="col-12 col-md-6 mb-4 mb-lg-0">
              <button
                className="btn btn-lg pinky px-5"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#htmlContent"
                aria-expanded="false"
                aria-controls="htmlContent"
              >
                HTML
              </button>
    
              <div className="collapse mt-3" id="htmlContent">
                <div className="card card-body w-50 mx-auto">
                  <strong>Skilled in creating well-structured and semantic web pages using HTML5, including forms, tables, multimedia elements, and responsive layouts.</strong>
                </div>
              </div>
            </div>
            
            <div className="col-12 col-md-6 mb-4 mb-lg-0">
              <button
                className="btn btn-lg pinky px-5"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#cssContent"
                aria-expanded="false"
                aria-controls="cssContent"
              >
                CSS
              </button>
    
              <div className="collapse mt-3" id="cssContent">
                <div className="card card-body w-50 mx-auto">
                  <strong>Experienced in styling modern websites using CSS3, Flexbox, Grid, animations, transitions, and responsive design techniques.</strong>
                </div>
              </div>
            </div>
          </div>
          <div className='row pb-5 py-lg-5'>
            <div className="col-12 col-md-6 mb-4 mb-lg-0">
              <button
                className="btn btn-lg pinky px-4"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#javaContent"
                aria-expanded="false"
                aria-controls="javaContent"
              >
                Java Script
              </button>
    
              <div className="collapse mt-3" id="javaContent">
                <div className="card card-body w-50 mx-auto">
                  <strong>Proficient in JavaScript for adding interactivity, DOM manipulation, event handling, API integration, and dynamic webpage functionality.</strong>
                </div>
              </div>
            </div>
            
            <div className="col-12 col-md-6 mb-4 mb-lg-0">
              <button
                className="btn btn-lg pinky px-5"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#reactContent"
                aria-expanded="false"
                aria-controls="reactContent"
              >
                REACT 
              </button>
    
              <div className="collapse mt-3" id="reactContent">
                <div className="card card-body w-50 mx-auto">
                  <strong>Experienced in building reusable and responsive user interfaces using React, including components, props, state, hooks, and routing.</strong>
                </div>
              </div>
            </div>
          </div>
      </div>
      {/* Counter */}
      <div className="container d-flex justify-content-center my-5">
        <div><h3 className="color-pink">Did you like the portfolio?</h3></div>
        <div className="mx-4">
            <button onClick={()=>setCount(count+1)} className="btn pink px-4 position-relative">
            <BiLike style={{width:'40px'}} className="h-100"/><sup className="position-absolute start-100 translate-middle badge rounded-pill pinky">{count}</sup>
            </button></div>
      </div>  
    </>
  )
}

export default Home
