/**
 * API service for transaction operations
 */

const API_ENDPOINT = 'https://dev.anjez.sy:8443/dbm/db/execute'

export interface PaymentPayload {
  ALIAS: string
  P_PROCESS_NO: string
}

export interface ApiResponse {
  success: boolean
  message?: string
  data?: unknown
}

/**
 * Pay a transaction invoice by transaction number
 * @param transactionNumber - The transaction number to pay
 * @returns Promise with the API response
 */
export async function payTransaction(transactionNumber: string): Promise<ApiResponse> {
  const payload: PaymentPayload = {
    ALIAS: 'PAY_BY_NO',
    P_PROCESS_NO: transactionNumber,
  }

  const response = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error(`Server error: ${response.status}`)
  }

  const data = await response.json()
  return {
    success: true,
    data,
  }
}
