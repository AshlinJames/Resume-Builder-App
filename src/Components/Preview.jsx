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



function Preview() {
    return (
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
                    <h2>Name</h2>
                    <h5>Job Title</h5>
                    <p><span>location</span> | <span>Email</span> | <span>Phone</span></p>
                    <p>
                        <Link href={""}>Github</Link> |
                        <Link href={""}>LinkedIn</Link> |
                        <Link href={""}>Portfolio</Link>

                    </p>
                    <Divider sx={{ fontSize: '25px' }}>Summary</Divider>
                    <p className='fs-5 text-start'>user summary</p>

                    <Divider sx={{ fontSize: '25px', marginBottom: '10px' }}>Education</Divider>

                    <h5>User Education</h5>
                    <p><span>college</span> | <span>university</span> | <span>year</span></p>

                    <Divider sx={{ fontSize: '25px', marginBottom: '10px' }}>Proffesional Experience</Divider>
                    <h5>User Job</h5>
                    <p><span>company</span> | <span>location</span> | <span>duration</span></p>

                    <Divider sx={{ fontSize: '25px', marginBottom: '10px' }}>Skills</Divider>
                    <Stack spacing={2} direction="row" sx={{ flexWrap: "wrap", gap: '10 px' }}>
                        <Button variant="contained">user skill</Button>
                    </Stack>


                </Paper>

            </Box>
        </div>
    )
}

export default Preview