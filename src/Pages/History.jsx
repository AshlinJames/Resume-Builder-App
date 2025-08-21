import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Link } from 'react-router-dom';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { MdDelete } from "react-icons/md";

function History() {
  return (
    <div>
      <div className=''>
        <h1 className="text-center my-5">Resume Downloaded History</h1>
        <Link to={'/'} style={{ marginTop: '-50px' }} className='float-end me-5'>BACK </Link>
      </div>
      <Box component="section" className='container-fluid' >
        <div className='row'>
          <div className='col-md-4'>
            <Paper elivation={3} sx={{ p: 2, textAlign: 'center' }}>
              <div className='d-flex align-items-center justify-content-evenly'>
                <h6>Review At: <br />20/08/25,7:53:00 am</h6>
                <button className='btn text-danger fs-4 ms-5'><MdDelete /></button>
              </div>
              <div className='border rounded p-3'>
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
              </div>


            </Paper>
          </div>
        </div>

      </Box>
    </div>
  )
}

export default History