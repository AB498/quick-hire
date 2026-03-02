"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function AdminLoginPage() {
    const [form_data, set_form_data] = useState({
        email: "",
        password: ""
    });
    const [loading, set_loading] = useState(false);
    const [error_message, set_error_message] = useState("");
    const router = useRouter();

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

    const handle_login = async (e: React.FormEvent) => {
        e.preventDefault();
        set_loading(true);
        set_error_message("");

        try {
            const response = await axios.post(`${API_URL}/api/login`, form_data);
            if (response.data.status === "success") {
                const { token, data } = response.data;

                if (data.role !== "admin") {
                    set_error_message("Access denied. Admin only.");
                    return;
                }

                // Store token and user info
                localStorage.setItem("admin_token", token);
                localStorage.setItem("admin_user", JSON.stringify(data));

                router.push("/admin/dashboard");
            }
        } catch (error: any) {
            set_error_message(error.response?.data?.message || "Login failed. Check your credentials.");
        } finally {
            set_loading(false);
        }
    };

    return (
        <main className="min-h-screen bg-white font-epilogue flex flex-col pt-[80px]">
            <Navbar />

            <div className="flex-1 flex items-center justify-center py-20 px-4 bg-[#f8f8fd]">
                <div className="w-full max-w-[450px] bg-white p-10 shadow-xl border border-border-gray">
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-clash font-bold text-neutrals-100 mb-2">Admin Login</h1>
                        <p className="text-neutrals-60">Welcome back! Please enter your details.</p>
                    </div>

                    <form onSubmit={handle_login} className="space-y-6">
                        {error_message && (
                            <div className="p-4 bg-accents-red/10 text-accents-red text-sm font-semibold rounded-sm">
                                {error_message}
                            </div>
                        )}

                        <div>
                            <label className="block text-neutrals-100 font-bold mb-2">Email Address</label>
                            <input
                                type="email"
                                required
                                value={form_data.email}
                                onChange={(e) => set_form_data({ ...form_data, email: e.target.value })}
                                placeholder="Enter email"
                                className="w-full border border-border-gray p-4 outline-none focus:border-brands-primary transition-all text-neutrals-100"
                            />
                        </div>

                        <div>
                            <label className="block text-neutrals-100 font-bold mb-2">Password</label>
                            <input
                                type="password"
                                required
                                value={form_data.password}
                                onChange={(e) => set_form_data({ ...form_data, password: e.target.value })}
                                placeholder="Enter password"
                                className="w-full border border-border-gray p-4 outline-none focus:border-brands-primary transition-all text-neutrals-100"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-brands-primary text-white font-bold hover:bg-opacity-90 transition-all disabled:bg-opacity-50 flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Logging in...
                                </>
                            ) : "Login"}
                        </button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-border-gray">
                        <p className="text-center text-neutrals-60 text-sm">
                            Demo Credentials: <br />
                            <span className="font-mono text-brands-primary">admin@gmail.com / password123</span>
                        </p>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
