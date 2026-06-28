import { Cart } from "../imports"
import { LucideCircleDollarSign, ShoppingCartIcon, WalletIcon } from "lucide-react"
import Chart from "../components/Chart"

const Main = () => {
    return (
        <div className="mx-5 mt-5">
            <div className="flex gap-3 h-fit">
                <Cart title="Total Revenue" amount={2200} icon={LucideCircleDollarSign} />
                <Cart title="Total Profit" amount={4000} icon={WalletIcon} />
                <Cart title="Total Orders" amount={6300} icon={ShoppingCartIcon} />
            </div>
            <div className="w-full bg-white rounded-2xl shadow-xs shadow-blue-700/60">
                <Chart />
            </div>
        </div>
    )
}

export default Main