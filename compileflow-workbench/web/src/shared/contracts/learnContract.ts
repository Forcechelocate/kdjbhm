// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// ==================== Learn Domain ====================

import type { RefinedServerSchema } from './serverSchema'

type ExampleCategory = 'basics' | 'business' | 'advanced'

export type Example = RefinedServerSchema<
  'ExampleResponse',
  {
    category: ExampleCategory
  }
>
