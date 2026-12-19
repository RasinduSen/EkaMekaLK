import { ShoppingCart, UserRound, Menu } from 'lucide-react'
import Logo from '../ui/Logo'
import SearchBar from '../ui/SearchBar'

const categories = [
    'All Categories',
    'Electronics & Gadgets',
    'Tools & Equipment',
    'Sports & Outdoors',
    'Fashion & Accessories',
    'Events & Party Supplies',
]

function Navbar() {
    return (
        <header>
            <div className="bg-brand-secondary text-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">

                    <Logo variant="light" />

                    <div className="hidden max-w-xl flex-1 md:block">
                        <SearchBar />
                    </div>

                    <nav className="hidden items-center gap-6 md:flex">
                        <a href="#" className="text-sm hover:text-brand-accent">
                            Explore
                        </a>

                        <a href="#" className="text-sm hover:text-brand-accent">
                            List an item
                        </a>

                        <button aria-label="Shopping cart">
                            <ShoppingCart className="size-5" />
                        </button>

                        <button aria-label="Account">
                            <UserRound className="size-5" />
                        </button>
                    </nav>

                    <button className="md:hidden" aria-label="Open menu">
                        <Menu className="size-6" />
                    </button>
                </div>

                <div className="px-6 pb-4 md:hidden">
                    <SearchBar />
                </div>
            </div>

            <div className="border-b border-border bg-surface">
                <nav className="mx-auto flex max-w-7xl items-center gap-8 overflow-x-auto px-6 py-3">
                    {categories.map((category) => (
                        <a
                            key={category}
                            href="#"
                            className="shrink-0 text-sm font-medium text-text-secondary transition hover:text-brand-primary"
                        >
                            {category}
                        </a>
                    ))}
                </nav>
            </div>
        </header>
    )
}

export default Navbar
