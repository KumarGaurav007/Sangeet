import Topbar from '@/components/Topbar'
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useMusicStore } from "@/stores/useMusicStore";
import { cn } from "@/lib/utils";
import PlayButton from "../home/components/PlayButton";

const SearchPage = () => {
    const navigate = useNavigate();
    const { searchResults, isSearching, search, clearSearch } = useMusicStore();
    const [query, setQuery] = useState("");

    useEffect(() => {
        if (query.trim()) {
            const debounceTimer = setTimeout(() => {
                search(query);
            }, 300);
            return () => clearTimeout(debounceTimer);
        } else {
            clearSearch();
        }
    }, [query, search, clearSearch]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setQuery(e.target.value);
    };

    const clearInput = () => {
        setQuery("");
        clearSearch();
    };

    const handleAlbumClick = (albumId: string) => {
        navigate(`/albums/${albumId}`);
    };

    return (
        <main className='ml-2 mt-2 rounded-md overflow-hidden h-full bg-linear-to-b from-zinc-800 to-zinc-900 '>
            <Topbar />
            <ScrollArea className='h-[calc(100vh-180px)]'>
                <div className='p-4 sm:p-6'>
                    {/* Search Input */}
                    <div className="max-w-2xl mx-auto mb-8">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-zinc-400" />
                            <Input
                                type="text"
                                placeholder="Search for songs, albums, or artists..."
                                value={query}
                                onChange={handleInputChange}
                                className={cn(
                                    "pl-12 pr-12 py-6 text-lg bg-zinc-800/50 border-zinc-700",
                                    "focus:bg-zinc-800 focus:border-zinc-600 placeholder:text-zinc-400"
                                )}
                            />
                            {query && (
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 size-8 hover:bg-zinc-700"
                                    onClick={clearInput}
                                >
                                    <X className='size-4 text-zinc-400' />
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Search Results */}
                    <div className="max-w-6xl mx-auto">
                        {isSearching ? (
                            <div className="text-center py-12">
                                <div className="animate-spin size-8 border-2 border-green-500 border-t-transparent rounded-full mx-auto mb-4" />
                                <p className="text-zinc-400">Searching...</p>
                            </div>
                        ) : query && searchResults ? (
                            <div className="space-y-10">
                                {/* Songs Results */}
                                {searchResults.songs.length > 0 && (
                                    <section>
                                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                            <span>Songs</span>
                                            <span className="text-sm font-normal text-zinc-400">
                                                ({searchResults.songs.length})
                                            </span>
                                        </h2>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                            {searchResults.songs.map((song) => (
                                                <div
                                                    key={song._id}
                                                    className="bg-zinc-800/40 p-4 rounded-md hover:bg-zinc-700/40 transition-all group cursor-pointer"
                                                >
                                                    <div className="relative mb-4">
                                                        <div className="aspect-square rounded-md shadow-lg overflow-hidden">
                                                            <img
                                                                src={song.imageUrl}
                                                                alt={song.title}
                                                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                            />
                                                        </div>
                                                        <PlayButton song={song} onPlay={() => {
                                                            console.log('PlayButton onPlay callback triggered for song:', song._id);
                                                            setTimeout(() => {
                                                                console.log('Navigating to home...');
                                                                navigate('/');
                                                            }, 100);
                                                        }} />
                                                    </div>
                                                    <h3 className="font-medium mb-2 truncate">{song.title}</h3>
                                                    <p className="text-sm text-zinc-400 truncate">{song.artist}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                )}

                                {/* Albums Results */}
                                {searchResults.albums.length > 0 && (
                                    <section>
                                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                            <span>Albums</span>
                                            <span className="text-sm font-normal text-zinc-400">
                                                ({searchResults.albums.length})
                                            </span>
                                        </h2>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                            {searchResults.albums.map((album) => (
                                                <div
                                                    key={album._id}
                                                    onClick={() => handleAlbumClick(album._id)}
                                                    className="bg-zinc-800/40 p-4 rounded-md hover:bg-zinc-700/40 transition-all group cursor-pointer"
                                                >
                                                    <div className="relative mb-4">
                                                        <div className="aspect-square rounded-md shadow-lg overflow-hidden">
                                                            <img
                                                                src={album.imageUrl}
                                                                alt={album.title}
                                                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                            />
                                                        </div>
                                                    </div>
                                                    <h3 className="font-medium mb-2 truncate">{album.title}</h3>
                                                    <p className="text-sm text-zinc-400 truncate">{album.artist}</p>
                                                    <p className="text-xs text-zinc-500 mt-1">
                                                        {album.releaseYear} • {album.songs?.length || 0} songs
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                )}

                                {/* No results */}
                                {searchResults.songs.length === 0 && searchResults.albums.length === 0 && (
                                    <div className="text-center py-12">
                                        <p className="text-xl text-zinc-400">No results found for "{query}"</p>
                                        <p className="text-sm text-zinc-500 mt-2">Try different keywords</p>
                                    </div>
                                )}
                            </div>
                        ) : query && !isSearching ? (
                            <div className="text-center py-12">
                                <p className="text-xl text-zinc-400">No results found for "{query}"</p>
                                <p className="text-sm text-zinc-500 mt-2">Try different keywords</p>
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <Search className="size-16 text-zinc-700 mx-auto mb-4" />
                                <p className="text-xl text-zinc-400">Start searching</p>
                                <p className="text-sm text-zinc-500 mt-2">
                                    Find your favorite songs and albums
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </ScrollArea>
        </main>
    );
};

export default SearchPage;
