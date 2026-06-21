import React from 'react'

export default async function page({params}:{params:{stuid:string}}) {
    //destruture แตกข้อมูลใน params ก่อนเอาออกมาใช้
    const {stuid} = await params


  return (
    <div>
      <h1>DTI</h1>
      <hr/>
      <h1>
        STUDENT ID: {stuid}
      </h1>
    </div>
  )
}
