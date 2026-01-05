import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import Home from './views/Home'

// Placeholder views for now
const NotFound = () => <div style={{ padding: "2rem", textAlign: "center" }}><h1>404 - Página no encontrada</h1></div>

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Home />} />
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </Router>
    )
}

export default App
