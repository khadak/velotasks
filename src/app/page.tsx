import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { loadMarkdown, loadSeo } from "./lib/loadCotent";
import { Metadata } from "next";

export async function generateMetaData(): Promise<Metadata> {
  const seo = loadSeo("home")

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
  }

}

export default function HomePage() {
    const content = loadMarkdown("home.md");

  return (
    <article className="prose">
      <div>dvdfdvfdv</div>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {content}
        </ReactMarkdown>
    </article>
  )
}
