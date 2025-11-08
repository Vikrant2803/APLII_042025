import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          position: "relative",
          zIndex: 10,
        },
      },
    },
  },
});

export default theme;
