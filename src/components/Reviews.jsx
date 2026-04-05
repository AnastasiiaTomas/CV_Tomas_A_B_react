import { useEffect, useState } from "react";

function Reviews(){
    const [comments, setComments] = useState([]);

    useEffect(() =>{
        const variant = 25;

        fetch(`https://jsonplaceholder.typicode.com/posts/${variant}/comments`)
        .then(Response => Response.json())
        .then(data => setComments(data));
    },[]);

    return(
        <section className="mt-8">
            <h2 className="text-[#4c7c3a] text-sm tracking-[2px] border-b-2 border-[#4c7c3a] pb-1">
                EMPLOYER REVIEWS
            </h2>

            <div className="mt-4 space-y-4">
                {comments.map(comment =>(
                    <div key={comment.id} className="p-4 bg-gray-100 dark:bg-gray-700 border-l-4 border-[#4c7c3a] rounded">
                        <h3 className="font-semibold">
                            {comment.name}
                        </h3>

                        <p className="text-sm text-gray-600 dark:text-gray-300">
                            {comment.email}
                        </p>

                        <p className="text-sm mt-2 dark:text-gray-200">
                            {comment.body}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );

}

export default Reviews;