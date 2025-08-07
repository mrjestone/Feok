import React from 'react'
import Layout from './userHomepage/Layout'
import UserOrders from './userOrders/UserOrders'

export default function UserOrdersPage() {
  return ( <Layout>
     <div>
     <UserOrders />
    </div>
  </Layout>
  )
}
