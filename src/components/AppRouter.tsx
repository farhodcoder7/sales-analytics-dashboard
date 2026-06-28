import { Routes, Route } from "react-router-dom"
import { Inventory, SalesPerformance, Main } from "../imports"

const AppRouter = () => {
    return (
        <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/sales-performance" element={<SalesPerformance />} />
        </Routes>
    )
}

export default AppRouter