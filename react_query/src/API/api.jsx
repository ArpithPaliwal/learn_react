import axios from "axios";

const api = axios.create({
    baseURL:"https://jsonplaceholder.typicode.com",
})

export const fetchPosts=async ()=>{
    const res= await api.get("/posts");
    console.log(res);
    
    return res.status===200 ? res.data : ["not getting "];
}

export const fetchInvPost = async (id) => {
  try {
    const res = await api.get(`/posts/${id}`);
    return res.status === 200 ? res.data : [];
  } catch (error) {
    console.log(error);
  }
};


export const fetchPostsPagination=async (pageNumber)=>{
    const res= await api.get(`/posts?_start=${pageNumber}&_limit=3`);
    console.log(res);
    
    return res.status===200 ? res.data : "not getting ";
}




export const deletePost = async (id) => {
  try {
    const res = await api.delete(`/posts/${id}`);
    return res.status === 200 ? res.data : [];
  } catch (error) {
    console.log(error);
  }
};



export const updatePost = (id) => {
  return api.patch(`/posts/${id}`, { title: "I have updated" });
};

//infinite scrooluign 

export const fetchUsers = async({pageParam=1})=>{
  try {
    const res = await axios.get(`https://api.github.com/users?per_page=10&page=${pageParam}`)
    return res.data
  } catch (error) {
    console.log(error);
    
  }
}