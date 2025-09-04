import fs from "fs"
import matter from "gray-matter";
import path from "path"


export function loadMarkdown(file: string) {
    const contentPath = path.join(process.cwd(), "content", file);
    const fileContent = fs.readFileSync(contentPath, "utf8");
    const { content } = matter(fileContent);
    return content;

}

export function loadSeo(page: string) {
    const seoPath = path.join(process.cwd(), "content/seo.json");
    const seoData = JSON.parse(fs.readFileSync(seoPath, "utf8"));
    return seoData[page]
}
