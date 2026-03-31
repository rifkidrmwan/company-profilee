type Post = {
  id: number;
  title: string;
  body: string;
  author: string;
  date: string;
  tags: string[];
};

const posts: Post[] = [
  {
    id: 1,
    title: "Welcome to Our Blog",
    body: "This is a sample blog post. You can create a new post from Create Blog page after login.",
    author: "Admin",
    date: "Mar 30, 2026",
    tags: ["announcement", "company"],
  },
  {
    id: 2,
    title: "How We Work",
    body: "We follow a simple process: Discovery → Design → Build → Launch. Our focus is quality and clarity.",
    author: "Admin",
    date: "Mar 29, 2026",
    tags: ["process"],
  },
];

function BlogPage() {
  return (
    <div className="space-y-8 text-white">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <h1 className="text-3xl font-extrabold">Blog List</h1>
          <p className="mt-2 text-white/70">Posts are stored in localStorage.</p>
        </div>

        <div className="w-full max-w-sm">
          <label className="mb-2 block text-sm text-white/80">Search</label>
          <input
            type="text"
            placeholder="title, author, tags..."
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/40"
          />
        </div>
      </div>

      <section className="grid gap-5 lg:grid-cols-2">
        {posts.map((post) => (
          <article key={post.id} className="rounded-3xl border border-white/10 bg-[#0b1220] p-6">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-2xl font-extrabold">{post.title}</h2>
              <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white/80">
                {post.date}
              </span>
            </div>

            <p className="mt-4 text-white/80">{post.body}</p>
            <div className="mt-5 text-sm text-white/80">Author: <span className="font-extrabold">{post.author}</span></div>

            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
                  #{tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default BlogPage;