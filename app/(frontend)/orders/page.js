import UserOrdersPage from '@/components/frontend/UserOrdersPage'
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server'
import { LoginLink } from "@kinde-oss/kinde-auth-nextjs/components"

export default async function Page() {
  const { isAuthenticated, getUser } = getKindeServerSession()
  const user = await getUser()

  return (await isAuthenticated()) ? (
    <div>
      <UserOrdersPage />
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <p className="text-lg mb-4">Please login to view your orders</p>
      <LoginLink className="text-blue-600 hover:text-blue-800 underline font-medium transition-colors duration-200">
        Login to continue
      </LoginLink>
    </div>
  )
}