import { USERS_URL } from "../constant";
import { apiSclice } from "./apiSlice";

const usersApiSlice = apiSclice.injectEndpoints({
  endpoints:(builder)=>({
        login:builder.mutation({
            query:(data:any)=>({
                url: `${USERS_URL}/auth`,
                method:'POST',
                body:data
            }) 
        }),
        register:builder.mutation({
            query:(data:any)=>({
                url:`${USERS_URL}`,
                method:'POST',
                body:data
            })
        }),
        logout:builder.mutation({
            query:()=>({
                url:`${USERS_URL}/logout`,
                method:'POST'
            })
        }),
        profile:builder.mutation({
            query:(data:any)=>({
                url:`${USERS_URL}/profile`,
                method:'PUT',
                body:data
            })
        }),
        getUsers:builder.query({
            query:()=>({
                url:`${USERS_URL}`

            }),
            providesTags:['User'],
            keepUnusedDataFor:5
        }),

        deleteUser:builder.mutation({
            query:(userid)=>({
                url:`${USERS_URL}/${userid}`,   
                method:'DELETE'
            }),
            invalidatesTags:['User']
        }),

        getUserDetails:builder.query({
            query:(userid)=>({
                url:`${USERS_URL}/${userid}`
            }),
            keepUnusedDataFor:5
        }),

        updateUser:builder.mutation({
            query:(data)=>({
                url:`${USERS_URL}/${data.userId}`,
                method:'PUT',   
                body:data
            }),
            invalidatesTags:['User']
        })  
        
    })
})

export const {useLoginMutation, useLogoutMutation,useRegisterMutation, useProfileMutation, useGetUsersQuery, useDeleteUserMutation, useGetUserDetailsQuery, useUpdateUserMutation}=usersApiSlice




/**   KeepUnusedDataFor :-
 * How it Works
Subscription Counting: RTK Query maintains an internal counter for each unique endpoint and parameter combination. This counter increases when a component starts using the data (e.g., via a useQuery hook) and decreases when a component unsubscribes.
Timer Initiation: When the subscription count reaches zero, a timer is started based on the keepUnusedDataFor value.
Cache Removal: If no new components subscribe to the data before the timer expires, the data is removed from the Redux store cache to save memory.
Cache Persistence: If a new component subscribes before the timer expires, the existing data is immediately served from the cache, and the timer is canceled
 */