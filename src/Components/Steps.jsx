import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';


const steps = ['Basic Information', 'contact details', 'educational details', 'work experience', 'skills and certifications', 'review and submit'];


function Steps({ userInput, setUserInput }) {
  const skillsuggestionarray = ['NODE.JS', 'EXPRESS', 'ANGULAR', 'REACT', 'MONGODB', 'EXPRESS', 'BOOTSTRAP', 'TAILWIND', 'CSS', 'GIT']
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const userskillRef = React.useRef()


  // console.log(userInput);

  const isStepOptional = (step) => {
    return step === 1;
  };
  const isStepSkipped = (step) => {
    return skipped.has(step);
  };
  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };
  //add skill
  const addskill = (inputskill) => {
    console.log(inputskill);

    if (inputskill) {
      if (userInput.skills.includes(inputskill)) {
        alert("Given skill is already existing!!! add another")

      } else {
        setUserInput({ ...userInput, skills: [...userInput.skills, inputskill] })

      }
    }
  }
  // console.log(userInput.skills);
  const removeskill = (skill) => {
    setUserInput({ ...userInput, skills: userInput.skills.filter(item => item != skill) })
  }

  //render the content corresponding to array index[oro stepilm different contents varan]
  const rendersteparraycontent = (stepcount) => {
    switch (stepcount) {
      case 0: return (
        <div>
          <h3>Personal Details</h3>
          <div className="d-flex row p-3">
            <TextField id="standard-basic-name" label="Full Name" variant="standard"
              //spread operator(...)
              onChange={e => setUserInput({ ...userInput, personalData: { ...userInput.personalData, name: e.target.value } })} value={userInput.personalData.name} />
            <TextField id="standard-basic-job" label="Job Title" variant="standard" onChange={e => setUserInput({ ...userInput, personalData: { ...userInput.personalData, jobTitle: e.target.value } })} value={userInput.personalData.job} />
            <TextField id="standard-basic-location" label="Location" variant="standard" onChange={e => setUserInput({ ...userInput, personalData: { ...userInput.personalData, location: e.target.value } })} value={userInput.personalData.location} />
          </div>
        </div>
      )
      case 1: return (
        <div>
          <h3>Contact Details</h3>
          <div className="d-flex row p-3">
            <TextField id="standard-basic-email" label="Email" variant="standard"
              onChange={e => setUserInput({ ...userInput, contactDetails: { ...userInput.contactDetails, email: e.target.value } })} value={userInput.contactDetails.email} />
            <TextField id="standard-basic-phone" label="Phone Number" variant="standard" onChange={e => setUserInput({ ...userInput, contactDetails: { ...userInput.contactDetails, phone: e.target.value } })} value={userInput.contactDetails.phone} />
            <TextField id="standard-basic-github" label="Github Profile Link" variant="standard" onChange={e => setUserInput({ ...userInput, contactDetails: { ...userInput.contactDetails, github: e.target.value } })} value={userInput.contactDetails.github} />
            <TextField id="standard-basic-linkedin" label="Likedin Profile Link" variant="standard" onChange={e => setUserInput({ ...userInput, contactDetails: { ...userInput.contactDetails, linkedin: e.target.value } })} value={userInput.contactDetails.linkedin} />
            <TextField id="standard-basic-portfolio" label="Portfolio  Link" variant="standard" onChange={e => setUserInput({ ...userInput, contactDetails: { ...userInput.contactDetails, portfolio: e.target.value } })} value={userInput.contactDetails.portfolio} />

          </div>
        </div>
      )
      case 2: return (
        <div>
          <h3>Education Details</h3>
          <div className="d-flex row p-3">
            <TextField id="standard-basic-course" label="Course Name" variant="standard" onChange={e => setUserInput({ ...userInput, educationDetails: { ...userInput.educationDetails, course: e.target.value } })} value={userInput.educationDetails.course} />
            <TextField id="standard-basic-college" label="College Title" variant="standard" onChange={e => setUserInput({ ...userInput, educationDetails: { ...userInput.educationDetails, college: e.target.value } })} value={userInput.educationDetails.college} />
            <TextField id="standard-basic-university" label="University" variant="standard" onChange={e => setUserInput({ ...userInput, educationDetails: { ...userInput.educationDetails, university: e.target.value } })} value={userInput.educationDetails.university} />
            <TextField id="standard-basic-year" label="Year Of Passout" variant="standard" onChange={e => setUserInput({ ...userInput, educationDetails: { ...userInput.educationDetails, year: e.target.value } })} value={userInput.educationDetails.year} />

          </div>
        </div>
      )
      case 3: return (
        <div>
          <h3>Professional Details</h3>
          <div className="d-flex row p-3">
            <TextField id="standard-basic-jobRole" label="Job or Internship" variant="standard" onChange={e => setUserInput({ ...userInput, experience: { ...userInput.experience, jobRole: e.target.value } })} value={userInput.experience.jobRole} />
            <TextField id="standard-basic-company" label="Company Name" variant="standard" onChange={e => setUserInput({ ...userInput, experience: { ...userInput.experience, company: e.target.value } })} value={userInput.experience.company} />
            <TextField id="standard-basic-jobLocation" label=" Company Location" variant="standard" onChange={e => setUserInput({ ...userInput, experience: { ...userInput.experience, jobLocation: e.target.value } })} value={userInput.experience.jobLocation} />
            <TextField id="standard-basic-duration" label="Duration" variant="standard" onChange={e => setUserInput({ ...userInput, experience: { ...userInput.experience, duration: e.target.value } })} value={userInput.experience.duration} />

          </div>
        </div>
      )
      case 4: return (
        <div>
          <h3>Skills</h3>
          <div className="d-flex align-items-center justify-content-between p-3">
            <input ref={userskillRef} type="text" className='form-control' placeholder='Add skills' />
            <Button onClick={() => addskill(userskillRef.current.value)} variant="text">ADD</Button>

          </div>
          <h5>Suggestions:</h5>
          <div className="d-flex-wrap justify-content-between my-3">
            {
              skillsuggestionarray.map(userskill => (
                <Button onClick={() => addskill(userskill)} className='m-1' key={userskill} variant="outlined">{userskill}</Button>

              ))
            }
          </div>
          <h5>Added Skills:</h5>
          <div className="d-flex flex-wrap justify-content-between my-3">
            {/* span must duplicate according to the user added skills */}
            {
              userInput.skills.length > 0 ?
                userInput.skills.map(skill => (
                  <span key={skill} className='btn btn-primary d-flex align-items-center justify-content-center my-1'>{skill} <button onClick={() => removeskill(skill)} className='text-light btn'>X</button></span>
                ))
                :
                <span>NIL</span>
            }
          </div>

        </div>
      )
      case 5: return (
        <div>
          <h3>Professional Summary</h3>
          <div className="d-flex row p-3">
            <TextField id="standard-basic-summary" label="Write a short summary of yourself" multiline rows="4" defaultValue="I am currently looking for a job " variant="standard" onChange={e => setUserInput({ ...userInput, summary: e.target.value })} value={userInput.summary} />

          </div>
        </div>
      )
      default: return null
    }

  }

  //addResume
  const handleAddResume = () => {

  }
  return (
    <>
      <Box sx={{ width: '100%' }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            if (isStepOptional(index)) {
              labelProps.optional = (
                <Typography variant="caption">Optional</Typography>
              );
            }
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleReset}>Reset</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>

            {/* view of each step */}
            <box>
              {rendersteparraycontent(activeStep)}
            </box>

            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              {isStepOptional(activeStep) && (
                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </Button>
              )}
              {
                activeStep === steps.length - 1 ?
                  <Button onClick={handleAddResume} >FINISH</Button> :
                  <Button onClick={handleNext}>NEXT</Button>
              }
            </Box>
          </React.Fragment>
        )}
      </Box>


    </>
  )
}

export default Steps