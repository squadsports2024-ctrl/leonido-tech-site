
export const metadata = {
    title: 'Leonido - E Commerce Enabler',
    description: 'Inventory kit ',
    icons: {
        icon: ['/favicon.icon.png?v=4']
    }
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
