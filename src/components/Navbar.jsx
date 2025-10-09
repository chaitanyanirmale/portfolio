import { cn } from '@/lib/utils'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
const navItems = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const handleScrolled = () => {
            setScrolled(window.screenY > 10)
        }
        window.addEventListener('scroll', handleScrolled)
        return () => window.removeEventListener('scroll', handleScrolled)
    },[])
   
    return (
        <nav className={cn("fixed w-full bg-slate-700 z-40 transition-all duration-300", scrolled ? "py-3 bg-background/80 backdrop-blur-md shadow-xs" : "py-2 bg-background")}>
            <div className="container flex items-center justify-evenly h-10 bg-background">
                <a className='text-lg font-bold text-primary flex items-center' href='#'>
                    <span className='relative z-10'>
                        <span className='text-glow text-foreground uppercase'> Chaitanya </span> Portfolio
                    </span>
                </a>
                {/* desktop nav */}
                <div className='hidden md:flex space-x-8'>
                    {navItems.map((item, key) => (
                        <a key={key} href={item.href} className='text-foreground/80 hover:text-primary transition-colors duration-300'>{item.name}</a>
                    ))}
                </div>

                {/* mobile menu */}

                <button onClick={() => setMenuOpen((prev)=> !prev)} className='md:hidden p-2 text-foreground z-50' aria-label={menuOpen ? "Close Menu" : "Open Menu"}>{menuOpen ? <X size={24} /> : <Menu size={24} />}</button>
                <div className={cn("fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center", "transition-all duration-300 md:hidden", menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none")}>
                    <div className='flex flex-col space-y-8 text-xl'>
                        {navItems.map((item, key) => (
                            <a key={key} href={item.href} className='text-foreground/80 hover:text-primary transition-colors duration-300' 
                            onClick={()=> setMenuOpen(false)}>{item.name}</a>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    )
}