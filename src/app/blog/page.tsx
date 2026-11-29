import { getAllPostPreviews } from "~/lib/getAllPostPreviews";
import type { BlogPostPreview } from "~/lib/getAllPostPreviews";
import FeaturedPost from "./FeaturedPost";
import BlogListWrapper from "./BlogListWrapper";
import EphemerisHeader from "./EphemerisHeader";
import Footer from "~/components/blog-footer";
import StarfieldBackground from "./starfield";
import { ArrowLeft } from "lucide-react";

export const revalidate = 60;

export default async function BlogPage() {
  let posts: BlogPostPreview[] = [];

  try {
    posts = await getAllPostPreviews();
  } catch (err) {
    console.error("Error fetching posts:", err);
    const isRateLimited =
      err instanceof Error && err.message.toLowerCase().includes("rate");

    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white px-6 text-center">
        <div>
          <h2 className="text-2xl font-semibold">
            {isRateLimited
              ? "You've reached the ephemeris too often."
              : "Something went wrong."}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {isRateLimited
              ? "The thoughts need time to replenish. Try again shortly."
              : "The thoughts couldn't be fetched from the ether. Try again soon."}
          </p>
        </div>
      </div>
    );
  }

if (!posts || posts.length === 0) {
  return (

    
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-6 text-center">
      
      <div>
        <h2 className="text-xl font-semibold">No posts yet.</h2>
        <p className="mt-1 text-muted-foreground">But something might appear soon.</p>
      </div>
    </div>
  );
}

  const [highlighted, ...rest] = posts;
  const totalWords = posts.reduce((sum, post) => sum + (post.wordCount || 0), 0);


  return (
    <main className="min-h-screen bg-black text-white px-6 pt-20 pb-20 font-satoshi">
      <StarfieldBackground />
      <a
        href="/"
        className="btn-ghost absolute top-6 left-6 z-50 hidden md:inline-flex h-10 text-sm backdrop-blur-md"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" /> Back to Portal
      </a>
      <a
        href="/"
        aria-label="Back to Portal"
        className="md:hidden absolute top-4 left-4 z-50 flex size-10 items-center justify-center rounded-full border border-white/15 bg-black/50 backdrop-blur-md text-white"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
      </a>

       {/* Blog Title */}
       <div className="text-center mb-16">
       <EphemerisHeader />
      </div>
      <section className="max-w-7xl mx-auto space-y-8">
        {highlighted && <FeaturedPost post={highlighted} />}
          </section>

      <BlogListWrapper posts={rest} />

      <Footer wordCount={totalWords} />
    </main>
  );
}