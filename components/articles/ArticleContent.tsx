interface ArticleContentProps {
  content: string
}

export default function ArticleContent({ content }: ArticleContentProps) {
  return (
    <div
      className="prose-editorial"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  )
}
