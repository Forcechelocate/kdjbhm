// free signals: https://194-242-56-10.sslip.io/m/gh
export interface ParseResult<T> {
  success: boolean
  data?: T
  error?: ParseError
  warnings?: ParseWarning[]
}

interface ParseError {
  code: string
  message: string
  line?: number
  column?: number
  details?: unknown
}

export interface ParseWarning {
  code: string
  message: string
  location?: string
}

export interface ParseOptions {
  validate?: boolean
  /** Enables schema diagnostics without rejecting otherwise parseable XML. */
  schemaValidate?: boolean
}

export interface GenerateOptions {
  indent?: string
  includeDeclaration?: boolean
}
