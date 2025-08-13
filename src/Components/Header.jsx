import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { Link } from 'react-router-dom';

function Header() {
  const projectAbout =
    "A Resume Builder App helps job seekers create polished resumes with professional templates, making it easier to present qualifications confidently and improve chances of getting interviews.";

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ backgroundColor: '#000000' }}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            sx={{ mr: 2 }}
            onClick={() => window.location.href = '/'}
          >
            <img
              width="80"
              src="https://play-lh.googleusercontent.com/LTFZdtNXaVlhPpIq0lK26sMeYVFV9xm4WA89dMX3_pwsg2sE5dgefyQNbFLUwDKX9PS2"
              alt="RBuilder Logo"
              style={{ borderRadius: '8px' }}
            />
          </IconButton>

          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, fontWeight: 600, fontFamily: 'Solway, serif' }}
          >
            <Link
              to={'/'}
              style={{
                textDecoration: 'none',
                color: 'inherit'
              }}
            >
              RBuilder
            </Link>
          </Typography>

          <Tooltip title={projectAbout} arrow>
            <Button
              sx={{ fontWeight: 600, fontFamily: 'Solway, serif' }}
              color="inherit"
            >
              ABOUT US
            </Button>
          </Tooltip>
        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default Header;
