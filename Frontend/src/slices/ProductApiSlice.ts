
import { PRODUCT_URL, UPLOAD_URL } from "../constant";
import { apiSclice } from "./apiSlice";

const ProductApiSlice = apiSclice.injectEndpoints({
  endpoints:(builder)=>({
        getProducts:builder.query({
            query:({keyword, pageNumber})=>({
                url:PRODUCT_URL,
                params:{keyword, pageNumber}
            }),
            keepUnusedDataFor:5,
            providesTags:['Product']     
            
        }),
        getProductById: builder.query({
            query:(id)=>({
                url:`${PRODUCT_URL}/${id}`
            }),
            keepUnusedDataFor:5
        }),
        createProduct:builder.mutation({
            query:()=>({
                url:PRODUCT_URL,
                method:'POST'
            }),
            invalidatesTags:['Product']
        }),
        updateProduct:builder.mutation({
            query:(data)=>({
                url:`${PRODUCT_URL}/${data.productId}`,
                method:'PUT',
                body:data
            }),
            invalidatesTags:['Product']
        }),

        uploadProductImage:builder.mutation({
            query:(data)=>({
                url:`${UPLOAD_URL}`,
                method:'POST',
                body:data
            })
        }),
        deleteProduct:builder.mutation({
            query:(productid)=>({
                url:`${PRODUCT_URL}/${productid}`, 
                method:'DELETE'
            }),
            invalidatesTags:['Product']
        }),

        createReview:builder.mutation({
            query:(data)=>({
                url:`${PRODUCT_URL}/${data.productId}/reviews`,
                method:'POST',
                body:data
            }),
            invalidatesTags:['Product']
        }),
        getTopProducts:builder.query({
            query:()=>({
                url:`${PRODUCT_URL}/top`    
            }),
            keepUnusedDataFor:5
        })
    })
})

export const {useGetProductsQuery, useGetProductByIdQuery, useCreateProductMutation, useUpdateProductMutation, useUploadProductImageMutation, useDeleteProductMutation, useCreateReviewMutation, useGetTopProductsQuery}=ProductApiSlice




/**   KeepUnusedDataFor :-
 * How it Works
Subscription Counting: RTK Query maintains an internal counter for each unique endpoint and parameter combination. This counter increases when a component starts using the data (e.g., via a useQuery hook) and decreases when a component unsubscribes.
Timer Initiation: When the subscription count reaches zero, a timer is started based on the keepUnusedDataFor value.
Cache Removal: If no new components subscribe to the data before the timer expires, the data is removed from the Redux store cache to save memory.
Cache Persistence: If a new component subscribes before the timer expires, the existing data is immediately served from the cache, and the timer is canceled
 */