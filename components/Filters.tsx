import { IFiltersProps } from "@/utils/models"
import { useRouter, usePathname, useSearchParams } from "next/navigation"

export default function Filters({ categories }: IFiltersProps) {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const activeCategory = searchParams.get("category")
    const sort = searchParams.get("sort") ?? "newest"

    function updateFilters(nextCategory: string | null, nextSort: string) {
        const params = new URLSearchParams(searchParams.toString())

        if (nextCategory) params.set("category", nextCategory)
        else params.delete("category")

        if (nextSort) params.set("sort", nextSort)
        else params.delete("sort")

        router.push(`${pathname}?${params.toString()}`, { scroll: false })
    }

    return (
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1 -mb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <button
                    onClick={() => updateFilters(null, sort)}
                    className={`shrink-0 whitespace-nowrap flex justify-center items-center py-2 px-4 sm:px-5 rounded-sm border border-zinc-800 cursor-pointer transition-colors ${activeCategory === null ? "bg-zinc-100 text-zinc-900" : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"}`}
                >
                    All
                </button>
                {categories.map((category) => (
                    <button
                        key={category}
                        className={`shrink-0 whitespace-nowrap capitalize flex justify-center items-center py-2 px-4 sm:px-5 rounded-sm ${category === activeCategory ? "bg-zinc-100 hover:bg-zinc-400 text-zinc-900" : "bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-zinc-100"} border border-zinc-800 cursor-pointer transition-colors`}
                        onClick={() => updateFilters(category, sort)}
                    >
                        {category.toLowerCase()}
                    </button>
                ))}
            </div>
            <div className="relative w-full md:w-56 shrink-0">
                <select
                    value={sort}
                    onChange={(e) => updateFilters(activeCategory, e.target.value)}
                    className="w-full appearance-none bg-zinc-900 text-zinc-300 border border-zinc-700 rounded-md px-4 py-2 pr-10 text-sm cursor-pointer focus:outline-none"
                >
                    <option value="newest">Newest</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-zinc-400">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M6 9l6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
            </div>
        </div>
    )
}
