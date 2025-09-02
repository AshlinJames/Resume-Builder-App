import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Link } from 'react-router-dom';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import Edit from './Edit';



function Preview({ userInput }) {
    console.log(userInput);

    return (
        <>
            {
                userInput.personalData.name != "" &&
                <>
                    <div style={{ marginTop: '100px', marginLeft: '50px' }}>
                        <Stack direction={'row'} sx={{ justifyContent: 'flex-end' }}>
                            <Stack direction={'row'} >
                                {/* download */}
                                <FaFileDownload className='text-primary fs-2 m-3' />
                                {/* Edit */}
                                <div><Edit /></div>

                                {/* history */}
                                <Link to={'/history'}><FaHistory className='text-primary fs-2 m-3' /></Link>
                                <Link to={'/resume'}> <button className='btn text-primary m-3'>Back</button></Link>

                            </Stack>
                        </Stack>
                        <Box component="section" >
                            <Paper elivation={3} sx={{ p: 2, textAlign: 'center' }}>
                                <h2>{userInput.personalData.name}</h2>
                                <h5>{userInput.personalData.jobTitle}</h5>
                                <p><span>{userInput.personalData.location}</span> | <span>{userInput.contactDetails.email}</span> | <span>{userInput.contactDetails.phone}</span></p>
                                <p>
                                    <Link href={userInput.contactDetails.github}>Github</Link> |
                                    <Link href={userInput.contactDetails.linkedin}>LinkedIn</Link> |
                                    <Link href={userInput.contactDetails.portfolio}>Portfolio</Link>

                                </p>
                                <Divider sx={{ fontSize: '25px' }}>Summary</Divider>
                                <p className=' text-start'>{userInput.summary}</p>

                                <Divider sx={{ fontSize: '25px', marginBottom: '10px' }}>Education</Divider>

                                <h5>{userInput.educationDetails.course}</h5>
                                <p><span>{userInput.educationDetails.college}</span> | <span>{userInput.educationDetails.university}</span> | <span>{userInput.educationDetails.year}</span></p>

                                <Divider sx={{ fontSize: '25px', marginBottom: '10px' }}>Proffesional Experience</Divider>
                                <h5>{userInput.experience.jobRole}</h5>
                                <p><span>{userInput.experience.company}</span> | <span>{userInput.experience.jobLocation}</span> | <span>{userInput.experience.duration}</span></p>

                                <Divider sx={{ fontSize: '25px', marginBottom: '10px' }}>Skills</Divider>
                                <Stack justifyContent={'space-evenly'} direction="row" sx={{ flexWrap: "wrap", gap: '10 px' }}>
                                    {userInput.skills?.map(skill => (
                                        <button varient="contained">{skill}</button>
                                    ))}

                                </Stack>


                            </Paper>

                        </Box>
                    </div>
                </>
            }
        </>
    )
}

export default Preview