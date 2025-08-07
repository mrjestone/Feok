import UserDashboard from '@/components/frontend/userDashboard/UserDashboard'
import Layout from '@/components/frontend/userHomepage/Layout'
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server'
import { LoginLink } from "@kinde-oss/kinde-auth-nextjs/components"

export default async function Page() {
  const { isAuthenticated } = getKindeServerSession()

  return (await isAuthenticated()) ? (
    <Layout>
      <div>
        <UserDashboard />
      </div>
    </Layout>
  ) : (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <p className="text-lg mb-4">Please login to access your dashboard</p>
      <LoginLink className="text-blue-600 hover:text-blue-800 underline font-medium transition-colors duration-200">
        Login to continue
      </LoginLink>
    </div>
  )
}