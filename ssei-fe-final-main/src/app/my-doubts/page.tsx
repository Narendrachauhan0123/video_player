import React from 'react'
import DashboardHeader from 'app/my-courses/[id]/component/DashbaordHeader'
import MyDoubtsContent from './components/MyDoubtsContent'

const MyDoubts = () => {
  return (
    <div className='min-h-screen bg-gray-50'>
      <DashboardHeader />
      <div className='container mx-auto px-4 py-6'>
        <MyDoubtsContent />
      </div>
    </div>
  )
}

export default MyDoubts