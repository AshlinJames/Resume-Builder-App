import React from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <>
      <section className='container-fluid first' style={{ width: '100%', height: '100vh', backgroundImage: "url('https://www.shutterstock.com/image-photo/indian-asian-young-business-professionals-260nw-2474120445.jpg')", backgroundAttachment: 'fixed', backgroundPosition: 'top', backgroundSize: 'cover' }} id='part1'>
        <div className="row  align-items-center">
          <div className='col-12 col-md-4'> </div>
          <div className='col-12 col-md-4 shadow border py-5 rounded mt-5 text-center' style={{ backgroundColor: "rgb(255,255,255,0.5)" }}>
            <h3>Designed to get hired</h3>
            <h4>Your Skill, Your Story, Your Next Job..</h4>
            <Link to={'/resume'}>
              <button className='btn btn-primary'>Make your Resume</button>
            </Link>
          </div>
          <div className='col-12 col-md-4'></div>
        </div>

      </section>
      {/* tools */}
      <section className="tools p-5">
        <h1 className='text-center' style={{fontFamily: 'Solway, serif'}}>Tools</h1>
        <div className='row align-items-center'>
          <div className="tool-content col-12 col-md-6 p-5">
            <h4>Resume</h4>
            <p>Create Unlimited new resumes and easily edit them afterwards</p>
            <h4>Cover Letters</h4>
            <p>Easily write proffessional cover letters</p>
            <h4>Jobs</h4>
            <p>Automatically receive new and relavant job positings</p>
            <h4>Applications</h4>
            <p>Effortlessly manage and track your job applications in an organised manner.</p>

          </div>
          <div className="tool-image col-12 col-md-6">
            <img className='img-fluid' src="https://www.resume-now.com/sapp/uploads/2024/01/cv_template_hero.png" alt="tools" />
          </div>
        </div>
      </section>
      {/* next section */}
      <section className=' second' style={{ width: '100%', height: '450px', backgroundImage: "url('https://plus.unsplash.com/premium_photo-1661767467261-4a4bed92a507?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8b2ZmaWNlJTIwbWVldGluZ3xlbnwwfHwwfHx8MA%3D%3D')", backgroundAttachment: 'fixed', backgroundPosition: 'top', backgroundSize: 'cover' }} id='part1'>


      </section>
      {/* testimont */}
      <section className="tools p-5">
        <h1 className='text-center my-3' style={{fontFamily: 'Solway, serif'}}>Testimony</h1>
        <div className='row align-items- p-5'>
          <div className="tool-content col-12 col-md-6 p-5">
            <h3 className='mb-5'>Trusted by Proffessionals Worldwide</h3>
            <p className='fs-5'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quasi, animi!</p>
         
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, quisquam aut alias fugiat reprehenderit quos eius rerum rem molestias eveniet.</p>
            
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam officiis ducimus magnam delectus nesciunt, voluptatibus adipisci exercitationem similique facilis odio alias natus fugit. Eveniet, autem.</p>


          </div>
          <div className="tool-image col-12 col-md-6">
            <div className="row my-3">
              <div className="col-3"><img className='w-100' src="https://media.istockphoto.com/id/1358218624/photo/portrait-of-a-young-successful-businesswoman-at-startup-company.jpg?s=612x612&w=0&k=20&c=tGdq-RDYxA-fEhPUQJLJ9NXLpDFrNTVAZcZpsMYUo8U=" alt="" /></div>
              <div className="col-3"><img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6sCqiR9uRDpx35m8P-VB79k8_2UFPVc2Z0A&s" alt="" /></div>
              <div className="col-3"><img className='w-100' src="https://us.images.westend61.de/0001788971j/smiling-businesswoman-with-arms-crossed-in-home-office-JOSEF15904.jpg" alt="" /></div>
              <div className="col-3"><img className='w-100' src="https://media.istockphoto.com/id/1281951956/photo/mature-blond-businesswoman-in-casualwear-using-tablet-in-front-of-camera.jpg?s=612x612&w=0&k=20&c=ZYrTuBwSub6-OgO3iEW60-AAjbuiCE67u5PU4RKibvU=" alt="" /></div>

            </div>
            <div className="row">
              <div className="col-3"><img className='w-100' src="https://media.istockphoto.com/id/1358218624/photo/portrait-of-a-young-successful-businesswoman-at-startup-company.jpg?s=612x612&w=0&k=20&c=tGdq-RDYxA-fEhPUQJLJ9NXLpDFrNTVAZcZpsMYUo8U=" alt="" /></div>
              <div className="col-3"><img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6sCqiR9uRDpx35m8P-VB79k8_2UFPVc2Z0A&s" alt="" /></div>
              <div className="col-3"><img className='w-100' src="https://us.images.westend61.de/0001788971j/smiling-businesswoman-with-arms-crossed-in-home-office-JOSEF15904.jpg" alt="" /></div>
              <div className="col-3"><img className='w-100' src="https://media.istockphoto.com/id/1281951956/photo/mature-blond-businesswoman-in-casualwear-using-tablet-in-front-of-camera.jpg?s=612x612&w=0&k=20&c=ZYrTuBwSub6-OgO3iEW60-AAjbuiCE67u5PU4RKibvU=" alt="" /></div>

            </div>
            <div className="row">
              <div className="col-3"><img className='w-100' src="https://media.istockphoto.com/id/1358218624/photo/portrait-of-a-young-successful-businesswoman-at-startup-company.jpg?s=612x612&w=0&k=20&c=tGdq-RDYxA-fEhPUQJLJ9NXLpDFrNTVAZcZpsMYUo8U=" alt="" /></div>
              <div className="col-3"><img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6sCqiR9uRDpx35m8P-VB79k8_2UFPVc2Z0A&s" alt="" /></div>
              <div className="col-3"><img className='w-100' src="https://us.images.westend61.de/0001788971j/smiling-businesswoman-with-arms-crossed-in-home-office-JOSEF15904.jpg" alt="" /></div>
              <div className="col-3"><img className='w-100' src="https://media.istockphoto.com/id/1281951956/photo/mature-blond-businesswoman-in-casualwear-using-tablet-in-front-of-camera.jpg?s=612x612&w=0&k=20&c=ZYrTuBwSub6-OgO3iEW60-AAjbuiCE67u5PU4RKibvU=" alt="" /></div>

            </div>
            <div className="row">
             <div className="col-3"><img className='w-100' src="https://media.istockphoto.com/id/1358218624/photo/portrait-of-a-young-successful-businesswoman-at-startup-company.jpg?s=612x612&w=0&k=20&c=tGdq-RDYxA-fEhPUQJLJ9NXLpDFrNTVAZcZpsMYUo8U=" alt="" /></div>
              <div className="col-3"><img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6sCqiR9uRDpx35m8P-VB79k8_2UFPVc2Z0A&s" alt="" /></div>
              <div className="col-3"><img className='w-100' src="https://us.images.westend61.de/0001788971j/smiling-businesswoman-with-arms-crossed-in-home-office-JOSEF15904.jpg" alt="" /></div>
              <div className="col-3"><img className='w-100' src="https://media.istockphoto.com/id/1281951956/photo/mature-blond-businesswoman-in-casualwear-using-tablet-in-front-of-camera.jpg?s=612x612&w=0&k=20&c=ZYrTuBwSub6-OgO3iEW60-AAjbuiCE67u5PU4RKibvU=" alt="" /></div>

            </div>
          </div>
          
        </div>
      </section>
    </>
  )
}

export default LandingPage