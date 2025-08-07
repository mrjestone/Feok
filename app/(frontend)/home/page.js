import BrowseMeals from '@/components/frontend/BrowseMeals'
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server'
import { LoginLink } from "@kinde-oss/kinde-auth-nextjs/components"


export default async function Page() {
  const { isAuthenticated, getUser, getRoles, getPermission } = getKindeServerSession()
  const user = await getUser()
  const roles = await getRoles()
  const userRole = roles?.[0]?.name || 'Guest' // Handle null or undefined roles

  return (await isAuthenticated()) ? (
    <div>
      <BrowseMeals 
        userRole={userRole} 
        userName={user?.given_name || 'Guest'} 
      />
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <p className="text-lg mb-4">Please login to browse meals</p>
      <LoginLink className="text-blue-600 hover:text-blue-800 underline font-medium transition-colors duration-200">
        Login to continue
      </LoginLink>
    </div>
  )
}