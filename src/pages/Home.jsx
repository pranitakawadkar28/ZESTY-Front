import React from 'react'
import { useSelector } from 'react-redux'
import UserDashboard from '../components/UserDashboard'
import OwnerDashboard from '../components/OwnerDashboard'
import DeliveryBoy from '../components/DeliveryBoy'
import { useParams } from 'react-router'

function Home() {
  const {user} = useParams() 

  console.log("user from derver->", user);
    const {userData}=useSelector(state=>state.user)
    console.log("in home ---->", userData);
  return (
    <div className='w-[100vw] min-h-[100vh] pt-[100px] flex flex-col items-center bg-[#fff9f6]'>
      {userData?.role=="user" && <UserDashboard/>}
      {userData?.role=="owner" && <OwnerDashboard/>}
      {userData?.role=="deliveryBoy" && <DeliveryBoy/>}
    </div>
  )
}


export default Home