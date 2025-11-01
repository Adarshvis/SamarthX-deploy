'use client'

import React from 'react'

interface SerializedBlockPreviewProps {
  block: any
}

export const SerializedBlockPreview: React.FC<SerializedBlockPreviewProps> = ({ block }) => {
  // Serialize the block data to remove MongoDB ObjectIds
  const serializedBlock = React.useMemo(() => {
    try {
      return JSON.parse(JSON.stringify(block))
    } catch (error) {
      console.error('Error serializing block:', error)
      return block
    }
  }, [block])

  return (
    <div className="block-preview">
      <h4>Block Type: {serializedBlock.blockType}</h4>
      <pre>{JSON.stringify(serializedBlock, null, 2)}</pre>
    </div>
  )
}
