'use client'
import SearchBasic from "@/components/Search/SearchBasic"
import { Suspense } from "react"



const SearchResult = () => {
    return (
        <>
            <Suspense>
                <SearchBasic />
            </Suspense>
        </>
    )
}

export default SearchResult