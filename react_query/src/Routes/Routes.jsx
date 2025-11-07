import React from 'react'
import { createBrowserRouter , createRoutesFromElements,Route } from 'react-router-dom'
import Layout from '../Layout'
import {Home,FetchOld, TradRQ,IndvRQ,PaginationRQ,InfiniteScroll} from "../Components/index"
const router = createBrowserRouter(createRoutesFromElements(

    <Route path="/" element={<Layout/>}>
        <Route path="" element={<Home/>}/>
        <Route path="/fetchOld" element={<FetchOld/>}/>
        <Route path="/rq" element={<TradRQ/>}/>
        <Route path="/rq/:id" element={<IndvRQ/>}/>
        <Route path="/rq_pagination" element={<PaginationRQ/>}/>
        <Route path="/infinite" element={<InfiniteScroll/>}/>
    </Route>
))

export default router