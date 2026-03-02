"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import axios from "axios";
import LocationPicker from "./LocationPicker";

interface Job {
    _id: string;
    title: string;
    company: string;
    location: string;
    logo?: string;
}

interface JobSearchBarProps {
    initialSearch?: string;
    initialLocation?: string;
    onSearch: (search: string, location: string) => void;
    buttonText?: string;
}

export default function JobSearchBar({
    initialSearch = "",
    initialLocation = "",
    onSearch,
    buttonText = "Search"
}: JobSearchBarProps) {
    const [search_query, set_search_query] = useState(initialSearch);
    const [location_query, set_location_query] = useState(initialLocation);

    const [search_suggestions, set_search_suggestions] = useState<Job[]>([]);
    const [show_search_suggestions, set_show_search_suggestions] = useState(false);
    const [is_loading_suggestions, set_is_loading_suggestions] = useState(false);

    const search_ref = useRef<HTMLDivElement>(null);
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

    // Update internal state if props change (e.g. from URL params)
    useEffect(() => {
        set_search_query(initialSearch);
        set_location_query(initialLocation);
    }, [initialSearch, initialLocation]);

    // Click outside listener for suggestions
    useEffect(() => {
        const handle_click_outside = (event: MouseEvent) => {
            if (search_ref.current && !search_ref.current.contains(event.target as Node)) {
                set_show_search_suggestions(false);
            }
        };
        document.addEventListener("mousedown", handle_click_outside);
        return () => document.removeEventListener("mousedown", handle_click_outside);
    }, []);

    // Live Suggestions Fetching
    useEffect(() => {
        if (!show_search_suggestions) return;

        const timer = setTimeout(async () => {
            set_is_loading_suggestions(true);
            try {
                const response = await axios.get(`${API_URL}/api/jobs/suggestions`, {
                    params: { search: search_query }
                });
                if (response.data.status === "success") {
                    set_search_suggestions(response.data.data);
                }
            } catch (error) {
                console.error("Error fetching suggestions:", error);
            } finally {
                set_is_loading_suggestions(false);
            }
        }, 150);

        return () => clearTimeout(timer);
    }, [search_query, show_search_suggestions, API_URL]);

    const handle_submit = (e: React.FormEvent) => {
        e.preventDefault();
        set_show_search_suggestions(false);
        onSearch(search_query, location_query);
    };

    const handle_suggestion_click = (job: Job) => {
        set_search_query(job.title);
        set_show_search_suggestions(false);
        onSearch(job.title, location_query);
    };

    return (
        <form
            onSubmit={handle_submit}
            className="w-full bg-white p-2 flex flex-col lg:flex-row items-center gap-2 shadow-xl border border-border-gray relative"
        >
            <div className="flex-1 w-full flex items-center gap-3 px-4 py-3 border-b lg:border-b-0 lg:border-r border-border-gray relative" ref={search_ref}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
                    <circle cx="11" cy="11" r="8" stroke="#25324B" strokeWidth="2" />
                    <path d="M21 21L16.65 16.65" stroke="#25324B" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <input
                    type="text"
                    placeholder="Job title or keyword"
                    value={search_query}
                    onFocus={() => set_show_search_suggestions(true)}
                    onChange={(e) => {
                        set_search_query(e.target.value);
                        set_show_search_suggestions(true);
                    }}
                    className="w-full outline-none text-neutrals-100 placeholder:text-neutrals-60 font-epilogue"
                />

                {/* LIVE SUGGESTIONS DROPDOWN */}
                {show_search_suggestions && (
                    <div className="absolute top-[105%] left-0 w-full bg-white border border-border-gray shadow-2xl z-[100] py-2 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 rounded-sm">
                        {is_loading_suggestions ? (
                            <div className="px-5 py-4 text-sm text-neutrals-60 flex items-center gap-3">
                                <div className="w-4 h-4 border-2 border-brands-primary border-t-transparent rounded-full animate-spin"></div>
                                Searching opportunities...
                            </div>
                        ) : search_suggestions.length > 0 ? (
                            <div className="max-h-[300px] overflow-y-auto">
                                <div className="px-5 py-2 text-[10px] uppercase tracking-widest font-bold text-neutrals-40 bg-neutrals-10 border-b border-border-gray mb-1">
                                    {search_query ? 'Matches found' : 'Recent Opportunities'}
                                </div>
                                {search_suggestions.map((job) => (
                                    <div
                                        key={job._id}
                                        onClick={() => handle_suggestion_click(job)}
                                        className="px-5 py-3 hover:bg-[#f8f8fd] cursor-pointer transition-colors flex items-center gap-4 group border-b border-[#f3f3f3] last:border-none"
                                    >
                                        <div className="shrink-0 w-10 h-10 rounded-sm bg-neutrals-10 flex items-center justify-center overflow-hidden border border-border-gray group-hover:border-brands-primary/20">
                                            <Image
                                                src={job.logo || `/latest-jobs/icons/nomad.svg`}
                                                alt={job.title}
                                                width={24}
                                                height={24}
                                                className="object-contain p-1"
                                            />
                                        </div>
                                        <div className="flex flex-col text-left overflow-hidden">
                                            <span className="text-sm font-bold text-neutrals-100 truncate group-hover:text-brands-primary transition-colors">
                                                {job.title}
                                            </span>
                                            <span className="text-[10px] uppercase tracking-wider font-bold text-neutrals-40">
                                                {job.company}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="px-5 py-6 text-center">
                                <p className="text-neutrals-60 text-sm font-medium italic">No matches found for "{search_query}"</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
            <div className="flex-1 w-full flex items-center gap-3 px-4 py-3 relative z-20">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
                    <path d="M12 21C12 21 4 14 4 9C4 4.58172 7.58172 1 12 1C16.4183 1 20 4.58172 20 9C20 14 12 21 12 21Z" stroke="#25324B" strokeWidth="2" />
                    <circle cx="12" cy="9" r="2.5" stroke="#25324B" strokeWidth="2" />
                </svg>
                <LocationPicker
                    value={location_query}
                    onChange={(val) => {
                        set_location_query(val);
                        onSearch(search_query, val);
                    }}
                    placeholder="Select Location"
                    className="flex-1 text-left"
                />
            </div>
            <button
                type="submit"
                className="w-full lg:w-auto px-8 py-4 bg-brands-primary text-white font-bold hover:bg-opacity-90 transition-all shadow-lg min-w-[120px] font-epilogue"
            >
                {buttonText}
            </button>
        </form>
    );
}
