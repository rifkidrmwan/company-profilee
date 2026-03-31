function CreateBlogPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 text-white">
      <div>
        <h1 className="text-3xl font-extrabold">Create Blog</h1>
        <p className="mt-2 text-white/70">Create a new post for your company updates.</p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0b1220] p-6">
        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-white/80">Title</label>
            <input className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none" />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/80">Author</label>
            <input className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none" />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/80">Tags</label>
            <input className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none" placeholder="announcement, showroom" />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/80">Content</label>
            <textarea className="min-h-40 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none" />
          </div>

          <button className="rounded-2xl bg-indigo-600 px-6 py-3 font-extrabold hover:bg-indigo-500">
            Publish Post
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateBlogPage;