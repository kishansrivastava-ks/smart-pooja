import { ThemeProvider } from 'styled-components'
import { GlobalStyles, theme } from './styles/GlobalStyles'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './pages/Home'
import AppLayout from './layouts/AppLayout'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
