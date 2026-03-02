"use client";

import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Country, City } from "country-state-city";

interface LocationPickerProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
}

export default function LocationPicker({ value, onChange, placeholder, className }: LocationPickerProps) {
    const [is_open, set_is_open] = useState(false);
    const [search, set_search] = useState("");
    const [suggestions, set_suggestions] = useState<any[]>([]);
    const [db_locations, set_db_locations] = useState<string[]>([]);
    const wrapper_ref = useRef<HTMLDivElement>(null);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

    // Fetch actual job locations from DB on mount
    useEffect(() => {
        const fetch_db_locations = async () => {
            try {
                const response = await axios.get(`${API_URL}/api/jobs/locations`);
                if (response.data.status === "success") {
                    set_db_locations(response.data.data);
                }
            } catch (error) {
                console.error("Error fetching db locations:", error);
            }
        };
        fetch_db_locations();
    }, [API_URL]);

    // Close on click outside
    useEffect(() => {
        function handle_click_outside(event: MouseEvent) {
            if (wrapper_ref.current && !wrapper_ref.current.contains(event.target as Node)) {
                set_is_open(false);
            }
        }
        document.addEventListener("mousedown", handle_click_outside);
        return () => document.removeEventListener("mousedown", handle_click_outside);
    }, []);

    // Provide dynamic and searchable suggestions
    useEffect(() => {
        const query = search.toLowerCase().trim();
        const matches: any[] = [];

        if (query.length === 0) {
            // Show real database locations as "Popular/Recent"
            const results = [
                { label: "All Locations", value: "", type: 'special' },
                ...db_locations.map(loc => ({ label: loc, value: loc, type: 'live' }))
            ];
            set_suggestions(results);
            return;
        }

        // Add 'All Locations' as first option if searching
        matches.push({ label: "All Locations", value: "", type: 'special' });

        // Search within DB locations first
        db_locations.forEach(loc => {
            if (loc.toLowerCase().includes(query)) {
                matches.push({ label: loc, value: loc, type: 'live' });
            }
        });

        // Add matching countries from library
        const countries = Country.getAllCountries();
        countries.forEach(c => {
            if (c.name.toLowerCase().includes(query)) {
                matches.push({ label: c.name, value: c.name, type: 'country' });
            }
        });

        // Add matching major cities if query is detailed
        if (query.length >= 2) {
            const all_cities = City.getAllCities();
            for (const city of all_cities) {
                if (city.name.toLowerCase().includes(query)) {
                    matches.push({
                        label: `${city.name}, ${city.countryCode}`,
                        value: `${city.name}, ${city.countryCode}`,
                        type: 'city'
                    });
                }
                if (matches.length > 25) break;
            }
        }

        // Filter duplicates and return
        const unique = Array.from(new Set(matches.map(m => m.value))).map(val => matches.find(m => m.value === val));
        set_suggestions(unique.slice(0, 12));
    }, [search, db_locations]);

    const handle_input_change = (val: string) => {
        set_search(val);
        onChange(val); // Allow free-form typing
        set_is_open(true);
    };

    return (
        <div className={`relative flex items-center w-full ${className}`} ref={wrapper_ref}>
            <input
                type="text"
                placeholder={placeholder || "Search location..."}
                value={is_open ? search : (value || "")}
                onChange={(e) => handle_input_change(e.target.value)}
                onFocus={() => {
                    set_search(value || "");
                    set_is_open(true);
                }}
                className="w-full outline-none text-neutrals-100 placeholder:text-neutrals-60 bg-transparent h-full py-1"
            />

            <button
                type="button"
                onClick={() => set_is_open(!is_open)}
                className="p-1 outline-none"
            >
                <svg
                    width="20" height="20" viewBox="0 0 24 24" fill="none"
                    className={`text-neutrals-40 transition-transform duration-200 ${is_open ? 'rotate-180' : ''}`}
                >
                    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>

            {is_open && suggestions.length > 0 && (
                <div className="absolute top-[110%] left-[-40px] right-[-10px] bg-white border border-border-gray shadow-2xl z-[100] max-h-[300px] overflow-y-auto rounded-sm animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-5 py-2 text-[10px] uppercase tracking-widest font-bold text-neutrals-40 bg-neutrals-10 border-b border-border-gray mb-1">
                        {search ? `Locations matching "${search}"` : 'Active Locations'}
                    </div>
                    {suggestions.map((s, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => {
                                onChange(s.value);
                                set_is_open(false);
                                set_search(s.value);
                            }}
                            className="w-full text-left px-5 py-3 hover:bg-[#f8f8fd] transition-colors border-b border-[#f3f3f3] last:border-none group flex items-center gap-3"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-neutrals-40 group-hover:text-brands-primary">
                                <path d="M12 21C12 21 4 14 4 9C4 4.58172 7.58172 1 12 1C16.4183 1 20 4.58172 20 9C20 14 12 21 12 21Z" />
                                <circle cx="12" cy="9" r="2.5" />
                            </svg>
                            <div className="flex flex-col">
                                <span className="text-neutrals-80 group-hover:text-neutrals-100 font-medium text-sm">{s.label}</span>
                                {s.type === 'live' && <span className="text-[9px] text-accents-blue font-bold uppercase tracking-tighter">Existing</span>}
                            </div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
