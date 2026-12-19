import { Search } from 'lucide-react'

type SearchBarProps = {
  placeholder?: string
}

function SearchBar({
  placeholder = 'Search items you want to rent...',
}: SearchBarProps) {
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="flex w-full items-center overflow-hidden rounded-lg bg-white"
    >
      <Search className="ml-4 size-5 shrink-0 text-text-secondary" />

      <input
        type="search"
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-text-primary outline-none placeholder:text-text-secondary"
      />

      <button
        type="submit"
        className="m-1.5 rounded-md bg-brand-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-secondary"
      >
        Search
      </button>
    </form>
  )
}

export default SearchBar
