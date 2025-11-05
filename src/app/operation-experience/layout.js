
export const metadata = {
    title: 'Leonido - Operation Experience',
    description: 'Inventory kit ',
}

export default function RootLayout({ children }) {
    return (
        <div className="flex flex-col bg-white flex-1 w-full">
            <div className='px-3 lg:px-0'>
                {children}
            </div>
        </div>
    )
}