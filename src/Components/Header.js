import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import { grey, purple } from "@mui/material/colors";
import { createTheme, ThemeProvider } from "@mui/material/styles";

const pages = ["Expiration Graph Constructor"];

const theme = createTheme({
  palette: {
    primary: {
      main: grey[900],
    },
    secondary: {
      main: purple[200],
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          padding: '8px 16px',
        },
      },
    },
  },
});

function Header() {
  return (
    <div>
    <ThemeProvider theme={theme}>
      <AppBar position="fixed" color="primary">
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <Typography
              variant="h6"
              noWrap
              component="a"
              href="/"
              sx={{
                mr: 10,
                display: { xs: "flex", md: "flex" }, // Always display
                fontFamily: "monospace",
                fontWeight: 700,
                letterSpacing: ".3rem",
                color: "inherit",
                textDecoration: "none",
              }}
            >
              Hedge
            </Typography>

            <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'flex' } }}> 
              {pages.map((page) => (
                <Button
                  key={page}
                  href={'/' + page.toLowerCase().replace(/\s+/g, '-')}
                  sx={{ my: 2, mr: 8, color: 'inherit', display: 'block' }}
                >
                  {page}
                </Button>
              ))}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </ThemeProvider>
    </div>
  );
}

export default Header;
