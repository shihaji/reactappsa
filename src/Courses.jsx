import { Branch } from "./Branch"

export const Courses=()=>{

    const branches=[
        {id:1000,name:"Civil",fees:200000},
        {id:2000,name:"Mechanical",fees:250000},
        {id:3000,name:"Electrical",fees:300000},
        {id:4000,name:"AI and DataScience",fees:400000}    
    ]

    return(
        <>
        <h4>Courses Offered:</h4>

        {branches.map(e=>
            <Branch data={e} key={e.id}/>
        )}
        

        </>
    )

}