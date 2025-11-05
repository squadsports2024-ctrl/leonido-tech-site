import { Poppins } from 'next/font/google';
import './globals.css';
import Nav from './components/nav';
import Navbar from './components/Navbar/Navbar';
// import icons from './favicon.ico';


const poppins = Poppins({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin']
})

export const metadata = {
  title: 'Leonido - Technologies',
  description: 'Inventory kit ',
  icons: {
    icon: ['./favicon.icon.png?v=4']
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={poppins.className} suppressHydrationWarning={true}
      >
        <div className="flex flex-col bg-white flex-1 w-full">
          {/* <Nav /> */}
          <Navbar />
          <div className='px-3 lg:px-0'>
            {children}
          </div>
        </div>
      </body>
    </html>
  )
}
