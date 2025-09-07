import './globals.css'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
export const metadata={ title:'Padel Street — London', description:'Premium indoor padel club in London — 6 courts, coaching, socials & café.' }
export default function RootLayout({children}){
  return (<html lang="en"><body className="bg-ps-cream text-ps-dark"><Header/>{children}<Footer/></body></html>)
}