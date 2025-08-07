import Review from '@/components/frontend/orderingProcess/Review'
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server'
import { LoginLink } from "@kinde-oss/kinde-auth-nextjs/components"

export default async function Page() {
  const { isAuthenticated } = getKindeServerSession()

  return (await isAuthenticated()) ? (
    <div className="w-full max-w-4xl mx-auto px-4">
      <Review />
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <p className="text-lg mb-4">Please login to review your order</p>
      <LoginLink className="text-blue-600 hover:text-blue-800 underline font-medium transition-colors duration-200">
        Login to continue
      </LoginLink>
    </div>
  )
}