import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server'
import { LoginLink } from "@kinde-oss/kinde-auth-nextjs/components"
import AdminPanel from '@/components/staff/admin/AdminPanel'

export default async function Page() {
  const { isAuthenticated, getRoles } = getKindeServerSession()
  
  if (!(await isAuthenticated())) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
        <p className="text-lg mb-4">Please login to access the admin panel</p>
        <LoginLink className="text-blue-600 hover:text-blue-800 underline font-medium transition-colors duration-200">
          Login to continue
        </LoginLink>
      </div>
    )
  }

  const roles = await getRoles()
 const userRole = roles?.[0]?.name || 'Guest'

  return userRole === "Admin" ? (
    <div><AdminPanel /></div>
  ) : (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <p className="text-lg">You need admin access to view this page</p>
    </div>
  )
}