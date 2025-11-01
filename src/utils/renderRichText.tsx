import React from 'react'

interface RichTextNode {
       type: string
       children?: RichTextNode[]
       text?: string
       format?: number
       version?: number
}

interface RichTextContent {
       root: {
              type: string
              children: RichTextNode[]
              direction?: string
              format?: string
              indent?: number
              version?: number
       }
}

export function renderRichText(content: RichTextContent | string | null | undefined): React.ReactNode {
       if (!content) return null

       if (typeof content === 'string') {
              return <p>{content}</p>
       }

       if (!content.root || !content.root.children) {
              return null
       }

       const renderNode = (node: RichTextNode, index: number): React.ReactNode => {
              if (node.type === 'paragraph') {
                     return (
                            <p key={index}>
                                   {node.children?.map((child, childIndex) => renderNode(child, childIndex))}
                            </p>
                     )
              }

              if (node.type === 'text') {
                     let text: React.ReactNode = node.text || ''

                     // Handle text formatting
                     if (node.format) {
                            if (node.format & 1) text = <strong key={index}>{text}</strong> // Bold
                            if (node.format & 2) text = <em key={index}>{text}</em> // Italic
                            if (node.format & 8) text = <u key={index}>{text}</u> // Underline
                     }

                     return text
              }

              if (node.type === 'heading') {
                     const level = (node as any).tag || 'h2'
                     const validHeadings = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
                     const HeadingTag = (validHeadings.includes(level) ? level : 'h2') as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
                     return (
                            <HeadingTag key={index}>
                                   {node.children?.map((child, childIndex) => renderNode(child, childIndex))}
                            </HeadingTag>
                     )
              }

              if (node.type === 'list') {
                     const ListTag = (node as any).listType === 'bullet' ? 'ul' : 'ol'
                     return (
                            <ListTag key={index}>
                                   {node.children?.map((child, childIndex) => renderNode(child, childIndex))}
                            </ListTag>
                     )
              }

              if (node.type === 'listitem') {
                     return (
                            <li key={index}>
                                   {node.children?.map((child, childIndex) => renderNode(child, childIndex))}
                            </li>
                     )
              }

              if (node.type === 'link') {
                     return (
                            <a key={index} href={(node as any).url} target="_blank" rel="noopener noreferrer">
                                   {node.children?.map((child, childIndex) => renderNode(child, childIndex))}
                            </a>
                     )
              }

              // Default case - render children if any
              if (node.children) {
                     return (
                            <span key={index}>
                                   {node.children.map((child, childIndex) => renderNode(child, childIndex))}
                            </span>
                     )
              }

              return null
       }

       return (
              <div>
                     {content.root.children.map((node, index) => renderNode(node, index))}
              </div>
       )
}
