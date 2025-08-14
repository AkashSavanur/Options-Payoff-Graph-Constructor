import React from 'react';
import Header from './Header';
import { Typography, Box, Grid } from '@mui/material';
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { grey, blue } from "@mui/material/colors";

const theme = createTheme({
    palette: {
        primary: {
            main: blue[500],
        },
    },
    typography: {
        h1: {
            fontWeight: 'bold',
            fontSize: '2.5rem',
        },
        h2: {
            fontSize: '1.5rem',
        },
        body1: {
            fontSize: '1rem',
            lineHeight: 1.6,
        },
    },
    fontFamily: 'Helvetica, Arial, sans-serif',
});

const Home = () => {
    return (
        <body className='home'>
            <Header />
            <ThemeProvider theme={theme}>
                <Box 
                    sx={{ 
                        padding: 4, 
                        backgroundColor: grey[100], 
                        minHeight: '100vh', 
                        textAlign: 'left',
                        marginTop: '80px',
                    }}
                >
                    <Typography variant="h1" color="primary" gutterBottom sx={{textAlign: "center"}}>
                        Options Trading Strategies
                    </Typography>
                    <Typography variant="h2" color="textSecondary" gutterBottom sx={{textAlign: "center"}}>
                        Empower Your Options Trading Journey
                    </Typography>
                    <Typography variant="body1" color="textSecondary" paragraph>
                        Welcome to our platform, your one-stop solution for mastering options trading strategies. 
                        Whether you're a seasoned trader or a beginner, our tools are designed to help you make informed decisions 
                        and optimize your trading outcomes.
                    </Typography>
                    <Typography variant="body1" color="textSecondary" paragraph>
                        The Expiration Graph Constructor lets you visualize the potential profit and loss for various option 
                        strategies, helping you plan your trades with precision. Simply input your chosen strategy, 
                        and see how it performs at expiration.
                    </Typography>
                    <Typography variant="body1" color="textSecondary" paragraph>
                        Our Black-Scholes Valuation Calculator provides theoretical pricing for options, giving you 
                        a deeper understanding of the factors influencing option prices. With accurate calculations, 
                        you can evaluate the fair value of options and build robust strategies.
                    </Typography>
                    <Typography variant="body1" color="textSecondary" paragraph>
                        Explore our tools today and take your trading to the next level. Happy trading!
                    </Typography>
                </Box>
            </ThemeProvider>
        </body>
    );
};

export default Home;
