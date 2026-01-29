import React from 'react'

export interface CardProps {
  children?: React.ReactNode
  title?: string
}
export const Card: React.FC<CardProps> = ({children, title}) => {
  return <div>这是卡片
    <div>{title || '自定义标题'}</div>
    {children}</div>
}