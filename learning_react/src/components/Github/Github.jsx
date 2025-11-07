import React, { useEffect ,useState} from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()
    // const [data, setData] = useState([])
    // useEffect(() => {
    
    // fetch('https://api.github.com/users/hiteshchoudhary')
    // .then(Response => Response.json())
    // .then(data => {
    //     console.log(data);
    //     setData(data)
        
    // })
      
    // }, [])
    //the above method is traditional method of feacthing , mordern method is through loader , as soo as u hover on the github button it will start fecthing and chaching hences less load time and fast response , data can be brought through loadered hook , and see routes page too once 
  return (
    <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl '>Github followers : {data.followers} 
    <img src={data.avatar_url} alt="git picture" width={300}/>
    </div>
  )
}

export default Github

export const githubInfoLoader = async ()=>{
    const response = await fetch('https://api.github.com/users/hiteshchoudhary')
    return response.json()
}