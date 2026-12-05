// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { CodeOutlined } from '@ant-design/icons'
import { Node } from '@antv/x6'

import { TaskNodeContent } from './TaskNodeContent'

import './nodes.css'

interface ScriptTaskNodeProps {
  node: Node
}

export function ScriptTaskNode({ node }: ScriptTaskNodeProps) {
  return (
    <TaskNodeContent
      node={node}
      type="scriptTask"
      className="tbbpm-node-scripttask"
      icon={<CodeOutlined />}
    />
  )
}
