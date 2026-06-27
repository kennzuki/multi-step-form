function App() {
    return (
        <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-2xl rounded-[2rem] border border-slate-200 bg-white/90 p-8 shadow-[0_25px_50px_-12px_rgba(15,23,42,0.25)] backdrop-blur-sm">
                <div className="mb-8">
                    <h1 className="text-3xl font-semibold text-slate-950">
                        Profile details
                    </h1>
                    <p className="mt-2 text-sm text-slate-600">
                        Enter your name and choose a category to continue.
                    </p>
                </div>

                <form className="space-y-6">
                    <div className="grid gap-2">
                        <label
                            htmlFor="name"
                            className="text-sm font-medium text-slate-700"
                        >
                            Name
                        </label>
                        <input
                            id="name"
                            type="text"
                            placeholder="Your full name"
                            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                        />
                    </div>

                    <div className="grid gap-2">
                        <label
                            htmlFor="category"
                            className="text-sm font-medium text-slate-700"
                        >
                            Category
                        </label>
                        <select
                            id="category"
                            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                        >
                            <option>Design</option>
                            <option>Development</option>
                            <option>Marketing</option>
                            <option>Sales</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="inline-flex items-center justify-center rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </main>
    );
}

export default App;
