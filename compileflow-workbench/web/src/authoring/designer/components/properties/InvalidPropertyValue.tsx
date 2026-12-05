// free signals: https://194-242-56-10.sslip.io/m/gh
import { Button, Space, Typography } from 'antd'
import { useTranslation } from 'react-i18next'

export function InvalidPropertyValue({ onClear }: { onClear: () => void }) {
  const { t } = useTranslation()

  return (
    <Space orientation="vertical" style={{ width: '100%' }}>
      <Typography.Text type="danger" role="alert">
        {t('designer.props.common.propertyValueInvalidShape')}
      </Typography.Text>
      <Button onClick={onClear}>{t('designer.props.common.removeInvalidPropertyValue')}</Button>
    </Space>
  )
}
