/** A tracked interaction with a paywall component, as `PaywallInteractionEvent`. */
export interface NitroPaywallInteractionEvent {
  readonly timestamp: number
  readonly session_id: string
  readonly offering_id: string
  readonly paywall_id?: string
  readonly paywall_revision: number
  readonly display_mode?: string
  readonly dark_mode?: boolean
  readonly locale?: string
  readonly component_type: string
  readonly component_value: string
  readonly component_name?: string
  readonly component_url?: string
  readonly origin_index?: number
  readonly destination_index?: number
  readonly origin_context_name?: string
  readonly destination_context_name?: string
  readonly default_index?: number
  readonly origin_package_id?: string
  readonly destination_package_id?: string
  readonly default_package_id?: string
  readonly current_package_id?: string
  readonly resulting_package_id?: string
  readonly origin_product_id?: string
  readonly destination_product_id?: string
  readonly default_product_id?: string
  readonly current_product_id?: string
  readonly resulting_product_id?: string
}
