// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { CaretRightOutlined } from '@ant-design/icons'
import { Node } from '@antv/x6'

import { useNodeDisplayLabel } from '@/shared/processes/presentation/useNodeDisplayLabel'

import './nodes.css'

interface StartNodeProps {
  node: Node
}

export function StartNode({ node }: StartNodeProps) {
  const data = node.getData()
  const label = useNodeDisplayLabel('start', data.label)

  return (
    <div className="tbbpm-node tbbpm-node-start">
      <div className="node-icon" aria-hidden="true">
        <CaretRightOutlined />
      </div>
      <div className="node-label" title={label}>
        {label}
      </div>
    </div>
  )
}
