// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Form } from 'antd'
import type { ReactNode } from 'react'

import './PropertiesTabLayout.css'

interface PropertiesTabLayoutProps {
  title: string
  description?: string
  children: ReactNode
}

export function PropertiesTabLayout({ title, description, children }: PropertiesTabLayoutProps) {
  return (
    <section className="properties-tab-layout" aria-label={title}>
      <Form layout="vertical">
        {description && <p className="properties-tab-intro">{description}</p>}
        {children}
      </Form>
    </section>
  )
}
