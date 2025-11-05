
export const metadata = {
    title: 'Leonido - Digital Marketing',
    description: 'Inventory kit ',
}

export default function RootLayout({ children }) {
    return (
        <div className="flex flex-col bg-white flex-1 w-full">
            {children}
        </div>
    )
}
