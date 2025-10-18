import { cn } from "@/lib/utils";
import { Loader } from "lucide-react";
import { Dispatch, SetStateAction, useEffect, useRef } from "react";
import { CiSearch } from "react-icons/ci";
import { IoCloseCircle } from "react-icons/io5";
import { IoMdCloseCircle } from "react-icons/io";
import { Button } from "@/components/ui/button";

type SearchInputProps = {
    query: string;
    setQuery: Dispatch<SetStateAction<string>>;
    queryLoading: boolean;
}

export default function SearchInput({ query, setQuery, queryLoading }: SearchInputProps) {
    return (
        <div className="w-full relative">
            <input
                value={query}
                type="text"
                id="search"
                className="w-full h-[40px] bg-[#efefef] outline-none py-[3px] px-[16px] rounded-md"
                onChange={e => setQuery(e.target.value)}
            />
            <label htmlFor="search" className="pointer-events-none">
                <div className={query ? "hidden" : "block"}>
                    <div className="absolute top-1/2 -translate-y-1/2 left-[16px] flex items-center justify-center gap-x-2">
                        <CiSearch className="size-5 text-[#737373]" />
                        <span className="text-[#737373]">Search</span>
                    </div>
                </div>
            </label>
            {
                query && (
                    <>
                        {
                            queryLoading ? (
                                <Loader className={cn(
                                    "animate-spin absolute top-1/2 -translate-y-1/2 right-[10px] size-4",
                                )} />
                            ) : (
                                <Button type="button" variant="searchCloseButton" size="pNone" onClick={() => setQuery("")}>
                                    <IoMdCloseCircle className="size-5" />
                                </Button>
                            )
                        }
                    </>
                )
            }
        </div>
    );
}