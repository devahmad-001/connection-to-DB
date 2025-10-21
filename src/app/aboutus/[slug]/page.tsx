import React from 'react'

export default function AboutUs(params:any) {
    console.log(params.slug);
    
  return (
    <>
{params.slug}
    </>
  )
}
