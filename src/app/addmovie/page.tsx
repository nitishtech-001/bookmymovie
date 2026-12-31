"use client";

import React, { useState } from "react";
import { Plus, Trash2, ChevronDown, ChevronUp, Film, Sparkles, CheckCircle2, Layers } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "@/components/ui/select";

import { Movie, MovieDraft } from "@/lib/movieType"
import { MovieInfo } from "@/lib/responseType";
import { movieService } from "@/services/movie.service"
import MovieCard from "@/components/MovieCard";

const createEmptyDraft = (index: number): MovieDraft => ({
    tempId: index === 0 ? "001" : `${Date.now()}-${Math.random().toString(36).slice(2, 7)}}`,
    title: "",
    posterUrl: "",
    rating: "",
    votes: "",
    genresInput: "",
    languages: "",
    certificate: "UA",
    isPromoted: false,
    description: "",
    isCollapsed: false,
});

export default function AddMovie() {
    const { addMovie } = movieService
    const [drafts, setDrafts] = useState<MovieDraft[]>([createEmptyDraft(0)]);
    const [savedMovies, setSavedMovies] = useState<MovieInfo[]>([])

    const updateDraft = <K extends keyof MovieDraft>(
        tempId: string,
        field: K,
        value: MovieDraft[K]
    ) => {
        setDrafts((prev) =>
            prev.map((item) =>
                item.tempId === tempId ? { ...item, [field]: value } : item
            )
        );
    };
    
    const toCapitalize = (str:string) => {
        if(str.length >= 1){
            str = str.trim()
            return str.charAt(0).toUpperCase() + str.slice(1,)
        }
        return str
    }

    const handleAddDraft = () => {
        setDrafts((prev) => [
            ...prev.map((item) => ({ ...item, isCollapsed: true })),
            createEmptyDraft(prev.length + 1),
        ]);
    };

    const handleRemoveDraft = (tempId: string) => {
        setDrafts((prev) =>
            prev.length > 1 ? prev.filter((item) => item.tempId !== tempId) : prev
        );
    };

    const toggleDraftCollapse = (tempId: string) => {
        setDrafts((prev) =>
            prev.map((item) =>
                item.tempId === tempId
                    ? { ...item, isCollapsed: !item.isCollapsed }
                    : item
            )
        );
    };

    const toggleAllDrafts = (collapse: boolean) => {
        setDrafts((prev) =>
            prev.map((item) => ({ ...item, isCollapsed: collapse }))
        );
    };

    const handleSaveMovies = async (e: React.FormEvent) => {
        e.preventDefault();

        const validDrafts = drafts.filter((d) => d.title.trim() !== "");
        if (validDrafts.length === 0) return;

        const createdMovies: Omit<Movie, "_id">[] = validDrafts.map((item, idx) => ({
            title: toCapitalize(item.title),
            posterUrl: item.posterUrl.trim() || `/images/movies/${idx}.jpg`,
            rating: item.rating.trim() || "8.5/10",
            votes: item.votes.trim() || "10.0K Votes",
            genres: item.genresInput
                .split(",")
                .map((g) => toCapitalize(g))
                .filter(Boolean),
            languages: item.languages.split(",").map((lang) => toCapitalize(lang)) || "Hindi",
            certificate: item.certificate,
            ...(item.isPromoted ? { isPromoted: true } : {}),
            description: toCapitalize(item.description),
        }));
        console.log(createdMovies)
        const res: MovieInfo[] | [] = await addMovie(createdMovies)
        setSavedMovies(res)
        console.log(res)
        setDrafts([createEmptyDraft(1)]);
    };
    const allCollapsed = drafts.every((d) => d.isCollapsed);

    return (
        <>
            <div className="w-full text-foreground transition-colors duration-200">
                <Card className="border-border/80 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80 shadow-lg">
                    {/* Header Bar */}
                    <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-border/60 py-4 px-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Film className="h-5 w-5" />
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <CardTitle className="text-lg font-semibold tracking-tight">
                                        Add Movies
                                    </CardTitle>
                                    <Badge variant="secondary" className="text-xs font-medium">
                                        {drafts.length} {drafts.length === 1 ? "Movie" : "Movies"}
                                    </Badge>

                                </div>
                            </div>
                        </div>

                        {/* Theme + Collapse + Shrink Controls */}
                        <div className="flex items-center gap-2 self-end sm:self-auto">

                            {drafts.length > 1 && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => toggleAllDrafts(!allCollapsed)}
                                    className="h-8 text-xs gap-1.5 rounded-lg"
                                >
                                    <Layers className="h-3.5 w-3.5" />
                                    {allCollapsed ? "Expand All" : "Collapse All"}
                                </Button>
                            )}
                        </div>
                    </CardHeader>
                    {/*Expended Form */}
                    <form onSubmit={handleSaveMovies}>
                        <CardContent className="p-5">
                            <div className="max-h-[60vh] overflow-y-auto pr-1.5 space-y-3">
                                {drafts.map((draft, idx) => (
                                    <div
                                        key={draft.tempId}
                                        className="rounded-xl border border-border bg-card transition-all"
                                    >
                                        {/* Movie Card Header */}
                                        <div className="flex items-center justify-between px-4 py-2.5 bg-muted/40 rounded-t-xl">
                                            <button
                                                type="button"
                                                onClick={() => toggleDraftCollapse(draft.tempId)}
                                                className="flex items-center gap-2.5 text-left text-sm font-medium hover:text-primary transition-colors"
                                            >
                                                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-background border border-border text-xs font-semibold">
                                                    {idx + 1}
                                                </span>
                                                <span className="truncate max-w-50 sm:max-w-xs">
                                                    {draft.title.trim() || "Untitled Movie"}
                                                </span>
                                                {draft.languages && (
                                                    <Badge variant="outline" className="text-[11px] py-0">
                                                        {draft.languages}
                                                    </Badge>
                                                )}
                                                {draft.isPromoted && (
                                                    <Badge className="text-[10px] py-0 gap-1">
                                                        <Sparkles className="h-2.5 w-2.5" />
                                                        Promoted
                                                    </Badge>
                                                )}
                                            </button>

                                            <div className="flex items-center gap-1">
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => toggleDraftCollapse(draft.tempId)}
                                                    className="h-7 w-7 hover:cursor-pointer"
                                                    title={
                                                        draft.isCollapsed ? "Expand card" : "Shrink card"
                                                    }
                                                >
                                                    {draft.isCollapsed ? (
                                                        <ChevronDown className="h-4 w-4" />
                                                    ) : (
                                                        <ChevronUp className="h-4 w-4" />
                                                    )}
                                                </Button>

                                                {drafts.length > 1 && (
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => handleRemoveDraft(draft.tempId)}
                                                        className="h-7 w-7 text-destructive hover:bg-destructive/40 hover:cursor-pointer"
                                                        title="Remove movie"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                )}
                                            </div>
                                        </div>

                                        {/* Movie Inputs */}
                                        {!draft.isCollapsed && (
                                            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                                                <div className="space-y-1.5">
                                                    <Label htmlFor={`title-${draft.tempId}`}>
                                                        Title <span className="text-destructive">*</span>
                                                    </Label>
                                                    <Input
                                                        id={`title-${draft.tempId}`}
                                                        required
                                                        placeholder="e.g. Kalki 2898 AD"
                                                        value={draft.title}
                                                        onChange={(e) =>
                                                            updateDraft(
                                                                draft.tempId,
                                                                "title",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <div className="space-y-1.5">
                                                    <Label htmlFor={`poster-${draft.tempId}`}>
                                                        Poster URL
                                                    </Label>
                                                    <Input
                                                        id={`poster-${draft.tempId}`}
                                                        placeholder="/images/movies/1.jpg"
                                                        value={draft.posterUrl}
                                                        onChange={(e) =>
                                                            updateDraft(
                                                                draft.tempId,
                                                                "posterUrl",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <div className="space-y-1.5">
                                                    <Label htmlFor={`genres-${draft.tempId}`}>
                                                        Genres (comma separated)
                                                    </Label>
                                                    <Input
                                                        id={`genres-${draft.tempId}`}
                                                        placeholder="Action, Sci-Fi, Thriller"
                                                        value={draft.genresInput}
                                                        onChange={(e) =>
                                                            updateDraft(
                                                                draft.tempId,
                                                                "genresInput",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <div className="space-y-1.5">
                                                    <Label htmlFor={`lang-${draft.tempId}`}>
                                                        Language
                                                    </Label>
                                                    <Input
                                                        id={`lang-${draft.tempId}`}
                                                        placeholder="Telugu, Hindi"
                                                        value={draft.languages}
                                                        className="capitalize"
                                                        onChange={(e) =>
                                                            updateDraft(
                                                                draft.tempId,
                                                                "languages",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <div className="grid grid-cols-2 gap-2.5">
                                                    <div className="space-y-1.5">
                                                        <Label htmlFor={`rating-${draft.tempId}`}>
                                                            Rating
                                                        </Label>
                                                        <Input
                                                            id={`rating-${draft.tempId}`}
                                                            placeholder="8.7/10"
                                                            value={draft.rating}
                                                            onChange={(e) =>
                                                                updateDraft(
                                                                    draft.tempId,
                                                                    "rating",
                                                                    e.target.value
                                                                )
                                                            }
                                                        />
                                                    </div>

                                                    <div className="space-y-1.5">
                                                        <Label>Certificate</Label>
                                                        <Select
                                                            value={draft.certificate}
                                                            onValueChange={(val) =>
                                                                updateDraft(draft.tempId, "certificate", val!)
                                                            }
                                                        >
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="UA" />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                <SelectItem value="U">U</SelectItem>
                                                                <SelectItem value="UA">UA</SelectItem>
                                                                <SelectItem value="A">A</SelectItem>
                                                                <SelectItem value="S">S</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                    </div>
                                                </div>

                                                <div className="flex items-end justify-between gap-3">
                                                    <div className="flex-1 space-y-1.5">
                                                        <Label htmlFor={`votes-${draft.tempId}`}>
                                                            Votes
                                                        </Label>
                                                        <Input
                                                            id={`votes-${draft.tempId}`}
                                                            placeholder="630.5K Votes"
                                                            value={draft.votes}
                                                            onChange={(e) =>
                                                                updateDraft(
                                                                    draft.tempId,
                                                                    "votes",
                                                                    e.target.value
                                                                )
                                                            }
                                                        />
                                                    </div>

                                                    <div className="flex items-center gap-2 pb-2">
                                                        <Switch
                                                            id={`promoted-${draft.tempId}`}
                                                            checked={draft.isPromoted}
                                                            onCheckedChange={(checked) =>
                                                                updateDraft(
                                                                    draft.tempId,
                                                                    "isPromoted",
                                                                    checked
                                                                )
                                                            }
                                                        />
                                                        <Label
                                                            htmlFor={`promoted-${draft.tempId}`}
                                                            className="text-xs cursor-pointer"
                                                        >
                                                            Promoted
                                                        </Label>
                                                    </div>
                                                </div>

                                                <div className="sm:col-span-2 lg:col-span-3 space-y-1.5">
                                                    <Label htmlFor={`desc-${draft.tempId}`}>
                                                        Description
                                                    </Label>
                                                    <Textarea
                                                        id={`desc-${draft.tempId}`}
                                                        rows={2}
                                                        placeholder="Write a concise movie synopsis..."
                                                        value={draft.description}
                                                        onChange={(e) =>
                                                            updateDraft(
                                                                draft.tempId,
                                                                "description",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </CardContent>

                        {/* Footer Actions */}
                        <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 bg-muted/20 px-5 py-3.5 rounded-b-xl">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={handleAddDraft}
                                className="gap-1.5"
                            >
                                <Plus className="h-4 w-4" />
                                Add Another Movie
                            </Button>

                            {savedMovies.length > 0 && (
                                <Badge className="bg-emerald-600/15 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-600/20 border-0 text-xs">
                                    <CheckCircle2 className="mr-1 h-3 w-3" />
                                    {savedMovies.length} Saved successfully to DB
                                </Badge>
                            )}

                            <Button type="submit" size="sm" className="px-5 hover:cursor-pointer text-sm">
                                Save{drafts.length}{" "}
                                {drafts.length === 1 ? "Movie" : "Movies"}
                                <span> To DB</span>
                            </Button>
                        </CardFooter>
                    </form>

                </Card>
            </div>

            <div className="mt-10">
                {savedMovies && savedMovies.map((movie, idx) => (
                    <MovieCard key={idx} movie={movie} />
                ))}
            </div>
        </>
    );
}
