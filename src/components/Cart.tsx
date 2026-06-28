import type { ICartProps } from '../types/index'

const Cart = ({ title, amount, icon }: ICartProps) => {
    const Icon = icon
    return (
        <div className="flex items-center w-100 bg-white shadow-xs shadow-blue-700/50 py-5 rounded-2xl px-4 justify-between">
            <div>
                <h5 className='text-blue-700/60 font-bold'>{title}</h5>
                <h2 className='text-blue-700/60 font-bold text-3xl mt-3'>{amount}$</h2>
            </div>
            <div className='ml-3 bg-blue-700/60 p-2 text-white rounded-2xl'><Icon className='w-[30px] h-[30px]'/></div>
        </div>
    )
}

export default Cart;