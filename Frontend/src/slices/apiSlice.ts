import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'
import { BASE_URL } from '../constant.ts'
export const apiSclice = createApi({
    baseQuery:fetchBaseQuery({baseUrl:BASE_URL,
        credentials: 'include',
    }),
    tagTypes: ['User','Product','Order'],
    endpoints:(builder) => ({}),

})