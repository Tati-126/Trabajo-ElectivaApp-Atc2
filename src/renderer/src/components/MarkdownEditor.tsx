import {
  MDXEditor,
  headingsPlugin,
  listsPlugin,
  markdownShortcutPlugin,
  quotePlugin
} from '@mdxeditor/editor'
import '@mdxeditor/editor/style.css'
import { useMarkdownEditor } from '@renderer/hooks/useMarkdownEditor'

export const MarkdownEditor = () => {
  const { editorRef, selectedNote, handleAutoSaving, handleBlur } = useMarkdownEditor()

  if (!selectedNote) return null

  return (
    <MDXEditor
      ref={editorRef}
      key={selectedNote.title}
      markdown={selectedNote.content}
      onChange={handleAutoSaving}
      onBlur={handleBlur}
      plugins={[headingsPlugin(), listsPlugin(), quotePlugin(), markdownShortcutPlugin()]}
      contentEditableClassName="outline-none min-h-screen max-w-3xl mx-auto text-base sm:text-lg px-6 sm:px-8 py-6 caret-primary-600 prose prose-slate dark:prose-invert prose-p:my-3 prose-p:leading-relaxed prose-headings:my-4 prose-headings:tracking-tight prose-blockquote:my-4 prose-ul:my-2 prose-li:my-0 prose-code:px-1 prose-code:text-primary-600 dark:prose-code:text-primary-400 prose-code:before:content-[''] prose-code:after:content-[''] prose-headings:text-white prose-p:text-white prose-li:text-white prose-strong:font-bold prose-strong:text-white"
    />
  )
}

