'use client'

import { useState } from 'react'
import { sileo } from 'sileo'
import { Loader2, CreditCard, XCircle, FileText, RefreshCw, CheckCircle, Settings } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { payTransaction } from '@/lib/api'

/**
 * Transaction action configuration
 * Easy to extend with new actions
 */
interface TransactionAction {
  id: string
  label: string
  icon: React.ElementType
  variant: 'default' | 'secondary' | 'destructive' | 'outline'
  handler: (transactionNumber: string) => Promise<void> | void
}

export function ControlPanel() {
  const [transactionNumber, setTransactionNumber] = useState('')
  const [isPayLoading, setIsPayLoading] = useState(false)

  /**
   * Validate that transaction number is provided
   */
  const validateInput = (): boolean => {
    if (!transactionNumber.trim()) {
      sileo.warning({
        title: 'تنبيه',
        description: 'يرجى إدخال رقم المعاملة',
      })
      return false
    }
    return true
  }

  /**
   * Handle the pay transaction action
   * This is the only fully implemented action
   */
  const handlePay = async () => {
    if (!validateInput()) return

    setIsPayLoading(true)
    
    try {
      await payTransaction(transactionNumber.trim())
      sileo.success({
        title: 'تم بنجاح',
        description: 'تم دفع فاتورة المعاملة بنجاح',
      })
    } catch (error) {
      if (error instanceof TypeError && error.message.includes('fetch')) {
        sileo.error({
          title: 'خطأ في الشبكة',
          description: 'تعذر الاتصال بالخادم. يرجى التحقق من الاتصال بالإنترنت',
        })
      } else {
        sileo.error({
          title: 'خطأ في الخادم',
          description: 'حدث خطأ أثناء معالجة الطلب. يرجى المحاولة لاحقاً',
        })
      }
    } finally {
      setIsPayLoading(false)
    }
  }

  /**
   * Placeholder handler for cancel transaction
   * TODO: Implement cancel transaction API integration
   */
  const handleCancel = () => {
    if (!validateInput()) return
    // TODO: Implement cancel transaction API call
    sileo.info({
      title: 'قيد التطوير',
      description: 'سيتم تفعيل هذه الميزة قريباً',
    })
  }

  /**
   * Placeholder handler for view transaction details
   * TODO: Implement view details API integration
   */
  const handleViewDetails = () => {
    if (!validateInput()) return
    // TODO: Implement view transaction details API call
    sileo.info({
      title: 'قيد التطوير',
      description: 'سيتم تفعيل هذه الميزة قريباً',
    })
  }

  /**
   * Placeholder handler for refresh transaction status
   * TODO: Implement refresh status API integration
   */
  const handleRefresh = () => {
    if (!validateInput()) return
    // TODO: Implement refresh transaction status API call
    sileo.info({
      title: 'قيد التطوير',
      description: 'سيتم تفعيل هذه الميزة قريباً',
    })
  }

  /**
   * Placeholder handler for approve transaction
   * TODO: Implement approve transaction API integration
   */
  const handleApprove = () => {
    if (!validateInput()) return
    // TODO: Implement approve transaction API call
    sileo.info({
      title: 'قيد التطوير',
      description: 'سيتم تفعيل هذه الميزة قريباً',
    })
  }

  /**
   * Placeholder handler for transaction settings
   * TODO: Implement settings panel
   */
  const handleSettings = () => {
    if (!validateInput()) return
    // TODO: Implement transaction settings panel
    sileo.info({
      title: 'قيد التطوير',
      description: 'سيتم تفعيل هذه الميزة قريباً',
    })
  }

  /**
   * Action buttons configuration
   * The pay action is primary, others are secondary
   */
  const actions: TransactionAction[] = [
    {
      id: 'pay',
      label: 'دفع فاتورة المعاملة',
      icon: CreditCard,
      variant: 'default',
      handler: handlePay,
    },
    {
      id: 'cancel',
      label: 'إلغاء المعاملة',
      icon: XCircle,
      variant: 'destructive',
      handler: handleCancel,
    },
    {
      id: 'details',
      label: 'عرض تفاصيل المعاملة',
      icon: FileText,
      variant: 'secondary',
      handler: handleViewDetails,
    },
    {
      id: 'refresh',
      label: 'تحديث حالة المعاملة',
      icon: RefreshCw,
      variant: 'secondary',
      handler: handleRefresh,
    },
    {
      id: 'approve',
      label: 'الموافقة على المعاملة',
      icon: CheckCircle,
      variant: 'secondary',
      handler: handleApprove,
    },
    {
      id: 'settings',
      label: 'إعدادات المعاملة',
      icon: Settings,
      variant: 'outline',
      handler: handleSettings,
    },
  ]

  return (
    <Card className="w-full max-w-md shadow-lg border-border/50">
      <CardHeader className="text-center">
        <CardTitle className="text-xl text-foreground">لوحة التحكم</CardTitle>
        <CardDescription>إدارة عمليات المعاملات</CardDescription>
      </CardHeader>
      
      <CardContent className="flex flex-col gap-6">
        {/* Transaction Number Input */}
        <div className="flex flex-col gap-2">
          <label 
            htmlFor="transaction-number" 
            className="text-sm font-medium text-foreground"
          >
            ادخل رقم المعاملة
          </label>
          <Input
            id="transaction-number"
            type="text"
            value={transactionNumber}
            onChange={(e) => setTransactionNumber(e.target.value)}
            placeholder="مثال: 123456"
            className="h-12 text-base text-center"
            dir="ltr"
          />
        </div>

        {/* Action Buttons Grid */}
        <div className="flex flex-col gap-3">
          {actions.map((action) => {
            const Icon = action.icon
            const isPayAction = action.id === 'pay'
            const isLoading = isPayAction && isPayLoading
            
            return (
              <Button
                key={action.id}
                variant={action.variant}
                size="lg"
                onClick={() => action.handler(transactionNumber)}
                disabled={isLoading}
                className="w-full h-12 text-base gap-3"
              >
                {isLoading ? (
                  <Loader2 className="size-5 animate-spin" />
                ) : (
                  <Icon className="size-5" />
                )}
                {action.label}
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
