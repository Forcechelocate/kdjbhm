// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { CheckCircleOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'

import type { TbbpmNodePropertyTabProps } from '../../types/propertyTabs'

import { PropertiesTabLayout } from './PropertiesTabLayout'

export function ParallelPropertiesTab(_: TbbpmNodePropertyTabProps) {
  const { t } = useTranslation()

  return (
    <PropertiesTabLayout
      title={t('designer.props.node.parallel.title')}
      description={t('designer.props.node.parallel.desc')}
    >
      <span className="studio-ready">
        <CheckCircleOutlined aria-hidden="true" /> {t('designer.props.node.parallel.noConfig')}
      </span>
    </PropertiesTabLayout>
  )
}
