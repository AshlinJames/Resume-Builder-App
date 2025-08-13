import React from 'react'
import { FaRegFileAlt, FaDownload } from 'react-icons/fa';
import { Link } from 'react-router-dom'

function ResumeGenerator() {
  return (
    <>
      <section>
        <section className="container-fluid">
          <h1 className=' mt-5 text-center' style={{ fontFamily: 'Solway, serif' }}>Create a Job winning Resume in 10-minutes</h1>
          <div className='row align-items-center p-5 justify-content-center'>

            <div className="col-4 shadow border rounded p-5 text-center mx-3">
              <FaRegFileAlt size={40} color="#1a73e8" />
              <h5 className="mt-3">Add your information</h5>
              <p className="text-muted">Add pre-written examples to each section</p>
              <p className="fw-bold">Step 1</p>
            </div>


            <div className="col-4 shadow border rounded p-5 text-center mx-3">
              <FaDownload size={40} color="#d93025" />
              <h5 className="mt-3">Download your Resume</h5>
              <p className="text-muted">Download and start applying</p>
              <p className="fw-bold">Step 2</p>
            </div>

          </div>
          <Link to="/form">
            <div className='text-center mb-5'>
              <button className='btn ' style={{ backgroundColor: 'orange' }}>Let's Start</button></div>
          </Link>
        </section>

      </section></>
  )
}

export default ResumeGenerator